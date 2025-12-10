import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import Tasks from "./pages/Tasks";
import Snippets from "./pages/Snippets";
import Bookmarks from "./pages/Bookmarks";
import Projects from "./pages/Projects";
import Habits from "./pages/Habits";
import Goals from "./pages/Goals";
import InterviewQA from "./pages/InterviewQA";
import Settings from "./pages/Settings";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import Register from "./pages/Register";

import AuthContext from "./context/AuthContext";

export default function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="p-6 text-slate-300">Loading...</div>;

  return (
    <BrowserRouter>
      {user ? (
        <div className="min-h-screen bg-slate-900 text-white flex">
          <Sidebar />
          <div className="flex-1">
            <Navbar />

            <main className="p-6">
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/snippets" element={<Snippets />} />
                <Route path="/bookmarks" element={<Bookmarks />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/habits" element={<Habits />} />
                <Route path="/goals" element={<Goals/>}/>
                <Route path="/interview-qa" element={<InterviewQA />} />
                <Route path="/settings" element={<Settings />} />

                {/* fallback */}
                <Route path="*" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* fallback for non-authenticated users */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}
