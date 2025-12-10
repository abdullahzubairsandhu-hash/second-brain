// client/src/pages/Register.jsx
import React, { useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch {
      alert("Registration failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-gray-200 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-800"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Create Account</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full mb-3 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          disabled={loading}
          className="w-full py-3 rounded-lg font-semibold bg-green-600 hover:bg-green-700 transition-all"
        >
          {loading ? "Creating..." : "Register"}
        </button>

        <p className="text-center mt-4 text-gray-400">
          Already have an account?{" "}
          <NavLink className="text-blue-400 hover:underline" to="/login">
            Sign in
          </NavLink>
        </p>
      </form>
    </div>
  );
}
