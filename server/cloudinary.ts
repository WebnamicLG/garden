import { v2 as cloudinary } from 'cloudinary';

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export { cloudinary };

// Helper function to generate optimized image URLs
export const getOptimizedUrl = (publicId: string, options: {
  width?: number;
  height?: number;
  crop?: string;
  quality?: string;
  format?: string;
} = {}) => {
  return cloudinary.url(publicId, {
    fetch_format: 'auto',
    quality: options.quality || 'auto',
    width: options.width,
    height: options.height,
    crop: options.crop || 'auto',
    gravity: 'auto',
    ...options,
  });
};

// Helper function to upload images
export const uploadImage = async (
  filePath: string,
  publicId?: string,
  folder?: string
) => {
  try {
    const uploadOptions: any = {
      resource_type: 'image',
      use_filename: true,
      unique_filename: false,
    };

    if (publicId) {
      uploadOptions.public_id = publicId;
    }

    if (folder) {
      uploadOptions.folder = folder;
    }

    const result = await cloudinary.uploader.upload(filePath, uploadOptions);
    return result;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error('Failed to upload image to Cloudinary');
  }
};

// Helper function to delete images
export const deleteImage = async (publicId: string) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    throw new Error('Failed to delete image from Cloudinary');
  }
};