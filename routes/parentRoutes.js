const express = require('express');
const router = express.Router();
const parentController = require('../controllers/parentController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.post('/', authMiddleware, roleMiddleware(['admin']), parentController.createParent);
router.get('/', authMiddleware, parentController.getParents);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), parentController.updateParent);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), parentController.deleteParent);

module.exports = router;
