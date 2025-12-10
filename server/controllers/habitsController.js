const Habit = require("../models/Habit");

// GET all habits
exports.getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(habits);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// CREATE a habit
exports.createHabit = async (req, res) => {
  try {
    const { title, description, frequency } = req.body;

    const habit = new Habit({
      user: req.user.id,
      title,
      description,
      frequency,
    });

    await habit.save();
    res.json(habit);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// UPDATE a habit
exports.updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(habit);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// DELETE a habit
exports.deleteHabit = async (req, res) => {
  try {
    await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    res.json({ msg: "Habit deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// MARK habit as completed
exports.completeHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!habit) return res.status(404).json({ msg: "Habit not found" });

    const now = new Date();
    const last = habit.lastCompleted ? new Date(habit.lastCompleted) : null;

    if (last) {
      const diff = Math.floor((now - last) / (1000 * 60 * 60 * 24));

      if (diff === 1) habit.streak += 1;
      else if (diff > 1) habit.streak = 1;
    } else {
      habit.streak = 1;
    }

    habit.lastCompleted = now;

    await habit.save();

    res.json(habit);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
