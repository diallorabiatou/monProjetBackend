const mongoose = require('mongoose');

const paiementSchema = new mongoose.Schema({
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Parent', required: true },
  eleveId: { type: mongoose.Schema.Types.ObjectId, ref: 'Eleve', required: true },
  classeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classe', required: true },
  montant: { type: Number, required: true },
  mode: { type: String, enum: ['especes', 'orange_money', 'mobile_money'], required: true },
  statut: { type: String, enum: ['en_attente', 'valide', 'echoue'], default: 'valide' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Paiement', paiementSchema);
