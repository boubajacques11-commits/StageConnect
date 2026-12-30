const express = require("express");
const router = express.Router();

const {
  createInternship,
  getInternships,
  getMyInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
} = require("../controllers/InternshipController");

const { protect } = require("../middlewares/authMiddleware");

// Consulter toutes les offres actives
router.get("/", getInternships);

// Consulter les offres de l'entreprise connectée
router.get("/my", protect, getMyInternships);

// Publier une offre (connexion obligatoire)
router.post("/", protect, createInternship);

// Consulter les détails d'une offre
router.get("/:id", getInternshipById);

// Modifier une offre (entreprise propriétaire uniquement)
router.put("/:id", protect, updateInternship);

// Supprimer une offre (entreprise propriétaire uniquement)
router.delete("/:id", protect, deleteInternship);

module.exports = router;