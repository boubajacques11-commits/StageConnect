const Message = require("../models/Message");
const Application = require("../models/Application");

// Vérifier que l'utilisateur participe à la candidature
const getAuthorizedApplication = async (applicationId, userId) => {
  const application = await Application.findById(applicationId).populate(
    "internshipId",
    "companyId title"
  );

  if (!application || !application.internshipId) {
    return null;
  }

  const isStudent = application.studentId.toString() === userId.toString();

  const isCompany =
    application.internshipId.companyId.toString() === userId.toString();

  if (!isStudent && !isCompany) {
    return null;
  }

  return { application, isStudent };
};

// Envoyer un message
exports.sendMessage = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Le contenu du message est obligatoire.",
      });
    }

    if (content.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Le message ne doit pas dépasser 2000 caractères.",
      });
    }

    const result = await getAuthorizedApplication(
      applicationId,
      req.user._id
    );

    if (!result) {
      return res.status(403).json({
        success: false,
        message: "Vous n'êtes pas autorisé à participer à cette conversation.",
      });
    }

    const { application, isStudent } = result;

    const receiverId = isStudent
      ? application.internshipId.companyId
      : application.studentId;

    const message = await Message.create({
      applicationId: application._id,
      senderId: req.user._id,
      receiverId,
      content: content.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Message envoyé avec succès.",
      data: message,
    });
  } catch (error) {
    console.error("Erreur envoi message :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de l'envoi du message.",
    });
  }
};

// Consulter les messages d'une candidature
exports.getMessages = async (req, res) => {
  try {
    const result = await getAuthorizedApplication(
      req.params.applicationId,
      req.user._id
    );

    if (!result) {
      return res.status(403).json({
        success: false,
        message: "Vous n'êtes pas autorisé à consulter cette conversation.",
      });
    }

    const messages = await Message.find({
      applicationId: result.application._id,
    })

        // Marquer comme lus les messages reçus par l'utilisateur connecté
        await Message.updateMany(
        {
            applicationId: result.application._id,
            receiverId: req.user._id,
            isRead: false,
        },
        {
            $set: { isRead: true },
        }
        )
      .populate("senderId", "fullName role")
      .populate("receiverId", "fullName role")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: messages.length,
      messages,
    });
  } catch (error) {
    console.error("Erreur récupération messages :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des messages.",
    });
  }
};


// Compter les messages non lus de l'utilisateur connecté
exports.getUnreadMessagesCount = async (req, res) => {
  try {
    const count = await Message.countDocuments({
      receiverId: req.user._id,
      isRead: false,
    });

    return res.status(200).json({
      success: true,
      unreadCount: count,
    });
  } catch (error) {
    console.error("Erreur compteur messages non lus :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors du comptage des messages non lus.",
    });
  }
};