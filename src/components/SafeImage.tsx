import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { buildFallbackPlaceholderUrl } from '../utils/productArt';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  width = 800,
  height = 600,
  eager = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [fallbackUsed, setFallbackUsed] = useState(false);

  if (failed && fallbackUsed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 text-center ${className}`}
      >
        <Package className="w-8 h-8 mb-2 text-slate-400" />
        <span className="text-xs font-medium text-slate-500 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={failed ? buildFallbackPlaceholderUrl(alt) : src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => {
        if (!failed) {
          setFailed(true);
        } else {
          setFallbackUsed(true);
        }
      }}
      className={className}
    />
  );
}
