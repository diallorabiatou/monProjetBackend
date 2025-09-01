const Classe = require("../models/Classe");
const Enseignant = require("../models/Enseignant");

// ➤ Créer une classe (sans ou avec enseignant)
exports.createClasse = async (req, res) => {
  try {
    const { nom, matieres, enseignantId } = req.body;

    // Vérifier si la classe existe déjà
    const classeExistante = await Classe.findOne({ nom });
    if (classeExistante) {
      return res.status(400).json({ message: "Cette classe existe déjà !" });
    }

    const nouvelleClasse = new Classe({
      nom,
      matieres,
      enseignantId: enseignantId || null
    });

    await nouvelleClasse.save();
    res.status(201).json(nouvelleClasse);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ Mettre à jour une classe (ajouter ou changer l’enseignant)
exports.updateClasse = async (req, res) => {
  try {
    const { id } = req.params;
    const { enseignantId, matieres } = req.body;

    const classe = await Classe.findById(id);
    if (!classe) {
      return res.status(404).json({ message: "Classe non trouvée !" });
    }

    if (enseignantId) {
      const enseignantExiste = await Enseignant.findById(enseignantId);
      if (!enseignantExiste) {
        return res.status(400).json({ message: "Enseignant non trouvé !" });
      }
      classe.enseignantId = enseignantId;
    }

    if (matieres) {
      classe.matieres = matieres;
    }

    await classe.save();
    res.json(classe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ Obtenir toutes les classes
exports.getClasses = async (req, res) => {
  try {
    const classes = await Classe.find().populate("enseignantId", "nom prenom");
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ Obtenir une seule classe par ID
exports.getClasseById = async (req, res) => {
  try {
    const classe = await Classe.findById(req.params.id).populate("enseignantId", "nom prenom");
    if (!classe) {
      return res.status(404).json({ message: "Classe non trouvée !" });
    }
    res.json(classe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
