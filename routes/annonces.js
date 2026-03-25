// routes/annonces.js -- version Lab 4 (Sequelize)

const express = require('express');
const router = express.Router();
const Annonce = require('../models/Annonce');
const { Op } = require('sequelize');

// GET / : liste avec filtres optionnels
router.get('/', async (req, res) => {
  try {
    const { categorie, ville, q, prixMax } = req.query;

    // Construire l'objet where dynamiquement
    const where = {};
    if (categorie) where.categorie = categorie;
    if (ville) where.ville = ville;
    if (prixMax) where.prix = { [Op.lte]: parseFloat(prixMax) };

    if (q) {
      where[Op.or] = [
        { titre: { [Op.like]: `%${q}%` } },
        { description: { [Op.like]: `%${q}%` } }
      ];
    }

    const annonces = await Annonce.findAll({ where });

    res.json({
      total: annonces.length,
      annonces
    });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

// GET /:id : une annonce par ID
router.get('/:id', async (req, res) => {
  try {
    const annonce = await Annonce.findByPk(req.params.id);

    if (!annonce) {
      return res.status(404).json({
        erreur: 'Annonce non trouvée',
        message: `Aucune annonce avec l’identifiant ${req.params.id}`
      });
    }

    res.json(annonce);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

// POST / : créer une annonce
router.post('/', async (req, res) => {
  try {
    const { titre, description, prix, categorie, vendeur, ville } = req.body;

    if (!titre || !prix || !categorie || !vendeur || !ville) {
      return res.status(400).json({
        erreur: 'Champs manquants',
        message: 'titre, prix, categorie, vendeur et ville sont obligatoires'
      });
    }

    const nouvelleAnnonce = await Annonce.create({
      titre,
      description,
      prix: parseFloat(prix),
      categorie,
      vendeur,
      ville
    });

    res.status(201).json(nouvelleAnnonce);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

// PUT /:id : modifier une annonce
router.put('/:id', async (req, res) => {
  try {
    const annonce = await Annonce.findByPk(req.params.id);

    if (!annonce) {
      return res.status(404).json({
        erreur: 'Annonce non trouvée',
        message: `Impossible de modifier : aucune annonce avec l’identifiant ${req.params.id}`
      });
    }

    const { titre, description, prix, categorie, vendeur, ville } = req.body;

    if (!titre || !prix || !categorie || !vendeur || !ville) {
      return res.status(400).json({
        erreur: 'Champs manquants',
        message: 'titre, prix, categorie, vendeur et ville sont obligatoires'
      });
    }

    await annonce.update({
      titre,
      description,
      prix: parseFloat(prix),
      categorie,
      vendeur,
      ville
    });

    res.json(annonce);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

// DELETE /:id : supprimer une annonce
router.delete('/:id', async (req, res) => {
  try {
    const annonce = await Annonce.findByPk(req.params.id);

    if (!annonce) {
      return res.status(404).json({
        erreur: 'Annonce non trouvée',
        message: `Impossible de supprimer : aucune annonce avec l’identifiant ${req.params.id}`
      });
    }

    await annonce.destroy();

    res.json({
      message: 'Annonce supprimée avec succès',
      annonce
    });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;
