const express = require("express");
const router = express.Router();

const Analysis = require("../models/Analysis");
const auth = require("../middleware/auth");

// GET /api/insights
// Get resume insights for logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const analyses = await Analysis.find({
      user: userId,
    })
      .populate("resume", "originalName")
      .sort({ createdAt: -1 })
      .limit(10);

    if (!analyses.length) {
      return res.status(200).json({
        message: "No resume analyses found",
        insights: {
          averageMatchScore: 0,
          averageAtsScore: 0,
          topSkills: [],
          missingSkills: [],
          strengths: [],
          weaknesses: [],
          suggestions: [],
        },
        analyses: [],
      });
    }

    // Calculate average scores
    const totalMatchScore = analyses.reduce(
      (sum, analysis) => sum + (analysis.matchScore || 0),
      0
    );

    const totalAtsScore = analyses.reduce(
      (sum, analysis) => sum + (analysis.atsScore || 0),
      0
    );

    const averageMatchScore = Math.round(
      totalMatchScore / analyses.length
    );

    const averageAtsScore = Math.round(
      totalAtsScore / analyses.length
    );

    // Collect skills
    const matchedSkills = analyses.flatMap(
      (analysis) => analysis.matchedSkills || []
    );

    const missingSkills = analyses.flatMap(
      (analysis) => analysis.missingSkills || []
    );

    const strengths = analyses.flatMap(
      (analysis) => analysis.strengths || []
    );

    const weaknesses = analyses.flatMap(
      (analysis) => analysis.weaknesses || []
    );

    const suggestions = analyses.flatMap(
      (analysis) => analysis.suggestions || []
    );

    // Count repeated skills
    const countOccurrences = (items) => {
      const counts = {};

      items.forEach((item) => {
        const key = item.trim();

        if (!key) return;

        counts[key] = (counts[key] || 0) + 1;
      });

      return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({
          name,
          count,
        }));
    };

    return res.status(200).json({
      message: "Insights fetched successfully",

      insights: {
        averageMatchScore,
        averageAtsScore,

        topSkills: countOccurrences(matchedSkills).slice(0, 10),

        missingSkills: countOccurrences(missingSkills).slice(0, 10),

        strengths: [...new Set(strengths)].slice(0, 10),

        weaknesses: [...new Set(weaknesses)].slice(0, 10),

        suggestions: [...new Set(suggestions)].slice(0, 10),
      },

      analyses,
    });
  } catch (error) {
    console.error("Insights error:", error);

    return res.status(500).json({
      message: "Failed to fetch insights",
      error: error.message,
    });
  }
});

module.exports = router;