const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const { upload, cloudinary } = require("../config/cloudinary");
const Document = require("../models/Document");
const { classifyDocument } = require("../services/aiClassifier");

// GET /api/documents – list all docs for user
router.get("/", authenticate, async (req, res) => {
  try {
    const { category, page = 1, limit = 50 } = req.query;
    const filter = { userId: req.user.uid };
    if (category) filter.category = category;

    const docs = await Document.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Document.countDocuments(filter);

    res.json({ documents: docs, total, page: Number(page) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/documents/favorites
router.get("/favorites", authenticate, async (req, res) => {
  try {
    const docs = await Document.find({
      userId: req.user.uid,
      isFavorite: true,
    }).sort({ updatedAt: -1 });
    res.json({ documents: docs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/documents/recent – last 10 uploads
router.get("/recent", authenticate, async (req, res) => {
  try {
    const docs = await Document.find({ userId: req.user.uid })
      .sort({ createdAt: -1 })
      .limit(10);
    res.json({ documents: docs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/documents/:id
router.get("/:id", authenticate, async (req, res) => {
  try {
    const doc = await Document.findOne({
      _id: req.params.id,
      userId: req.user.uid,
    });
    if (!doc) return res.status(404).json({ error: "Document not found" });
    res.json(doc);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/documents/upload
router.post(
  "/upload",
  authenticate,
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const { originalname, mimetype, size, path: cloudUrl, filename } = req.file;

      // AI Classification
      const { category, confidence, tags } = await classifyDocument(
        originalname
      );

      const doc = new Document({
        userId: req.user.uid,
        name: req.body.name || originalname,
        originalName: originalname,
        category: req.body.category || category,
        cloudinaryUrl: cloudUrl,
        cloudinaryPublicId: req.file.public_id || filename,
        fileType: mimetype,
        fileSize: size,
        aiConfidence: confidence,
        tags,
        description: req.body.description || "",
      });

      await doc.save();
      res.status(201).json({ document: doc, aiCategory: category, aiConfidence: confidence });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ error: error.message });
    }
  }
);

// PATCH /api/documents/:id/favorite
router.patch("/:id/favorite", authenticate, async (req, res) => {
  try {
    const doc = await Document.findOne({
      _id: req.params.id,
      userId: req.user.uid,
    });
    if (!doc) return res.status(404).json({ error: "Document not found" });

    doc.isFavorite = !doc.isFavorite;
    await doc.save();
    res.json({ isFavorite: doc.isFavorite });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /api/documents/:id
router.patch("/:id", authenticate, async (req, res) => {
  try {
    const { name, category, description, tags } = req.body;
    const doc = await Document.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.uid },
      { $set: { name, category, description, tags } },
      { new: true, runValidators: true }
    );
    if (!doc) return res.status(404).json({ error: "Document not found" });
    res.json({ document: doc });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/documents/:id
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const doc = await Document.findOne({
      _id: req.params.id,
      userId: req.user.uid,
    });
    if (!doc) return res.status(404).json({ error: "Document not found" });

    // Remove from Cloudinary
    try {
      await cloudinary.uploader.destroy(doc.cloudinaryPublicId, {
        resource_type: "raw",
      });
    } catch (err) {
      console.warn("Cloudinary delete warning:", err.message);
    }

    await doc.deleteOne();
    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
