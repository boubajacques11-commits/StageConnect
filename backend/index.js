
const express = require("express");
const cors = require("cors");
require("dotenv").config();
console.log("Cloudinary configuré :", {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  apiKeyPresent: Boolean(process.env.CLOUDINARY_API_KEY),
  apiSecretPresent: Boolean(process.env.CLOUDINARY_API_SECRET),
});

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const profileRoutes = require("./routes/profileRoutes");
const internshipRoutes = require("./routes/internshipRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const statisticsRoutes = require("./routes/statisticsRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const messageRoutes = require("./routes/messageRoutes");


const app = express();

// Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/internships", internshipRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/statistics", statisticsRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/messages", messageRoutes);


// Route de vérification
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Bienvenue sur l'API StageConnect !",
    status: "Backend opérationnel"
  });
});

// Route inconnue
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route introuvable"
  });
});

const PORT = process.env.PORT || 5000;

// Connexion MongoDB puis démarrage du serveur
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Serveur StageConnect lancé sur le port ${PORT}`);
    });
  } catch (error) {
    console.error("Impossible de démarrer le serveur :", error.message);
    process.exit(1);
  }
};


startServer();
module.exports = app;
