const { Sequelize, DataTypes } = require('sequelize');
const db = require('../db/connection');

const Comentario = db.define('comentario', {
    bookId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'livros',
            key: 'id'
        }
    },
    
    userId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    
    userName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    
    text: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    
    rating: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            min: 0,
            max: 5
        }
    }
}, {
    timestamps: true, // Adiciona createdAt e updatedAt automaticamente
    tableName: 'comentarios'
});

module.exports = Comentario;
