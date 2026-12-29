import {v2 as cloudinary} from "cloudinary"
import fs from "fs"


cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

const uploadOnCloudinary = async (localFilePath) => {
    if (!localFilePath) return null

    try {
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        })
        console.log("File uploaded to Cloudinary:", response.url)
        return response;
    } catch (error) {
        console.error("Cloudinary upload failed:", error?.message || error)
        return null;
    } finally {
        try {
            await fs.promises.unlink(localFilePath)
        } catch (cleanupError) {
            // The file may already have been removed; that is a normal cleanup outcome.
            if (cleanupError.code !== "ENOENT") {
                console.error("Could not remove temporary upload:", cleanupError.message)
            }
        }
    }
}



export {uploadOnCloudinary}
