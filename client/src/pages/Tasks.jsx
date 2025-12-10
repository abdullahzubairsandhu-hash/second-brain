// client/src/pages/Tasks.jsx
import React, { useState, useEffect } from "react";
import api from "../utils/api";
import TaskItem from "../components/TaskItem";
import TaskModal from "../components/TaskModal";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      // NOTE: api baseURL already contains /api, so call "/tasks"
      const res = await api.get("/tasks");
      setTasks(res.data || []);
    } catch (err) {
      console.error("fetchTasks error:", err);
      alert(err?.response?.data?.msg || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (data) => {
    try {
      const res = await api.post("/tasks", data);
      // prepend new
      setTasks((prev) => [res.data, ...prev]);
      setModalOpen(false);
    } catch (err) {
      console.error("createTask error:", err);
      alert(err?.response?.data?.msg || "Failed to create task");
    }
  };

  const updateTask = async (data) => {
    try {
      const res = await api.put(`/tasks/${editing._id}`, data);
      setTasks((prev) => prev.map((t) => (t._id === res.data._id ? res.data : t)));
      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      console.error("updateTask error:", err);
      alert(err?.response?.data?.msg || "Failed to update task");
    }
  };

  const deleteTask = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("deleteTask error:", err);
      alert(err?.response?.data?.msg || "Failed to delete task");
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
        >
          + New Task
        </button>
      </div>

      {loading ? (
        <div className="text-slate-400">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="text-slate-400">No tasks yet — create your first one.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={(t) => {
                setEditing(t);
                setModalOpen(true);
              }}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={editing ? updateTask : createTask}
        initial={editing}
      />
    </div>
  );
}
