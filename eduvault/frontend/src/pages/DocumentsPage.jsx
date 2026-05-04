import React, { useEffect, useState } from "react";
import { useDocuments } from "../hooks/useDocuments";
import DocumentCard from "../components/Documents/DocumentCard";
import PreviewModal from "../components/Documents/PreviewModal";
import { FolderOpen, ChevronRight, Grid3x3, List } from "lucide-react";
import { CATEGORIES, CATEGORY_ICONS, getCategoryColor } from "../utils/helpers";

const FOLDER_DESCRIPTIONS = {
  Certificates: "Course completions, awards, and achievement certificates",
  Marksheets: "Grade reports, transcripts, and academic results",
  Resume: "CV, cover letters, and professional profiles",
  Others: "Miscellaneous and uncategorized documents",
};

export default function DocumentsPage() {
  const { documents, loading, fetchDocuments, toggleFavorite, deleteDocument } = useDocuments();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => { fetchDocuments(); }, []);

  const grouped = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = documents.filter((d) => d.category === cat);
    return acc;
  }, {});

  const filteredDocs = selectedCategory
    ? grouped[selectedCategory] || []
    : documents;

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[1,2,3,4].map(i => (
            <div key={i} className="h-32 rounded-xl shimmer" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="h-44 rounded-xl shimmer" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-white">Documents</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          {documents.length} document{documents.length !== 1 ? "s" : ""} in your vault
        </p>
      </div>

      {/* Category Folders */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat, i) => {
          const count = grouped[cat]?.length || 0;
          const isActive = selectedCategory === cat;
          const color = getCategoryColor(cat);
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(isActive ? null : cat)}
              className={`animate-fade-in-up stagger-${i + 1} text-left p-4 rounded-xl transition-all duration-200`}
              style={{
                background: isActive ? `${color}18` : "var(--bg-card)",
                border: `1px solid ${isActive ? color + "60" : "var(--border)"}`,
                boxShadow: isActive ? `0 0 20px ${color}20` : "none",
                cursor: "pointer",
              }}>
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{CATEGORY_ICONS[cat]}</span>
                {isActive && <div className="w-2 h-2 rounded-full" style={{ background: color }} />}
              </div>
              <div className="font-display font-semibold text-sm text-white">{cat}</div>
              <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                {count} document{count !== 1 ? "s" : ""}
              </div>
              <div className="text-xs mt-1.5 leading-snug" style={{ color: "var(--text-muted)", fontSize: 11 }}>
                {FOLDER_DESCRIPTIONS[cat]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Documents list */}
      <div className="animate-fade-in-up">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FolderOpen size={16} style={{ color: "var(--accent-bright)" }} />
            <h2 className="font-display font-semibold text-white text-sm">
              {selectedCategory ? (
                <span className="flex items-center gap-1.5">
                  <button onClick={() => setSelectedCategory(null)}
                    className="hover:underline" style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 13 }}>
                    All
                  </button>
                  <ChevronRight size={12} style={{ color: "var(--text-muted)" }} />
                  {selectedCategory}
                </span>
              ) : "All Documents"}
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: "var(--bg-primary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
              {filteredDocs.length}
            </span>
          </div>
          <div className="flex gap-1">
            <button onClick={() => setViewMode("grid")}
              className="p-1.5 rounded"
              style={{ background: viewMode === "grid" ? "var(--accent-glow)" : "none",
                color: viewMode === "grid" ? "var(--accent-bright)" : "var(--text-muted)",
                border: "none", cursor: "pointer" }}>
              <Grid3x3 size={15} />
            </button>
            <button onClick={() => setViewMode("list")}
              className="p-1.5 rounded"
              style={{ background: viewMode === "list" ? "var(--accent-glow)" : "none",
                color: viewMode === "list" ? "var(--accent-bright)" : "var(--text-muted)",
                border: "none", cursor: "pointer" }}>
              <List size={15} />
            </button>
          </div>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="text-center py-16 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <span className="text-4xl block mb-3">📂</span>
            <p className="font-semibold text-white">No documents here yet</p>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
              Upload from the Dashboard to see files here.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocs.map((doc) => (
              <DocumentCard
                key={doc._id}
                doc={doc}
                onFavorite={toggleFavorite}
                onDelete={deleteDocument}
                onPreview={setPreviewDoc}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredDocs.map((doc) => (
              <div key={doc._id}
                className="card rounded-xl px-4 py-3 flex items-center gap-3 cursor-pointer"
                onClick={() => setPreviewDoc(doc)}>
                <span className="text-xl">{CATEGORY_ICONS[doc.category]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{doc.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{doc.originalName}</p>
                </div>
                <span className={`badge badge-${doc.category.toLowerCase()}`}
                  style={{ background: `${getCategoryColor(doc.category)}20`, color: getCategoryColor(doc.category), border: `1px solid ${getCategoryColor(doc.category)}40` }}>
                  {doc.category}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {previewDoc && (
        <PreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} onFavorite={toggleFavorite} />
      )}
    </div>
  );
}
