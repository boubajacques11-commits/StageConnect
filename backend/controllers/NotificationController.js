
const Notification = require("../models/Notification");

// Consulter les notifications de l'étudiant connecté
exports.getMyNotifications = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux étudiants.",
      });
    }

    const notifications = await Notification.find({
      studentId: req.user._id,
    }).sort({ createdAt: -1 });

    const unreadCount = await Notification.countDocuments({
      studentId: req.user._id,
      isRead: false,
    });

    return res.status(200).json({
      success: true,
      count: notifications.length,
      unreadCount,
      notifications,
    });
  } catch (error) {
    console.error("Erreur récupération notifications :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des notifications.",
    });
  }
};

// Marquer une notification comme lue
exports.markNotificationAsRead = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux étudiants.",
      });
    }

    const notification = await Notification.findOne({
      _id: req.params.notificationId,
      studentId: req.user._id,
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification introuvable.",
      });
    }

    notification.isRead = true;
    await notification.save();

    return res.status(200).json({
      success: true,
      message: "Notification marquée comme lue.",
      notification,
    });
  } catch (error) {
    console.error("Erreur lecture notification :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la mise à jour de la notification.",
    });
  }
};

// Marquer toutes les notifications comme lues
exports.markAllNotificationsAsRead = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux étudiants.",
      });
    }

    await Notification.updateMany(
      {
        studentId: req.user._id,
        isRead: false,
      },
      {
        $set: { isRead: true },
      }
    );

    return res.status(200).json({
      success: true,
      message: "Toutes les notifications ont été marquées comme lues.",
    });
  } catch (error) {
    console.error("Erreur lecture notifications :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la mise à jour des notifications.",
    });
  }
};
