
const StudentProfile = require("../models/StudentProfile");
const Company = require("../models/Company");
const cloudinary = require("../config/cloudinary");


// Consulter son profil
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    let profile;

    if (req.user.role === "student") {
      profile = await StudentProfile.findOne({ userId });
    } else if (req.user.role === "company") {
      profile = await Company.findOne({ userId });
    } else {
      return res.status(403).json({
        success: false,
        message: "Rôle non autorisé.",
      });
    }

    return res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération du profil.",
    });
  }
};

// Créer ou modifier son profil
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    let profile;

    if (req.user.role === "student") {
      const {
        institution,
        field,
        level,
        skills,
        description,
      } = req.body;

      profile = await StudentProfile.findOneAndUpdate(
        { userId },
        {
          institution,
          field,
          level,
          skills,
          description,
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );
    } else if (req.user.role === "company") {
      const {
        name,
        sector,
        city,
        description,
        website,
        contactEmail,
      } = req.body;

      profile = await Company.findOneAndUpdate(
        { userId },
        {
          name,
          sector,
          city,
          description,
          website,
          contactEmail,
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );
    } else {
      return res.status(403).json({
        success: false,
        message: "Rôle non autorisé.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profil enregistré avec succès.",
      profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de l'enregistrement du profil.",
    });
  }
};



exports.uploadCV = async (req, res) => {
  try {
    // Vérifier que l'utilisateur est un étudiant
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Seuls les étudiants peuvent déposer un CV.",
      });
    }

    // Vérifier qu'un fichier a été envoyé
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Veuillez sélectionner un fichier PDF.",
      });
    }

    // Vérifier le contenu réel du fichier PDF
    if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
      return res.status(400).json({
        success: false,
        message: "Le fichier envoyé n'est pas un PDF valide.",
      });
    }

    // Envoyer le fichier vers Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
      {
        folder: "stageconnect/cvs",
        resource_type: "raw",
        type: "authenticated",
        format: "pdf",
      },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      stream.end(req.file.buffer);
    });

    // Enregistrer l'URL du CV dans le profil étudiant
    const profile = await StudentProfile.findOneAndUpdate(
      { userId: req.user._id },
      {
        cvUrl: "",
        cvPublicId: result.public_id,
      },
      { new: true, upsert: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "CV envoyé avec succès.",
      hasCV: Boolean(profile.cvPublicId),
    });
  } catch (error) {
    console.error("Erreur upload CV :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de l'envoi du CV.",
    });
  }
};