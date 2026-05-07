import { FC, memo, useState, useRef, useEffect } from 'react';
import styles from './OptimizedImage.module.scss';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

const OptimizedImageContent: FC<OptimizedImageProps> = memo(({ 
  src, 
  alt, 
  className, 
  width, 
  height,
  priority = false 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div 
      ref={imgRef} 
      className={`${styles.imageContainer} ${className || ''}`}
      style={{ width, height }}
    >
      {isInView && (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          className={`${styles.image} ${isLoaded ? styles.loaded : styles.loading}`}
          loading={priority ? 'eager' : 'lazy'}
        />
      )}
      {!isLoaded && (
        <div className={styles.placeholder} />
      )}
    </div>
  );
});

OptimizedImageContent.displayName = 'OptimizedImageContent';

export const OptimizedImage = OptimizedImageContent;
