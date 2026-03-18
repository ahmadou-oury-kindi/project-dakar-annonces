// routes/annonces.js
const express = require('express');
const router = express.Router();
const annonces = require('../data/annonces');

// GET /annonces - liste les annonces avec filtres
router.get('/', (req, res) => {
  const { categorie, ville, q, prixMax } = req.query;
  let resultats = [...annonces];

  if (categorie) {
    const categorieLower = categorie.toLowerCase();
    resultats = resultats.filter(a => a.categorie.toLowerCase() === categorieLower);
  }

  if (ville) {
    const villeLower = ville.toLowerCase();
    resultats = resultats.filter(a => a.ville.toLowerCase() === villeLower);
  }

  if (q) {
    const motCle = q.toLowerCase();
    resultats = resultats.filter(
      a =>
        a.titre.toLowerCase().includes(motCle) ||
        a.description.toLowerCase().includes(motCle)
    );
  }

  if (prixMax) {
    resultats = resultats.filter(a => a.prix <= parseInt(prixMax, 10));
  }

  res.json({ total: resultats.length, annonces: resultats });
});

// GET /annonces/:id - détail d'une annonce
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const annonce = annonces.find(a => a.id === id);

  if (!annonce) {
    return res.status(404).json({
      erreur: 'Annonce non trouvée',
      message: `Aucune annonce avec l\'identifiant ${id}`
    });
  }

  res.json(annonce);
});

// POST /annonces - créer une annonce
router.post('/', (req, res) => {
  const { titre, description, prix, categorie, vendeur, ville } = req.body;

  if (!titre || !prix || !categorie || !vendeur || !ville) {
    return res.status(400).json({
      erreur: 'Champs manquants',
      message: 'titre, prix, categorie, vendeur et ville sont obligatoires'
    });
  }

  const nouvelId = annonces.length > 0 ? Math.max(...annonces.map(a => a.id)) + 1 : 1;

  const nouvelleAnnonce = {
    id: nouvelId,
    titre: titre.trim(),
    description: description ? description.trim() : '',
    prix: parseFloat(prix),
    categorie: categorie.trim(),
    vendeur: vendeur.trim(),
    ville: ville.trim(),
    date: new Date().toISOString().slice(0, 10)
  };

  annonces.push(nouvelleAnnonce);

  res.status(201).json(nouvelleAnnonce);
});

// PUT /annonces/:id - modifier une annonce
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = annonces.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({
      erreur: 'Annonce non trouvée',
      message: `Impossible de modifier : aucune annonce avec l\'identifiant ${id}`
    });
  }

  const { titre, description, prix, categorie, vendeur, ville } = req.body;

  if (!titre || !prix || !categorie || !vendeur || !ville) {
    return res.status(400).json({
      erreur: 'Champs manquants',
      message: 'titre, prix, categorie, vendeur et ville sont obligatoires'
    });
  }

  annonces[index] = {
    id: id,
    titre: titre.trim(),
    description: description ? description.trim() : '',
    prix: parseFloat(prix),
    categorie: categorie.trim(),
    vendeur: vendeur.trim(),
    ville: ville.trim(),
    date: annonces[index].date
  };

  res.json(annonces[index]);
});


// DELETE /annonces/:id - supprimer une annonce
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = annonces.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({
      erreur: 'Annonce non trouvée',
      message: `Impossible de supprimer : aucune annonce avec l\'identifiant ${id}`
    });
  }

  const annonceSupprimee = annonces.splice(index, 1)[0];

  res.json({
    message: 'Annonce supprimée avec succès',
    annonce: annonceSupprimee
  });
});

module.exports = router;
