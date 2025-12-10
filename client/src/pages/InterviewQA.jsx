// client/src/pages/InterviewQA.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";
import InterviewCard from "../components/InterviewCard";
import InterviewModal from "../components/InterviewModal";

export default function InterviewQA() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("all");

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await api.get("/interview-qa");
      setItems(res.data || []);
    } catch (err) {
      console.error("fetch Interview Q/A:", err);
      alert("Failed to load interview Q/A");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const createItem = async (data) => {
    try {
      const res = await api.post("/interview-qa", data);
      setItems(prev => [res.data, ...prev]);
      setModalOpen(false);
    } catch (err) {
      console.error("create item:", err);
      alert("Failed to create");
    }
  };

  const updateItem = async (data) => {
    try {
      const res = await api.put(`/interview-qa/${editing._id}`, data);
      setItems(prev => prev.map(i => i._id === res.data._id ? res.data : i));
      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      console.error("update item:", err);
      alert("Failed to update");
    }
  };

  const deleteItem = async (id) => {
    if (!confirm("Delete this item?")) return;
    try {
      await api.delete(`/interview-qa/${id}`);
      setItems(prev => prev.filter(i => i._id !== id));
    } catch (err) {
      console.error("delete item:", err);
      alert("Failed to delete");
    }
  };

  const filtered = filter === "all" ? items : items.filter(i => i.category === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Interview Q/A</h1>
        <div className="flex items-center gap-3">
          <select value={filter} onChange={e=>setFilter(e.target.value)} className="bg-slate-800 p-2 rounded">
            <option value="all">All</option>
            <option value="general">General</option>
            <option value="tech">Technical</option>
            <option value="behavioral">Behavioral</option>
            <option value="system-design">System Design</option>
            <option value="product">Product/PM</option>
          </select>

          <button onClick={()=>{setEditing(null); setModalOpen(true)}}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md">
            + Add
          </button>
        </div>
      </div>

      {loading ? <div className="text-slate-400">Loading...</div> :
        filtered.length === 0 ? <div className="text-slate-400">No items yet.</div> :
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(item => (
            <InterviewCard key={item._id} item={item}
              onEdit={() => { setEditing(item); setModalOpen(true); }}
              onDelete={() => deleteItem(item._id)}
            />
          ))}
        </div>
      }

      <InterviewModal
        open={modalOpen}
        onClose={()=>{ setModalOpen(false); setEditing(null); }}
        onSave={editing ? updateItem : createItem}
        initial={editing}
      />
    </div>
  );
}
