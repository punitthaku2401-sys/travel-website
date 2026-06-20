const Contact = require('../models/Contact');

const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required' });
    }

    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ message: 'Contact request submitted', contact });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitContact };
