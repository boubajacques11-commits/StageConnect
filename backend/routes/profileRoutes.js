const upload = require("../middlewares/uploadMiddleware");
const { uploadCV } = require("../controllers/ProfileController");

const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile,
} = require("../controllers/ProfileController");

const { protect } = require("../middlewares/authMiddleware");

// Consulter son profil
router.get("/", protect, getProfile);

// Créer ou modifier son profil
router.put("/", protect, updateProfile);

router.post("/cv", protect, upload.single("cv"), uploadCV);

module.exports = router;