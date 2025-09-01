const express = require("express");
const router = express.Router();
const bulletinController = require("../controllers/bulletinController");

// Ajouter un bulletin
router.post("/", bulletinController.ajouterBulletin);

// Récupérer tous les bulletins d’un élève
router.get("/eleve/:eleveId", bulletinController.getBulletinsParEleve);

// Récupérer un bulletin d’un élève pour un trimestre
router.get("/eleve/:eleveId/trimestre/:trimestre", bulletinController.getBulletinParTrimestre);

// Supprimer un bulletin
router.delete("/:id", bulletinController.supprimerBulletin);

module.exports = router;
