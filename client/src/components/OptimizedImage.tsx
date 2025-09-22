import { useState, useEffect } from 'react';
import { getCloudinaryUrl, isCloudinaryAvailable } from '@/lib/cloudinary-assets';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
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
  fetchPriority,
  sizes,
  crop = 'auto',
  quality = 'auto',
  'data-testid': testId 
}: OptimizedImageProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string>('');

  // Generate optimized URL using Cloudinary mapping system
  const getOptimizedUrl = (originalSrc: string) => {
    // Use the new mapping system which handles Vite-resolved imports correctly
    if (isCloudinaryAvailable()) {
      return getCloudinaryUrl(originalSrc, {
        width,
        height,
        crop,
        quality,
      });
    }
    
    // Fallback to original if Cloudinary not available
    return originalSrc;
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    // If Cloudinary URL fails, try falling back to original src
    if (currentSrc !== src) {
      if (import.meta.env.DEV) {
        console.log('🔄 Cloudinary URL failed, falling back to original:', currentSrc, '->', src);
      }
      setCurrentSrc(src);
      setImageLoaded(false); // Reset loading state for fallback
      return;
    }
    setImageError(true);
  };

  const imageUrl = getOptimizedUrl(src);
  
  // Initialize currentSrc safely in useEffect to avoid render loops
  useEffect(() => {
    setCurrentSrc(imageUrl);
    setImageError(false);
    setImageLoaded(false);
  }, [imageUrl]);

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
        src={currentSrc}
        alt={alt}
        width={width}
        height={height}
        className={`${className} transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading={priority ? "eager" : "lazy"}
        ref={(img) => {
          if (img) {
            img.setAttribute('fetchpriority', fetchPriority || (priority ? "high" : "auto"));
          }
        }}
        sizes={sizes}
        decoding={priority ? "auto" : "async"}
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