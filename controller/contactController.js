const Contact = require("../model/Contact");

// Get all contact messages
const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new contact message
const createContact = async (req, res) => {
  try {


    // Optional: Validate required fields
    const { name, email, phone, country } = req.body;
    if (!name || !email || !phone || !country) {
 
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const contact = await Contact.create(req.body);


    res.status(201).json(contact);
  } catch (error) {

    res.status(500).json({ error: 'Server error: ' + error.message });
  }
};


// Update contact status
const updateContactStatus = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact message not found' });
    }
    await contact.update({ status: req.body.status });
    res.json(contact);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete contact message
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact message not found' });
    }
    await contact.destroy();
    res.json({ message: 'Contact message deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllContacts,
  createContact,
  updateContactStatus,
  deleteContact
};