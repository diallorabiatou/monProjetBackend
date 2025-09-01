const Bulletin = require("../models/Bulletin");
const Eleve = require("../models/Eleve");
const Parent = require("../models/Parent");
const genererBulletinPdf = require("../services/bulletinPdfService");
const { sendEmailWithPdf } = require("../services/emailService");
const fs = require("fs");

exports.ajouterBulletin = async (req, res) => {
  try {
    const { eleveId, trimestre, anneeScolaire, matieres } = req.body;

    // Calcul moyenne
    const somme = matieres.reduce((acc, m) => acc + m.note, 0);
    const moyenne = somme / matieres.length;

    // Créer bulletin
    const bulletin = new Bulletin({
      eleveId,
      trimestre,
      anneeScolaire,
      matieres,
      moyenne,
    });
    await bulletin.save();

    // Récupérer élève et parent
    const eleve = await Eleve.findById(eleveId)
      .populate("classeId")
      .populate("parentId");

    if (!eleve) return res.status(404).json({ message: "Élève non trouvé" });

    const parent = await Parent.findById(eleve.parentId);
    if (!parent || !parent.email)
      return res.status(404).json({ message: "Parent introuvable ou sans email" });

    // Infos pour PDF
    const bulletinInfo = {
      ...bulletin._doc,
      eleve,
      classe: eleve.classeId,
    };

    // Générer PDF
    const fichierPDF = await genererBulletinPdf(bulletinInfo);

    // Envoyer email
    await sendEmailWithPdf(
  parent.email,
  `Bulletin ${trimestre} - ${eleve.nom} ${eleve.prenom}`,
  `Bonjour ${parent.nom},\n\nVeuillez trouver ci-joint le bulletin de votre enfant pour le ${trimestre}.`,
  fichierPDF // <-- juste la string
);


    // Supprimer PDF temporaire
    fs.unlinkSync(fichierPDF);

    res.status(201).json({
      message: "Bulletin ajouté et envoyé par email au parent ✅",
      bulletin,
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};


// ✅ Récupérer tous les bulletins d’un élève
exports.getBulletinsParEleve = async (req, res) => {
  try {
    const bulletins = await Bulletin.find({ eleveId: req.params.eleveId })
      .populate("eleveId", "nom prenom classeId")
      .sort({ trimestre: 1 });

    res.json(bulletins);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// ✅ Récupérer un bulletin d’un élève pour un trimestre précis
exports.getBulletinParTrimestre = async (req, res) => {
  try {
    const { eleveId, trimestre } = req.params;

    const bulletin = await Bulletin.findOne({ eleveId, trimestre })
      .populate("eleveId", "nom prenom classeId");

    if (!bulletin) return res.status(404).json({ message: "Bulletin non trouvé" });

    res.json(bulletin);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// ✅ Supprimer un bulletin
exports.supprimerBulletin = async (req, res) => {
  try {
    const bulletin = await Bulletin.findByIdAndDelete(req.params.id);
    if (!bulletin) return res.status(404).json({ message: "Bulletin non trouvé" });

    res.json({ message: "Bulletin supprimé" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};
