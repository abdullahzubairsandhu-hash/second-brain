// client/src/components/BookmarkModal.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function BookmarkModal({ open, onClose, bookmark, onSave }) {
  const [title, setTitle] = useState(bookmark?.title || "");
  const [url, setUrl] = useState(bookmark?.url || "");
  const [description, setDescription] = useState(bookmark?.description || "");
  const [tags, setTags] = useState(bookmark?.tags ? bookmark.tags.join(", ") : "");
  const [favorite, setFavorite] = useState(!!bookmark?.favorite);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(bookmark?.title || "");
    setUrl(bookmark?.url || "");
    setDescription(bookmark?.description || "");
    setTags(bookmark?.tags ? bookmark.tags.join(", ") : "");
    setFavorite(!!bookmark?.favorite);
  }, [bookmark, open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url || !url.trim()) {
      alert("URL is required");
      return;
    }
    setSaving(true);

    const payload = {
      title: title && title.trim() ? title.trim() : url.trim(),
      url: url.trim(),
      description,
      tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      favorite,
    };

    try {
      let res;
      if (bookmark && bookmark._id) {
        res = await api.put(`/bookmarks/${bookmark._id}`, payload);
      } else {
        res = await api.post("/bookmarks", payload);
      }
      onSave(res.data);
      onClose();
    } catch (err) {
      console.error("bookmark save error:", err);
      alert(err?.response?.data?.msg || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <h3 className="text-xl font-semibold mb-4">{bookmark ? "Edit Bookmark" : "Add Bookmark"}</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            placeholder="Title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            placeholder="URL (https://...)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <textarea
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            rows={4}
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={favorite} onChange={(e) => setFavorite(e.target.checked)} />
              <span className="text-sm text-slate-300">Favorite</span>
            </label>

            <div className="flex-1 text-right">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-slate-700 mr-2">Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
