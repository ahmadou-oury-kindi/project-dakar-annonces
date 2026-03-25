// db/sequelize.js
// Point de connexion unique à la base de données SQLite

const { Sequelize } = require('sequelize');
const path = require('path');

// Créer l'instance Sequelize pointant vers le fichier SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'), // chemin absolu du fichier
  logging: false // mettre à true pour voir les requêtes SQL générées
});

module.exports = sequelize;