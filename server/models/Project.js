// server/models/Project.js
const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    title: { type: String, required: true },
    description: { type: String, default: "" },

    status: {
      type: String,
      enum: ["not-started", "in-progress", "completed", "on-hold"],
      default: "not-started",
    },

    deadline: { type: Date, default: null },

    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", ProjectSchema);
