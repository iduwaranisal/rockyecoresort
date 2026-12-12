import Image, { type ImageProps } from 'next/image';

/**
 * Wrapper around next/image that automatically disables Next.js domain optimization
 * for dynamic MongoDB media (/api/media/...) or external URLs while keeping static local
 * images optimized.
 */
export default function SmartImage({ src, ...rest }: ImageProps) {
  const srcStr = typeof src === 'string' ? src : '';
  const isDynamic = srcStr.startsWith('/api/') || srcStr.startsWith('http://') || srcStr.startsWith('https://');
  return <Image src={src} unoptimized={isDynamic} {...rest} />;
}
