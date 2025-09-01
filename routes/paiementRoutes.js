// routes/paiementRoutes.js
const express = require('express');
const router = express.Router();
const paiementController = require('../controllers/paiementController');

// ✅ Ajouter un paiement
router.post('/', paiementController.ajouterPaiement);

// ✅ Récupérer tous les paiements
router.get('/', paiementController.getPaiements);

// ✅ Récupérer un paiement par ID
router.get('/:id', paiementController.getPaiementById);

// ✅ Modifier un paiement
router.put('/:id', paiementController.updatePaiement);

// ✅ Supprimer un paiement
router.delete('/:id', paiementController.deletePaiement);

module.exports = router;

