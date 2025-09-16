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
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`${className} transition-opacity duration-300`}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "low"}
      decoding="async"
      data-testid={testId}
      style={{
        aspectRatio: width && height ? `${width} / ${height}` : undefined
      }}
    />
  );
}