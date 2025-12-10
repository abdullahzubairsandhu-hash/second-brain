// server/models/Snippet.js
const mongoose = require("mongoose");

const SnippetSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    code: { type: String, required: true },
    language: { type: String, default: "javascript" },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Snippet", SnippetSchema);
