import React from 'react';

interface BloomLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  subtitleClassName?: string;
}

export const BloomLogo: React.FC<BloomLogoProps> = ({
  className = 'text-slate-900',
  size = 'md',
  showSubtitle = false,
  subtitleClassName = 'text-slate-500',
}) => {
  const sizeMap = {
    sm: 'h-6',
    md: 'h-8 sm:h-9',
    lg: 'h-10 sm:h-12',
    xl: 'h-14 sm:h-16',
  };

  return (
    <div className="inline-flex flex-col items-start select-none">
      <svg
        viewBox="0 0 280 80"
        fill="currentColor"
        className={`${sizeMap[size]} w-auto ${className} transition-colors duration-200`}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Bloom Logo"
      >
        {/* Letter 'b' */}
        <g id="logo-b">
          {/* b Stem with curved top-left */}
          <path
            d="M 14 22 C 14 16 17.5 13 23.5 13 L 24 13 L 24 67 L 14 67 Z"
          />
          {/* b Bowl - continuous outer and inner circle cutout */}
          <path
            fillRule="evenodd"
            d="M 24 33 C 37 33 47.5 41 47.5 50 C 47.5 59 37 67 24 67 C 20.5 67 17 65.5 14 63 L 14 52.5 C 16.8 55.5 20.2 57 24 57 C 31.5 57 37.5 53.5 37.5 50 C 37.5 46.5 31.5 43 24 43 C 20.2 43 16.8 44.5 14 47.5 L 14 37 C 17 34.5 20.5 33 24 33 Z"
          />
        </g>

        {/* Letter 'l' */}
        <g id="logo-l">
          <path
            d="M 56 22 C 56 16 59.5 13 65.5 13 L 66 13 L 66 67 L 56 67 Z"
          />
        </g>

        {/* The Iconic Infinity Loop 'oo' */}
        <g id="logo-infinity-oo">
          <path
            d="M 129 50 C 139 39 148.5 33 160.5 33 C 173 33 182.5 40.5 182.5 50 C 182.5 59.5 173 67 160.5 67 C 148.5 67 139 61 129 50 C 119 39 109.5 33 97.5 33 C 85 33 75.5 40.5 75.5 50 C 75.5 59.5 85 67 97.5 67 C 109.5 67 119 61 129 50 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Letter 'm' */}
        <g id="logo-m">
          {/* First Stem */}
          <rect x="194" y="33" width="10" height="34" />
          
          {/* First Arch & Center Stem */}
          <path
            d="M 194 43 C 194 37 200 33 209 33 C 218 33 224 37 224 43 L 224 67 L 214 67 L 214 43.5 C 214 40.5 211 39 207.5 39 C 204 39 201 40.5 201 43.5 L 201 67 L 194 67 Z"
          />
          
          {/* Second Arch & Right Stem */}
          <path
            d="M 219 43 C 219 37 225 33 234 33 C 243 33 249 37 249 43 L 249 67 L 239 67 L 239 43.5 C 239 40.5 236 39 232.5 39 C 229 39 226 40.5 226 43.5 L 226 67 L 219 67 Z"
          />
        </g>
      </svg>

      {showSubtitle && (
        <span className={`text-[9px] tracking-[0.3em] uppercase font-bold mt-1 ${subtitleClassName}`}>
          Interior Studio • Lagos & Abuja
        </span>
      )}
    </div>
  );
};
