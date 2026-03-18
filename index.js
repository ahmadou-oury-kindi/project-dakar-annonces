// index.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware pour lire le coprs JSON des requêtes
app.use(express.json());

const annoncesRouter = require('./routes/annonces');
const categoriesRouter = require('./routes/categories');

app.use('/api/annonces', annoncesRouter);
app.use('/api/categories', categoriesRouter);

app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenue sur DakarAnnonces !',
    version: '1.0.0',
    routes: [
      'GET /api/annonces',
      'GET /api/annonces?categorie=&ville=&q=&prixMax=',
      'GET /api/annonces/:id',
      'GET /api/categories',
    ],
  });
});

app.listen(PORT, () => {
  console.log(`Serveur d�marr� sur http://localhost:${PORT}`);
  console.log('Appuyez sur Ctrl +C pour arr�ter le serveur');
});
