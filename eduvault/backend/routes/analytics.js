const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const Document = require("../models/Document");

// GET /api/analytics/summary
router.get("/summary", authenticate, async (req, res) => {
  try {
    const userId = req.user.uid;

    const [total, favorites, categoryStats, recentUploads] = await Promise.all([
      Document.countDocuments({ userId }),
      Document.countDocuments({ userId, isFavorite: true }),

      Document.aggregate([
        { $match: { userId } },
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),

      Document.aggregate([
        { $match: { userId } },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
        { $limit: 12 },
      ]),
    ]);

    const categoryData = categoryStats.map((c) => ({
      name: c._id,
      value: c.count,
    }));

    const monthNames = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec",
    ];
    const trendData = recentUploads.map((u) => ({
      month: monthNames[u._id.month - 1],
      year: u._id.year,
      uploads: u.count,
    }));

    res.json({
      total,
      favorites,
      categories: categoryData,
      uploadTrend: trendData,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
