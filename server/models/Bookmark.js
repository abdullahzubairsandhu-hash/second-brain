// server/models/Bookmark.js
const mongoose = require("mongoose");

const BookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    url: { type: String, required: true },
    description: { type: String, default: "" },
    tags: { type: [String], default: [] },
    favorite: { type: Boolean, default: false },
    favicon: { type: String, default: "" }, // optional
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bookmark", BookmarkSchema);
