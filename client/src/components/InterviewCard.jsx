// client/src/components/InterviewCard.jsx
import React from "react";

export default function InterviewCard({ item, onEdit, onDelete }) {
  return (
    <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 shadow flex flex-col">
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="text-lg font-semibold">{item.question}</h3>
          <div className="text-xs text-slate-400 mt-1">{item.category}</div>
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={onEdit} className="text-blue-400 hover:underline text-sm">Edit</button>
          <button onClick={onDelete} className="text-red-400 hover:underline text-sm">Delete</button>
        </div>
      </div>

      {item.answer && (
        <div className="mt-3 text-slate-300 text-sm whitespace-pre-wrap">{item.answer}</div>
      )}

      {item.tags?.length > 0 && (
        <div className="mt-3 flex gap-2 flex-wrap">
          {item.tags.map(t => <span key={t} className="text-xs bg-slate-700 px-2 py-1 rounded">#{t}</span>)}
        </div>
      )}

      <div className="text-xs text-slate-500 mt-3">
        {new Date(item.updatedAt || item.createdAt).toLocaleString()}
      </div>
    </div>
  );
}
