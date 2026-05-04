const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    userId: {
      type: String, // Firebase UID
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    originalName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Certificates", "Marksheets", "Resume", "Others"],
      default: "Others",
    },
    cloudinaryUrl: {
      type: String,
      required: true,
    },
    cloudinaryPublicId: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number, // in bytes
      required: true,
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
    aiConfidence: {
      type: Number, // 0-100
      default: 0,
    },
    tags: [{ type: String }],
    description: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Text search index
documentSchema.index({
  name: "text",
  category: "text",
  tags: "text",
  description: "text",
});

module.exports = mongoose.model("Document", documentSchema);
