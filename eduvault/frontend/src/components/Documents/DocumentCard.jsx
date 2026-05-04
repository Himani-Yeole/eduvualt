import React, { useState } from "react";
import { Heart, Trash2, ExternalLink, Eye } from "lucide-react";
import {
  getCategoryBadgeClass, formatFileSize, formatRelativeTime, getFileIcon, truncate,
} from "../../utils/helpers";

export default function DocumentCard({ doc, onFavorite, onDelete, onPreview }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm(`Delete "${doc.name}"?`)) return;
    setDeleting(true);
    await onDelete(doc._id);
    setDeleting(false);
  };

  const handleFav = (e) => {
    e.stopPropagation();
    onFavorite(doc._id);
  };

  return (
    <div className="card rounded-xl p-4 flex flex-col gap-3 group animate-fade-in-up"
      style={{ cursor: "pointer" }} onClick={() => onPreview(doc)}>
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-2xl flex-shrink-0">{getFileIcon(doc.fileType)}</span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white leading-snug"
              title={doc.name}>{truncate(doc.name, 28)}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {formatFileSize(doc.fileSize)} · {formatRelativeTime(doc.createdAt)}
            </p>
          </div>
        </div>
        <span className={getCategoryBadgeClass(doc.category)} style={{ flexShrink: 0 }}>
          {doc.category}
        </span>
      </div>

      {/* AI confidence */}
      {doc.aiConfidence > 0 && (
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>AI Confidence</span>
            <span className="text-xs font-mono" style={{ color: "var(--accent-bright)" }}>
              {doc.aiConfidence}%
            </span>
          </div>
          <div className="h-1 rounded-full" style={{ background: "var(--border)" }}>
            <div className="h-1 rounded-full transition-all"
              style={{
                width: `${doc.aiConfidence}%`,
                background: `linear-gradient(90deg, #6366f1, #06b6d4)`,
              }} />
          </div>
        </div>
      )}

      {/* Tags */}
      {doc.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {doc.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: "var(--bg-primary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1 border-t" style={{ borderColor: "var(--border)" }}>
        <button onClick={(e) => { e.stopPropagation(); window.open(doc.cloudinaryUrl, "_blank"); }}
          className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg transition-colors"
          style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer" }}
          onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent-bright)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}>
          <ExternalLink size={12} /> Open
        </button>

        <button onClick={(e) => { e.stopPropagation(); onPreview(doc); }}
          className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg transition-colors"
          style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer" }}
          onMouseEnter={(e) => e.currentTarget.style.color = "var(--cyan)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}>
          <Eye size={12} /> Preview
        </button>

        <div className="flex-1" />

        <button onClick={handleFav}
          className="p-1.5 rounded-lg transition-colors"
          style={{ background: "none", border: "none", cursor: "pointer",
            color: doc.isFavorite ? "#ec4899" : "var(--text-muted)" }}>
          <Heart size={14} fill={doc.isFavorite ? "#ec4899" : "none"} />
        </button>

        <button onClick={handleDelete} disabled={deleting}
          className="p-1.5 rounded-lg transition-colors"
          style={{ background: "none", border: "none", cursor: deleting ? "not-allowed" : "pointer",
            color: "var(--text-muted)", opacity: deleting ? 0.5 : 1 }}
          onMouseEnter={(e) => { if (!deleting) e.currentTarget.style.color = "#ef4444"; }}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}>
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
