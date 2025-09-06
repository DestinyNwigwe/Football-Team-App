const express = require('express');
const router = express.Router();
const {createPlayer, getPlayersByPosition, getallplayers} = require('../controllers/footballController');

router.post('/players', createPlayer);

router.get('/players/position/:position', getPlayersByPosition)

router.get('/players', getallplayers)


module.exports = router;