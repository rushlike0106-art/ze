import type { ImgHTMLAttributes } from 'react';

/**
 * Shim d'export : les composants repris tels quels importent `next/image`.
 * Rend un <img> standard (fill = couverture absolue, comme next/image).
 */
type NextImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string | { src: string };
  fill?: boolean;
  priority?: boolean;
  width?: number | string;
  height?: number | string;
};

export default function NextImage({ src, fill, priority: _priority, style, alt = '', ...props }: NextImageProps) {
  const resolved = typeof src === 'string' ? src : src.src;
  return (
    <img
      src={resolved}
      alt={alt}
      loading={_priority ? 'eager' : 'lazy'}
      style={fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style } : style}
      {...props}
    />
  );
}
