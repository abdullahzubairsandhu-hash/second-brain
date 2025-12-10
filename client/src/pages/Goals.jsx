import React, { useEffect, useState } from "react";
import api from "../utils/api";
import GoalCard from "../components/GoalCard";
import GoalModal from "../components/GoalModal";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchGoals = async () => {
    try {
      const res = await api.get("/goals");
      setGoals(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load goals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const createGoal = async (data) => {
    try {
      const res = await api.post("/goals", data);
      setGoals((prev) => [res.data, ...prev]);
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to create goal");
    }
  };

  const updateGoal = async (data) => {
    try {
      const res = await api.put(`/goals/${editing._id}`, data);
      setGoals((prev) =>
        prev.map((g) => (g._id === res.data._id ? res.data : g))
      );
      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update goal");
    }
  };

  const deleteGoal = async (id) => {
    if (!confirm("Delete this goal?")) return;
    try {
      await api.delete(`/goals/${id}`);
      setGoals((prev) => prev.filter((g) => g._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete goal");
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Goals</h1>

        <button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
        >
          + New Goal
        </button>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading goals...</p>
      ) : goals.length === 0 ? (
        <p className="text-slate-400">No goals created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {goals.map((goal) => (
            <GoalCard
              key={goal._id}
              goal={goal}
              onEdit={() => {
                setEditing(goal);
                setModalOpen(true);
              }}
              onDelete={() => deleteGoal(goal._id)}
            />
          ))}
        </div>
      )}

      <GoalModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={editing ? updateGoal : createGoal}
        initial={editing}
      />
    </div>
  );
}
