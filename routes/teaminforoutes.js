const express = require('express');
const router = express.Router();
const teamInfoController = require('../controllers/teaminfocontroller');

router.get('/', teamInfoController.getTeamInfo);
router.put('/', teamInfoController.updateTeamInfo);

module.exports = router;