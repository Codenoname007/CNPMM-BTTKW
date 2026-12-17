const express = require('express');
const centerInfo = require('../data/centerData');

const router = express.Router();

// Chức năng 2: Lấy thông tin trung tâm - GET /api/center
router.get('/', (req, res) => {
  return res.status(200).json({
    success: true,
    data: centerInfo,
  });
});

module.exports = router;
