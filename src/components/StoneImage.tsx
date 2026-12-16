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
        className={`relative flex items-center justify-center bg-black-marble text-[#F8F6F2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="border border-[#C9A24B]/30 px-6 py-4">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#C9A24B] mb-1">
            DL Countertops Atelier
          </p>
          <p className="font-serif-luxury text-lg text-[#F8F6F2]">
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
