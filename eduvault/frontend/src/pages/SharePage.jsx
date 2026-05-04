import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { useDocuments } from "../hooks/useDocuments";
import toast from "react-hot-toast";
import {
  Link2, Copy, Clock, Lock, Eye, Trash2, Plus, CheckCircle,
} from "lucide-react";
import { formatDate, truncate, getCategoryBadgeClass } from "../utils/helpers";

export default function SharePage() {
  const { documents, fetchDocuments } = useDocuments();
  const [myShares, setMyShares] = useState([]);
  const [loadingShares, setLoadingShares] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [form, setForm] = useState({
    documentId: "",
    expiryHours: 24,
    password: "",
  });
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchDocuments();
    loadMyShares();
  }, []);

  const loadMyShares = async () => {
    setLoadingShares(true);
    try {
      const res = await api.get("/share/my");
      setMyShares(res.data.shares);
    } catch {
    } finally {
      setLoadingShares(false);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!form.documentId) return toast.error("Please select a document");
    setGenerating(true);
    try {
      const res = await api.post("/share", {
        documentId: form.documentId,
        expiryHours: Number(form.expiryHours),
        password: form.password || undefined,
      });
      setGeneratedUrl(res.data.shareUrl);
      toast.success("Share link generated!");
      loadMyShares();
      setForm({ documentId: "", expiryHours: 24, password: "" });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to generate link");
    } finally {
      setGenerating(false);
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const revokeShare = async (token) => {
    if (!window.confirm("Revoke this share link?")) return;
    try {
      await api.delete(`/share/${token}`);
      toast.success("Share link revoked");
      loadMyShares();
    } catch {
      toast.error("Failed to revoke link");
    }
  };

  const EXPIRY_OPTIONS = [
    { label: "1 Hour", value: 1 },
    { label: "6 Hours", value: 6 },
    { label: "24 Hours", value: 24 },
    { label: "3 Days", value: 72 },
    { label: "7 Days", value: 168 },
    { label: "30 Days", value: 720 },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <Link2 size={22} style={{ color: "var(--accent-bright)" }} />
          Share Documents
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          Generate secure, expirable share links with optional password protection.
        </p>
      </div>

      {/* Generator */}
      <div className="card rounded-xl p-6 animate-fade-in-up stagger-1">
        <h2 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
          <Plus size={16} style={{ color: "var(--accent-bright)" }} />
          Generate New Link
        </h2>
        <form onSubmit={handleGenerate} className="space-y-4">
          {/* Document select */}
          <div>
            <label className="block text-xs font-semibold mb-1.5"
              style={{ color: "var(--text-secondary)" }}>Select Document</label>
            <select
              className="input-field"
              value={form.documentId}
              onChange={(e) => setForm({ ...form, documentId: e.target.value })}
              style={{ background: "var(--bg-secondary)" }}
              required>
              <option value="">— Choose a document —</option>
              {documents.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.name} ({doc.category})
                </option>
              ))}
            </select>
          </div>

          {/* Expiry + Password row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5"
                style={{ color: "var(--text-secondary)" }}>
                <Clock size={11} className="inline mr-1" />
                Expiry Time
              </label>
              <select
                className="input-field"
                value={form.expiryHours}
                onChange={(e) => setForm({ ...form, expiryHours: e.target.value })}
                style={{ background: "var(--bg-secondary)" }}>
                {EXPIRY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5"
                style={{ color: "var(--text-secondary)" }}>
                <Lock size={11} className="inline mr-1" />
                Password (optional)
              </label>
              <input
                type="password"
                className="input-field"
                placeholder="Leave blank for open access"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={generating}>
            {generating ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  style={{ animation: "spin 0.8s linear infinite" }} />
                Generating…
              </span>
            ) : (
              <><Link2 size={14} /> Generate Share Link</>
            )}
          </button>
        </form>

        {/* Generated URL */}
        {generatedUrl && (
          <div className="mt-5 p-4 rounded-xl animate-fade-in-up"
            style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.3)" }}>
            <p className="text-xs font-semibold mb-2" style={{ color: "#10b981" }}>
              ✅ Share link generated successfully!
            </p>
            <div className="flex items-center gap-2">
              <input
                readOnly
                className="input-field text-xs flex-1"
                value={generatedUrl}
                style={{ background: "var(--bg-primary)", fontSize: 12 }}
              />
              <button onClick={() => copyUrl(generatedUrl)} className="btn-primary py-2 px-3 flex-shrink-0">
                {copied ? <CheckCircle size={14} /> : <Copy size={14} />}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* My Active Shares */}
      <div className="animate-fade-in-up stagger-2">
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Eye size={16} style={{ color: "var(--accent-bright)" }} />
          Active Share Links
        </h2>
        {loadingShares ? (
          <div className="space-y-2">
            {[1, 2].map((i) => <div key={i} className="h-16 rounded-xl shimmer" />)}
          </div>
        ) : myShares.length === 0 ? (
          <div className="text-center py-10 rounded-xl"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <Link2 size={28} className="mx-auto mb-3" style={{ color: "var(--text-muted)" }} />
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              No active share links. Generate one above.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {myShares.map((share) => {
              const doc = share.documentId;
              const shareUrl = `${window.location.origin}/shared/${share.token}`;
              const isExpired = new Date(share.expiresAt) < new Date();
              return (
                <div key={share._id} className="card rounded-xl p-4 flex items-center gap-3"
                  style={{ opacity: isExpired ? 0.6 : 1 }}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-white truncate">
                        {doc?.name || "Unknown document"}
                      </p>
                      {doc?.category && (
                        <span className={getCategoryBadgeClass(doc.category)}>{doc.category}</span>
                      )}
                      {share.password && (
                        <span className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded"
                          style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)" }}>
                          <Lock size={10} /> Protected
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: "var(--text-muted)" }}>
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {isExpired ? "Expired" : `Expires ${formatDate(share.expiresAt)}`}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye size={10} /> {share.accessCount} access{share.accessCount !== 1 ? "es" : ""}
                      </span>
                    </div>
                    <p className="text-xs mt-1 truncate font-mono"
                      style={{ color: "var(--text-muted)", fontSize: 10 }}>{shareUrl}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => copyUrl(shareUrl)} className="btn-ghost py-1.5 px-3 text-xs">
                      <Copy size={12} /> Copy
                    </button>
                    <button onClick={() => revokeShare(share.token)}
                      className="p-2 rounded-lg transition-colors"
                      style={{ background: "none", border: "1px solid var(--border)", color: "var(--text-muted)", cursor: "pointer" }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
