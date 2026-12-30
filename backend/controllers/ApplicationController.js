const Application = require("../models/Application");
const Internship = require("../models/Internship");
const StudentProfile = require("../models/StudentProfile");
const Notification = require("../models/Notification");
const cloudinary = require("../config/cloudinary");



// Déposer une candidature
exports.applyToInternship = async (req, res) => {
  try {
    // Vérifier que l'utilisateur est un étudiant
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Seuls les étudiants peuvent postuler.",
      });
    }

    const { internshipId, message } = req.body;

    if (!internshipId) {
      return res.status(400).json({
        success: false,
        message: "L'identifiant de l'offre est obligatoire.",
      });
    }

    // Vérifier que l'offre existe
    const internship = await Internship.findById(internshipId);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Offre de stage introuvable.",
      });
    }

    // Vérifier que l'offre est active et non expirée
    if (
      internship.status !== "active" ||
      new Date(internship.deadline) < new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Cette offre est fermée ou expirée.",
      });
    }

    // Vérifier si l'étudiant a déjà postulé
    const existingApplication = await Application.findOne({
      studentId: req.user._id,
      internshipId,
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "Vous avez déjà postulé à cette offre.",
      });
    }

    // Créer la candidature
    const studentProfile = await StudentProfile.findOne({
      userId: req.user._id,
    });

    // Créer la candidature avec le CV de l'étudiant
    const application = await Application.create({
      studentId: req.user._id,
      internshipId,
      cvUrl: "",
      cvPublicId: studentProfile?.cvPublicId || "",
      message: message || "",
    });

    return res.status(201).json({
      success: true,
      message: "Votre candidature a été envoyée avec succès.",
      application,
    });
  } catch (error) {
    // Gérer également une éventuelle double soumission simultanée
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Vous avez déjà postulé à cette offre.",
      });
    }

    console.error("Erreur candidature :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de l'envoi de la candidature.",
    });
  }
};



// Consulter les candidatures de l'étudiant connecté
exports.getMyApplications = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux étudiants.",
      });
    }

    const applications = await Application.find({
      studentId: req.user._id,
    })
      .populate({
        path: "internshipId",
        select: "title description city duration deadline status companyId",
        populate: {
          path: "companyId",
          select: "fullName email",
        },
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Erreur récupération candidatures :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des candidatures.",
    });
  }
};



// Consulter les candidatures reçues pour une offre
exports.getInternshipApplications = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux entreprises.",
      });
    }

    const { internshipId } = req.params;

    const internship = await Internship.findById(internshipId);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Offre de stage introuvable.",
      });
    }

    // Vérifier que l'entreprise possède cette offre
    if (internship.companyId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Vous ne pouvez pas consulter les candidats de cette offre.",
      });
    }

    const applications = await Application.find({ internshipId })
      .populate("studentId", "fullName email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Erreur récupération candidats :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des candidats.",
    });
  }
};



// Modifier le statut d'une candidature
exports.updateApplicationStatus = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux entreprises.",
      });
    }

    const { applicationId } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "reviewing",
      "accepted",
      "rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Statut de candidature invalide.",
      });
    }

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Candidature introuvable.",
      });
    }

    const internship = await Internship.findById(
      application.internshipId
    );

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Offre de stage introuvable.",
      });
    }

    // Vérifier que l'entreprise possède l'offre concernée
    if (internship.companyId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Vous ne pouvez pas modifier cette candidature.",
      });
    }

    
    const previousStatus = application.status;

    application.status = status;
    await application.save();

    // Créer une notification uniquement si le statut a changé
    if (previousStatus !== status && status !== "pending") {
      const notificationMessages = {
        reviewing: {
          title: "Candidature en cours d'examen",
          message: `Votre candidature pour "${internship.title}" est en cours d'examen.`,
        },
        accepted: {
          title: "Candidature acceptée",
          message: `Félicitations ! Votre candidature pour "${internship.title}" a été acceptée.`,
        },
        rejected: {
          title: "Candidature refusée",
          message: `Votre candidature pour "${internship.title}" a été refusée.`,
        },
      };

      const notification = notificationMessages[status];

      if (notification) {
        await Notification.create({
          studentId: application.studentId,
          applicationId: application._id,
          title: notification.title,
          message: notification.message,
          type: status,
        });
      }
    }

    return res.status(200).json({

      success: true,
      message: "Statut de candidature mis à jour.",
      application,
    });
  } catch (error) {
    console.error("Erreur modification statut :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la modification du statut.",
    });
  }
};


// Consulter le CV d'un candidat (entreprise propriétaire uniquement)
exports.getApplicationCV = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux entreprises.",
      });
    }

    const { applicationId } = req.params;

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Candidature introuvable.",
      });
    }

    const internship = await Internship.findById(
      application.internshipId
    );

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Offre de stage introuvable.",
      });
    }

    if (internship.companyId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Vous ne pouvez pas consulter ce CV.",
      });
    }

    if (!application.cvPublicId) {
      return res.status(404).json({
        success: false,
        message: "Aucun CV privé n'est disponible pour cette candidature.",
      });
    }

    const expiresAt = Math.floor(Date.now() / 1000) + 300;

    const cvUrl = cloudinary.utils.private_download_url(
      application.cvPublicId,
      "pdf",
      {
        resource_type: "raw",
        type: "authenticated",
        expires_at: expiresAt,
      }
    );

    return res.status(200).json({
      success: true,
      cvUrl,
      expiresAt,
    });
  } catch (error) {
    console.error("Erreur consultation CV :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la génération du lien du CV.",
    });
  }
};
