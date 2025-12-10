import React, { useState, useEffect } from "react";

export default function HabitModal({ isOpen, onClose, onSave, initial }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("daily");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setDescription(initial.description);
      setFrequency(initial.frequency);
    } else {
      setTitle("");
      setDescription("");
      setFrequency("daily");
    }
  }, [initial]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!title) return alert("Title required");
    onSave({ title, description, frequency });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 p-6 rounded-xl w-full max-w-md shadow-xl">
        <h2 className="text-xl font-semibold mb-4">
          {initial ? "Edit Habit" : "New Habit"}
        </h2>

        <div className="space-y-3">
          <input
            className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
            placeholder="Habit title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
            placeholder="Description..."
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <div className="flex justify-end gap-4 mt-5">
          <button onClick={onClose} className="text-slate-400 hover:underline">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-indigo-600 rounded-lg shadow"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
