"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const uploadDir = path_1.default.join(__dirname, '../../uploads');
if (!fs_1.default.existsSync(uploadDir)) {
    fs_1.default.mkdirSync(uploadDir, { recursive: true });
}
const fileFilter = (req, file, cb) => {
    const imageTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    const videoTypes = ['video/mp4', 'video/quicktime'];
    const maxImageSize = 5 * 1024 * 1024; // 5MB
    const maxVideoSize = 25 * 1024 * 1024; // 25MB
    if (imageTypes.includes(file.mimetype)) {
        if (file.size > maxImageSize) {
            return cb(new Error('Image file too large. Max 5MB allowed.'));
        }
        cb(null, true);
    }
    else if (videoTypes.includes(file.mimetype)) {
        if (file.size > maxVideoSize) {
            return cb(new Error('Video file too large. Max 25MB allowed.'));
        }
        cb(null, true);
    }
    else {
        cb(new Error('Invalid file type. Only JPEG, PNG, JPG, and MP4 allowed.'));
    }
};
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    fileFilter,
});
exports.default = upload;
