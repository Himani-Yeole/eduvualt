import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Lock, ExternalLink, Clock, Eye, FileText } from "lucide-react";
import { formatDate, getCategoryBadgeClass, formatFileSize } from "../utils/helpers";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function SharedViewPage() {
  const { token } = useParams();
  const [state, setState] = useState("loading"); // loading | password | view | error
  const [shareData, setShareData] = useState(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchShare();
  }, [token]);

  const fetchShare = async () => {
    try {
      const res = await axios.get(`${BASE}/share/${token}`);
      if (res.data.requiresPassword) {
        setShareData(res.data);
        setState("password");
      } else {
        setShareData(res.data);
        setState("view");
      }
    } catch (err) {
      setState("error");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAuthError("");
    try {
      const res = await axios.post(`${BASE}/share/${token}/access`, { password });
      setShareData(res.data);
      setState("view");
    } catch (err) {
      setAuthError(err.response?.data?.error || "Incorrect password");
    } finally {
      setSubmitting(false);
    }
  };

  const doc = shareData?.document;

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "var(--bg-primary)" }}>
      {/* Background grid */}
      <div className="fixed inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }} />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-6">
          <span className="font-display font-bold text-white text-xl">🗄️ EduVault</span>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Shared Document</p>
        </div>

        {/* Loading */}
        {state === "loading" && (
          <div className="glass rounded-2xl p-12 text-center">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full mx-auto"
              style={{ animation: "spin 0.8s linear infinite" }} />
            <p className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>Loading document…</p>
          </div>
        )}

        {/* Error */}
        {state === "error" && (
          <div className="glass rounded-2xl p-12 text-center">
            <span className="text-5xl block mb-4">⛔</span>
            <h2 className="font-display text-xl font-bold text-white mb-2">Link Not Found</h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              This share link may have expired or been revoked.
            </p>
          </div>
        )}

        {/* Password gate */}
        {state === "password" && (
          <div className="glass rounded-2xl p-8 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}>
                <Lock size={18} style={{ color: "#f59e0b" }} />
              </div>
              <div>
                <h2 className="font-display font-bold text-white">Password Protected</h2>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  "{shareData?.documentName}" requires a password
                </p>
              </div>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5"
                  style={{ color: "var(--text-secondary)" }}>Password</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter password to access"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                  required
                />
                {authError && (
                  <p className="text-xs mt-1.5" style={{ color: "#ef4444" }}>{authError}</p>
                )}
              </div>
              <button type="submit" className="btn-primary w-full justify-center" disabled={submitting}>
                {submitting ? "Verifying…" : "Access Document"}
              </button>
            </form>
            {shareData?.expiresAt && (
              <p className="text-xs mt-4 text-center flex items-center justify-center gap-1"
                style={{ color: "var(--text-muted)" }}>
                <Clock size={11} /> Expires {formatDate(shareData.expiresAt)}
              </p>
            )}
          </div>
        )}

        {/* Document view */}
        {state === "view" && doc && (
          <div className="glass rounded-2xl overflow-hidden animate-fade-in-up">
            {/* Doc header */}
            <div className="px-6 py-5 border-b" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(99,102,241,0.15)" }}>
                    <FileText size={18} style={{ color: "var(--accent-bright)" }} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-white truncate">{doc.name}</h2>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={getCategoryBadgeClass(doc.category)}>{doc.category}</span>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {formatFileSize(doc.fileSize)}
                      </span>
                    </div>
                  </div>
                </div>
                <a href={doc.cloudinaryUrl} target="_blank" rel="noreferrer"
                  className="btn-primary flex-shrink-0">
                  <ExternalLink size={13} /> Open
                </a>
              </div>
              {shareData?.expiresAt && (
                <div className="flex items-center gap-4 mt-3 text-xs" style={{ color: "var(--text-muted)" }}>
                  <span className="flex items-center gap-1">
                    <Clock size={11} /> Expires {formatDate(shareData.expiresAt)}
                  </span>
                  {shareData?.accessCount != null && (
                    <span className="flex items-center gap-1">
                      <Eye size={11} /> {shareData.accessCount} view{shareData.accessCount !== 1 ? "s" : ""}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Preview */}
            <div className="p-4" style={{ background: "var(--bg-primary)" }}>
              {doc.fileType?.includes("pdf") ? (
                <iframe
                  src={doc.cloudinaryUrl}
                  className="w-full rounded-lg"
                  style={{ height: "60vh", border: "none" }}
                  title={doc.name}
                />
              ) : doc.fileType?.includes("image") ? (
                <div className="flex items-center justify-center" style={{ minHeight: "50vh" }}>
                  <img src={doc.cloudinaryUrl} alt={doc.name}
                    className="max-w-full rounded-lg object-contain"
                    style={{ maxHeight: "60vh" }} />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <span className="text-5xl">📄</span>
                  <p style={{ color: "var(--text-secondary)" }}>
                    Preview not available for this file type
                  </p>
                  <a href={doc.cloudinaryUrl} target="_blank" rel="noreferrer" className="btn-primary">
                    <ExternalLink size={14} /> Download / Open
                  </a>
                </div>
              )}
            </div>

            <div className="px-6 py-3 text-center border-t" style={{ borderColor: "var(--border)" }}>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Shared via <span style={{ color: "var(--accent-bright)" }}>EduVault</span> · AI Document Management
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
