// server/controllers/bookmarksController.js
const Bookmark = require("../models/Bookmark");

// GET /api/bookmarks
exports.getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (err) {
    console.error("getBookmarks error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// POST /api/bookmarks
exports.createBookmark = async (req, res) => {
  try {
    const { title, url, description, tags, favorite, favicon } = req.body;

    if (!url || typeof url !== "string") {
      return res.status(400).json({ msg: "Valid URL is required" });
    }

    const bookmark = new Bookmark({
      user: req.user.id,
      title: title && title.trim() ? title.trim() : url,
      url: url.trim(),
      description: description || "",
      tags: Array.isArray(tags) ? tags : (typeof tags === "string" && tags ? tags.split(",").map(t => t.trim()) : []),
      favorite: !!favorite,
      favicon: favicon || ""
    });

    await bookmark.save();
    res.status(201).json(bookmark);
  } catch (err) {
    console.error("createBookmark error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// PUT /api/bookmarks/:id
exports.updateBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) return res.status(404).json({ msg: "Bookmark not found" });
    if (bookmark.user.toString() !== req.user.id) return res.status(403).json({ msg: "Not authorized" });

    const { title, url, description, tags, favorite, favicon } = req.body;
    if (title !== undefined) bookmark.title = title;
    if (url !== undefined) bookmark.url = url;
    if (description !== undefined) bookmark.description = description;
    if (tags !== undefined) bookmark.tags = Array.isArray(tags) ? tags : (typeof tags === "string" ? tags.split(",").map(t=>t.trim()) : []);
    if (favorite !== undefined) bookmark.favorite = !!favorite;
    if (favicon !== undefined) bookmark.favicon = favicon;

    await bookmark.save();
    res.json(bookmark);
  } catch (err) {
    console.error("updateBookmark error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// DELETE /api/bookmarks/:id
exports.deleteBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) return res.status(404).json({ msg: "Bookmark not found" });
    if (bookmark.user.toString() !== req.user.id) return res.status(403).json({ msg: "Not authorized" });

    await bookmark.remove();
    res.json({ msg: "Bookmark removed", id: req.params.id });
  } catch (err) {
    console.error("deleteBookmark error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
