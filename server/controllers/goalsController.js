const Goal = require("../models/Goal");

// GET all goals
exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// CREATE goal
exports.createGoal = async (req, res) => {
  try {
    const { title, description, progress, deadline, status } = req.body;

    const goal = new Goal({
      user: req.user.id,
      title,
      description,
      progress,
      deadline,
      status,
    });

    await goal.save();
    res.json(goal);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// UPDATE goal
exports.updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(goal);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// DELETE goal
exports.deleteGoal = async (req, res) => {
  try {
    await Goal.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ msg: "Goal removed" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
