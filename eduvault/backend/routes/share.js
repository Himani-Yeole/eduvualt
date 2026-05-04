const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");
const { authenticate } = require("../middleware/auth");
const Share = require("../models/Share");
const Document = require("../models/Document");

// POST /api/share – create share link
router.post("/", authenticate, async (req, res) => {
  try {
    const { documentId, expiryHours = 24, password } = req.body;

    const doc = await Document.findOne({
      _id: documentId,
      userId: req.user.uid,
    });
    if (!doc) return res.status(404).json({ error: "Document not found" });

    const token = uuidv4();
    const expiresAt = new Date(Date.now() + expiryHours * 60 * 60 * 1000);

    let hashedPassword = null;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const share = new Share({
      documentId,
      userId: req.user.uid,
      token,
      password: hashedPassword,
      expiresAt,
    });

    await share.save();

    const shareUrl = `${process.env.CLIENT_URL}/shared/${token}`;
    res.status(201).json({ shareUrl, token, expiresAt });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/share/my – get all shares for user
router.get("/my", authenticate, async (req, res) => {
  try {
    const shares = await Share.find({ userId: req.user.uid, isActive: true })
      .populate("documentId", "name category cloudinaryUrl")
      .sort({ createdAt: -1 });
    res.json({ shares });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/share/:token – public access (no auth required)
router.get("/:token", async (req, res) => {
  try {
    const share = await Share.findOne({
      token: req.params.token,
      isActive: true,
      expiresAt: { $gt: new Date() },
    }).populate("documentId");

    if (!share) {
      return res.status(404).json({ error: "Share link not found or expired" });
    }

    // If password protected, just return metadata first
    if (share.password) {
      return res.json({
        requiresPassword: true,
        documentName: share.documentId.name,
        category: share.documentId.category,
        expiresAt: share.expiresAt,
      });
    }

    // Increment access
    share.accessCount += 1;
    await share.save();

    res.json({
      requiresPassword: false,
      document: share.documentId,
      expiresAt: share.expiresAt,
      accessCount: share.accessCount,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/share/:token/access – password-protected access
router.post("/:token/access", async (req, res) => {
  try {
    const { password } = req.body;
    const share = await Share.findOne({
      token: req.params.token,
      isActive: true,
      expiresAt: { $gt: new Date() },
    }).populate("documentId");

    if (!share) {
      return res.status(404).json({ error: "Share link not found or expired" });
    }

    if (share.password) {
      const isValid = await bcrypt.compare(password, share.password);
      if (!isValid) {
        return res.status(401).json({ error: "Incorrect password" });
      }
    }

    share.accessCount += 1;
    await share.save();

    res.json({
      document: share.documentId,
      expiresAt: share.expiresAt,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/share/:token – revoke share
router.delete("/:token", authenticate, async (req, res) => {
  try {
    await Share.findOneAndUpdate(
      { token: req.params.token, userId: req.user.uid },
      { isActive: false }
    );
    res.json({ message: "Share link revoked" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
