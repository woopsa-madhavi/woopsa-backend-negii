"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = __importDefault(require("winston"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
// Create logs directory if it doesn't exist
const logDir = 'logs';
if (!fs_1.default.existsSync(logDir)) {
    fs_1.default.mkdirSync(logDir);
}
// Create a timestamp for the filename
const getCurrentDate = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
// Function to get file and line information from error stack
const getErrorLocation = (error) => {
    if (!error.stack)
        return { file: 'unknown', line: 'unknown' };
    const stackLines = error.stack.split('\n');
    // Skip the first line (error message) and find the first line with a file path
    for (let i = 1; i < stackLines.length; i++) {
        const line = stackLines[i].trim();
        const match = line.match(/at\s+.*\s+\((.*):(\d+):(\d+)\)/);
        if (match) {
            const filePath = match[1];
            const lineNumber = match[2];
            const fileName = path_1.default.basename(filePath);
            return { file: fileName, line: lineNumber };
        }
    }
    return { file: 'unknown', line: 'unknown' };
};
// Configure the logger
const logger = winston_1.default.createLogger({
    level: 'error', // Log only errors
    format: winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.json()),
    transports: [
        // Write all logs to a file with the current date
        new winston_1.default.transports.File({
            filename: path_1.default.join(logDir, `error-${getCurrentDate()}.log`),
            level: 'error',
            format: winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.json())
        })
    ]
});
// Create a wrapper function to include file and line information
const errorLogger = {
    error: (message, error) => {
        if (error instanceof Error) {
            const location = getErrorLocation(error);
            logger.error(message, {
                error: error.message,
                stack: error.stack,
                file: location.file,
                line: location.line
            });
        }
        else {
            logger.error(message, error);
        }
    },
    info: (message, meta) => {
        logger.info(message, meta);
    }
};
exports.default = errorLogger;
