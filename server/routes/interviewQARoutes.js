// server/routes/interviewQARoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getInterviewQAs,
  createInterviewQA,
  updateInterviewQA,
  deleteInterviewQA
} = require("../controllers/interviewQAController");

router.get("/", auth, getInterviewQAs);
router.post("/", auth, createInterviewQA);
router.put("/:id", auth, updateInterviewQA);
router.delete("/:id", auth, deleteInterviewQA);

module.exports = router;
