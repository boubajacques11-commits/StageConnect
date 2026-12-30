const Internship = require("../models/Internship");
const Company = require("../models/Company");
const Application = require("../models/Application");

// Publier une nouvelle offre
exports.createInternship = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Seules les entreprises peuvent publier des offres.",
      });
    }

    const companyProfile = await Company.findOne({
      userId: req.user._id,
    });

    if (!companyProfile) {
      return res.status(400).json({
        success: false,
        message: "Veuillez compléter votre profil entreprise.",
      });
    }

    const {
      title,
      description,
      city,
      duration,
      requiredSkills,
      deadline,
    } = req.body;

    const internship = await Internship.create({
      companyId: req.user._id,
      title,
      description,
      city,
      duration,
      requiredSkills,
      deadline,
    });

    return res.status(201).json({
      success: true,
      message: "Offre de stage publiée avec succès.",
      internship,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la publication de l'offre.",
    });
  }
};

// Consulter toutes les offres actives
exports.getInternships = async (req, res) => {
  try {
    const internships = await Internship.find({
      status: "active",
      deadline: { $gte: new Date() },
    })
      .populate("companyId", "fullName email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: internships.length,
      internships,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des offres.",
    });
  }
};



// Consulter les offres de l'entreprise connectée
exports.getMyInternships = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux entreprises.",
      });
    }

    const internships = await Internship.find({
      companyId: req.user._id,
    }).sort({ createdAt: -1 });

    // Ajouter le nombre de candidatures pour chaque offre
    const internshipsWithApplications = await Promise.all(
      internships.map(async (internship) => {
        const applicationCount = await Application.countDocuments({
          internshipId: internship._id,
        });

        return {
          ...internship.toObject(),
          applicationCount,
        };
      })
    );

    return res.status(200).json({
      success: true,
      count: internshipsWithApplications.length,
      internships: internshipsWithApplications,
    });
  } catch (error) {
    console.error(
      "Erreur récupération des offres de l'entreprise :",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération de vos offres.",
    });
  }
};


// Consulter une offre par son identifiant
exports.getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id)
      .populate("companyId", "fullName email");

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Offre introuvable.",
      });
    }

    return res.status(200).json({
      success: true,
      internship,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération de l'offre.",
    });
  }
};

// Modifier une offre
exports.updateInternship = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux entreprises.",
      });
    }

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Offre introuvable.",
      });
    }

    // Vérifier que l'entreprise est propriétaire de l'offre
    if (internship.companyId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Vous ne pouvez pas modifier cette offre.",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "city",
      "duration",
      "requiredSkills",
      "deadline",
      "status",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        internship[field] = req.body[field];
      }
    });

    await internship.save();

    return res.status(200).json({
      success: true,
      message: "Offre modifiée avec succès.",
      internship,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la modification de l'offre.",
    });
  }
};

// Supprimer une offre
exports.deleteInternship = async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({
        success: false,
        message: "Accès réservé aux entreprises.",
      });
    }

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Offre introuvable.",
      });
    }

    // Vérifier que l'entreprise est propriétaire de l'offre
    if (internship.companyId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Vous ne pouvez pas supprimer cette offre.",
      });
    }

    await internship.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Offre supprimée avec succès.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression de l'offre.",
    });
  }
};