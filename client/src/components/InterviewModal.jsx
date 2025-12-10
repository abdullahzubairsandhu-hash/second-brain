// client/src/components/InterviewModal.jsx
import React, { useEffect, useState } from "react";

export default function InterviewModal({ open, onClose, onSave, initial }) {
  const [category, setCategory] = useState("general");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [tags, setTags] = useState("");

  useEffect(()=>{
    if (initial) {
      setCategory(initial.category || "general");
      setQuestion(initial.question || "");
      setAnswer(initial.answer || "");
      setTags(initial.tags ? initial.tags.join(", ") : "");
    } else {
      setCategory("general");
      setQuestion("");
      setAnswer("");
      setTags("");
    }
  }, [initial, open]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    onSave({
      category,
      question,
      answer,
      tags: tags ? tags.split(",").map(t=>t.trim()).filter(Boolean): []
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <form onSubmit={submit} className="w-full max-w-2xl bg-slate-900 p-6 rounded-2xl border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">{initial ? "Edit" : "New"} Q/A</h3>
          <button type="button" onClick={onClose} className="text-slate-400">Close</button>
        </div>

        <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full p-2 mb-3 bg-slate-800 rounded">
          <option value="general">General</option>
          <option value="tech">Technical</option>
          <option value="behavioral">Behavioral</option>
          <option value="system-design">System Design</option>
          <option value="product">Product/PM</option>
        </select>

        <input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Question"
          className="w-full p-3 mb-3 rounded bg-slate-800" />

        <textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Answer (optional)"
          className="w-full p-3 mb-3 rounded bg-slate-800 min-h-[120px]" />

        <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="Tags (comma separated)"
          className="w-full p-2 mb-4 rounded bg-slate-800" />

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-700 rounded">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded text-white">Save</button>
        </div>
      </form>
    </div>
  );
}
