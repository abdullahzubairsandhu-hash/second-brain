// server/models/Setting.js
const mongoose = require("mongoose");

const SettingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    theme: { type: String, enum: ["light","dark"], default: "dark" },
    notifications: {
      reminders: { type: Boolean, default: true },
      email: { type: Boolean, default: false },
      push: { type: Boolean, default: false }
    },
    profile: {
      name: { type: String },
      bio: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Setting", SettingSchema);
