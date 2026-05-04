import React from "react";
import { X, ExternalLink, Heart, Download } from "lucide-react";
import { getCategoryBadgeClass, formatFileSize, formatDate } from "../../utils/helpers";

export default function PreviewModal({ doc, onClose, onFavorite }) {
  if (!doc) return null;

  const isPDF = doc.fileType?.includes("pdf");
  const isImage = doc.fileType?.includes("image");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden animate-fade-in-up"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border-bright)" }}>
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b flex-shrink-0"
          style={{ borderColor: "var(--border)" }}>
          <div className="flex-1 min-w-0">
            <h2 className="font-display font-semibold text-white truncate">{doc.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className={getCategoryBadgeClass(doc.category)}>{doc.category}</span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {formatFileSize(doc.fileSize)} · Uploaded {formatDate(doc.createdAt)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button onClick={() => onFavorite(doc._id)}
              className="p-2 rounded-lg transition-colors"
              style={{ background: "var(--bg-primary)", border: "1px solid var(--border)",
                color: doc.isFavorite ? "#ec4899" : "var(--text-muted)", cursor: "pointer" }}>
              <Heart size={15} fill={doc.isFavorite ? "#ec4899" : "none"} />
            </button>
            <a href={doc.cloudinaryUrl} target="_blank" rel="noreferrer"
              className="p-2 rounded-lg transition-colors flex items-center"
              style={{ background: "var(--bg-primary)", border: "1px solid var(--border)",
                color: "var(--text-muted)", textDecoration: "none" }}>
              <ExternalLink size={15} />
            </a>
            <button onClick={onClose}
              className="p-2 rounded-lg transition-colors"
              style={{ background: "var(--bg-primary)", border: "1px solid var(--border)",
                color: "var(--text-muted)", cursor: "pointer" }}>
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Preview body */}
        <div className="flex-1 overflow-auto p-4" style={{ background: "var(--bg-primary)" }}>
          {isPDF ? (
            <iframe
              src={doc.cloudinaryUrl}
              className="w-full rounded-lg"
              style={{ height: "65vh", border: "none" }}
              title={doc.name}
            />
          ) : isImage ? (
            <div className="flex items-center justify-center" style={{ minHeight: "60vh" }}>
              <img src={doc.cloudinaryUrl} alt={doc.name}
                className="max-w-full max-h-full rounded-lg object-contain"
                style={{ maxHeight: "65vh" }} />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 py-16">
              <span className="text-6xl">📄</span>
              <p className="font-semibold" style={{ color: "var(--text-secondary)" }}>
                Preview not available for this file type
              </p>
              <a href={doc.cloudinaryUrl} target="_blank" rel="noreferrer" className="btn-primary">
                <ExternalLink size={14} /> Open in Browser
              </a>
            </div>
          )}
        </div>

        {/* Tags row */}
        {doc.tags?.length > 0 && (
          <div className="flex items-center gap-2 px-5 py-3 border-t flex-wrap"
            style={{ borderColor: "var(--border)" }}>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>Tags:</span>
            {doc.tags.map((tag) => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "var(--bg-secondary)", color: "var(--text-secondary)",
                  border: "1px solid var(--border)" }}>
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
