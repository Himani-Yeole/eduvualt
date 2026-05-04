import React, { useEffect, useState } from "react";
import { useDocuments } from "../hooks/useDocuments";
import PreviewModal from "../components/Documents/PreviewModal";
import { Clock, FileText, Trash2, ExternalLink } from "lucide-react";
import {
  formatRelativeTime, formatDate, formatFileSize,
  getCategoryBadgeClass, getFileIcon,
} from "../utils/helpers";

export default function HistoryPage() {
  const { documents, loading, fetchDocuments, toggleFavorite, deleteDocument } = useDocuments();
  const [previewDoc, setPreviewDoc] = useState(null);

  useEffect(() => { fetchDocuments(); }, []);

  // Sort by createdAt desc
  const sorted = [...documents].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Group by date
  const grouped = sorted.reduce((acc, doc) => {
    const key = formatDate(doc.createdAt);
    if (!acc[key]) acc[key] = [];
    acc[key].push(doc);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="p-6 space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-16 rounded-xl shimmer" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <Clock size={22} style={{ color: "var(--accent-bright)" }} />
          Document History
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          All {documents.length} upload{documents.length !== 1 ? "s" : ""}, sorted by most recent
        </p>
      </div>

      {documents.length === 0 ? (
        <div className="text-center py-20 rounded-xl"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <Clock size={36} className="mx-auto mb-3" style={{ color: "var(--text-muted)" }} />
          <p className="font-semibold text-white">No upload history yet</p>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Documents you upload will appear here.
          </p>
        </div>
      ) : (
        Object.entries(grouped).map(([date, docs]) => (
          <div key={date} className="animate-fade-in-up">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}>{date}</span>
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
              <span className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "var(--bg-card)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                {docs.length}
              </span>
            </div>
            <div className="space-y-2">
              {docs.map((doc) => (
                <div key={doc._id}
                  className="card rounded-xl px-4 py-3 flex items-center gap-3 group cursor-pointer"
                  onClick={() => setPreviewDoc(doc)}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "var(--bg-primary)" }}>
                    <span className="text-lg">{getFileIcon(doc.fileType)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{doc.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                      {formatFileSize(doc.fileSize)} · {formatRelativeTime(doc.createdAt)}
                      {doc.aiConfidence > 0 && (
                        <span className="ml-2" style={{ color: "var(--accent-bright)" }}>
                          · AI {doc.aiConfidence}% confident
                        </span>
                      )}
                    </p>
                  </div>
                  <span className={getCategoryBadgeClass(doc.category)}>{doc.category}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.stopPropagation(); window.open(doc.cloudinaryUrl, "_blank"); }}
                      className="p-1.5 rounded"
                      style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
                      title="Open">
                      <ExternalLink size={13} />
                    </button>
                    <button
                      onClick={async (e) => {
                        e.stopPropagation();
                        if (window.confirm(`Delete "${doc.name}"?`)) await deleteDocument(doc._id);
                      }}
                      className="p-1.5 rounded"
                      style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
                      title="Delete">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {previewDoc && (
        <PreviewModal
          doc={previewDoc}
          onClose={() => setPreviewDoc(null)}
          onFavorite={toggleFavorite}
        />
      )}
    </div>
  );
}
