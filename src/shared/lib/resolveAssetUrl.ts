import type { SyntheticEvent } from 'react';

const API_BASE_URL = (
  import.meta.env?.VITE_API_URL?.replace(/\/api\/v1\/?$/, '') ||
  'https://kyrgyz-expo.geekspro.kg'
).replace(/\/+$/, '');

export const DEFAULT_IMAGE_URL = '/default-news-image.svg';
export const DEFAULT_NEWS_IMAGE_URL = DEFAULT_IMAGE_URL;

export const resolveAssetUrl = (value?: string | null): string | undefined => {
  if (!value) {
    return undefined;
  }

  const raw = value.trim();
  if (!raw || raw === 'null' || raw === 'undefined') {
    return undefined;
  }

  if (/^data:/i.test(raw)) {
    return raw;
  }

  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }

  if (raw.startsWith('//')) {
    return `https:${raw}`;
  }

  try {
    return new URL(raw, `${API_BASE_URL}/`).toString();
  } catch {
    return undefined;
  }
};

export const resolveImageUrl = (
  value?: string | null,
  fallback: string = DEFAULT_IMAGE_URL
): string => resolveAssetUrl(value) ?? fallback;

export const applyImageFallback = (
  event: SyntheticEvent<HTMLImageElement>,
  fallback: string = DEFAULT_IMAGE_URL
) => {
  const image = event.currentTarget;

  if (image.dataset.fallbackApplied === 'true') {
    image.onerror = null;
    return;
  }

  image.dataset.fallbackApplied = 'true';
  image.src = fallback;
};

// Generate optimized image URLs with WebP support
export const getOptimizedImageUrl = (
  url: string,
  options?: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'jpg' | 'png';
  }
): string => {
  if (!url) return DEFAULT_IMAGE_URL;
  
  const baseUrl = resolveImageUrl(url);
  
  // If it's an external URL, return as-is
  if (baseUrl.startsWith('http') && !baseUrl.includes('kyrgyz-expo.geekspro.kg')) {
    return baseUrl;
  }
  
  // Add optimization parameters for internal images
  const params = new URLSearchParams();
  
  if (options?.width) params.append('w', options.width.toString());
  if (options?.height) params.append('h', options.height.toString());
  if (options?.quality) params.append('q', options.quality.toString());
  if (options?.format) params.append('f', options.format);
  
  const paramString = params.toString();
  return paramString ? `${baseUrl}?${paramString}` : baseUrl;
};

// Generate responsive image srcset
export const generateSrcSet = (
  baseUrl: string,
  sizes: number[]
): string => {
  return sizes
    .map(size => `${getOptimizedImageUrl(baseUrl, { width: size })} ${size}w`)
    .join(', ');
};

// Check if WebP is supported
export const isWebPSupported = (): boolean => {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
};
