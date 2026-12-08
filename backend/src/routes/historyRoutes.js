
const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { getHistory, clearHistory } = require('../controllers/historyController');

const router = express.Router();

router.use(requireAuth);

router.get('/', getHistory);
router.delete('/', clearHistory); // <--- COLOCA ESTA LINHA AQUI

module.exports = router;