const mongoose = require('mongoose');

const enseignantSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // Référence à la classe unique
  classeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classe', unique: true }
});

module.exports = mongoose.model('Enseignant', enseignantSchema);

