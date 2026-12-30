
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
    },

    cvUrl: {
      type: String,
      default: "",
    },

    cvPublicId: {
      type: String,
      default: "",
    },

    message: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "reviewing", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Un étudiant ne peut postuler qu'une seule fois à la même offre.
applicationSchema.index(
  { studentId: 1, internshipId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Application", applicationSchema);
