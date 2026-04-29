import React, { useState, useRef, useEffect, memo } from 'react';
import styles from './LazyImage.module.scss';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  fallback?: string;
  onLoad?: () => void;
  onError?: () => void;
  threshold?: number;
}

export const LazyImage = memo<LazyImageProps>(({
  src,
  alt,
  className,
  placeholder = '/images/placeholder.jpg',
  fallback = '/images/image-fallback.jpg',
  onLoad,
  onError,
  threshold = 0.1
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const imageSrc = hasError ? fallback : isInView ? src : placeholder;

  return (
    <div className={`${styles.lazyImage} ${className || ''}`}>
      <img
        ref={imgRef}
        src={imageSrc}
        alt={alt}
        className={`${styles.img} ${isLoaded ? styles.loaded : ''}`}
        onLoad={handleLoad}
        onError={handleError}
        loading="lazy"
      />
      {!isLoaded && !hasError && (
        <div className={styles.skeleton} />
      )}
    </div>
  );
});

LazyImage.displayName = 'LazyImage';
