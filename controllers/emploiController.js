const EmploiDuTemps = require("../models/EmploiDuTemps");
const Classe = require("../models/Classe");

// ➕ Ajouter un emploi pour un jour
exports.createEmploi = async (req, res) => {
  try {
    const { classeId, jour, seances } = req.body;

    const classe = await Classe.findById(classeId);
    if (!classe) return res.status(404).json({ message: "Classe introuvable" });

    const emploi = new EmploiDuTemps({ classeId, jour, seances });
    await emploi.save();

    res.status(201).json({ message: "Emploi ajouté", emploi });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// 📌 Obtenir toutes les séances regroupées par jour (structuré)
exports.getEmploiParClasse = async (req, res) => {
  try {
    const { classeId } = req.params;
    const classe = await Classe.findById(classeId).populate("enseignantId", "nom prenom");
    if (!classe) return res.status(404).json({ message: "Classe introuvable" });

    const emplois = await EmploiDuTemps.find({ classeId }).sort({ jour: 1, "seances.heureDebut": 1 });

    const emploiStructuré = {
      Lundi: [], Mardi: [], Mercredi: [], Jeudi: [], Vendredi: []
    };

    emplois.forEach(e => {
      e.seances.forEach(seance => {
        emploiStructuré[e.jour].push({
          heureDebut: seance.heureDebut,
          heureFin: seance.heureFin,
          matiere: seance.matiere,
          enseignant: classe.enseignantId ? `${classe.enseignantId.nom} ${classe.enseignantId.prenom}` : "Non assigné"
        });
      });
    });

    res.json(emploiStructuré);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// ✏️ Mettre à jour un emploi par ID
exports.updateEmploi = async (req, res) => {
  try {
    const { id } = req.params;
    const emploi = await EmploiDuTemps.findByIdAndUpdate(id, req.body, { new: true });
    if (!emploi) return res.status(404).json({ message: "Emploi non trouvé" });
    res.json({ message: "Emploi mis à jour", emploi });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// ❌ Supprimer un emploi par ID
exports.deleteEmploi = async (req, res) => {
  try {
    const { id } = req.params;
    const emploi = await EmploiDuTemps.findByIdAndDelete(id);
    if (!emploi) return res.status(404).json({ message: "Emploi non trouvé" });
    res.json({ message: "Emploi supprimé" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};
