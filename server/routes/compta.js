const express = require('express');
const pool = require('../db');

const router = express.Router();

// ============ DOCUMENTS ============

// Lister les documents d'un cabinet
router.get('/documents', async (req, res) => {
  const { cabinet_id, type } = req.query;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    let query = 'SELECT * FROM compta_documents WHERE cabinet_id = $1';
    const params = [cabinet_id];
    if (type) {
      query += ' AND type = $2';
      params.push(type);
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
router.post('/documents', async (req, res) => {
  const { cabinet_id, type, numero, data } = req.body;
  if (!cabinet_id || !type) return res.status(400).json({ error: 'cabinet_id et type requis.' });

  try {
    const result = await pool.query(
      `INSERT INTO compta_documents (cabinet_id, type, numero, data)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [cabinet_id, type, numero || null, JSON.stringify(data || {})]
    );
    res.status(201).json({ document: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Modifier un document
router.put('/documents/:id', async (req, res) => {
  const { id } = req.params;
  const { type, numero, data } = req.body;

  try {
    const result = await pool.query(
      `UPDATE compta_documents SET
        type = COALESCE($1, type),
        numero = COALESCE($2, numero),
        data = COALESCE($3, data),
        updated_at = NOW()
      WHERE id = $4 RETURNING *`,
      [type, numero, data ? JSON.stringify(data) : null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Document non trouvé.' });
    res.json({ document: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer un document
router.delete('/documents/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM compta_documents WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Document non trouvé.' });
    res.json({ message: 'Document supprimé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ============ TIERS ============

// Lister les tiers d'un cabinet
router.get('/tiers', async (req, res) => {
  const { cabinet_id, type } = req.query;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    let query = 'SELECT * FROM compta_tiers WHERE cabinet_id = $1';
    const params = [cabinet_id];
    if (type) {
      query += ' AND type = $2';
      params.push(type);
    }
    query += ' ORDER BY raison_sociale ASC';
    const result = await pool.query(query, params);
    res.json({ tiers: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Créer un tiers
router.post('/tiers', async (req, res) => {
  const { cabinet_id, type, code_tiers, raison_sociale, data } = req.body;
  if (!cabinet_id || !type) return res.status(400).json({ error: 'cabinet_id et type requis.' });

  try {
    const result = await pool.query(
      `INSERT INTO compta_tiers (cabinet_id, type, code_tiers, raison_sociale, data)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [cabinet_id, type, code_tiers || null, raison_sociale || null, JSON.stringify(data || {})]
    );
    res.status(201).json({ tiers: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Modifier un tiers
router.put('/tiers/:id', async (req, res) => {
  const { id } = req.params;
  const { type, code_tiers, raison_sociale, data } = req.body;

  try {
    const result = await pool.query(
      `UPDATE compta_tiers SET
        type = COALESCE($1, type),
        code_tiers = COALESCE($2, code_tiers),
        raison_sociale = COALESCE($3, raison_sociale),
        data = COALESCE($4, data),
        updated_at = NOW()
      WHERE id = $5 RETURNING *`,
      [type, code_tiers, raison_sociale, data ? JSON.stringify(data) : null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Tiers non trouvé.' });
    res.json({ tiers: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer un tiers
router.delete('/tiers/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM compta_tiers WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Tiers non trouvé.' });
    res.json({ message: 'Tiers supprimé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ============ ECRITURES ============

// Lister les écritures d'un cabinet
router.get('/ecritures', async (req, res) => {
  const { cabinet_id } = req.query;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      'SELECT * FROM compta_ecritures WHERE cabinet_id = $1 ORDER BY date DESC, created_at DESC',
      [cabinet_id]
    );
    res.json({ ecritures: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Créer une écriture
router.post('/ecritures', async (req, res) => {
  const { cabinet_id, journal, date, libelle, data } = req.body;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      `INSERT INTO compta_ecritures (cabinet_id, journal, date, libelle, data)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [cabinet_id, journal || null, date || null, libelle || null, JSON.stringify(data || {})]
    );
    res.status(201).json({ ecriture: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Modifier une écriture
router.put('/ecritures/:id', async (req, res) => {
  const { id } = req.params;
  const { journal, date, libelle, data } = req.body;

  try {
    const result = await pool.query(
      `UPDATE compta_ecritures SET
        journal = COALESCE($1, journal),
        date = COALESCE($2, date),
        libelle = COALESCE($3, libelle),
        data = COALESCE($4, data)
      WHERE id = $5 RETURNING *`,
      [journal, date, libelle, data ? JSON.stringify(data) : null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Écriture non trouvée.' });
    res.json({ ecriture: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer une écriture
router.delete('/ecritures/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM compta_ecritures WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Écriture non trouvée.' });
    res.json({ message: 'Écriture supprimée.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ============ BANQUES ============

// Lister les banques/caisses d'un cabinet
router.get('/banques', async (req, res) => {
  const { cabinet_id } = req.query;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      'SELECT * FROM compta_banques WHERE cabinet_id = $1 ORDER BY intitule ASC',
      [cabinet_id]
    );
    res.json({ banques: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Créer une banque/caisse
router.post('/banques', async (req, res) => {
  const { cabinet_id, type, intitule, data } = req.body;
  if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id requis.' });

  try {
    const result = await pool.query(
      `INSERT INTO compta_banques (cabinet_id, type, intitule, data)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [cabinet_id, type || 'bancaire', intitule || null, JSON.stringify(data || {})]
    );
    res.status(201).json({ banque: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Modifier une banque/caisse
router.put('/banques/:id', async (req, res) => {
  const { id } = req.params;
  const { type, intitule, data } = req.body;

  try {
    const result = await pool.query(
      `UPDATE compta_banques SET
        type = COALESCE($1, type),
        intitule = COALESCE($2, intitule),
        data = COALESCE($3, data),
        updated_at = NOW()
      WHERE id = $4 RETURNING *`,
      [type, intitule, data ? JSON.stringify(data) : null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Banque/Caisse non trouvée.' });
    res.json({ banque: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Supprimer une banque/caisse
router.delete('/banques/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM compta_banques WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Banque/Caisse non trouvée.' });
    res.json({ message: 'Banque/Caisse supprimée.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
