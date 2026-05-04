import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import toast from "react-hot-toast";
import {
  LayoutDashboard, FolderOpen, Clock, Link2, Heart,
  BarChart2, Mail, Info, LogOut, Menu, X, ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/documents", icon: FolderOpen, label: "Documents" },
  { to: "/history", icon: Clock, label: "Document History" },
  { to: "/share", icon: Link2, label: "Share Link" },
  { to: "/favorites", icon: Heart, label: "Favorites" },
  { to: "/charts", icon: BarChart2, label: "Charts" },
  { to: "/contact", icon: Mail, label: "Contact Us" },
  { to: "/about", icon: Info, label: "About Us" },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/auth");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)" }}>
            <span className="text-base">🗄️</span>
          </div>
          <div>
            <div className="font-display font-bold text-white text-base leading-none">EduVault</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>AI Document Manager</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={16} className="flex-shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg"
          style={{ background: "var(--bg-primary)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg, #6366f1, #ec4899)" }}>
            {(user?.displayName || user?.email || "U")[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-white truncate">
              {user?.displayName || "User"}
            </div>
            <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
              {user?.email}
            </div>
          </div>
          <button onClick={handleLogout} title="Logout"
            className="p-1.5 rounded-lg transition-colors hover:bg-red-500/10"
            style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer" }}>
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg-primary)" }}>
      {/* Sidebar – desktop */}
      <aside className="hidden lg:flex flex-col w-60 flex-shrink-0"
        style={{ background: "var(--bg-secondary)", borderRight: "1px solid var(--border)" }}>
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 z-50 flex flex-col"
            style={{ background: "var(--bg-secondary)", borderRight: "1px solid var(--border)" }}>
            <div className="flex justify-end p-3">
              <button onClick={() => setSidebarOpen(false)}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                <X size={20} />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b"
          style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}>
          <button onClick={() => setSidebarOpen(true)}
            style={{ background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer" }}>
            <Menu size={20} />
          </button>
          <span className="font-display font-bold text-white">EduVault</span>
        </div>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
