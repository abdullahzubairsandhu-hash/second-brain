// client/src/pages/Notes.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";
import NoteItem from "../components/NoteItem";
import NoteModal from "../components/NoteModal";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null); // note to edit or null

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.error("Failed to fetch notes", err);
      alert(err.response?.data?.msg || "Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
    
  }, []);

  const handleCreateClick = () => {
    setEditing(null);
    setOpenModal(true);
  };

  const handleSave = (note) => {
    // if existing note replace, otherwise prepend
    setNotes((prev) => {
      const idx = prev.findIndex((n) => n._id === note._id);
      if (idx === -1) return [note, ...prev];
      const copy = [...prev];
      copy[idx] = note;
      return copy;
    });
    setOpenModal(false);
  };

  const handleDeleteLocal = (id) => {
    setNotes((prev) => prev.filter((n) => n._id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notes</h1>
        <div>
          <button
            onClick={handleCreateClick}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md hover:opacity-95"
          >
            + New Note
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-slate-400">Loading notes...</div>
      ) : notes.length === 0 ? (
        <div className="text-slate-400">No notes yet — create your first one.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <NoteItem
              key={note._id}
              note={note}
              onEdit={() => {
                setEditing(note);
                setOpenModal(true);
              }}
              onDeleted={(id) => handleDeleteLocal(id)}
            />
          ))}
        </div>
      )}

      <NoteModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        note={editing}
        onSave={handleSave}
      />
    </div>
  );
}
