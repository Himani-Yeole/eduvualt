const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

cloudinary.config({
  cloud_name: 'djnvwbqnr',
  api_key: '646273245995197',
  api_secret: 'ormBc-B5tx6GMlOHMRkY2ytkU8w'
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    return {
      folder: `eduvault/${req.user?.uid || "general"}`,
      resource_type: "raw",
      allowed_formats: ["pdf", "png", "jpg", "jpeg", "doc", "docx"],
      public_id: `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`,
    };
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
  fileFilter: (req, file, cb) => {
    const allowed = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/jpg",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("File type not allowed. Upload PDF, images, or Word docs."));
    }
  },
});

module.exports = { cloudinary, upload };
