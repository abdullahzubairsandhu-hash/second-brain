const mongoose = require("mongoose");

const HabitSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly"],
      default: "daily",
    },
    streak: { type: Number, default: 0 },
    lastCompleted: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Habit", HabitSchema);
