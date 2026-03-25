// index.js

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routeurs
const annoncesRouter = require('./routes/annonces');
const categoriesRouter = require('./routes/categories');
app.use('/api/annonces', annoncesRouter);
app.use('/api/categories', categoriesRouter);

// Route d'accueil
app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenue sur DakarAnnonces !',
    version: '2.0.0', // version incrémentée : on a une vraie BDD !
    persistance: 'SQLite',
    routes: [
      'GET /api/annonces',
      'GET /api/annonces/:id',
      'POST /api/annonces',
      'PUT /api/annonces/:id',
      'DELETE /api/annonces/:id',
      'GET /api/categories'
    ]
  });
});

// Démarrage : synchroniser la base PUIS écouter
const sequelize = require('./db/sequelize');
require('./models/Annonce'); // charger le modèle pour que sync() le connaisse

sequelize.sync()
  .then(() => {
    console.log('Base de données SQLite synchronisée.');
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Erreur de synchronisation SQLite :', err.message);
    process.exit(1);
  });
