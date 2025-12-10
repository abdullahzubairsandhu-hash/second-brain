// client/src/pages/Projects.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";
import ProjectItem from "../components/ProjectItem";
import ProjectModal from "../components/ProjectModal";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await api.get("/projects");
      setProjects(res.data || []);
    } catch (err) {
      console.error("fetchProjects error:", err);
      alert("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const saveProjectLocal = (project) => {
    const exists = projects.find((p) => p._id === project._id);
    if (exists) {
      setProjects((prev) => prev.map((p) => (p._id === project._id ? project : p)));
    } else {
      setProjects((prev) => [project, ...prev]);
    }
  };

  const deleteLocal = (id) => {
    setProjects((prev) => prev.filter((p) => p._id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>

        <button
          onClick={() => {
            setEditing(null);
            setOpenModal(true);
          }}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
        >
          + Add Project
        </button>
      </div>

      {loading ? (
        <div className="text-slate-400">Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="text-slate-400">No projects added yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {projects.map((p) => (
            <ProjectItem
              key={p._id}
              project={p}
              onEdit={() => {
                setEditing(p);
                setOpenModal(true);
              }}
              onDeleted={deleteLocal}
            />
          ))}
        </div>
      )}

      <ProjectModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditing(null);
        }}
        project={editing}
        onSave={saveProjectLocal}
      />
    </div>
  );
}
