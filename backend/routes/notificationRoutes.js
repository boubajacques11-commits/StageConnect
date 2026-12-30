
const express = require("express");
const router = express.Router();

const {
  getMyNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} = require("../controllers/NotificationController");

const { protect } = require("../middlewares/authMiddleware");

// Consulter les notifications
router.get("/", protect, getMyNotifications);

// Marquer toutes les notifications comme lues
router.patch("/read-all", protect, markAllNotificationsAsRead);

// Marquer une notification comme lue
router.patch("/:notificationId/read", protect, markNotificationAsRead);

module.exports = router;
