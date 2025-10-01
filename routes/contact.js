const express = require('express');
const { createContact } = require('../controller/contactController');
const router = express.Router();


// router.get('/', getAllContacts);
router.post('/create', createContact);
// router.put('/:id/status', updateContactStatus);
// router.delete('/:id', deleteContact);

module.exports = router;