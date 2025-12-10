// client/src/components/HabitCard.jsx
import React from "react";

export default function HabitCard({ habit, onEdit, onDelete, onComplete }) {
  return (
    <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 shadow flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">{habit.title}</h2>
        <span className="px-2 py-1 text-xs bg-purple-700 rounded capitalize">
          {habit.frequency}
        </span>
      </div>

      <p className="text-slate-400 text-sm">{habit.description}</p>

      <div className="flex justify-between">
        <span className="text-green-400 text-sm">
          🔥 Streak: {habit.streak}
        </span>

        {habit.lastCompleted && (
          <span className="text-xs text-slate-500">
            Last: {new Date(habit.lastCompleted).toLocaleDateString()}
          </span>
        )}
      </div>

      <div className="flex justify-end gap-4 mt-2">
        <button onClick={onComplete} className="text-green-400 hover:underline">
          Done
        </button>
        <button onClick={onEdit} className="text-blue-400 hover:underline">
          Edit
        </button>
        <button onClick={onDelete} className="text-red-400 hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
