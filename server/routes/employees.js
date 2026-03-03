const express = require('express');
const pool = require('../db');
const { envoyerInvitation } = require('../emailService');

const router = express.Router();

// Lister les employés d'un cabinet
router.get('/', async (req, res) => {
  const { cabinet_id } = req.query;

  if (!cabinet_id) {
    return res.status(400).json({ error: 'cabinet_id requis.' });
  }

  try {
    const result = await pool.query(
      'SELECT * FROM employees WHERE cabinet_id = $1 ORDER BY prenom ASC',
      [cabinet_id]
    );
    res.json({ employees: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Ajouter un employé
router.post('/', async (req, res) => {
  const { prenom, nom, email, date_entree, inclure_paie, cabinet_id, admin_nom, cabinet_nom } = req.body;

  if (!prenom || !nom || !cabinet_id) {
    return res.status(400).json({ error: 'Prénom, nom et cabinet requis.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO employees (prenom, nom, email, date_entree, inclure_paie, cabinet_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [prenom, nom, email || null, date_entree || new Date(), inclure_paie !== false, cabinet_id]
    );

    let emailEnvoye = false;
    if (email) {
      emailEnvoye = await envoyerInvitation({
        email,
        prenom,
        adminNom: admin_nom || 'L\'administrateur',
        cabinetNom: cabinet_nom || 'votre entreprise',
      });
    }

    res.status(201).json({ employee: result.rows[0], emailEnvoye });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Renvoyer l'email d'invitation
router.post('/:id/invite', async (req, res) => {
  const { id } = req.params;
  const { admin_nom, cabinet_nom } = req.body;

  try {
    const result = await pool.query('SELECT prenom, nom, email FROM employees WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Employé non trouvé.' });
    }

    const emp = result.rows[0];
    if (!emp.email) {
      return res.status(400).json({ error: 'Cet employé n\'a pas d\'adresse email.' });
    }

    const emailEnvoye = await envoyerInvitation({
      email: emp.email,
      prenom: emp.prenom,
      adminNom: admin_nom || 'L\'administrateur',
      cabinetNom: cabinet_nom || 'votre entreprise',
    });

    res.json({ emailEnvoye });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Mettre à jour un employé
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { prenom, nom, email, date_entree, inclure_paie, telephone, situation, mentor, responsable, equipe, emplacement, titre, permis_conduire, numero_employe, linkedin } = req.body;

  try {
    const result = await pool.query(
      `UPDATE employees SET
        prenom = COALESCE($1, prenom),
        nom = COALESCE($2, nom),
        email = COALESCE($3, email),
        date_entree = COALESCE($4, date_entree),
        inclure_paie = COALESCE($5, inclure_paie),
        telephone = COALESCE($6, telephone),
        situation = COALESCE($7, situation),
        mentor = COALESCE($8, mentor),
        responsable = $9,
        equipe = COALESCE($10, equipe),
        emplacement = COALESCE($11, emplacement),
        titre = COALESCE($12, titre),
        permis_conduire = COALESCE($13, permis_conduire),
        numero_employe = COALESCE($14, numero_employe),
        linkedin = COALESCE($15, linkedin)
      WHERE id = $16 RETURNING *`,
      [prenom, nom, email || null, date_entree || null, inclure_paie, telephone || null, situation || null, mentor || null, responsable || null, equipe || null, emplacement || null, titre || null, permis_conduire || null, numero_employe || null, linkedin || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Employé non trouvé.' });
    }

    res.json({ employee: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer un employé
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM employees WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Employé non trouvé.' });
    }

    res.json({ message: 'Employé supprimé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
