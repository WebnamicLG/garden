import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  'data-testid'?: string;
  crop?: string;
  quality?: string;
}

export function OptimizedImage({ 
  src, 
  alt, 
  width, 
  height, 
  className = "",
  priority = false,
  crop = 'auto',
  quality = 'auto',
  'data-testid': testId 
}: OptimizedImageProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Generate Cloudinary URL with transformations if Cloudinary is available
  const getOptimizedUrl = (originalSrc: string) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    
    // If no Cloudinary config or it's already a full URL, use original
    if (!cloudName || originalSrc.includes('http') || originalSrc.startsWith('/')) {
      return originalSrc;
    }

    // Extract public ID from asset path
    let publicId = originalSrc;
    if (originalSrc.includes('@assets/')) {
      // Handle @assets imports - extract filename without extension
      const filename = originalSrc.split('/').pop();
      if (filename) {
        publicId = `gaertnerei-fritz/${filename.replace(/\.(jpg|jpeg|png|webp)$/i, '')}`;
      }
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
    if (crop === 'auto' || crop === 'fill') {
      transformations += ',g_auto';
    }

    return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${publicId}`;
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const imageUrl = getOptimizedUrl(src);

  // Show fallback for broken images
  if (imageError) {
    return (
      <div 
        className={`bg-muted flex items-center justify-center ${className}`}
        style={{ width, height, aspectRatio: width && height ? `${width} / ${height}` : undefined }}
        data-testid={testId}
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
          style={{ 
            width, 
            height, 
            aspectRatio: width && height ? `${width} / ${height}` : undefined 
          }}
        />
      )}
      
      <img
        src={imageUrl}
        alt={alt}
        width={width}
        height={height}
        className={`${className} transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        decoding="async"
        data-testid={testId}
        onLoad={handleImageLoad}
        onError={handleImageError}
        style={{
          aspectRatio: width && height ? `${width} / ${height}` : undefined
        }}
      />
    </div>
  );
}