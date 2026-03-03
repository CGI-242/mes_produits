const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Générer un code OTP à 6 chiffres
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Inscription : crée un cabinet + administrateur + OTP
app.post('/api/register', async (req, res) => {
  const { nom, prenom, email, password, telephone, cabinet } = req.body;

  if (!nom || !prenom || !email || !password || !cabinet) {
    return res.status(400).json({ error: 'Tous les champs obligatoires doivent être remplis.' });
  }

  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Un compte avec cet e-mail existe déjà.' });
    }

    // Créer le cabinet
    const cabinetResult = await pool.query(
      'INSERT INTO cabinets (nom) VALUES ($1) RETURNING id, nom',
      [cabinet]
    );
    const cabinetId = cabinetResult.rows[0].id;

    // Générer le code OTP
    const otpCode = generateOTP();

    // Créer l'administrateur avec OTP
    const hashedPassword = await bcrypt.hash(password, 10);
    const userResult = await pool.query(
      'INSERT INTO users (nom, prenom, email, password, telephone, role, cabinet_id, otp_code, is_verified) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id, nom, prenom, email, role',
      [nom, prenom, email, hashedPassword, telephone || null, 'administrateur', cabinetId, otpCode, false]
    );

    res.status(201).json({
      message: 'Compte créé. Veuillez vérifier votre identité.',
      user: userResult.rows[0],
      cabinet: cabinetResult.rows[0],
      otp: otpCode,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Vérifier le code OTP
app.post('/api/verify-otp', async (req, res) => {
  const { email, code } = req.body;

  if (!email || !code) {
    return res.status(400).json({ error: 'E-mail et code requis.' });
  }

  try {
    const result = await pool.query('SELECT id, otp_code FROM users WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur non trouvé.' });
    }

    const user = result.rows[0];

    if (user.otp_code !== code) {
      return res.status(401).json({ error: 'Code incorrect.' });
    }

    // Marquer comme vérifié
    await pool.query('UPDATE users SET is_verified = true, otp_code = NULL WHERE id = $1', [user.id]);

    res.json({ message: 'Identité vérifiée avec succès.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Vérifier si l'email existe
app.post('/api/check-email', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'E-mail requis.' });
  }

  try {
    const result = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    res.json({ exists: result.rows.length > 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Connexion
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'E-mail et mot de passe requis.' });
  }

  try {
    const result = await pool.query(
      `SELECT u.*, c.nom AS cabinet_nom
       FROM users u
       LEFT JOIN cabinets c ON u.cabinet_id = c.id
       WHERE u.email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'E-mail ou mot de passe incorrect.' });
    }

    const user = result.rows[0];

    if (!user.is_verified) {
      return res.status(403).json({ error: 'Compte non vérifié. Veuillez vérifier votre identité.' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'E-mail ou mot de passe incorrect.' });
    }

    res.json({
      message: 'Connexion réussie.',
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        cabinet: user.cabinet_nom,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
