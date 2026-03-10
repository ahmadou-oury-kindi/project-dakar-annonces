// Importons express
const express = require('express');
// créons une instance d'express
const app = express();
// définissons le port d'écoute
const PORT = 3000;
// données fictifs en mémoire
const annonces = [
    {
        id: 1,
        title: 'iphone 13 Pro - Tres bon état',
        description: 'Vends mon iphone 13 Pro, acheté il y a 6 mois, en parfait état.',
        prix: 800000,
        categorie: 'Téléphones',
        vendeur: 'Alioune',
        ville: 'Dakar'
    },
    {
        id: 2,
        title: 'Appartement à louer - Plateau',
        description: 'Appartement de 3 pièces à louer au Plateau, proche de toutes commodités.',
        prix: 150000,
        categorie: 'Appartements',
        vendeur: 'malick',
        ville: 'Dakar'    
    },
    {
        id: 3,
        title: 'Moto Yamaha - Tres bon état',
        description: 'Vends ma moto Yamaha, acheté il y a 3 mois, en parfait état.',
        prix: 300000,
        categorie: 'Motos',
        vendeur: 'moussa',
        ville: 'Dakar'
    },
    {
        id: 4,
        title: 'Cours de maths niveau L2 UCAD',
        description: 'Donne des cours particuliers de mathématiques pour étudiants L2.',
        prix: 50000,
        categorie: 'Cours',
        vendeur: 'Awa',
        ville: 'Dakar'
    },
    {
        id: 5,
        title: 'Ordinateur portable HP',
        description: 'HP 14 pouces en bon état, 8 Go RAM, idéal pour les études.',
        prix: 120000,
        categorie: 'Informatique',
        vendeur: 'Ousmane',
        ville: 'Dakar'
    },
    {
        id: 6,
        title: 'Bureau étudiant en bois',
        description: 'Petit bureau en bois pour chambre étudiante, très propre.',
        prix: 25000,
        categorie: 'Meubles',
        vendeur: 'Fatou',
        ville: 'Dakar'
    }
];

// Route d'accueil
app.get('/', (req, res) => {
    res.json({
        message: 'Bienvenue sur Dakar Annonces',
        date_heure: new Date().toLocaleString('fr-FR'),
        total_annonces: annonces.length,
        routes_disponibles: [
            'GET /api/info',
            'GET /api/annonces',
            'GET /api/stats'
        ]
    });
});

// Route d'information
app.get('/api/info', (req, res) => {
    res.json({
        nom: 'Dakar Annonces',
        version: '1.0.0',
        description: 'API de petites annonces pour le campus UCAD',
        auteur: 'kindi',
        total_annonces: annonces.length
    });
});

// Route pour récupérer toutes les annonces
app.get('/api/annonces', (req, res) => {
    res.json({
        total: annonces.length,
        annonces: annonces
    });
});

//Exercice 1
// Route de statistiques : compte le nombre d'annonces par catégorie
app.get('/api/stats', (req, res) => {
    const stats = {};
    annonces.forEach(a => {
        stats[a.categorie] = (stats[a.categorie] || 0) + 1;
    });
    res.json({
        total: annonces.length,
        par_categorie: stats
    });
});

// Démarrons le serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port http://localhost:${PORT}`);
    console.log('Appuyez sur Ctrl+C pour arrêter le serveur');
});