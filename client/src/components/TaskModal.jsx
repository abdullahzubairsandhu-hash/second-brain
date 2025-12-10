import React, { useState, useEffect } from "react";

export default function TaskModal({ isOpen, onClose, onSave, initial }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [status, setStatus] = useState("todo");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || "");
      setDescription(initial.description || "");
      setPriority(initial.priority || "medium");
      setStatus(initial.status || "todo");
      setDeadline(initial.deadline ? initial.deadline.slice(0, 10) : "");
    }
  }, [initial]);

  if (!isOpen) return null;

  const saveTask = () => {
    onSave({ title, description, priority, status, deadline });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 p-6 rounded-2xl w-full max-w-lg border border-slate-700 shadow-xl">
        <h2 className="text-xl font-bold mb-4">{initial ? "Edit Task" : "New Task"}</h2>

        <input
          className="w-full mb-3 p-3 rounded-lg bg-slate-800 border border-slate-700"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full mb-3 p-3 rounded-lg bg-slate-800 border border-slate-700"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex gap-3 mb-3">
          <select
            className="flex-1 p-3 rounded-lg bg-slate-800 border border-slate-700"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>low</option>
            <option>medium</option>
            <option>high</option>
          </select>

          <select
            className="flex-1 p-3 rounded-lg bg-slate-800 border border-slate-700"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>todo</option>
            <option>in-progress</option>
            <option>done</option>
          </select>
        </div>

        <input
          type="date"
          className="w-full mb-3 p-3 rounded-lg bg-slate-800 border border-slate-700"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-700">
            Cancel
          </button>
          <button onClick={saveTask} className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
