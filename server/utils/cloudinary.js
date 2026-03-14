import {v2 as cloudinary} from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config({});


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

export const uploadMedia = async (file) =>{
  try {
    const uploadedResponse = await cloudinary.uploader.upload(file, {
      resource_type: 'auto',
    });
    return uploadedResponse;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
  }
}

export const deleteMediaFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Cloudinary delete error:', error);
  }
}

export const deleteVideo = async (publicId) => {
  try {
    const deletedResponse = await cloudinary.uploader.destroy(publicId, {
      resource_type: 'video',
    });
    return deletedResponse;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
  }
}
