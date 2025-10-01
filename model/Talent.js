const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Talent = sequelize.define('Talent', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    message: {
        type: DataTypes.TEXT,

    },
     address: {
        type: DataTypes.TEXT,
   
    },
    category: {
        type: DataTypes.STRING(50),
 
    },
    resume: {
        type: DataTypes.TEXT, // Store file path or filename
        allowNull: true
    },
    phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true
    }
},
{
    tableName: 'talents', // Optional: custom table name
    timestamps: true,     // Adds createdAt and updatedAt
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Talent;