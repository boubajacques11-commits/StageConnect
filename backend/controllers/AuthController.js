
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Générer un token JWT
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET, 
    {
      expiresIn: "7d",
    }
  );
};

// Inscription
exports.register = async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;

    // Vérifier les champs obligatoires
    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Tous les champs obligatoires doivent être remplis.",
      });
    }

    // Vérifier la longueur du mot de passe
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Le mot de passe doit contenir au moins 8 caractères.",
      });
    }

    // Vérifier le rôle
    if (role && !["student", "company"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Rôle invalide.",
      });
    }

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Cette adresse email est déjà utilisée.",
      });
    }

    // Hacher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 12);

    // Créer l'utilisateur
    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: role || "student",
    });

    // Générer le token
    const token = generateToken(user);

    return res.status(201).json({
      success: true,
      message: "Compte créé avec succès.",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erreur inscription :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la création du compte.",
    });
  }
};

// Connexion
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier les champs
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email et mot de passe obligatoires.",
      });
    }

    // Rechercher l'utilisateur
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email ou mot de passe incorrect.",
      });
    }

    // Vérifier le mot de passe
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Email ou mot de passe incorrect.",
      });
    }

    // Vérifier si le compte est actif
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Ce compte est désactivé.",
      });
    }

    // Générer le token
    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      message: "Connexion réussie.",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erreur connexion :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la connexion.",
    });
  }
};


// Récupérer les informations de l'utilisateur connecté
exports.getMe = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        fullName: req.user.fullName,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    console.error("Erreur récupération utilisateur :", error);

    return res.status(500).json({
      success: false,
      message: "Impossible de récupérer les informations utilisateur.",
    });
  }
};

