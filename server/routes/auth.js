const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');
const { envoyerOtp, envoyerResetPassword } = require('../emailService');

const router = express.Router();

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Inscription : crée un cabinet + administrateur + OTP
router.post('/register', async (req, res) => {
  const { nom, prenom, email, password, telephone, cabinet } = req.body;

  if (!nom || !prenom || !email || !password || !cabinet) {
    return res.status(400).json({ error: 'Tous les champs obligatoires doivent être remplis.' });
  }

  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Un compte avec cet e-mail existe déjà.' });
    }

    const cabinetResult = await pool.query(
      'INSERT INTO cabinets (nom) VALUES ($1) RETURNING id, nom',
      [cabinet]
    );
    const cabinetId = cabinetResult.rows[0].id;

    const otpCode = generateOTP();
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
router.post('/verify-otp', async (req, res) => {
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

    await pool.query('UPDATE users SET is_verified = true, otp_code = NULL WHERE id = $1', [user.id]);

    res.json({ message: 'Identité vérifiée avec succès.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Envoyer le code OTP par email
router.post('/send-otp-email', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'E-mail requis.' });
  }

  try {
    const result = await pool.query('SELECT id, prenom, otp_code FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur non trouvé.' });
    }

    const user = result.rows[0];
    const code = user.otp_code || generateOTP();

    if (!user.otp_code) {
      await pool.query('UPDATE users SET otp_code = $1 WHERE id = $2', [code, user.id]);
    }

    await envoyerOtp({ email, prenom: user.prenom, code });

    const response = { message: 'Code envoyé par e-mail.' };
    if (!process.env.SMTP_USER) {
      response.devCode = code;
    }
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Mot de passe oublié
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'E-mail requis.' });
  }

  try {
    const result = await pool.query('SELECT id, prenom FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.json({ message: 'Si un compte existe avec cet e-mail, un code a été envoyé.' });
    }

    const user = result.rows[0];
    const resetCode = generateOTP();

    await pool.query('UPDATE users SET otp_code = $1 WHERE id = $2', [resetCode, user.id]);
    await envoyerResetPassword({ email, prenom: user.prenom, code: resetCode });

    const response = { message: 'Si un compte existe avec cet e-mail, un code a été envoyé.' };
    if (!process.env.SMTP_USER) {
      response.devCode = resetCode;
    }
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Réinitialiser le mot de passe
router.post('/reset-password', async (req, res) => {
  const { email, code, newPassword } = req.body;

  if (!email || !code || !newPassword) {
    return res.status(400).json({ error: 'E-mail, code et nouveau mot de passe requis.' });
  }

  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' });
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

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password = $1, otp_code = NULL WHERE id = $2', [hashedPassword, user.id]);

    res.json({ message: 'Mot de passe réinitialisé avec succès.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Vérifier si l'email existe
router.post('/check-email', async (req, res) => {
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
router.post('/login', async (req, res) => {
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

    const otpCode = generateOTP();
    await pool.query('UPDATE users SET otp_code = $1 WHERE id = $2', [otpCode, user.id]);

    res.json({
      message: 'Code OTP envoyé.',
      needOtp: true,
      otp: otpCode,
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        cabinet: user.cabinet_nom,
        cabinet_id: user.cabinet_id,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
