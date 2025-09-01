const express = require("express");
const router = express.Router();
const emploiController = require("../controllers/emploiController");

// ➕ Ajouter un emploi pour un jour
router.post("/", emploiController.createEmploi);

// 📌 Obtenir toutes les séances d'une classe regroupées par jour
router.get("/classe/:classeId", emploiController.getEmploiParClasse);

// ✏️ Mettre à jour un emploi
router.put("/:id", emploiController.updateEmploi);

// ❌ Supprimer un emploi
router.delete("/:id", emploiController.deleteEmploi);

module.exports = router;
