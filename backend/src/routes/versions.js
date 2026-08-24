const express = require("express");
const router = express.Router();

const Resume = require("../models/Resume");
const ResumeVersion = require("../models/ResumeVersion");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");


// ======================================================
// POST /api/versions/:resumeId
// Create a new version of a resume
// ======================================================
router.post(
  "/:resumeId",
  auth,
  upload.single("resume"),
  async (req, res) => {
    try {
      const { resumeId } = req.params;

      // Check whether resume belongs to logged-in user
      const resume = await Resume.findOne({
        _id: resumeId,
        user: req.user.id,
      });

      if (!resume) {
        return res.status(404).json({
          message: "Resume not found",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "Resume file is required",
        });
      }

      // Find latest version
      const latestVersion = await ResumeVersion.findOne({
        resume: resumeId,
      }).sort({ versionNumber: -1 });

      const versionNumber = latestVersion
        ? latestVersion.versionNumber + 1
        : 1;

      const version = await ResumeVersion.create({
        resume: resumeId,
        user: req.user.id,
        versionNumber,
        originalName: req.file.originalname,
        fileName: req.file.filename,
        filePath: req.file.path,
        mimeType: req.file.mimetype,
        size: req.file.size,
      });

      return res.status(201).json({
        message: "Resume version created successfully",
        version,
      });
    } catch (error) {
      console.error("Create resume version error:", error);

      return res.status(500).json({
        message: "Failed to create resume version",
        error: error.message,
      });
    }
  }
);


// ======================================================
// GET /api/versions/:resumeId
// Get all versions of a resume
// ======================================================
router.get("/:resumeId", auth, async (req, res) => {
  try {
    const { resumeId } = req.params;

    // Make sure resume belongs to logged-in user
    const resume = await Resume.findOne({
      _id: resumeId,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    const versions = await ResumeVersion.find({
      resume: resumeId,
      user: req.user.id,
    }).sort({ versionNumber: -1 });

    return res.status(200).json({
      versions,
    });
  } catch (error) {
    console.error("Get resume versions error:", error);

    return res.status(500).json({
      message: "Failed to fetch resume versions",
      error: error.message,
    });
  }
});


// ======================================================
// GET /api/versions/:resumeId/:versionId
// Get one specific version
// ======================================================
router.get(
  "/:resumeId/:versionId",
  auth,
  async (req, res) => {
    try {
      const { resumeId, versionId } = req.params;

      const version = await ResumeVersion.findOne({
        _id: versionId,
        resume: resumeId,
        user: req.user.id,
      });

      if (!version) {
        return res.status(404).json({
          message: "Resume version not found",
        });
      }

      return res.status(200).json({
        version,
      });
    } catch (error) {
      console.error("Get resume version error:", error);

      return res.status(500).json({
        message: "Failed to fetch resume version",
        error: error.message,
      });
    }
  }
);


// ======================================================
// DELETE /api/versions/:resumeId/:versionId
// Delete a resume version
// ======================================================
router.delete(
  "/:resumeId/:versionId",
  auth,
  async (req, res) => {
    try {
      const { resumeId, versionId } = req.params;

      const version = await ResumeVersion.findOneAndDelete({
        _id: versionId,
        resume: resumeId,
        user: req.user.id,
      });

      if (!version) {
        return res.status(404).json({
          message: "Resume version not found",
        });
      }

      return res.status(200).json({
        message: "Resume version deleted successfully",
      });
    } catch (error) {
      console.error("Delete resume version error:", error);

      return res.status(500).json({
        message: "Failed to delete resume version",
        error: error.message,
      });
    }
  }
);


module.exports = router;