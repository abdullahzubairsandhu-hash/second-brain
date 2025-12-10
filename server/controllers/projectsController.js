// server/controllers/projectsController.js
const Project = require("../models/Project");

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    console.error("getProjects error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.createProject = async (req, res) => {
  try {
    const { title, description, status, deadline, tags } = req.body;

    const project = new Project({
      user: req.user.id,
      title,
      description,
      status: status || "not-started",
      deadline: deadline || null,
      tags: Array.isArray(tags)
        ? tags
        : typeof tags === "string"
        ? tags.split(",").map((t) => t.trim())
        : [],
    });

    await project.save();
    res.status(201).json(project);
  } catch (err) {
    console.error("createProject error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(project);
  } catch (err) {
    console.error("updateProject error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await Project.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ msg: "Project removed" });
  } catch (err) {
    console.error("deleteProject error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
