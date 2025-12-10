// client/src/components/ProjectModal.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function ProjectModal({ open, onClose, project, onSave }) {
  const [title, setTitle] = useState(project?.title || "");
  const [description, setDescription] = useState(project?.description || "");
  const [status, setStatus] = useState(project?.status || "not-started");
  const [deadline, setDeadline] = useState(project?.deadline?.slice(0, 10) || "");
  const [tags, setTags] = useState(project?.tags ? project.tags.join(", ") : "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(project?.title || "");
    setDescription(project?.description || "");
    setStatus(project?.status || "not-started");
    setDeadline(project?.deadline?.slice(0, 10) || "");
    setTags(project?.tags ? project.tags.join(", ") : "");
  }, [project, open]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");

    setSaving(true);

    const payload = {
      title,
      description,
      status,
      deadline: deadline || null,
      tags:
        tags.trim().length > 0
          ? tags.split(",").map((t) => t.trim()).filter(Boolean)
          : [],
    };

    try {
      let res;
      if (project?._id) {
        res = await api.put(`/projects/${project._id}`, payload);
      } else {
        res = await api.post("/projects", payload);
      }
      onSave(res.data);
      onClose();
    } catch (err) {
      console.error("save project error:", err);
      alert("Failed to save project");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <h3 className="text-xl font-semibold mb-4">
          {project ? "Edit Project" : "Create Project"}
        </h3>

        <form onSubmit={submit} className="space-y-4">
          <input
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            rows={4}
            placeholder="Project description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="not-started">Not Started</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="on-hold">On Hold</option>
          </select>

          <input
            type="date"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />

          <input
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-slate-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-md bg-gradient-to-r from-green-600 to-emerald-600 text-white"
            >
              {saving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
