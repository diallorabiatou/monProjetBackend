const express = require('express');
const router = express.Router();
const coursController = require('../controllers/coursController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.post('/', authMiddleware, roleMiddleware(['admin', 'enseignant']), coursController.createCours);
router.get('/', authMiddleware, coursController.getCours);
router.get('/:id', authMiddleware, coursController.getCoursById);
router.put('/:id', authMiddleware, roleMiddleware(['admin', 'enseignant']), coursController.updateCours);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), coursController.deleteCours);

module.exports = router;
