const mongoose = require("mongoose");

const POISchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  description: String,
  latitude: Number,
  longitude: Number
});

module.exports = mongoose.model("POI", POISchema);
