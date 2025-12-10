// client/src/pages/Settings.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Settings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ name: "", bio: "" });
  const [notif, setNotif] = useState({ reminders: true, email: false, push: false });
  const [theme, setTheme] = useState("dark");

  // password form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(()=>{
    (async ()=>{
      try {
        setLoading(true);
        const res = await api.get("/settings");
        setSettings(res.data);
        setProfile({ name: res.data.profile?.name || "", bio: res.data.profile?.bio || "" });
        setNotif(res.data.notifications || notif);
        setTheme(res.data.theme || "dark");
      } catch (err) {
        console.error(err);
        alert("Failed to load settings");
      } finally { setLoading(false); }
    })();
  },[]);

  const saveProfile = async () => {
    try {
      const res = await api.put("/settings", { profile: { ...profile }, theme, notifications: notif });
      setSettings(res.data);
      alert("Settings saved");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  const changePwd = async () => {
    if (!currentPassword || !newPassword) return alert("Provide both passwords");
    try {
      await api.post("/settings/change-password", { currentPassword, newPassword });
      setCurrentPassword(""); setNewPassword("");
      alert("Password changed");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.msg || "Failed to change password");
    }
  };

  const exportData = async () => {
    try {
      const res = await api.get("/settings/export", { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "second_brain_export.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error(err);
      alert("Export failed");
    }
  };

  const deleteAccount = async () => {
    if (!confirm("Delete your account and all your data? This cannot be undone.")) return;
    try {
      await api.delete("/settings/delete-account");
      alert("Account deleted. You will be logged out.");
      localStorage.removeItem("token");
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
      alert("Failed to delete account");
    }
  };

  if (loading) return <div className="text-slate-300 p-6">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <section className="bg-slate-900 p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold mb-3">Profile</h2>
        <input className="w-full p-2 mb-2 bg-slate-800 rounded" placeholder="Name"
          value={profile.name} onChange={e=>setProfile({...profile, name: e.target.value})} />
        <textarea className="w-full p-2 mb-2 bg-slate-800 rounded" rows={3} placeholder="Bio"
          value={profile.bio} onChange={e=>setProfile({...profile, bio: e.target.value})} />
        <div className="flex gap-3">
          <button onClick={saveProfile} className="px-4 py-2 bg-emerald-600 rounded">Save Profile</button>
        </div>
      </section>

      <section className="bg-slate-900 p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold mb-3">Appearance</h2>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2">
            <input type="radio" checked={theme==="dark"} onChange={()=>{ setTheme("dark"); document.documentElement.classList.add("dark"); }} />
            <span>Dark</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" checked={theme==="light"} onChange={()=>{ setTheme("light"); document.documentElement.classList.remove("dark"); }} />
            <span>Light</span>
          </label>
        </div>
        <div className="mt-3 text-sm text-slate-400">Theme toggling here is local; saving updates your profile setting.</div>
      </section>

      <section className="bg-slate-900 p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold mb-3">Notifications</h2>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={notif.reminders} onChange={e=>setNotif({...notif, reminders: e.target.checked})} />
            <span>Reminders</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={notif.email} onChange={e=>setNotif({...notif, email: e.target.checked})} />
            <span>Email notifications</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={notif.push} onChange={e=>setNotif({...notif, push: e.target.checked})} />
            <span>Push notifications</span>
          </label>
        </div>
      </section>

      <section className="bg-slate-900 p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold mb-3">Security</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <input type="password" placeholder="Current password" className="w-full p-2 bg-slate-800 rounded" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} />
          </div>
          <div>
            <input type="password" placeholder="New password" className="w-full p-2 bg-slate-800 rounded" value={newPassword} onChange={e=>setNewPassword(e.target.value)} />
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          <button onClick={changePwd} className="px-4 py-2 bg-blue-600 rounded">Change password</button>
        </div>
      </section>

      <section className="bg-slate-900 p-4 rounded-xl border border-slate-700 flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Data</h2>
        <div className="flex gap-3">
          <button onClick={exportData} className="px-4 py-2 bg-indigo-600 rounded">Export data</button>
          <button onClick={deleteAccount} className="px-4 py-2 bg-red-600 rounded">Delete account</button>
        </div>
        <div className="text-sm text-slate-400 mt-2">Export includes notes, tasks, snippets, bookmarks, projects, habits, interview Q/A, and resume versions.</div>
      </section>
    </div>
  );
}
