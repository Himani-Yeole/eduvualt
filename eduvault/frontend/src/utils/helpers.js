export const formatFileSize = (bytes) => {
  if (!bytes) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatRelativeTime = (date) => {
  if (!date) return "";
  const now = new Date();
  const d = new Date(date);
  const diff = now - d;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
};

export const getCategoryColor = (category) => {
  const map = {
    Certificates: "#06b6d4",
    Marksheets: "#f59e0b",
    Resume: "#10b981",
    Others: "#818cf8",
  };
  return map[category] || "#818cf8";
};

export const getCategoryBadgeClass = (category) => {
  const map = {
    Certificates: "badge-certificates",
    Marksheets: "badge-marksheets",
    Resume: "badge-resume",
    Others: "badge-others",
  };
  return `badge ${map[category] || "badge-others"}`;
};

export const getFileIcon = (fileType) => {
  if (!fileType) return "📄";
  if (fileType.includes("pdf")) return "📕";
  if (fileType.includes("image")) return "🖼️";
  if (fileType.includes("word") || fileType.includes("document")) return "📝";
  return "📄";
};

export const truncate = (str, len = 30) => {
  if (!str) return "";
  return str.length > len ? str.substring(0, len) + "…" : str;
};

export const CATEGORIES = ["Certificates", "Marksheets", "Resume", "Others"];

export const CATEGORY_ICONS = {
  Certificates: "🏆",
  Marksheets: "📊",
  Resume: "👤",
  Others: "📂",
};
