const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

async function genererRecu(paiement) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const filePath = path.join(__dirname, `../reçus/recu_${paiement._id}.pdf`);

      // Créer le dossier reçus s'il n'existe pas
      if (!fs.existsSync(path.join(__dirname, '../reçus'))) {
        fs.mkdirSync(path.join(__dirname, '../reçus'));
      }

      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      // Titre
      doc.fontSize(20).text('Reçu de paiement', { align: 'center' });
      doc.moveDown();

      // Informations paiement
      doc.fontSize(12)
        .text(`Nom élève : ${paiement.eleve.nom}`)
        .text(`Classe : ${paiement.classe.nom}`)
        .text(`Parent : ${paiement.parent.nom}`)
        .text(`Montant : ${paiement.montant} FCFA`)
        .text(`Mode de paiement : ${paiement.mode}`)
        .text(`Date : ${paiement.date.toLocaleString()}`)
        .text(`Référence : ${paiement._id}`)
        .moveDown();

      doc.text('Merci pour votre paiement.', { align: 'center' });

      doc.end();

      stream.on('finish', () => resolve(filePath));
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { genererRecu };
