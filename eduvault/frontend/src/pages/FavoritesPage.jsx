import React, { useEffect, useState } from "react";
import { useDocuments } from "../hooks/useDocuments";
import DocumentCard from "../components/Documents/DocumentCard";
import PreviewModal from "../components/Documents/PreviewModal";
import { Heart } from "lucide-react";
import api from "../utils/api";

export default function FavoritesPage() {
  const { toggleFavorite, deleteDocument } = useDocuments();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewDoc, setPreviewDoc] = useState(null);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const res = await api.get("/documents/favorites");
      setFavorites(res.data.documents);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async (id) => {
    await toggleFavorite(id);
    // Remove from favorites list since it was un-favorited
    setFavorites((prev) => prev.filter((d) => d._id !== id));
    if (previewDoc?._id === id) setPreviewDoc(null);
  };

  const handleDelete = async (id) => {
    const ok = await deleteDocument(id);
    if (ok) setFavorites((prev) => prev.filter((d) => d._id !== id));
  };

  if (loading) {
    return (
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-44 rounded-xl shimmer" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <Heart size={22} style={{ color: "#ec4899" }} />
          Favorites
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          {favorites.length} starred document{favorites.length !== 1 ? "s" : ""}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 rounded-xl"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <Heart size={40} className="mx-auto mb-4" style={{ color: "var(--text-muted)" }} />
          <p className="font-semibold text-white">No favorites yet</p>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Click the ♥ icon on any document to add it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((doc) => (
            <DocumentCard
              key={doc._id}
              doc={doc}
              onFavorite={handleFavorite}
              onDelete={handleDelete}
              onPreview={setPreviewDoc}
            />
          ))}
        </div>
      )}

      {previewDoc && (
        <PreviewModal
          doc={previewDoc}
          onClose={() => setPreviewDoc(null)}
          onFavorite={handleFavorite}
        />
      )}
    </div>
  );
}
