const { Pool } = require('pg');

const pool = new Pool({
  database: 'mes_produits_db',
  host: 'localhost',
  port: 5432,
});

module.exports = pool;
