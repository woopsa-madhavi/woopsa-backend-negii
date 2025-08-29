"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadFileToAzure = void 0;
// utils/azureUploader.ts
const storage_blob_1 = require("@azure/storage-blob");
const config_1 = require("../configuration/config");
// Sanitize names to avoid Azure errors
function sanitizeBlobName(name) {
    return name.replace(/[<>:"/\\|?*\u0000-\u001F]/g, "").replace(/\s+/g, "_");
}
async function folderExists(containerClient, folderName) {
    const iterator = containerClient.listBlobsFlat({ prefix: `${folderName}/` });
    for await (const blob of iterator) {
        return true;
    }
    return false;
}
const uploadFileToAzure = async (Buffer, originalFileName, mimeType, folderName // ⬅️ New parameter
) => {
    try {
        const cleanedFileName = sanitizeBlobName(originalFileName);
        const cleanedFolder = sanitizeBlobName(folderName);
        const blobName = `${cleanedFolder}/${cleanedFileName}`;
        const blobServiceClient = storage_blob_1.BlobServiceClient.fromConnectionString(config_1.config.azureConnectionString);
        const containerClient = blobServiceClient.getContainerClient(config_1.config.containerName);
        await containerClient.createIfNotExists({ access: "container" });
        const folderAlreadyExists = await folderExists(containerClient, cleanedFolder);
        console.log(folderAlreadyExists
            ? `Folder "${cleanedFolder}" already exists.`
            : `Folder "${cleanedFolder}" does not exist. Will be created implicitly.`);
        const blockBlobClient = containerClient.getBlockBlobClient(blobName);
        await blockBlobClient.uploadData(Buffer, {
            blobHTTPHeaders: {
                blobContentType: mimeType,
            },
        });
        return {
            success: true,
            fileName: cleanedFileName,
            url: blockBlobClient.url,
        };
    }
    catch (error) {
        return {
            success: false,
            error: error.message,
        };
    }
};
exports.uploadFileToAzure = uploadFileToAzure;
