import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X, CheckCircle } from "lucide-react";
import { formatFileSize } from "../../utils/helpers";

export default function UploadDropzone({ onUpload, uploading }) {
  const [file, setFile] = useState(null);
  const [meta, setMeta] = useState({ name: "", category: "", description: "" });

  const onDrop = useCallback((accepted) => {
    if (accepted.length > 0) {
      const f = accepted[0];
      setFile(f);
      setMeta((m) => ({ ...m, name: f.name.replace(/\.[^.]+$/, "") }));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    multiple: false,
    disabled: uploading,
  });

  const handleUpload = async () => {
    if (!file) return;
    const result = await onUpload(file, meta);
    if (result) {
      setFile(null);
      setMeta({ name: "", category: "", description: "" });
    }
  };

  const CATEGORIES = ["Certificates", "Marksheets", "Resume", "Others"];

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        {...getRootProps()}
        className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200"
        style={{
          borderColor: isDragActive ? "var(--accent)" : "var(--border-bright)",
          background: isDragActive ? "var(--accent-glow)" : "var(--bg-primary)",
          opacity: uploading ? 0.6 : 1,
        }}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: isDragActive ? "rgba(99,102,241,0.2)" : "var(--bg-card)" }}>
            <Upload size={22} style={{ color: isDragActive ? "var(--accent-bright)" : "var(--text-muted)" }} />
          </div>
          {isDragActive ? (
            <p className="font-semibold" style={{ color: "var(--accent-bright)" }}>Drop it here!</p>
          ) : (
            <>
              <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
                Drag & drop your document
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                PDF, PNG, JPG, DOC, DOCX · Max 20 MB
              </p>
              <button className="btn-ghost text-xs py-1.5 px-4" style={{ fontSize: 12 }}>
                Browse Files
              </button>
            </>
          )}
        </div>
      </div>

      {/* File selected */}
      {file && (
        <div className="animate-fade-in-up rounded-xl p-4 space-y-4"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border-bright)" }}>
          {/* File info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(99,102,241,0.15)" }}>
              <FileText size={18} style={{ color: "var(--accent-bright)" }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{file.name}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {formatFileSize(file.size)} · {file.type || "Unknown type"}
              </p>
            </div>
            <button onClick={() => setFile(null)}
              style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
              <X size={16} />
            </button>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1"
                style={{ color: "var(--text-secondary)" }}>Document Name</label>
              <input className="input-field" placeholder="e.g. Python Certificate 2024"
                value={meta.name} onChange={(e) => setMeta({ ...meta, name: e.target.value })} />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1"
                style={{ color: "var(--text-secondary)" }}>
                Category <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>(AI will suggest if empty)</span>
              </label>
              <select className="input-field" value={meta.category}
                onChange={(e) => setMeta({ ...meta, category: e.target.value })}
                style={{ background: "var(--bg-secondary)" }}>
                <option value="">Auto-detect by AI</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1"
                style={{ color: "var(--text-secondary)" }}>Description (optional)</label>
              <input className="input-field" placeholder="Brief description…"
                value={meta.description} onChange={(e) => setMeta({ ...meta, description: e.target.value })} />
            </div>
          </div>

          <button onClick={handleUpload} disabled={uploading}
            className="btn-primary w-full justify-center py-2.5"
            style={{ opacity: uploading ? 0.7 : 1, cursor: uploading ? "not-allowed" : "pointer" }}>
            {uploading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  style={{ animation: "spin 0.8s linear infinite" }} />
                Uploading & Classifying…
              </span>
            ) : (
              <>
                <CheckCircle size={15} />
                Upload Document
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
