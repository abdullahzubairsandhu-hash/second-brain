import React, { useEffect, useState } from "react";
import api from "../utils/api";
import HabitCard from "../components/HabitCard";
import HabitModal from "../components/HabitModal";

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchHabits = async () => {
    try {
      const res = await api.get("/habits");
      setHabits(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch habits");
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const createHabit = async (data) => {
    try {
      const res = await api.post("/habits", data);
      setHabits((prev) => [res.data, ...prev]);
      setModalOpen(false);
    } catch (err) {
      alert("Failed to create habit");
    }
  };

  const updateHabit = async (data) => {
    try {
      const res = await api.put(`/habits/${editing._id}`, data);
      setHabits((prev) =>
        prev.map((h) => (h._id === res.data._id ? res.data : h))
      );
      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      alert("Failed to update habit");
    }
  };

  const deleteHabit = async (id) => {
    if (!confirm("Delete habit?")) return;
    try {
      await api.delete(`/habits/${id}`);
      setHabits((prev) => prev.filter((h) => h._id !== id));
    } catch (err) {
      alert("Failed to delete habit");
    }
  };

  const completeHabit = async (id) => {
    try {
      const res = await api.post(`/habits/${id}/complete`);
      setHabits((prev) =>
        prev.map((h) => (h._id === id ? res.data : h))
      );
    } catch (err) {
      alert("Failed to complete habit");
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Habits</h1>

        <button
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          + New Habit
        </button>
      </div>

      {habits.length === 0 ? (
        <p className="text-slate-400">No habits yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {habits.map((habit) => (
            <HabitCard
              key={habit._id}
              habit={habit}
              onEdit={() => {
                setEditing(habit);
                setModalOpen(true);
              }}
              onDelete={() => deleteHabit(habit._id)}
              onComplete={() => completeHabit(habit._id)}
            />
          ))}
        </div>
      )}

      <HabitModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={editing ? updateHabit : createHabit}
        initial={editing}
      />
    </div>
  );
}
