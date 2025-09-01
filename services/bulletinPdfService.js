const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

/**
 * Génère un bulletin PDF pour un élève
 * @param {Object} bulletinInfo - Contient eleve, classe, matieres, moyenne, trimestre, anneeScolaire
 * @returns {Promise<String>} - Chemin du fichier PDF généré
 */
async function genererBulletinPdf(bulletinInfo) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const tempDir = path.join(__dirname, "../temp");

      // S'assurer que le dossier temp existe
      if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

      const filePath = path.join(
        tempDir,
        `Bulletin_${bulletinInfo.trimestre}_${bulletinInfo.eleve.nom}.pdf`
      );

      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      // En-tête
      doc.fontSize(20).text("Bulletin Scolaire", { align: "center" });
      doc.moveDown();

      // Infos élève
      doc.fontSize(12).text(`Nom: ${bulletinInfo.eleve.nom} ${bulletinInfo.eleve.prenom}`);
      doc.text(`Classe: ${bulletinInfo.classe.nom}`);
      doc.text(`Année scolaire: ${bulletinInfo.anneeScolaire}`);
      doc.text(`Trimestre: ${bulletinInfo.trimestre}`);
      doc.moveDown();

      // Notes
      doc.fontSize(14).text("Matières et Notes :", { underline: true });
      doc.moveDown(0.5);
      bulletinInfo.matieres.forEach(m => {
        doc.fontSize(12).text(`${m.nom}: ${m.note}/20`);
      });

      doc.moveDown();
      doc.fontSize(14).text(`Moyenne Générale: ${bulletinInfo.moyenne.toFixed(2)}/20`);

      // Pied de page
      doc.moveDown(2);
      doc.fontSize(10).text("Document généré automatiquement - Système de gestion scolaire", {
        align: "center",
      });

      doc.end();

      stream.on("finish", () => resolve(filePath));
      stream.on("error", reject);
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = genererBulletinPdf;
