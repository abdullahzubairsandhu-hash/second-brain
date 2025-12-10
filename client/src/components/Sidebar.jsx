import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard,
  Notebook,
  CheckSquare,
  Code,
  Bookmark,
  FolderKanban,
  MessageSquare,
  Target,
  Flame,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const MENU = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Notes", path: "/notes", icon: Notebook },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Snippets", path: "/snippets", icon: Code },
  { name: "Bookmarks", path: "/bookmarks", icon: Bookmark },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Interview Q/A", path: "/interview-qa", icon: MessageSquare },
  { name: "Goals", path: "/goals", icon: Target },
  { name: "Habits", path: "/habits", icon: Flame },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`
        sticky top-0 
        h-screen 
        ${collapsed ? "w-20" : "w-64"} 
        bg-[#0F0F14] 
        border-r border-slate-800 
        flex flex-col 
        p-5 
        shadow-xl 
        transition-all duration-300
      `}
    >
      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="text-slate-300 mb-6 hover:text-white transition"
      >
        {collapsed ? <PanelLeftOpen size={24} /> : <PanelLeftClose size={24} />}
      </button>

      {/* Logo */}
      {!collapsed && (
        <h1
          className="
            text-2xl font-bold text-white 
            mb-8 tracking-wide
            bg-gradient-to-r from-blue-400 to-purple-500 
            bg-clip-text text-transparent
          "
        >
          Second Brain
        </h1>
      )}

      {/* Nav Menu */}
      <nav className="flex-1 flex flex-col gap-2">
        {MENU.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `
              flex items-center gap-3 
              px-4 py-3 rounded-lg 

              ${
                isActive
                  ? "bg-slate-800 text-white shadow border border-slate-700"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }

              transition-all duration-200 font-medium
            `
            }
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      {!collapsed && (
        <div className="text-slate-600 text-xs mt-4">
          v1.0 • Crafted with ❤️
        </div>
      )}
    </aside>
  );
}
