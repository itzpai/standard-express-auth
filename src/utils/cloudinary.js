import { v2 as cloudinary } from "cloudinary";
import { configDotenv } from "dotenv";

configDotenv();

cloudinary.config({
  cloud_name: "dlz9elsmq",
  api_key: "558684726111939",
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadFile = async (filePath) => {
  try {
    if (!filePath) {
      return null;
    }
    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });
    console.log("Uploaded to Cloudinary:", response.url);
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    return null;
  }
};
