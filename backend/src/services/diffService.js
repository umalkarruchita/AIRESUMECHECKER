const { diffWords, diffLines } = require("diff");

/**
 * Compare two pieces of text and return word-level changes.
 *
 * @param {string} oldText
 * @param {string} newText
 * @returns {Object}
 */
function compareText(oldText = "", newText = "") {
  const changes = diffWords(oldText, newText);

  const added = [];
  const removed = [];

  changes.forEach((part) => {
    if (part.added) {
      added.push(part.value);
    }

    if (part.removed) {
      removed.push(part.value);
    }
  });

  return {
    added,
    removed,
    changes,
  };
}

/**
 * Compare two resume versions line by line.
 *
 * @param {string} oldText
 * @param {string} newText
 * @returns {Object}
 */
function compareLines(oldText = "", newText = "") {
  const changes = diffLines(oldText, newText);

  const added = [];
  const removed = [];

  changes.forEach((part) => {
    if (part.added) {
      added.push(part.value);
    }

    if (part.removed) {
      removed.push(part.value);
    }
  });

  return {
    added,
    removed,
    changes,
  };
}

/**
 * Create a complete resume comparison.
 *
 * @param {string} oldText
 * @param {string} newText
 * @returns {Object}
 */
function compareResumes(oldText = "", newText = "") {
  if (!oldText || !newText) {
    throw new Error("Both resume versions are required");
  }

  const wordDiff = compareText(oldText, newText);
  const lineDiff = compareLines(oldText, newText);

  return {
    wordDiff,
    lineDiff,
    summary: {
      addedText: wordDiff.added.join(" ").trim(),
      removedText: wordDiff.removed.join(" ").trim(),
      addedCount: wordDiff.added.length,
      removedCount: wordDiff.removed.length,
    },
  };
}

module.exports = {
  compareText,
  compareLines,
  compareResumes,
};