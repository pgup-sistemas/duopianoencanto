import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
  id: string;
  url: string;
  secureUrl: string;
  resourceType: string;
  format: string;
  publicId: string;
}

export async function uploadToCloudinary(
  buffer: Buffer,
  options: { folder: string; resourceType: 'image' | 'video' | 'raw'; filename: string }
): Promise<UploadResult> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: options.folder,
        public_id: options.filename,
        resource_type: options.resourceType,
        overwrite: false,
      },
      (error, result) => {
        if (error || !result) return reject(error ?? new Error('Upload falhou'));
        resolve({
          id: result.public_id,
          url: result.url,
          secureUrl: result.secure_url,
          resourceType: result.resource_type,
          format: result.format,
          publicId: result.public_id,
        });
      }
    );
    stream.end(buffer);
  });
}
