const express = require('express');
const pool = require('../db');

const router = express.Router();

// Lister les documents
router.get('/', async (req, res) => {
  const { cabinet_id, categorie } = req.query;

  if (!cabinet_id) {
    return res.status(400).json({ error: 'cabinet_id requis.' });
  }

  try {
    let query = 'SELECT * FROM documents WHERE cabinet_id = $1';
    const params = [cabinet_id];

    if (categorie) {
      query += ' AND categorie = $2';
      params.push(categorie);
    }

    query += ' ORDER BY created_at DESC';
    const result = await pool.query(query, params);
    res.json({ documents: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Créer un document
router.post('/', async (req, res) => {
  const { cabinet_id, nom, description, categorie, fichier_nom, fichier_taille, partage, exiger_acceptation, envoi_notification } = req.body;

  if (!cabinet_id || !nom) {
    return res.status(400).json({ error: 'cabinet_id et nom requis.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO documents (cabinet_id, nom, description, categorie, fichier_nom, fichier_taille, partage, exiger_acceptation, envoi_notification)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [cabinet_id, nom, description || '', categorie || 'Général', fichier_nom || '', fichier_taille || 0, partage || 'tous', exiger_acceptation || false, envoi_notification || false]
    );

    res.status(201).json({ document: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Mettre à jour un document
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nom, description, categorie, partage, exiger_acceptation, envoi_notification } = req.body;

  try {
    const result = await pool.query(
      `UPDATE documents SET
        nom = COALESCE($1, nom),
        description = COALESCE($2, description),
        categorie = COALESCE($3, categorie),
        partage = COALESCE($4, partage),
        exiger_acceptation = COALESCE($5, exiger_acceptation),
        envoi_notification = COALESCE($6, envoi_notification),
        updated_at = NOW()
      WHERE id = $7 RETURNING *`,
      [nom, description, categorie, partage, exiger_acceptation, envoi_notification, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Document non trouvé.' });
    }

    res.json({ document: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer un document
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM documents WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Document non trouvé.' });
    }

    res.json({ message: 'Document supprimé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
