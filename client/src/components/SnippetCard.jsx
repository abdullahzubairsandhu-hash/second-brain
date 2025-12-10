import React from "react";

export default function SnippetCard({ snippet, onEdit, onDelete }) {
  const copy = () => navigator.clipboard.writeText(snippet.code);

  return (
    <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 shadow hover:shadow-xl transition-all
                    flex flex-col h-[350px]">   {/* ✅ FIXED HEIGHT */}

      <div className="flex justify-between">
        <h3 className="text-lg font-semibold truncate">{snippet.title}</h3>

        <span className="px-2 py-1 text-xs rounded bg-blue-700 capitalize">
          {snippet.language}
        </span>
      </div>

      {/* CODE BLOCK — scrollable */}
      <pre className="bg-slate-900 text-slate-300 p-3 rounded-lg mt-3 text-sm font-mono
                      overflow-auto flex-1">  {/* ✅ SCROLL AREA */}
        {snippet.code}
      </pre>

      {/* TAGS */}
      {snippet.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {snippet.tags.map((t) => (
            <span key={t} className="px-2 py-1 bg-slate-700 text-xs rounded">
              #{t}
            </span>
          ))}
        </div>
      )}

      {/* ACTIONS */}
      <div className="flex justify-end gap-4 mt-3">
        <button onClick={copy} className="text-green-400 hover:underline">
          Copy
        </button>

        <button onClick={() => onEdit(snippet)} className="text-blue-400 hover:underline">
          Edit
        </button>

        <button onClick={() => onDelete(snippet._id)} className="text-red-400 hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
