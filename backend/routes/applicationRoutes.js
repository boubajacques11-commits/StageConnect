
const express = require("express");
const router = express.Router();

const {
  applyToInternship,
  getMyApplications,
  getInternshipApplications,
  updateApplicationStatus,
  getApplicationCV,
} = require("../controllers/ApplicationController");

const { protect } = require("../middlewares/authMiddleware");

// Déposer une candidature
router.post("/", protect, applyToInternship);

// Consulter les candidatures de l'étudiant connecté
router.get("/me", protect, getMyApplications);

// Consulter les candidats d'une offre (entreprise propriétaire)
router.get("/internship/:internshipId", protect, getInternshipApplications);

// Consulter le CV d'un candidat
router.get("/:applicationId/cv", protect, getApplicationCV);

// Modifier le statut d'une candidature
router.patch("/:applicationId/status", protect, updateApplicationStatus);

module.exports = router;
