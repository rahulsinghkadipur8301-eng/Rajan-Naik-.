import React, { useEffect, useState } from 'react';
import type { PhotoRecord } from '../../data/photos';

interface FocalImageProps {
  photo: PhotoRecord;
  lang: 'en' | 'mr' | 'hi';
  className?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  onClick?: () => void;
}

export const FocalImage: React.FC<FocalImageProps> = ({
  photo,
  lang,
  className = '',
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
  priority = false,
  onClick,
}) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const focal = isMobile ? photo.mobileFocal : photo.desktopFocal;
  const alt = photo.alt[lang] || photo.alt.en;

  const content = failed ? (
    <div className="flex h-full w-full items-center justify-center bg-[#0B1C30] p-4 text-center text-xs text-[#C9A568]">
      <span>{alt}</span>
    </div>
  ) : (
    <img
      src={photo.src}
      alt={alt}
      loading={priority ? 'eager' : loading}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition: focal }}
      className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        onClick ? 'group-hover:scale-[1.03]' : ''
      }`}
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={alt}
        className={`group relative block w-full overflow-hidden bg-[#0B1C30] text-left ${aspectClass} ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#0B1C30] ${aspectClass} ${className}`}>
      {content}
    </div>
  );
};
