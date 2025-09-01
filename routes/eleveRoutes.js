const express = require("express");
const router = express.Router();
const eleveController = require("../controllers/eleveController");

// CRUD Élèves
router.post("/", eleveController.inscrireEleve);   // inscription
router.put("/:id/reinscrire", eleveController.reinscrireEleve); // réinscription
router.delete("/:id", eleveController.supprimerEleve); // suppression
router.get("/", eleveController.getEleves);        // liste des élèves
router.get("/:id", eleveController.getEleveById);  // détail d’un élève

module.exports = router;
