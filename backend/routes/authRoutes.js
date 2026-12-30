
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe,
} = require("../controllers/AuthController");

const { protect } = require("../middlewares/authMiddleware");

// Inscription
router.post("/register", register);

// Connexion
router.post("/login", login);

// Informations de l'utilisateur connecté
router.get("/me", protect, getMe);

module.exports = router;
