// client/src/components/NoteItem.jsx
import React from "react";
import api from "../utils/api";

export default function NoteItem({ note, onEdit, onDeleted }) {
  const handleDelete = async () => {
    if (!confirm("Delete this note?")) return;
    try {
      await api.delete(`/notes/${note._id}`);
      onDeleted(note._id);
    } catch (err) {
      console.error("Failed to delete", err);
      alert(err.response?.data?.msg || "Failed to delete note");
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 shadow-md">
      <div className="flex justify-between items-start gap-3">
        <h3 className="font-semibold text-white">{note.title}</h3>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="px-2 py-1 rounded-md text-sm bg-slate-800 hover:bg-slate-700"
            title="Edit"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="px-2 py-1 rounded-md text-sm bg-red-600 hover:bg-red-700 text-white"
            title="Delete"
          >
            Delete
          </button>
        </div>
      </div>

      <p className="text-slate-300 mt-3 text-sm leading-relaxed">
        {note.content ? (note.content.length > 180 ? note.content.slice(0, 180) + "…" : note.content) : "—"}
      </p>

      {note.tags && note.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {note.tags.map((t) => (
            <span key={t} className="text-xs bg-slate-800 px-2 py-1 rounded-full text-slate-300">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 text-xs text-slate-500">
        {new Date(note.updatedAt || note.createdAt).toLocaleString()}
      </div>
    </div>
  );
}
