const express = require('express');
const pool = require('../db');

const router = express.Router();

// Lire un paramètre par type
router.get('/:type', async (req, res) => {
  const { type } = req.params;
  const { cabinet_id } = req.query;

  if (!cabinet_id) {
    return res.status(400).json({ error: 'cabinet_id requis.' });
  }

  try {
    const result = await pool.query(
      'SELECT data FROM settings WHERE cabinet_id = $1 AND type = $2',
      [cabinet_id, type]
    );

    if (result.rows.length === 0) {
      return res.json({ data: null });
    }

    res.json({ data: result.rows[0].data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Sauvegarder un paramètre (upsert)
router.put('/:type', async (req, res) => {
  const { type } = req.params;
  const { cabinet_id, data } = req.body;

  if (!cabinet_id) {
    return res.status(400).json({ error: 'cabinet_id requis.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO settings (cabinet_id, type, data, updated_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (cabinet_id, type)
       DO UPDATE SET data = $3, updated_at = NOW()
       RETURNING *`,
      [cabinet_id, type, JSON.stringify(data)]
    );

    res.json({ data: result.rows[0].data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
