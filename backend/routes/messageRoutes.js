const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getMessages,
  getUnreadMessagesCount,
} = require("../controllers/MessageController");

const { protect } = require("../middlewares/authMiddleware");

// Compter les messages non lus
router.get("/unread/count", protect, getUnreadMessagesCount);

// Envoyer un message dans une conversation
router.post("/:applicationId", protect, sendMessage);

// Consulter les messages d'une conversation
router.get("/:applicationId", protect, getMessages);

module.exports = router;