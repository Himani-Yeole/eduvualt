import React from "react";
import { Sparkles, Shield, Search, Link2, BarChart2, Heart, Upload, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: Upload,
    title: "Smart Upload",
    desc: "Drag & drop PDFs, images, and Word docs. AI classifies them instantly.",
    color: "#6366f1",
  },
  {
    icon: Sparkles,
    title: "AI Classification",
    desc: "Machine learning classifies your documents into Certificates, Marksheets, Resume, or Others.",
    color: "#06b6d4",
  },
  {
    icon: Search,
    title: "Natural Language Search",
    desc: 'Search using plain English: "show my certificates" and get instant results.',
    color: "#f59e0b",
  },
  {
    icon: Link2,
    title: "Secure Sharing",
    desc: "Generate expirable share links with optional password protection.",
    color: "#10b981",
  },
  {
    icon: BarChart2,
    title: "Analytics Dashboard",
    desc: "Visualize your document library with interactive pie charts and upload trends.",
    color: "#ec4899",
  },
  {
    icon: Heart,
    title: "Favorites",
    desc: "Star important documents for quick access from the Favorites section.",
    color: "#f43f5e",
  },
  {
    icon: Shield,
    title: "Secure Storage",
    desc: "All files stored securely on Cloudinary with Firebase Authentication.",
    color: "#8b5cf6",
  },
  {
    icon: Zap,
    title: "Fast & Responsive",
    desc: "Built with React + Vite for lightning-fast performance on any device.",
    color: "#0ea5e9",
  },
];

const STACK = [
  { name: "React 18 + Vite", role: "Frontend Framework" },
  { name: "Tailwind CSS", role: "Styling" },
  { name: "Node.js + Express", role: "Backend API" },
  { name: "MongoDB + Mongoose", role: "Database" },
  { name: "Cloudinary", role: "File Storage" },
  { name: "Firebase Auth", role: "Authentication" },
  { name: "Python Flask", role: "AI Service" },
  { name: "Recharts", role: "Data Visualization" },
];

export default function AboutPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-10">
      {/* Hero */}
      <div className="text-center animate-fade-in-up py-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-5"
          style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)", boxShadow: "0 0 60px rgba(99,102,241,0.4)" }}>
          <span className="text-3xl">🗄️</span>
        </div>
        <h1 className="font-display text-4xl font-bold text-white mb-3">EduVault</h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
          An AI-powered document management system designed for students and professionals
          to organize, search, and securely share their academic documents.
        </p>
      </div>

      {/* Mission */}
      <div className="card rounded-2xl p-8 animate-fade-in-up stagger-1 text-center"
        style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.2)" }}>
        <h2 className="font-display text-xl font-bold text-white mb-3">Our Mission</h2>
        <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
          EduVault eliminates the chaos of scattered educational documents. Whether it's your
          degree certificates, academic transcripts, or professional resume — EduVault keeps
          everything organized, searchable, and shareable with enterprise-grade security.
        </p>
      </div>

      {/* Features */}
      <div className="animate-fade-in-up stagger-2">
        <h2 className="font-display text-xl font-bold text-white mb-5 text-center">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title}
              className={`card rounded-xl p-5 animate-fade-in-up stagger-${(i % 4) + 1}`}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                <Icon size={18} style={{ color }} />
              </div>
              <h3 className="font-display font-semibold text-white text-sm mb-1.5">{title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="animate-fade-in-up stagger-3">
        <h2 className="font-display text-xl font-bold text-white mb-5 text-center">Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {STACK.map(({ name, role }) => (
            <div key={name} className="card rounded-xl p-4 text-center">
              <p className="font-semibold text-white text-sm">{name}</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Version */}
      <div className="text-center pb-4 animate-fade-in-up stagger-4">
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          EduVault v1.0.0 · Built with ❤️ for the modern student
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} EduVault. All rights reserved.
        </p>
      </div>
    </div>
  );
}
