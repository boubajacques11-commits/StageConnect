const StudentProfile = require("../models/StudentProfile");
const Internship = require("../models/Internship");

// Recommander les offres selon les compétences de l'étudiant
exports.getRecommendations = async (req, res) => {
  try {
    // Vérifier le rôle
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Les recommandations sont réservées aux étudiants.",
      });
    }

    // Récupérer le profil de l'étudiant
    const profile = await StudentProfile.findOne({
      userId: req.user._id,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Veuillez compléter votre profil étudiant.",
      });
    }

        // Vérifier que l'étudiant possède des compétences
    if (!profile.skills || profile.skills.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        recommendations: [],
        message: "Ajoutez vos compétences à votre profil pour obtenir des recommandations.",
      });
    }

    // Normaliser les compétences de l'étudiant
    const studentSkills = new Set(
      profile.skills.map((skill) => skill.trim().toLowerCase())
    );

    // Récupérer les offres actives et non expirées
    const internships = await Internship.find({
      status: "active",
      deadline: { $gte: new Date() },
    }).populate("companyId", "fullName email");

    // Calculer le score de compatibilité de chaque offre
    const recommendations = internships
      .map((internship) => {
        const requiredSkills = [
          ...new Set(
            internship.requiredSkills.map((skill) =>
              skill.trim().toLowerCase()
            )
          ),
        ];

        if (requiredSkills.length === 0) {
          return null;
        }

        const matchingSkills = requiredSkills.filter((skill) =>
          studentSkills.has(skill)
        );

        const matchScore = Math.round(
          (matchingSkills.length / requiredSkills.length) * 100
        );

        return {
          ...internship.toObject(),
          matchScore,
          matchingSkills,
        };
      })
      .filter(
        (recommendation) =>
          recommendation !== null && recommendation.matchScore > 0
      )
      .sort((a, b) => b.matchScore - a.matchScore);

    return res.status(200).json({
      success: true,
      count: recommendations.length,
      recommendations,
    });
  } catch (error) {
    console.error("Erreur recommandations :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors du calcul des recommandations.",
    });
  }
};