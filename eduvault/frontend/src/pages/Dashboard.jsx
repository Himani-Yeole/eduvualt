import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useDocuments } from "../hooks/useDocuments";
import UploadDropzone from "../components/Dashboard/UploadDropzone";
import PreviewModal from "../components/Documents/PreviewModal";
import api from "../utils/api";
import { Search, TrendingUp, FileText, Star, Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { formatRelativeTime, getCategoryBadgeClass, CATEGORY_ICONS } from "../utils/helpers";

const StatCard = ({ label, value, icon, color, delay }) => (
  <div className={`card rounded-xl p-5 animate-fade-in-up stagger-${delay}`}>
    <div className="flex items-center justify-between mb-3">
      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
        {label}
      </span>
      <span className="text-lg">{icon}</span>
    </div>
    <div className="font-display text-3xl font-bold" style={{ color }}>{value}</div>
  </div>
);

const AiRecommendation = ({ docs }) => {
  const suggestions = [];
  const counts = {};
  docs.forEach((d) => { counts[d.category] = (counts[d.category] || 0) + 1; });
  const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  if (dominant) suggestions.push(`You have ${dominant[1]} ${dominant[0]} – consider organizing them into sub-folders.`);
  const unfav = docs.filter((d) => !d.isFavorite).length;
  if (unfav > 3) suggestions.push(`Mark important documents as favorites for quick access.`);
  const old = docs.filter((d) => new Date() - new Date(d.createdAt) > 90 * 86400000).length;
  if (old > 0) suggestions.push(`${old} document(s) older than 90 days — review and archive if needed.`);

  return (
    <div className="card rounded-xl p-5 animate-fade-in-up stagger-4"
      style={{ border: "1px solid rgba(99,102,241,0.3)", background: "rgba(99,102,241,0.05)" }}>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={15} style={{ color: "var(--accent-bright)" }} />
        <span className="font-display font-semibold text-sm text-white">AI Recommendations</span>
      </div>
      {suggestions.length > 0 ? (
        <ul className="space-y-2">
          {suggestions.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
              <span className="mt-0.5 w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-xs"
                style={{ background: "rgba(99,102,241,0.2)", color: "var(--accent-bright)" }}>
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Upload more documents to get AI-powered recommendations.
        </p>
      )}
    </div>
  );
};

export default function Dashboard() {
  const { user } = useAuth();
  const { documents, uploading, fetchDocuments, uploadDocument, toggleFavorite } = useDocuments();
  const [analytics, setAnalytics] = useState(null);
  const [recentDocs, setRecentDocs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDocuments();
    loadAnalytics();
    loadRecent();
  }, []);

  const loadAnalytics = async () => {
    try {
      const res = await api.get("/analytics/summary");
      setAnalytics(res.data);
    } catch {}
  };

  const loadRecent = async () => {
    try {
      const res = await api.get("/documents/recent");
      setRecentDocs(res.data.documents.slice(0, 5));
    } catch {}
  };

  const handleUpload = async (file, meta) => {
    const doc = await uploadDocument(file, meta);
    if (doc) {
      loadAnalytics();
      loadRecent();
    }
    return doc;
  };

  const handleSearch = async (e) => {
    if (e.key !== "Enter" || !searchQuery.trim()) return;
    setSearching(true);
    try {
      const res = await api.get(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchResults(res.data);
    } catch {} finally {
      setSearching(false);
    }
  };

  const firstName = user?.displayName?.split(" ")[0] || "there";

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Greeting + Search */}
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-white mb-1">
          Hello, {firstName} 👋
        </h1>
        <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
          Here's what's happening in your vault today.
        </p>
        <div className="relative max-w-xl">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--text-muted)" }} />
          <input
            className="input-field pl-10 pr-4"
            placeholder='Try "show my certificates" or "resume"…'
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); if (!e.target.value) setSearchResults(null); }}
            onKeyDown={handleSearch}
          />
        </div>
      </div>

      {/* Search Results */}
      {searchResults && (
        <div className="animate-fade-in-up rounded-xl p-4"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border-bright)" }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-white">
              {searchResults.count} result(s) for "{searchResults.query}"
              {searchResults.interpreted && (
                <span className="ml-2 text-xs font-normal px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(99,102,241,0.15)", color: "var(--accent-bright)" }}>
                  Interpreted as: {searchResults.interpreted}
                </span>
              )}
            </p>
            <button onClick={() => { setSearchResults(null); setSearchQuery(""); }}
              className="text-xs" style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer" }}>
              Clear
            </button>
          </div>
          {searchResults.documents.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>No documents found.</p>
          ) : (
            <div className="space-y-2">
              {searchResults.documents.map((doc) => (
                <div key={doc._id} className="flex items-center gap-3 p-2.5 rounded-lg cursor-pointer"
                  style={{ background: "var(--bg-primary)" }}
                  onClick={() => setPreviewDoc(doc)}>
                  <FileText size={14} style={{ color: "var(--accent-bright)" }} />
                  <span className="text-sm text-white flex-1">{doc.name}</span>
                  <span className={getCategoryBadgeClass(doc.category)}>{doc.category}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Documents" value={analytics?.total ?? "–"} icon="📁" color="#6366f1" delay={1} />
        <StatCard label="Certificates" value={analytics?.categories?.find(c => c.name === "Certificates")?.value ?? 0} icon="🏆" color="#06b6d4" delay={2} />
        <StatCard label="Favorites" value={analytics?.favorites ?? "–"} icon="⭐" color="#ec4899" delay={3} />
        <StatCard label="This Month" value={analytics?.uploadTrend?.slice(-1)[0]?.uploads ?? 0} icon="📈" color="#10b981" delay={4} />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload */}
        <div className="card rounded-xl p-5 animate-fade-in-up stagger-2">
          <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
            <span>📤</span> Upload Document
          </h2>
          <UploadDropzone onUpload={handleUpload} uploading={uploading} />
        </div>

        {/* Upload trend chart */}
        <div className="card rounded-xl p-5 animate-fade-in-up stagger-3">
          <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp size={16} style={{ color: "var(--accent-bright)" }} />
            Upload Trends
          </h2>
          {analytics?.uploadTrend?.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={analytics.uploadTrend}>
                <defs>
                  <linearGradient id="uploadGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, color: "white", fontSize: 12 }}
                  cursor={{ stroke: "var(--accent)", strokeWidth: 1 }}
                />
                <Area type="monotone" dataKey="uploads" stroke="#6366f1" strokeWidth={2} fill="url(#uploadGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48" style={{ color: "var(--text-muted)" }}>
              <p className="text-sm">No upload data yet. Start uploading!</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent uploads */}
        <div className="lg:col-span-2 card rounded-xl p-5 animate-fade-in-up stagger-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-white">Recent Uploads</h2>
            <button onClick={() => navigate("/history")}
              className="flex items-center gap-1 text-xs"
              style={{ color: "var(--accent-bright)", background: "none", border: "none", cursor: "pointer" }}>
              View all <ArrowRight size={11} />
            </button>
          </div>
          {recentDocs.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>No documents yet.</p>
          ) : (
            <div className="space-y-2">
              {recentDocs.map((doc) => (
                <div key={doc._id} onClick={() => setPreviewDoc(doc)}
                  className="flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors"
                  style={{ background: "var(--bg-primary)" }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-card-hover)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "var(--bg-primary)"}>
                  <FileText size={14} style={{ color: "var(--accent-bright)", flexShrink: 0 }} />
                  <span className="text-sm text-white flex-1 truncate">{doc.name}</span>
                  <span className={getCategoryBadgeClass(doc.category)}>{doc.category}</span>
                  <span className="text-xs flex-shrink-0" style={{ color: "var(--text-muted)" }}>
                    {formatRelativeTime(doc.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Recommendations */}
        <AiRecommendation docs={documents} />
      </div>

      {/* Preview Modal */}
      {previewDoc && (
        <PreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)}
          onFavorite={async (id) => {
            await toggleFavorite(id);
            setPreviewDoc((d) => d?._id === id ? { ...d, isFavorite: !d.isFavorite } : d);
          }} />
      )}
    </div>
  );
}
