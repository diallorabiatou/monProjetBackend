const mongoose = require('mongoose');

const classeSchema = new mongoose.Schema({
  nom: { type: String, required: true, unique: true },
  // Un enseignant unique pour la classe
  enseignantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Enseignant' },
  // Liste des matières de la classe
  matieres: [{ type: String, required: true }]
});

module.exports = mongoose.model('Classe', classeSchema);
