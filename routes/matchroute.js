const express = require('express');
const router = express.Router();
const matchController = require('../controllers/matchcontroller');

router.get('/', matchController.getAllMatches);
router.get('/upcoming', matchController.getUpcomingMatches);
router.get('/past', matchController.getPastMatches);
router.post('/', matchController.createMatch);

module.exports = router;