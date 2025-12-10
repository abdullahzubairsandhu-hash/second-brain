// server/controllers/tasksController.js
const Task = require("../models/Task");

// Get all tasks for logged-in user
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Create task
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, priority, deadline } = req.body;

    const task = new Task({
      user: req.user.id,
      title,
      description,
      status,
      priority,
      deadline,
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    res.json({ msg: "Task removed" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
