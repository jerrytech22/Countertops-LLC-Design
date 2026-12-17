import React, { useState } from 'react';

interface StoneImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const StoneImage: React.FC<StoneImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex items-center justify-center bg-[#F5F5F3] text-[#111B29] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="border border-[#A7A6A7]/60 px-5 py-3">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#0E2C50] mb-1">
            DL Countertops LLC
          </p>
          <p className="font-serif-luxury text-base text-[#111B29]">
            {fallbackTitle || alt}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`object-cover ${className}`}
    />
  );
};
