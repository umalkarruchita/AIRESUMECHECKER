const express = require("express");
const router = express.Router();

const Analysis = require("../models/Analysis");
const auth = require("../middleware/auth");

// ======================================================
// GET /api/history
// Get analysis history of logged-in user
// ======================================================
router.get("/", auth, async (req, res) => {
  try {
    const history = await Analysis.find({
      user: req.user.id,
    })
      .populate("resume", "originalName fileName")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Analysis history fetched successfully",
      history,
    });
  } catch (error) {
    console.error("History error:", error);

    return res.status(500).json({
      message: "Failed to fetch analysis history",
      error: error.message,
    });
  }
});

// ======================================================
// GET /api/history/:id
// Get one analysis from history
// ======================================================
router.get("/:id", auth, async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("resume", "originalName fileName");

    if (!analysis) {
      return res.status(404).json({
        message: "Analysis history not found",
      });
    }

    return res.status(200).json({
      analysis,
    });
  } catch (error) {
    console.error("Get history item error:", error);

    return res.status(500).json({
      message: "Failed to fetch history item",
      error: error.message,
    });
  }
});

// ======================================================
// DELETE /api/history/:id
// Delete one analysis from history
// ======================================================
router.delete("/:id", auth, async (req, res) => {
  try {
    const analysis = await Analysis.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!analysis) {
      return res.status(404).json({
        message: "Analysis history not found",
      });
    }

    return res.status(200).json({
      message: "Analysis history deleted successfully",
    });
  } catch (error) {
    console.error("Delete history error:", error);

    return res.status(500).json({
      message: "Failed to delete history item",
      error: error.message,
    });
  }
});

module.exports = router;