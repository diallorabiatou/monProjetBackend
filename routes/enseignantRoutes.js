const express = require('express');
const router = express.Router();
const enseignantController = require('../controllers/enseignantController');

// Routes Enseignant
router.post('/', enseignantController.createEnseignant);
router.get('/', enseignantController.getEnseignants);
router.get('/:id', enseignantController.getEnseignantById);

module.exports = router;
