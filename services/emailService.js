const nodemailer = require("nodemailer");
const { EMAIL_USER, EMAIL_PASS } = require("../config/env");

// Transporteur Gmail
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS, // mot de passe spécifique à l'application Gmail
  },
});

/**
 * Envoie un email avec pièce jointe PDF
 * @param {String} to - Email du destinataire
 * @param {String} subject - Sujet du mail
 * @param {String} text - Contenu du mail
 * @param {String} pdfPath - Chemin du fichier PDF à envoyer
 */
exports.sendEmailWithPdf = async (to, subject, text, pdfPath) => {
  await transporter.sendMail({
    from: EMAIL_USER,
    to,
    subject,
    text,
    attachments: [
      {
        filename: "Bulletin.pdf",
        path: pdfPath, // pdfPath doit être une string
      },
    ],
  });
};

