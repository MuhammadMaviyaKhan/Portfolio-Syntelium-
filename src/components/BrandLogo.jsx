import { useState } from 'react';
import { companyInfo } from '../data/company';

/**
 * Renders the official Syntelium Technologies logo (the full wordmark used on
 * synteliumtechnologies.com) from /assets/brand/syntelium-logo.png, with a text
 * fallback if the local image file cannot be loaded.
 */
export function BrandLogo({ size = 'md', showText = true }) {
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass = size === 'lg' ? 'h-10' : size === 'sm' ? 'h-8' : 'h-8 sm:h-9 lg:h-10';

  if (!imgFailed) {
    return (
      <div className="inline-flex items-center select-none">
        <img
          src={companyInfo.logoPath}
          alt={companyInfo.name}
          width="270"
          height="40"
          onError={() => setImgFailed(true)}
          className={`${heightClass} w-auto max-w-full object-contain`}
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-white">
            Syntelium
          </span>
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#5CE6FF]">
            Technologies
          </span>
        </div>
      )}
    </div>
  );
}
