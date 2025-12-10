import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  ArcElement,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, ArcElement, LinearScale, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const [stats, setStats] = useState({
    notes: 0,
    tasks: 0,
    projects: 0,
    habits: 0,
  });

  const [recentNotes, setRecentNotes] = useState([]);
  const [recentTasks, setRecentTasks] = useState([]);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [
        notesRes,
        tasksRes,
        projectsRes,
        habitsRes,
      ] = await Promise.all([
        api.get("/notes"),
        api.get("/tasks"),
        api.get("/projects"),
        api.get("/habits"),
      ]);

      setStats({
        notes: notesRes.data.length,
        tasks: tasksRes.data.length,
        projects: projectsRes.data.length,
        habits: habitsRes.data.length,
      });

      setRecentNotes(notesRes.data.slice(0, 5));
      setRecentTasks(tasksRes.data.slice(0, 5));
    } catch (err) {
      console.error(err);
    }
  };

  const taskStatusChart = {
    labels: ["Pending", "In Progress", "Completed"],
    datasets: [
      {
        label: "Tasks",
        data: [
          recentTasks.filter((t) => t.status === "pending").length,
          recentTasks.filter((t) => t.status === "in-progress").length,
          recentTasks.filter((t) => t.status === "completed").length,
        ],
        backgroundColor: ["#f59e0b", "#3b82f6", "#10b981"],
      },
    ],
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <h1 className="text-3xl font-bold text-white tracking-wide">
        Dashboard
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <DashboardCard title="Notes" count={stats.notes} gradient="from-blue-500 to-blue-700" link="/notes" />
        <DashboardCard title="Tasks" count={stats.tasks} gradient="from-green-500 to-green-700" link="/tasks" />
        <DashboardCard title="Projects" count={stats.projects} gradient="from-purple-500 to-purple-700" link="/projects" />
        <DashboardCard title="Habits" count={stats.habits} gradient="from-orange-500 to-orange-700" link="/habits" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mt-6">
        
        {/* Task Status Chart */}
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 shadow">
          <h2 className="text-xl font-semibold mb-4">Task Overview</h2>
          <Doughnut data={taskStatusChart} />
        </div>

        {/* Placeholder habit streak chart */}
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 shadow">
          <h2 className="text-xl font-semibold mb-4">Weekly Habit Streak</h2>
          <Bar
            data={{
              labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
              datasets: [
                {
                  label: "Habits Completed",
                  data: [3, 5, 2, 4, 6, 5, 7],
                  backgroundColor: "#8b5cf6",
                },
              ],
            }}
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
        <RecentList title="Recent Notes" items={recentNotes} link="/notes" />
        <RecentList title="Recent Tasks" items={recentTasks} link="/tasks" />
      </div>
    </div>
  );
}

/* ---------------------- COMPONENTS ---------------------- */

function DashboardCard({ title, count, gradient, link }) {
  return (
    <Link
      to={link}
      className={`p-6 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg hover:scale-[1.02] transition-transform duration-200`}
    >
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-4xl font-bold text-white">{count}</p>
    </Link>
  );
}

function RecentList({ title, items, link }) {
  return (
    <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 shadow">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <Link to={link} className="text-blue-400 hover:underline">See all</Link>
      </div>

      {items.length === 0 ? (
        <p className="text-slate-500">No items yet.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((i) => (
            <li key={i._id} className="p-3 bg-slate-800 rounded-lg">
              {i.title || i.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
