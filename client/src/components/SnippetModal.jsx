import React, { useState, useEffect } from "react";

export default function SnippetModal({ isOpen, onClose, onSave, initial }) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setCode(initial.code);
      setLanguage(initial.language);
      setTags(initial.tags?.join(", ") || "");
    }
  }, [initial]);

  if (!isOpen) return null;

  const save = () => {
    onSave({
      title,
      code,
      language,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-40">
      <div className="bg-slate-900 p-6 w-full max-w-2xl rounded-2xl border border-slate-700">
        <h2 className="text-xl font-bold mb-4">
          {initial ? "Edit Snippet" : "New Snippet"}
        </h2>

        <input
          className="w-full mb-3 p-3 bg-slate-800 rounded-lg border border-slate-700"
          placeholder="Snippet Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="w-full mb-3 p-3 bg-slate-800 rounded-lg border border-slate-700"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
          <option value="go">Go</option>
          <option value="rust">Rust</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
        </select>

        <textarea
          className="w-full h-40 mb-3 p-3 bg-slate-800 rounded-lg border border-slate-700 font-mono"
          placeholder="Write your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <input
          className="w-full mb-4 p-3 bg-slate-800 rounded-lg border border-slate-700"
          placeholder="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-700">
            Cancel
          </button>
          <button onClick={save} className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700">
            Save Snippet
          </button>
        </div>
      </div>
    </div>
  );
}
