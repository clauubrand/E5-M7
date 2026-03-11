const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const producto = sequelize.define('producto', {
    
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },

    precio: {
        type: DataTypes.FLOAT,
        allowNull: false
    }

});

module.exports = producto;