import React from "react";

export default function TaskItem({ task, onEdit, onDelete }) {
  const priorityColors = {
    low: "bg-green-600",
    medium: "bg-yellow-500",
    high: "bg-red-600",
  };

  const statusColors = {
    todo: "bg-slate-600",
    "in-progress": "bg-blue-600",
    done: "bg-green-700",
  };

  return (
    <div className="p-4 rounded-xl bg-slate-800 border border-slate-700 shadow-md hover:shadow-lg transition-all">
      <div className="flex justify-between">
        <h3 className="text-lg font-semibold">{task.title}</h3>

        <div className="flex gap-2">
          <span className={`px-2 py-1 text-xs rounded ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
          <span className={`px-2 py-1 text-xs rounded ${statusColors[task.status]}`}>
            {task.status}
          </span>
        </div>
      </div>

      <p className="text-sm text-slate-400 mt-2">{task.description}</p>

      {task.deadline && (
        <p className="text-xs text-slate-500 mt-2">
          Deadline: {new Date(task.deadline).toLocaleDateString()}
        </p>
      )}

      <div className="flex justify-end gap-3 mt-3">
        <button onClick={() => onEdit(task)} className="text-blue-400 hover:underline">
          Edit
        </button>
        <button onClick={() => onDelete(task._id)} className="text-red-400 hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
