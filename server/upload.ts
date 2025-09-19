import multer from 'multer';
import { Request } from 'express';
import path from 'path';

// Define the file filter to only accept images
const imageFilter = (req: Request, file: Express.Multer.File, callback: multer.FileFilterCallback) => {
  if (file.mimetype.startsWith('image/')) {
    callback(null, true);
  } else {
    callback(new Error('Nur Bilddateien sind erlaubt!'));
  }
};

// Configure multer for memory storage (Cloudinary will handle the actual storage)
const storage = multer.memoryStorage();

// Create multer upload middleware
export const upload = multer({
  storage: storage,
  fileFilter: imageFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Single image upload middleware
export const uploadSingle = upload.single('image');

// Multiple images upload middleware (max 10)
export const uploadMultiple = upload.array('images', 10);