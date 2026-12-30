
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    let token;

    // Récupérer le token dans l'en-tête Authorization
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // Vérifier la présence du token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Accès refusé. Authentification requise.",
      });
    }

    // Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Retrouver l'utilisateur dans MongoDB
    const user = await User.findById(decoded.id).select("-password");

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Utilisateur introuvable ou compte désactivé.",
      });
    }

    // Rendre l'utilisateur disponible dans les routes suivantes
    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token invalide ou expiré.",
    });
  }
};

module.exports = { protect }; 
