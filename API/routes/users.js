const express = require('express');
const router = express.Router();
const db = require('../db');

// GET: listar usuários
router.get('/', (req, res) => {
  db.query('SELECT * FROM usuarios', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// POST: adicionar usuário
router.post('/', (req, res) => {
  const { nome, email } = req.body;
  db.query(
    'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
    [nome, email],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, nome, email });
    }
  );
});

module.exports = router;
