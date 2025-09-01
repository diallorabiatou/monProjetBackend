const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.get('/', authMiddleware, roleMiddleware(['admin']), adminController.getAdmins);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), adminController.updateAdmin);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), adminController.deleteAdmin);

module.exports = router;
