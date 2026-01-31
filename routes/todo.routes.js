const express = require('express');
const router = express.Router();

// Temporary test route
router.get('/', (req, res) => {
  res.send('Todos route works!');
});

module.exports = router;
