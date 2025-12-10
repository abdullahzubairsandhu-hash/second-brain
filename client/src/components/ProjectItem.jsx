// client/src/components/ProjectItem.jsx
import React from "react";
import api from "../utils/api";

export default function ProjectItem({ project, onEdit, onDeleted }) {
  const removeProject = async () => {
    if (!confirm("Delete this project?")) return;
    try {
      await api.delete(`/projects/${project._id}`);
      onDeleted(project._id);
    } catch (err) {
      console.error("delete error:", err);
      alert("Failed to delete");
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold">{project.title}</h2>

      <p className="text-slate-300 mt-1 text-sm">{project.description}</p>

      <div className="mt-3 flex flex-wrap gap-1">
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            project.status === "completed"
              ? "bg-green-700"
              : project.status === "in-progress"
              ? "bg-blue-700"
              : project.status === "on-hold"
              ? "bg-yellow-600"
              : "bg-slate-700"
          }`}
        >
          {project.status}
        </span>

        {project.tags &&
          project.tags.map((t) => (
            <span key={t} className="px-2 py-1 rounded-full bg-slate-800 text-xs">
              #{t}
            </span>
          ))}
      </div>

      {project.deadline && (
        <div className="mt-2 text-xs text-slate-400">
          Deadline: {new Date(project.deadline).toLocaleDateString()}
        </div>
      )}

      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={onEdit}
          className="px-3 py-1 rounded-md bg-slate-700 hover:bg-slate-600 text-sm"
        >
          Edit
        </button>
        <button
          onClick={removeProject}
          className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-sm text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
