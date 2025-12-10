import React, { useState, useEffect } from "react";

export default function GoalModal({ isOpen, onClose, onSave, initial }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    progress: 0,
    deadline: "",
    status: "not-started",
  });

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title,
        description: initial.description,
        progress: initial.progress,
        deadline: initial.deadline
          ? initial.deadline.split("T")[0]
          : "",
        status: initial.status,
      });
    } else {
      setForm({
        title: "",
        description: "",
        progress: 0,
        deadline: "",
        status: "not-started",
      });
    }
  }, [initial]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-slate-900 p-6 rounded-xl w-full max-w-lg border border-slate-700">
        <h2 className="text-xl font-bold mb-4">
          {initial ? "Edit Goal" : "New Goal"}
        </h2>

        <div className="space-y-3">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Goal title"
            className="w-full p-3 rounded bg-slate-800 border border-slate-700"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-3 rounded bg-slate-800 border border-slate-700 min-h-[100px]"
          />

          <input
            type="number"
            name="progress"
            value={form.progress}
            onChange={handleChange}
            min="0"
            max="100"
            className="w-full p-3 rounded bg-slate-800 border border-slate-700"
            placeholder="Progress (0–100)"
          />

          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            className="w-full p-3 rounded bg-slate-800 border border-slate-700"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full p-3 rounded bg-slate-800 border border-slate-700"
          >
            <option value="not-started">Not Started</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-slate-700"
          >
            Cancel
          </button>

          <button
            onClick={() => onSave(form)}
            className="px-4 py-2 rounded bg-emerald-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
