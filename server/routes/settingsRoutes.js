// server/routes/settingsRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getSettings,
  updateSettings,
  changePassword,
  exportData,
  deleteAccount
} = require("../controllers/settingsController");

router.get("/", auth, getSettings);
router.put("/", auth, updateSettings);
router.post("/change-password", auth, changePassword);
router.get("/export", auth, exportData);
router.delete("/delete-account", auth, deleteAccount);

module.exports = router;
