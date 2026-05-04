import { useState, useCallback } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";

export const useDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fetchDocuments = useCallback(async (category = null) => {
    setLoading(true);
    try {
      const params = category ? { category } : {};
      const res = await api.get("/documents", { params });
      setDocuments(res.data.documents);
      return res.data.documents;
    } catch (err) {
      toast.error("Failed to load documents");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadDocument = useCallback(async (file, metadata = {}) => {
    setUploading(true);
    const toastId = toast.loading("Uploading document…");
    try {
      const formData = new FormData();
      formData.append("file", file);
      if (metadata.name) formData.append("name", metadata.name);
      if (metadata.category) formData.append("category", metadata.category);
      if (metadata.description) formData.append("description", metadata.description);

      const res = await api.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(
        `Uploaded! AI classified as "${res.data.aiCategory}" (${res.data.aiConfidence}% confidence)`,
        { id: toastId, duration: 4000 }
      );

      setDocuments((prev) => [res.data.document, ...prev]);
      return res.data.document;
    } catch (err) {
      toast.error(err.response?.data?.error || "Upload failed", { id: toastId });
      return null;
    } finally {
      setUploading(false);
    }
  }, []);

  const toggleFavorite = useCallback(async (id) => {
    try {
      const res = await api.patch(`/documents/${id}/favorite`);
      setDocuments((prev) =>
        prev.map((d) =>
          d._id === id ? { ...d, isFavorite: res.data.isFavorite } : d
        )
      );
      toast.success(res.data.isFavorite ? "Added to favorites" : "Removed from favorites");
      return res.data.isFavorite;
    } catch {
      toast.error("Failed to update favorite");
    }
  }, []);

  const deleteDocument = useCallback(async (id) => {
    try {
      await api.delete(`/documents/${id}`);
      setDocuments((prev) => prev.filter((d) => d._id !== id));
      toast.success("Document deleted");
      return true;
    } catch {
      toast.error("Failed to delete document");
      return false;
    }
  }, []);

  return {
    documents,
    loading,
    uploading,
    fetchDocuments,
    uploadDocument,
    toggleFavorite,
    deleteDocument,
  };
};
