import { useState } from 'react';

interface CloudinaryImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  crop?: string;
  quality?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
  onError?: () => void;
}

export function CloudinaryImage({
  src,
  alt,
  className = '',
  width,
  height,
  crop = 'auto',
  quality = 'auto',
  loading = 'lazy',
  onLoad,
  onError,
}: CloudinaryImageProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Generate Cloudinary URL with transformations
  const getCloudinaryUrl = (publicId: string) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    
    if (!cloudName) {
      console.warn('VITE_CLOUDINARY_CLOUD_NAME environment variable not set');
      return src;
    }

    let transformations = `f_auto,q_${quality}`;
    
    if (width) {
      transformations += `,w_${width}`;
    }
    if (height) {
      transformations += `,h_${height}`;
    }
    if (crop) {
      transformations += `,c_${crop}`;
    }
    
    // Add auto gravity for better cropping
    if (crop === 'auto') {
      transformations += ',g_auto';
    }

    return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${publicId}`;
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
    onLoad?.();
  };

  const handleImageError = () => {
    setImageError(true);
    onError?.();
  };

  // If src looks like a Cloudinary public ID, use Cloudinary transformations
  const isCloudinaryId = !src.includes('http') && !src.startsWith('/');
  const imageUrl = isCloudinaryId ? getCloudinaryUrl(src) : src;

  // Show fallback for broken images
  if (imageError) {
    return (
      <div 
        className={`bg-muted flex items-center justify-center ${className}`}
        style={{ width, height }}
      >
        <span className="text-muted-foreground text-sm">Bild nicht verfügbar</span>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Loading placeholder */}
      {!imageLoaded && (
        <div 
          className={`absolute inset-0 bg-muted animate-pulse ${className}`}
          style={{ width, height }}
        />
      )}
      
      <img
        src={imageUrl}
        alt={alt}
        className={`transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        style={{ width, height }}
        loading={loading}
        onLoad={handleImageLoad}
        onError={handleImageError}
        data-testid={`cloudinary-image-${alt.toLowerCase().replace(/\s+/g, '-')}`}
      />
    </div>
  );
}