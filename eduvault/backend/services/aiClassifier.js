const fetch = require("node-fetch");

const CATEGORIES = {
  Certificates: [
    "certificate",
    "certification",
    "award",
    "achievement",
    "diploma",
    "honor",
    "appreciation",
    "participation",
    "course",
    "completion",
    "training",
    "workshop",
    "seminar",
    "internship",
    "internship certificate",
    "merit",
    "distinction",
  ],
  Marksheets: [
    "marksheet",
    "mark sheet",
    "grade",
    "result",
    "transcript",
    "scorecard",
    "report card",
    "academic",
    "semester",
    "exam",
    "marks",
    "score",
    "gpa",
    "cgpa",
    "university",
    "college",
    "school",
    "board",
  ],
  Resume: [
    "resume",
    "cv",
    "curriculum vitae",
    "job application",
    "profile",
    "bio",
    "portfolio",
    "cover letter",
    "linkedin",
    "work experience",
    "employment",
    "skills",
    "objective",
  ],
};

/**
 * Classify document by filename using keyword matching.
 * Falls back to AI service if configured.
 */
const classifyDocument = async (filename, fileContent = "") => {
  const lowerName = filename.toLowerCase();
  const lowerContent = fileContent.toLowerCase();
  const combined = `${lowerName} ${lowerContent}`;

  // Try AI service first (if available)
  if (process.env.AI_SERVICE_URL) {
    try {
      const response = await fetch(`${process.env.AI_SERVICE_URL}/classify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename, content: fileContent }),
        timeout: 5000,
      });
      if (response.ok) {
        const data = await response.json();
        return {
          category: data.category || "Others",
          confidence: data.confidence || 70,
          tags: data.tags || [],
        };
      }
    } catch (err) {
      console.log("AI service unavailable, using local classifier");
    }
  }

  // Local keyword classifier
  let bestCategory = "Others";
  let bestScore = 0;

  for (const [category, keywords] of Object.entries(CATEGORIES)) {
    let score = 0;
    for (const kw of keywords) {
      if (combined.includes(kw)) {
        score += kw.split(" ").length; // multi-word keywords score higher
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }

  // Extract tags from filename
  const tags = lowerName
    .replace(/[_\-\.]/g, " ")
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 5);

  const confidence = bestScore > 0 ? Math.min(60 + bestScore * 8, 98) : 40;

  return {
    category: bestCategory,
    confidence,
    tags,
  };
};

module.exports = { classifyDocument };
