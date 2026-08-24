const mongoose = require("mongoose");

const resumeVersionSchema = new mongoose.Schema(
  {
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    versionNumber: {
      type: Number,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    extractedText: {
      type: String,
      default: "",
    },

    analysis: {
      score: {
        type: Number,
        default: 0,
      },

      strengths: {
        type: [String],
        default: [],
      },

      weaknesses: {
        type: [String],
        default: [],
      },

      suggestions: {
        type: [String],
        default: [],
      },

      skills: {
        type: [String],
        default: [],
      },
    },
  },
  {
    timestamps: true,
  }
);

resumeVersionSchema.index(
  { resume: 1, versionNumber: 1 },
  { unique: true }
);

module.exports = mongoose.model("ResumeVersion", resumeVersionSchema);