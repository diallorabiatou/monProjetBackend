const mongoose = require('mongoose');

const CoursSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String },
  enseignantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Enseignant' },
  classeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classe' }
}, { timestamps: true });

module.exports = mongoose.model('Cours', CoursSchema);
