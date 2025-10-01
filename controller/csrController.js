const { CSR } = require("../model");


const createCSR = async (req, res) => {
  try {
    const csr = await CSR.create(req.body);
    res.status(201).json(csr);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  createCSR,
};