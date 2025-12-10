const Snippet = require("../models/Snippet");

exports.getSnippets = async (req, res) => {
  try {
    const snippets = await Snippet.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(snippets);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};

exports.createSnippet = async (req, res) => {
  try {
    const { title, code, language, tags } = req.body;

    const snippet = new Snippet({
      user: req.user.id,
      title,
      code,
      language,
      tags,
    });

    await snippet.save();
    res.json(snippet);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};

exports.updateSnippet = async (req, res) => {
  try {
    const snippet = await Snippet.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    res.json(snippet);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};

exports.deleteSnippet = async (req, res) => {
  try {
    await Snippet.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    res.json({ msg: "Snippet deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};
