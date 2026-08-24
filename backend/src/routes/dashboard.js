const express = require("express");
const router = express.Router();

const Resume = require("../models/Resume");
const Analysis = require("../models/Analysis");
const auth = require("../middleware/auth");

// GET /api/dashboard
// Get dashboard data for logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get resume count
    const resumeCount = await Resume.countDocuments({
      user: userId,
    });

    // Get analysis count
    const analysisCount = await Analysis.countDocuments({
      user: userId,
    });

    // Get latest resume
    const latestResume = await Resume.findOne({
      user: userId,
    }).sort({ createdAt: -1 });

    // Get latest analysis
    const latestAnalysis = await Analysis.findOne({
      user: userId,
    })
      .populate("resume", "originalName")
      .sort({ createdAt: -1 });

    // Get recent resumes
    const recentResumes = await Resume.find({
      user: userId,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    // Get recent analyses
    const recentAnalyses = await Analysis.find({
      user: userId,
    })
      .populate("resume", "originalName")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      message: "Dashboard data fetched successfully",

      stats: {
        resumeCount,
        analysisCount,
      },

      latestResume,

      latestAnalysis,

      recentResumes,

      recentAnalyses,
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    return res.status(500).json({
      message: "Failed to fetch dashboard data",
      error: error.message,
    });
  }
});

module.exports = router;