const mongoose = require("mongoose");

const emploiSchema = new mongoose.Schema({
  classeId: { type: mongoose.Schema.Types.ObjectId, ref: "Classe", required: true },
  jour: { type: String, enum: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"], required: true },
  seances: [
    {
      heureDebut: { type: String, required: true }, // ex: "08:00"
      heureFin: { type: String, required: true },   // ex: "09:00"
      matiere: { type: String, required: true },
      enseignantId: { type: mongoose.Schema.Types.ObjectId, ref: "Enseignant", required: true }
    }
  ]
});

module.exports = mongoose.model("EmploiDuTemps", emploiSchema);
