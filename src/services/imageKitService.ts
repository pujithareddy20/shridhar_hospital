/**
 * ImageKit integration & image optimization service
 */

const IMAGEKIT_URL_ENDPOINT = import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT || '';

export interface ImageTransformOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'jpg' | 'png' | 'auto';
  blur?: number;
  crop?: 'maintain_ratio' | 'force' | 'at_least';
}

/**
 * Optimizes an image URL via ImageKit CDN if configured, or falls back to responsive unsplash queries or direct URL
 */
export function getOptimizedImageUrl(src: string, options: ImageTransformOptions = {}): string {
  if (!src) return '';

  const { width = 800, quality = 80, format = 'webp' } = options;

  // If using ImageKit endpoint
  if (IMAGEKIT_URL_ENDPOINT && src.startsWith(IMAGEKIT_URL_ENDPOINT)) {
    const transforms = [`w-${width}`, `q-${quality}`, `f-${format}`];
    return `${src}?tr=${transforms.join(',')}`;
  }

  // If using Unsplash placeholders, optimize with auto format and webp
  if (src.includes('unsplash.com')) {
    const url = new URL(src);
    url.searchParams.set('w', width.toString());
    url.searchParams.set('q', quality.toString());
    url.searchParams.set('auto', 'format');
    url.searchParams.set('fit', 'crop');
    return url.toString();
  }

  return src;
}

export const ImageKitService = {
  isConfigured: Boolean(IMAGEKIT_URL_ENDPOINT),
  getOptimizedImageUrl,
};
