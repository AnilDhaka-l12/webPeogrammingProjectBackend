const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactcontrollers');

router.get('/', contactController.getAllMessages);
router.get('/unread', contactController.getUnreadMessages);
router.post('/', contactController.sendMessage);
router.put('/:id/read', contactController.markAsRead);

module.exports = router;