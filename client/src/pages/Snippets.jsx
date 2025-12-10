// client/src/pages/Snippets.jsx
import React, { useState, useEffect } from "react";
import api from "../utils/api";
import SnippetCard from "../components/SnippetCard";
import SnippetModal from "../components/SnippetModal";

export default function Snippets() {
  const [snippets, setSnippets] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSnippets = async () => {
    try {
      setLoading(true);
      // Call "/snippets" because api.baseURL already has /api
      const res = await api.get("/snippets");
      setSnippets(res.data || []);
    } catch (err) {
      console.error("fetchSnippets error:", err);
      alert(err?.response?.data?.msg || "Failed to load snippets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, []);

  const createSnippet = async (data) => {
    try {
      const res = await api.post("/snippets", data);
      setSnippets((prev) => [res.data, ...prev]);
      setModalOpen(false);
    } catch (err) {
      console.error("createSnippet error:", err);
      alert(err?.response?.data?.msg || "Failed to create snippet");
    }
  };

  const updateSnippet = async (data) => {
    try {
      const res = await api.put(`/snippets/${editing._id}`, data);
      setSnippets((prev) => prev.map((s) => (s._id === res.data._id ? res.data : s)));
      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      console.error("updateSnippet error:", err);
      alert(err?.response?.data?.msg || "Failed to update snippet");
    }
  };

  const deleteSnippet = async (id) => {
    if (!confirm("Delete this snippet?")) return;
    try {
      await api.delete(`/snippets/${id}`);
      setSnippets((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error("deleteSnippet error:", err);
      alert(err?.response?.data?.msg || "Failed to delete snippet");
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Code Snippets</h1>

        <button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
        >
          + New Snippet
        </button>
      </div>

      {loading ? (
        <div className="text-slate-400">Loading snippets...</div>
      ) : snippets.length === 0 ? (
        <div className="text-slate-400">No snippets yet — create your first one.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {snippets.map((snippet) => (
            <SnippetCard
              key={snippet._id}
              snippet={snippet}
              onEdit={(s) => {
                setEditing(s);
                setModalOpen(true);
              }}
              onDelete={deleteSnippet}
            />
          ))}
        </div>
      )}

      <SnippetModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={editing ? updateSnippet : createSnippet}
        initial={editing}
      />
    </div>
  );
}
