// server/controllers/interviewQAController.js
const InterviewQA = require("../models/InterviewQA");

// GET all for user
exports.getInterviewQAs = async (req, res) => {
  try {
    const items = await InterviewQA.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error("getInterviewQAs error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// CREATE
exports.createInterviewQA = async (req, res) => {
  try {
    const { category, question, answer, tags } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ msg: "Question is required" });
    }

    const item = new InterviewQA({
      user: req.user.id,
      category: category || "general",
      question: question.trim(),
      answer: answer || "",
      tags: Array.isArray(tags) ? tags : (typeof tags === "string" ? tags.split(",").map(t=>t.trim()).filter(Boolean) : [])
    });

    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error("createInterviewQA error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// UPDATE
exports.updateInterviewQA = async (req, res) => {
  try {
    const updated = await InterviewQA.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error("updateInterviewQA error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// DELETE
exports.deleteInterviewQA = async (req, res) => {
  try {
    await InterviewQA.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ msg: "Deleted" });
  } catch (err) {
    console.error("deleteInterviewQA error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
