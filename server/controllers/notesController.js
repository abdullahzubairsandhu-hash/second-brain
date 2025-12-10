// server/controllers/notesController.js
const Note = require('../models/Note');

// GET /api/notes?search=&tag=&archived=
exports.getNotes = async (req, res) => {
  try {
    const userId = req.user.id;
    const { q, tag, archived } = req.query;

    const filter = { user: userId };
    if (archived === 'true') filter.archived = true;
    if (archived === 'false') filter.archived = false;
    if (tag) filter.tags = tag;
    if (q) filter.$text = { $search: q };

    const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1, createdAt: -1 });
    res.json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.getNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
    if (!note) return res.status(404).json({ msg: 'Note not found' });
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.createNote = async (req, res) => {
  try {
    const { title, content, tags, pinned } = req.body;
    const note = new Note({
      user: req.user.id,
      title: title || 'Untitled',
      content: content || '',
      tags: Array.isArray(tags) ? tags : (tags ? [tags] : []),
      pinned: !!pinned,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    await note.save();
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.updateNote = async (req, res) => {
  try {
    const { title, content, tags, pinned, archived } = req.body;
    const update = { updatedAt: new Date() };
    if (title !== undefined) update.title = title;
    if (content !== undefined) update.content = content;
    if (tags !== undefined) update.tags = Array.isArray(tags) ? tags : (tags ? [tags] : []);
    if (pinned !== undefined) update.pinned = pinned;
    if (archived !== undefined) update.archived = archived;

    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: update },
      { new: true }
    );
    if (!note) return res.status(404).json({ msg: 'Note not found' });
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!note) return res.status(404).json({ msg: 'Note not found' });
    res.json({ msg: 'Note removed' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};
