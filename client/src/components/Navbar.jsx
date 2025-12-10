import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header
      className="
        sticky top-0 z-40 
        h-20 
        bg-[#0F0F14]/95 
        backdrop-blur-xl 
        border-b border-slate-800 
        flex items-center justify-between 
        px-8 shadow-xl
      "
    >
      {/* Left */}
      <h2 className="text-2xl font-semibold text-white tracking-wide">
        Second Brain
      </h2>

      {/* Right */}
      <div className="flex items-center gap-6">
        {/* Profile */}
        <div className="text-right">
          <p className="text-slate-200 font-medium">{user?.name}</p>
          <p className="text-slate-500 text-xs">{user?.email}</p>
        </div>

        {/* Avatar */}
        <div
          className="
            w-12 h-12 
            rounded-full 
            bg-gradient-to-br from-blue-500 to-purple-600 
            flex items-center justify-center 
            text-lg shadow-md text-white font-bold
          "
        >
          {user?.name?.[0]?.toUpperCase()}
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="
            px-5 py-2 rounded-lg 
            bg-gradient-to-r from-red-500 to-red-700 
            text-white font-semibold 
            hover:opacity-90 transition shadow-md
          "
        >
          Logout
        </button>
      </div>
    </header>
  );
}
