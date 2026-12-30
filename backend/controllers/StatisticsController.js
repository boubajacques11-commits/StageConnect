const Internship = require("../models/Internship");
const Application = require("../models/Application");

// Statistiques de l'entreprise connectée
exports.getCompanyStatistics = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux entreprises.",
      });
    }

    // Récupérer les offres de cette entreprise
    const internships = await Internship.find({
      companyId: req.user._id,
    }).select("_id status");

    const internshipIds = internships.map(
      (internship) => internship._id
    );

    // Compter les candidatures reçues pour ces offres
    const applicationStats = await Application.aggregate([
      {
        $match: {
          internshipId: { $in: internshipIds },
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const applicationsByStatus = {
      pending: 0,
      reviewing: 0,
      accepted: 0,
      rejected: 0,
    };

    applicationStats.forEach((stat) => {
      applicationsByStatus[stat._id] = stat.count;
    });

    const totalApplications = Object.values(
      applicationsByStatus
    ).reduce((total, count) => total + count, 0);

    return res.status(200).json({
      success: true,
      statistics: {
        totalInternships: internships.length,

        activeInternships: internships.filter(
          (internship) => internship.status === "active"
        ).length,

        closedInternships: internships.filter(
          (internship) => internship.status === "closed"
        ).length,

        totalApplications,
        applicationsByStatus,
      },
    });
  } catch (error) {
    console.error("Erreur statistiques :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors du calcul des statistiques.",
    });
  }
};

// Statistiques de l'étudiant connecté
exports.getStudentStatistics = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux étudiants.",
      });
    }

    // Récupérer les candidatures de l'étudiant connecté
    const applicationStats = await Application.aggregate([
      {
        $match: {
          studentId: req.user._id,
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const applicationsByStatus = {
      pending: 0,
      reviewing: 0,
      accepted: 0,
      rejected: 0,
    };

    applicationStats.forEach((stat) => {
      applicationsByStatus[stat._id] = stat.count;
    });

    const totalApplications = Object.values(
      applicationsByStatus
    ).reduce((total, count) => total + count, 0);

    return res.status(200).json({
      success: true,
      statistics: {
        totalApplications,
        applicationsByStatus,
      },
    });
  } catch (error) {
    console.error("Erreur statistiques étudiant :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors du calcul des statistiques étudiant.",
    });
  }
};