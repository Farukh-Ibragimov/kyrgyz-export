import React, { useState, useRef, useEffect, memo } from 'react';
import styles from './OptimizedImage.module.scss';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  quality?: number;
  placeholder?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export const OptimizedImage = memo<OptimizedImageProps>(({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
  quality = 75,
  placeholder = '/images/placeholder.jpg',
  onLoad,
  onError,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(placeholder);
  const imgRef = useRef<HTMLImageElement>(null);

  const generateSrcSet = (originalSrc: string) => {
    const extension = originalSrc.split('.').pop()?.toLowerCase();
    if (!extension) return originalSrc;

    if (width && width > 800) {
      const smallSrc = originalSrc.replace(/\.(\w+)$/, '-small.$1');
      return `${smallSrc} 800w, ${originalSrc} ${width}w`;
    }
    
    return originalSrc;
  };

  const generateWebPSrc = (originalSrc: string) => {
    const extension = originalSrc.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png'].includes(extension || '')) {
      return originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    return originalSrc;
  };

  useEffect(() => {
    if (priority) {
      loadImage();
    } else {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            loadImage();
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      if (imgRef.current) {
        observer.observe(imgRef.current);
      }

      return () => observer.disconnect();
    }
  }, [priority]);

  const loadImage = () => {
    const webpSrc = generateWebPSrc(src);
    const img = new Image();
    
    img.onload = () => {
      setCurrentSrc(webpSrc);
      setIsLoaded(true);
      onLoad?.();
    };
    
    img.onerror = () => {
      const fallbackImg = new Image();
      fallbackImg.onload = () => {
        setCurrentSrc(src);
        setIsLoaded(true);
        onLoad?.();
      };
      fallbackImg.onerror = () => {
        setHasError(true);
        onError?.();
      };
      fallbackImg.src = src;
    };
    
    img.src = webpSrc;
  };

  const srcSet = generateSrcSet(src);
  const sizes = width ? `${width}px` : '100vw';

  if (hasError) {
    return (
      <div className={`${styles.optimizedImage} ${className || ''} ${styles.error}`}>
        <span>Изображение недоступно</span>
      </div>
    );
  }

  return (
    <div className={`${styles.optimizedImage} ${className || ''}`}>
      <img
        ref={imgRef}
        src={currentSrc}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`${styles.img} ${isLoaded ? styles.loaded : ''}`}
      />
      {!isLoaded && !hasError && (
        <div className={styles.skeleton} />
      )}
    </div>
  );
});

OptimizedImage.displayName = 'OptimizedImage';
