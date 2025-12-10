// client/src/components/NoteModal.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function NoteModal({ open, onClose, note, onSave }) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [tags, setTags] = useState(note?.tags ? note.tags.join(", ") : "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
    setTags(note?.tags ? note.tags.join(", ") : "");
  }, [note, open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || title.trim() === "") {
      alert("Title is required");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        content,
        tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      };

      let res;
      if (note && note._id) {
        res = await api.put(`/notes/${note._id}`, payload);
      } else {
        res = await api.post("/notes", payload);
      }

      onSave(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-2xl bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <h3 className="text-xl font-semibold mb-4">{note ? "Edit Note" : "New Note"}</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 bg-slate-800 rounded-lg border border-slate-700 focus:outline-none"
            placeholder="Title"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            className="w-full p-3 bg-slate-800 rounded-lg border border-slate-700 focus:outline-none"
            placeholder="Write your note (markdown supported)"
          />

          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full p-2 bg-slate-800 rounded-lg border border-slate-700 focus:outline-none"
            placeholder="Tags (comma separated)"
          />

          <div className="flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-slate-700">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
