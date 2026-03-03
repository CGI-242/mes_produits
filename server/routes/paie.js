const express = require('express');
const pool = require('../db');

const router = express.Router();

// ============ CONFIG PAIE ============

// Lire la config paie d'un cabinet
router.get('/config', async (req, res) => {
  const { cabinet_id } = req.query;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      'SELECT * FROM paie_config WHERE cabinet_id = $1',
      [cabinet_id]
    );
    res.json({ config: result.rows[0] || null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Sauvegarder la config paie (UPSERT)
router.put('/config', async (req, res) => {
  const { cabinet_id, pays, devise, mois, annee, step, mode } = req.body;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      `INSERT INTO paie_config (cabinet_id, pays, devise, mois, annee, step, mode, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       ON CONFLICT (cabinet_id) DO UPDATE SET
         pays = COALESCE($2, paie_config.pays),
         devise = COALESCE($3, paie_config.devise),
         mois = COALESCE($4, paie_config.mois),
         annee = COALESCE($5, paie_config.annee),
         step = COALESCE($6, paie_config.step),
         mode = COALESCE($7, paie_config.mode),
         updated_at = NOW()
       RETURNING *`,
      [cabinet_id, pays, devise, mois, annee, step, mode]
    );
    res.json({ config: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ============ ETABLISSEMENTS ============

// Lister les établissements d'un cabinet
router.get('/etablissements', async (req, res) => {
  const { cabinet_id } = req.query;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      'SELECT * FROM etablissements WHERE cabinet_id = $1 ORDER BY created_at ASC',
      [cabinet_id]
    );
    res.json({ etablissements: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Créer un établissement
router.post('/etablissements', async (req, res) => {
  const { cabinet_id, raison_sociale, siret, pays, data } = req.body;
  if (!cabinet_id || !raison_sociale) {
    return res.status(400).json({ error: 'cabinet_id et raison_sociale requis.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO etablissements (cabinet_id, raison_sociale, siret, pays, data)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [cabinet_id, raison_sociale, siret || null, pays || 'france', JSON.stringify(data || {})]
    );
    res.status(201).json({ etablissement: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Modifier un établissement
router.put('/etablissements/:id', async (req, res) => {
  const { id } = req.params;
  const { raison_sociale, siret, pays, data } = req.body;

  try {
    const result = await pool.query(
      `UPDATE etablissements SET
        raison_sociale = COALESCE($1, raison_sociale),
        siret = COALESCE($2, siret),
        pays = COALESCE($3, pays),
        data = COALESCE($4, data)
      WHERE id = $5 RETURNING *`,
      [raison_sociale, siret, pays, data ? JSON.stringify(data) : null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Établissement non trouvé.' });
    res.json({ etablissement: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer un établissement
router.delete('/etablissements/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM etablissements WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Établissement non trouvé.' });
    res.json({ message: 'Établissement supprimé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ============ SALARIES ============

// Lister les salariés d'un cabinet
router.get('/salaries', async (req, res) => {
  const { cabinet_id } = req.query;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      'SELECT * FROM salaries WHERE cabinet_id = $1 ORDER BY created_at ASC',
      [cabinet_id]
    );
    res.json({ salaries: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Créer un salarié
router.post('/salaries', async (req, res) => {
  const { cabinet_id, etablissement_id, data } = req.body;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      `INSERT INTO salaries (cabinet_id, etablissement_id, data)
       VALUES ($1, $2, $3) RETURNING *`,
      [cabinet_id, etablissement_id || null, JSON.stringify(data || {})]
    );
    res.status(201).json({ salarie: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Modifier un salarié
router.put('/salaries/:id', async (req, res) => {
  const { id } = req.params;
  const { etablissement_id, data } = req.body;

  try {
    const result = await pool.query(
      `UPDATE salaries SET
        etablissement_id = COALESCE($1, etablissement_id),
        data = COALESCE($2, data)
      WHERE id = $3 RETURNING *`,
      [etablissement_id, data ? JSON.stringify(data) : null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Salarié non trouvé.' });
    res.json({ salarie: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer un salarié
router.delete('/salaries/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM salaries WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Salarié non trouvé.' });
    res.json({ message: 'Salarié supprimé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
