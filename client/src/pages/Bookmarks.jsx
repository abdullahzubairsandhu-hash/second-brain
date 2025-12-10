// client/src/pages/Bookmarks.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";
import BookmarkItem from "../components/BookmarkItem";
import BookmarkModal from "../components/BookmarkModal";

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/bookmarks");
      setBookmarks(res.data || []);
    } catch (err) {
      console.error("fetchBookmarks error:", err);
      alert(err?.response?.data?.msg || "Failed to load bookmarks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleSave = (bm) => {
    const idx = bookmarks.findIndex((b) => b._id === bm._id);
    if (idx === -1) setBookmarks((p) => [bm, ...p]);
    else {
      const copy = [...bookmarks];
      copy[idx] = bm;
      setBookmarks(copy);
    }
    setOpenModal(false);
    setEditing(null);
  };

  const handleDeleteLocal = (id) => {
    setBookmarks((p) => p.filter((b) => b._id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Bookmarks</h1>
        <div>
          <button
            onClick={() => {
              setEditing(null);
              setOpenModal(true);
            }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
          >
            + Add Bookmark
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-slate-400">Loading bookmarks...</div>
      ) : bookmarks.length === 0 ? (
        <div className="text-slate-400">No bookmarks yet — add your first one.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {bookmarks.map((b) => (
            <BookmarkItem
              key={b._id}
              bookmark={b}
              onEdit={() => {
                setEditing(b);
                setOpenModal(true);
              }}
              onDeleted={(id) => handleDeleteLocal(id)}
            />
          ))}
        </div>
      )}

      <BookmarkModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditing(null);
        }}
        bookmark={editing}
        onSave={handleSave}
      />
    </div>
  );
}
