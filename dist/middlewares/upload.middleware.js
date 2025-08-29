"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.multerUpload = void 0;
// middleware/multer.middleware.ts
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const allowedExtensions = [
    // Images
    ".jpg", ".jpeg", ".png", ".gif", ".svg",
    // Documents
    ".pdf", ".doc", ".docx",
    // Videos
    ".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm", ".mkv", ".m4v", ".3gp", ".ogv"
];
const MAX_SIZE = 100 * 1024 * 1024; // Increased to 100MB to accommodate video files
const storage = multer_1.default.memoryStorage();
const fileFilter = (req, file, cb) => {
    const ext = path_1.default.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.includes(ext)) {
        return cb(new Error("Only image, document (PDF, DOC), and video files are allowed."));
    }
    cb(null, true);
};
exports.multerUpload = (0, multer_1.default)({
    storage,
    fileFilter,
    limits: { fileSize: MAX_SIZE },
});
