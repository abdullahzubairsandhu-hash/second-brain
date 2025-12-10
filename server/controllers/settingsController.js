// server/controllers/settingsController.js
const Setting = require("../models/Setting");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.getSettings = async (req, res) => {
  try {
    let s = await Setting.findOne({ user: req.user.id });
    if (!s) {
      s = new Setting({ user: req.user.id });
      await s.save();
    }
    res.json(s);
  } catch (err) {
    console.error("getSettings:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const updates = req.body;
    let s = await Setting.findOneAndUpdate({ user: req.user.id }, updates, { new: true, upsert: true });
    res.json(s);
  } catch (err) {
    console.error("updateSettings:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Change password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return res.status(400).json({ msg: "Missing fields" });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Current password incorrect" });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    res.json({ msg: "Password changed" });
  } catch (err) {
    console.error("changePassword:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Export user data as JSON (notes/snippets/tasks/...)
// For simplicity we will aggregate a few collections. You can extend as needed.
exports.exportData = async (req, res) => {
  try {
    const userId = req.user.id;
    const Note = require("../models/Note");
    const Task = require("../models/Task");
    const Snippet = require("../models/Snippet");
    const Bookmark = require("../models/Bookmark");
    const Project = require("../models/Project");
    const Habit = require("../models/Habit");
    const InterviewQA = require("../models/InterviewQA");
    const ResumeVersion = require("../models/ResumeVersion");

    const [notes, tasks, snippets, bookmarks, projects, habits, interviewQAs, resumes] = await Promise.all([
      Note.find({ user: userId }),
      Task.find({ user: userId }),
      Snippet.find({ user: userId }),
      Bookmark.find({ user: userId }),
      Project.find({ user: userId }),
      Habit.find({ user: userId }),
      InterviewQA.find({ user: userId }),
      ResumeVersion.find({ user: userId }),
    ]);

    const payload = { notes, tasks, snippets, bookmarks, projects, habits, interviewQAs, resumes };
    res.setHeader('Content-Disposition', 'attachment; filename="second_brain_export.json"');
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(payload, null, 2));
  } catch (err) {
    console.error("exportData:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Delete account (irreversible)
exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.user.id;
    // delete related docs (best-effort)
    const models = ["Note","Task","Snippet","Bookmark","Project","Habit","InterviewQA","ResumeVersion","Setting"];
    for (const name of models) {
      try {
        const m = require(`../models/${name}`);
        await m.deleteMany({ user: userId });
      } catch (e) {
        // ignore if model missing
      }
    }
    await User.findByIdAndDelete(userId);
    res.json({ msg: "Account deleted" });
  } catch (err) {
    console.error("deleteAccount:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
