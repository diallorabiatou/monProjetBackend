// controllers/paiementController.js
const Paiement = require('../models/Paiement');
const Eleve = require('../models/Eleve');
const Parent = require('../models/Parent');
const { genererRecu } = require('../services/recuService');
const fs = require('fs');

// ✅ Ajouter un paiement et générer le reçu PDF (sans envoi email)
exports.ajouterPaiement = async (req, res) => {
  try {
    const { parentId, eleveId, montant, mode } = req.body;

    // Vérification élève
    const eleve = await Eleve.findById(eleveId).populate('classeId');
    if (!eleve) return res.status(404).json({ message: "Élève non trouvé" });

    // Vérification parent
    const parent = await Parent.findById(parentId);
    if (!parent) return res.status(404).json({ message: "Parent non trouvé" });

    // Création du paiement
    const paiement = new Paiement({
      parentId,
      eleveId,
      classeId: eleve.classeId,
      montant,
      mode
    });
    await paiement.save();

    // Préparer les infos pour le reçu
    const paiementInfo = {
      ...paiement._doc,
      eleve,
      parent,
      classe: eleve.classeId
    };

    // Générer le reçu en PDF
    const fichierRecu = await genererRecu(paiementInfo);

    // ✅ On ne fait plus l'envoi email
    // On renvoie simplement le chemin du PDF
    res.status(201).json({
      message: "Paiement enregistré avec succès. Reçu généré ✅",
      paiement,
      recu: fichierRecu
    });

    // Optionnel : supprimer le fichier après usage si nécessaire
    // fs.unlinkSync(fichierRecu);

  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// ✅ Récupérer tous les paiements
exports.getPaiements = async (req, res) => {
  try {
    const paiements = await Paiement.find()
      .populate('eleveId', 'nom prenom')
      .populate('parentId', 'nom email')
      .populate('classeId', 'nom');

    res.json(paiements);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// ✅ Récupérer un paiement par ID
exports.getPaiementById = async (req, res) => {
  try {
    const paiement = await Paiement.findById(req.params.id)
      .populate('eleveId', 'nom prenom')
      .populate('parentId', 'nom email')
      .populate('classeId', 'nom');

    if (!paiement) return res.status(404).json({ message: "Paiement non trouvé" });

    res.json(paiement);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// Modifier un paiement
exports.updatePaiement = async (req, res) => {
  try {
    const paiement = await Paiement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!paiement) return res.status(404).json({ message: "Paiement non trouvé" });

    res.json({ message: "Paiement mis à jour avec succès", paiement });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// Supprimer un paiement
exports.deletePaiement = async (req, res) => {
  try {
    const paiement = await Paiement.findByIdAndDelete(req.params.id);

    if (!paiement) return res.status(404).json({ message: "Paiement non trouvé" });

    res.json({ message: "Paiement supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};
