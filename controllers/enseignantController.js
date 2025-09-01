const Enseignant = require('../models/Enseignant');
const Classe = require('../models/Classe');
const bcrypt = require('bcryptjs');

// ➡️ Créer un enseignant
exports.createEnseignant = async (req, res) => {
  try {
    const { nom, email, password } = req.body;

    // Vérifier si email existe déjà
    const existing = await Enseignant.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email déjà utilisé" });

    // Hasher mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    const enseignant = new Enseignant({
      nom,
      email,
      password: hashedPassword
    });

    await enseignant.save();
    res.status(201).json(enseignant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➡️ Récupérer tous les enseignants
exports.getEnseignants = async (req, res) => {
  try {
    const enseignants = await Enseignant.find().populate('classeId', 'nom matieres');
    res.json(enseignants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➡️ Récupérer un enseignant par ID
exports.getEnseignantById = async (req, res) => {
  try {
    const enseignant = await Enseignant.findById(req.params.id).populate('classeId', 'nom matieres');
    if (!enseignant) return res.status(404).json({ message: "Enseignant non trouvé" });
    res.json(enseignant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
