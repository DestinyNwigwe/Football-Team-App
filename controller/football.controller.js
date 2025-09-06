const footballModel = require('../models/footballModel');

exports.createPlayer = async (req, res) => {
  try {
    const { playerName, playerNumber, playerPosition, playerClub, playerAge } = req.body;

    if (!playerName || !playerNumber || !playerPosition || !playerClub || !playerAge) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await footballModel.findOne({ playerNumber });
    if (existing) {
      return res.status(409).json({
        message: "Player with this number already exists"
      });
    }

    const newPlayer = await footballModel.create({
         playerName,
        playerNumber,
        playerPosition,
        playerClub,
        playerAge
     });

    res.status(201).json({
      message: "Player created successfully",
      data: newPlayer
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




exports.getPlayersByPosition = async (req, res) => {
  try {
    const { position } = req.params;

    const players = await Player.find({ playerPosition: position });

    if (players.length === 0) {
      return res.status(404).json({ message: `No players found for position: position` });

  } 
  res.status(200).json({
      message: `{players.length} player(s) found for position: ${position}`,
      data: players
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
}
}


exports.getAllPlayers = async (req, res) => {
  try {
    const players = await footballModel.find();

    if (players.length === 0) {
      return res.status(404).json({
        message: "No players found in the database",
      });
    }

    res.status(200).json({
      message: `${players.length} player(s) found`,
      data: players,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
