import { useState } from 'react';
import { InstituteLogo } from './InstituteLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'NS Institute Campus',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF6FC] to-[#D8ECF8] text-[#0277B5] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <InstituteLogo size={44} className="mb-3" />
        <p className="text-sm font-medium text-[#0F2438]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
