import cloudinary from "./cloudinary";
import { writeFile, unlink } from "fs/promises";
import path from "path";

export const uploadOnCloudinary = async (file) => {
  if (!file) return null;

  try {
    
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const tempFilePath = path.join(process.cwd(), "tmp", file.name);

    await writeFile(tempFilePath, buffer);

    
    const result = await cloudinary.uploader.upload(tempFilePath, {
      folder: "workzen_avatars",
      resource_type: "auto",
      unique_filename: true,
    });

    
    await unlink(tempFilePath);

    console.log("File uploaded successfully:", result.secure_url);
    return result.secure_url;
  } catch (error) {
    console.error("Error uploading on Cloudinary:", error);
    return null;
  }
};
