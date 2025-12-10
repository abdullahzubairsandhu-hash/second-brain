import React from "react";

export default function GoalCard({ goal, onEdit, onDelete }) {
  return (
    <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">{goal.title}</h3>

        <span
          className={`text-xs px-2 py-1 rounded 
            ${
              goal.status === "completed"
                ? "bg-green-600"
                : goal.status === "in-progress"
                ? "bg-blue-600"
                : "bg-slate-600"
            }`}
        >
          {goal.status}
        </span>
      </div>

      <p className="text-slate-400 text-sm">{goal.description}</p>

      {goal.deadline && (
        <p className="text-xs text-slate-500">
          Deadline: {new Date(goal.deadline).toLocaleDateString()}
        </p>
      )}

      <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden mt-2">
        <div
          className="bg-emerald-500 h-full"
          style={{ width: `${goal.progress}%` }}
        />
      </div>

      <div className="flex justify-end gap-4 mt-4">
        <button className="text-blue-400 hover:underline" onClick={onEdit}>
          Edit
        </button>
        <button className="text-red-400 hover:underline" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
