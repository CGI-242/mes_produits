const express = require('express');
const pool = require('../db');

const router = express.Router();

// Lister les annonces
router.get('/', async (req, res) => {
  const { cabinet_id } = req.query;

  if (!cabinet_id) {
    return res.status(400).json({ error: 'cabinet_id requis.' });
  }

  try {
    const result = await pool.query(
      'SELECT * FROM annonces WHERE cabinet_id = $1 ORDER BY created_at DESC',
      [cabinet_id]
    );
    res.json({ annonces: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Créer une annonce
router.post('/', async (req, res) => {
  const { cabinet_id, titre, corps, auteur, sujet, audience, statut } = req.body;

  if (!cabinet_id || !titre) {
    return res.status(400).json({ error: 'cabinet_id et titre requis.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO annonces (cabinet_id, titre, corps, auteur, sujet, audience, statut)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [cabinet_id, titre, corps || '', auteur || '', sujet || '', JSON.stringify(audience || []), statut || 'publiee']
    );

    res.status(201).json({ annonce: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Mettre à jour une annonce
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { titre, corps, auteur, sujet, audience, statut } = req.body;

  try {
    const result = await pool.query(
      `UPDATE annonces SET
        titre = COALESCE($1, titre),
        corps = COALESCE($2, corps),
        auteur = COALESCE($3, auteur),
        sujet = COALESCE($4, sujet),
        audience = COALESCE($5, audience),
        statut = COALESCE($6, statut),
        updated_at = NOW()
      WHERE id = $7 RETURNING *`,
      [titre, corps, auteur, sujet, audience ? JSON.stringify(audience) : null, statut, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Annonce non trouvée.' });
    }

    res.json({ annonce: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer une annonce
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM annonces WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Annonce non trouvée.' });
    }

    res.json({ message: 'Annonce supprimée.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
