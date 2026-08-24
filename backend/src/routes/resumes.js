const express = require("express");
const router = express.Router();

const Resume = require("../models/Resume");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

// ======================================================
// POST /api/resumes
// Upload a resume
// ======================================================
router.post(
  "/",
  auth,
  (req, res, next) => {
    console.log("AUTH PASSED");
    console.log("User:", req.user);
    next();
  },
  upload.single("resume"),
  async (req, res) => {
    try {
      console.log("MULTER FINISHED");
      console.log("Uploaded file:", req.file);

      if (!req.file) {
        return res.status(400).json({
          message: "Resume file is required",
        });
      }

      const resume = await Resume.create({
        user: req.user.id,
        originalName: req.file.originalname,
        fileName: req.file.filename,
        filePath: req.file.path,
        mimeType: req.file.mimetype,
        size: req.file.size,
      });

      console.log("Resume saved:", resume._id);

      return res.status(201).json({
        message: "Resume uploaded successfully",
        resume,
      });
    } catch (error) {
      console.error("Resume upload error:", error);

      return res.status(500).json({
        message: "Failed to upload resume",
        error: error.message,
      });
    }
  }
);

// ======================================================
// GET /api/resumes
// Get all resumes of logged-in user
// ======================================================
router.get("/", auth, async (req, res) => {
  try {
    const resumes = await Resume.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      resumes,
    });
  } catch (error) {
    console.error("Get resumes error:", error);

    return res.status(500).json({
      message: "Failed to fetch resumes",
      error: error.message,
    });
  }
});

// ======================================================
// GET /api/resumes/:id
// Get one resume
// ======================================================
router.get("/:id", auth, async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    return res.status(200).json({
      resume,
    });
  } catch (error) {
    console.error("Get resume error:", error);

    return res.status(500).json({
      message: "Failed to fetch resume",
      error: error.message,
    });
  }
});

// ======================================================
// DELETE /api/resumes/:id
// Delete a resume
// ======================================================
router.delete("/:id", auth, async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    return res.status(200).json({
      message: "Resume deleted successfully",
    });
  } catch (error) {
    console.error("Delete resume error:", error);

    return res.status(500).json({
      message: "Failed to delete resume",
      error: error.message,
    });
  }
});

module.exports = router;