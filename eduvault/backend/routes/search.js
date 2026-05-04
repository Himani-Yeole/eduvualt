const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const Document = require("../models/Document");

const CATEGORY_INTENTS = {
  Certificates: ["certificate", "certificates", "cert", "award", "diploma", "achievement"],
  Marksheets: ["marksheet", "marksheets", "marks", "grade", "result", "transcript", "score", "academic"],
  Resume: ["resume", "cv", "curriculum", "vitae", "job"],
  Others: ["other", "others", "misc", "miscellaneous", "general"],
};

const extractCategoryFromQuery = (query) => {
  const lower = query.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_INTENTS)) {
    if (keywords.some((kw) => lower.includes(kw))) return category;
  }
  return null;
};

// GET /api/search?q=show my certificates
router.get("/", authenticate, async (req, res) => {
  try {
    const { q = "" } = req.query;
    if (!q.trim()) {
      return res.json({ documents: [], query: q, interpreted: null });
    }

    const userId = req.user.uid;
    const categoryMatch = extractCategoryFromQuery(q);

    let filter = { userId };
    const conditions = [];

    // Natural language category detection
    if (categoryMatch) {
      conditions.push({ category: categoryMatch });
    }

    // Text search
    const cleanQ = q.replace(/show|my|all|the|find|get|list/gi, "").trim();
    if (cleanQ.length > 1) {
      conditions.push({
        $or: [
          { name: { $regex: cleanQ, $options: "i" } },
          { tags: { $regex: cleanQ, $options: "i" } },
          { description: { $regex: cleanQ, $options: "i" } },
        ],
      });
    }

    if (conditions.length > 0) {
      filter.$or = conditions;
    }

    const docs = await Document.find(filter).sort({ createdAt: -1 }).limit(30);

    res.json({
      documents: docs,
      query: q,
      interpreted: categoryMatch || "text search",
      count: docs.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
