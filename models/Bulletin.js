const mongoose = require("mongoose");

const bulletinSchema = new mongoose.Schema({
  eleveId: { type: mongoose.Schema.Types.ObjectId, ref: "Eleve", required: true },
  trimestre: { type: String, enum: ["T1", "T2", "T3"], required: true },
  anneeScolaire: { type: String, required: true }, // ex: "2024-2025"
  matieres: [
    {
      nom: { type: String, required: true },
      note: { type: Number, required: true }
    }
  ],
  moyenne: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model("Bulletin", bulletinSchema);
