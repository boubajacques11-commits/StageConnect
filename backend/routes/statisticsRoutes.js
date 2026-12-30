const express = require("express");
const router = express.Router();

const {
  getCompanyStatistics,
  getStudentStatistics,
} = require("../controllers/StatisticsController");

const { protect } = require("../middlewares/authMiddleware");

// Statistiques de l'entreprise
router.get("/company", protect, getCompanyStatistics);

// Statistiques de l'étudiant
router.get("/student", protect, getStudentStatistics);

module.exports = router;