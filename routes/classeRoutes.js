const express = require("express");
const router = express.Router();
const classeController = require("../controllers/classeController");

// ➤ Créer une classe
router.post("/", classeController.createClasse);

// ➤ Modifier une classe (associer un enseignant ou changer les matières)
router.put("/:id", classeController.updateClasse);

// ➤ Obtenir toutes les classes
router.get("/", classeController.getClasses);

// ➤ Obtenir une seule classe par ID
router.get("/:id", classeController.getClasseById);

module.exports = router;




