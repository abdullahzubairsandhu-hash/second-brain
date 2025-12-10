// server/models/InterviewQA.js
const mongoose = require("mongoose");

const InterviewQASchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: { type: String, default: "general" }, // general, tech, behavioral, system-design, etc.
    question: { type: String, required: true },
    answer: { type: String, default: "" },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("InterviewQA", InterviewQASchema);
