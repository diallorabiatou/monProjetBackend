const mongoose = require("mongoose");

const eleveSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  dateNaissance: { type: Date, required: true },
  matricule: { type: String, unique: true, required: true },
  
  // Référence vers la classe
  classeId: { type: mongoose.Schema.Types.ObjectId, ref: "Classe", required: true },

  // Référence vers le parent
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: "Parent", required: true },

  anneeScolaire: { type: String, required: true }, // exemple: "2024-2025"
  statut: { 
    type: String, 
    enum: ["inscrit", "reinscrit", "ancien"], 
    default: "inscrit" 
  }
});

module.exports = mongoose.model("Eleve", eleveSchema);
