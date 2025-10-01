const sequelize = require('../config/db');
const Service = require('./Service');
const Contact = require('./Contact');
const CSR = require('./CSR');
const Talent = require('./Talent');


// Initialize models
const models = {
  Service,
  Contact,
  CSR,
  Talent
};

// Associations can be defined here if needed in the future

module.exports = {
  sequelize,
  ...models
};