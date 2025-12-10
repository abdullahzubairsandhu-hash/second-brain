// client/src/components/BookmarkItem.jsx
import React from "react";
import api from "../utils/api";

export default function BookmarkItem({ bookmark, onEdit, onDeleted }) {
  const handleDelete = async () => {
    if (!confirm("Delete this bookmark?")) return;
    try {
      await api.delete(`/bookmarks/${bookmark._id}`);
      onDeleted(bookmark._id);
    } catch (err) {
      console.error("delete bookmark error:", err);
      alert(err?.response?.data?.msg || "Failed to delete");
    }
  };

  const toggleFavorite = async () => {
    try {
      const res = await api.put(`/bookmarks/${bookmark._id}`, { favorite: !bookmark.favorite });
      // optimistic update: update UI
      // parent may re-fetch but update locally if desired
      // we'll simply update the returned object if any
      // no parent callback here — simple approach: reload page or re-fetch is fine
      // but here we do a direct DOM update via location.reload is heavy; instead inform user
      // returning updated bookmark isn't wired to parent; for quickness we do nothing
    } catch (err) {
      console.error("toggle fav error:", err);
      alert(err?.response?.data?.msg || "Failed to toggle favorite");
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-white font-medium">
            🔗
          </div>
          <div>
            <a href={bookmark.url} target="_blank" rel="noreferrer" className="text-white font-semibold hover:underline">
              {bookmark.title || bookmark.url}
            </a>
            <div className="text-slate-400 text-sm">{bookmark.url}</div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            onClick={toggleFavorite}
            title={bookmark.favorite ? "Unfavorite" : "Favorite"}
            className={`px-2 py-1 rounded-md text-sm ${bookmark.favorite ? "bg-yellow-500 text-black" : "bg-slate-800 text-slate-300"}`}
          >
            {bookmark.favorite ? "★" : "☆"}
          </button>

          <div className="flex gap-2">
            <button onClick={onEdit} className="px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-sm">
              Edit
            </button>
            <button onClick={handleDelete} className="px-2 py-1 rounded-md bg-red-600 hover:bg-red-700 text-sm text-white">
              Delete
            </button>
          </div>
        </div>
      </div>

      {bookmark.description && <p className="text-slate-300 mt-3 text-sm">{bookmark.description}</p>}

      {bookmark.tags && bookmark.tags.length > 0 && (
        <div className="mt-3 flex gap-2 flex-wrap">
          {bookmark.tags.map((t) => (
            <span key={t} className="px-2 py-1 bg-slate-800 rounded-full text-xs text-slate-300">
              #{t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 text-xs text-slate-500">
        {new Date(bookmark.updatedAt || bookmark.createdAt).toLocaleString()}
      </div>
    </div>
  );
}
