const express = require("express");
const router = express.Router();
const POI = require("../models/POI");

// ✅ GET all POIs
router.get("/", async (req, res) => {
  try {
    const pois = await POI.find();
    res.json(pois);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ ADD new POI
router.post("/", async (req, res) => {
  try {
    const poi = await POI.create(req.body);
    res.status(201).json(poi);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ UPDATE POI
router.put("/:id", async (req, res) => {
  try {
    const updated = await POI.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ DELETE POI
router.delete("/:id", async (req, res) => {
  try {
    await POI.findByIdAndDelete(req.params.id);
    res.json({ message: "POI deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
