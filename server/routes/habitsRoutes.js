const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const {
  getHabits,
  createHabit,
  updateHabit,
  deleteHabit,
  completeHabit,
} = require("../controllers/habitsController");

router.get("/", auth, getHabits);
router.post("/", auth, createHabit);
router.put("/:id", auth, updateHabit);
router.delete("/:id", auth, deleteHabit);

// mark habit complete
router.post("/:id/complete", auth, completeHabit);

module.exports = router;
