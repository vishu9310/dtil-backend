const express = require('express');
const { createCSR } = require('../controller/csrController');
const router = express.Router();

// router.get('/', getAllCSR);
// router.get('/:id', getCSRById);
router.post('/talent', createCSR);
// router.put('/:id', updateCSR);
// router.delete('/:id', deleteCSR);

module.exports = router;