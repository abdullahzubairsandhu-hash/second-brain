const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const {
  getSnippets,
  createSnippet,
  updateSnippet,
  deleteSnippet,
} = require("../controllers/snippetsController");

router.get("/", auth, getSnippets);
router.post("/", auth, createSnippet);
router.put("/:id", auth, updateSnippet);
router.delete("/:id", auth, deleteSnippet);

module.exports = router;
