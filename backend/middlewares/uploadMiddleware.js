const multer = require("multer");

// Stockage temporaire en mémoire
const storage = multer.memoryStorage();

// Vérifier que le fichier est un PDF
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Seuls les fichiers PDF sont autorisés."));
  }
};

// Configuration de Multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2 Mo maximum
  },
});

module.exports = upload;