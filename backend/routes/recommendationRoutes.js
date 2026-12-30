const express = require("express");
const router = express.Router();

const {
  getRecommendations,
} = require("../controllers/RecommendationController");

const { protect } = require("../middlewares/authMiddleware");

// Obtenir les recommandations de stages
router.get("/", protect, getRecommendations);

module.exports = router;