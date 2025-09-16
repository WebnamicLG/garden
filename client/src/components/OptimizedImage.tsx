import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  'data-testid'?: string;
}

export function OptimizedImage({ 
  src, 
  alt, 
  width, 
  height, 
  className = "",
  priority = false,
  'data-testid': testId 
}: OptimizedImageProps) {
  const [imageError, setImageError] = useState(false);
  
  // Generate WebP version of the image path
  const webpSrc = src.replace(/\.(png|jpg|jpeg)$/i, '.webp');
  
  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <picture>
      {/* Try WebP first for better compression */}
      {!imageError && (
        <source srcSet={webpSrc} type="image/webp" />
      )}
      
      {/* Fallback to original format */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`${className} transition-opacity duration-300`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        onError={handleImageError}
        data-testid={testId}
        style={{
          aspectRatio: width && height ? `${width} / ${height}` : undefined
        }}
      />
    </picture>
  );
}