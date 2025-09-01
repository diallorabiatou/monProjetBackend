const Eleve = require("../models/Eleve");
const generateMatricule = require("../utils/generateMatricule"); // importer la fonction

// Inscription d’un nouvel élève
exports.inscrireEleve = async (req, res) => {
  try {
    const { nom, prenom, dateNaissance, classeId, anneeScolaire, parentId } = req.body;

    // Génération auto du matricule
    let matricule;
    let existe;

    // On s'assure que le matricule est unique
    do {
      matricule = generateMatricule();
      existe = await Eleve.findOne({ matricule });
    } while (existe);

    const eleve = new Eleve({
      nom,
      prenom,
      dateNaissance,
      matricule,
      classeId,
      parentId, // lié au parent
      anneeScolaire,
      statut: "inscrit"
    });

    await eleve.save();
    res.status(201).json(eleve);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Réinscription d’un élève existant
exports.reinscrireEleve = async (req, res) => {
  try {
    const { id } = req.params; 
    const { classeId, anneeScolaire } = req.body;

    const eleve = await Eleve.findById(id);
    if (!eleve) return res.status(404).json({ message: "Élève non trouvé" });

    eleve.classeId = classeId;
    eleve.anneeScolaire = anneeScolaire;
    eleve.statut = "reinscrit";

    await eleve.save();
    res.json(eleve);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Supprimer un élève
exports.supprimerEleve = async (req, res) => {
  try {
    const { id } = req.params;
    const eleve = await Eleve.findByIdAndDelete(id);
    if (!eleve) return res.status(404).json({ message: "Élève non trouvé" });

    res.json({ message: "Élève supprimé avec succès !" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Liste des élèves
exports.getEleves = async (req, res) => {
  try {
    const eleves = await Eleve.find().populate("classeId", "nom").populate("parentId", "nom prenom");
    res.json(eleves);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Détail d’un élève
exports.getEleveById = async (req, res) => {
  try {
    const eleve = await Eleve.findById(req.params.id).populate("classeId", "nom").populate("parentId", "nom prenom");
    if (!eleve) return res.status(404).json({ message: "Élève non trouvé" });
    res.json(eleve);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
