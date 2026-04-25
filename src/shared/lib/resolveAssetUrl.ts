import type { SyntheticEvent } from 'react';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL?.replace(/\/api\/v1\/?$/, '') ||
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
