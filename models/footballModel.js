const mongoose = require('mongoose');

const Schema = mongoose.Schema

const DsmartFc = new Schema({
  playerName: { 
    type: String, 
    required: true },

  playerNumber: { 
    type: Number, 
    unique: true,
    required: true },

  playerPosition: { 
    type: String, 
    required: true },

  playerCountry: { 
    type: String, 
    required: true },

    
  playerAge: { 
    type: Number, 
    required: true },

}, { timestamps: true });

const footballModel = mongoose.model('player', DsmartFc);

module.exports = footballModel