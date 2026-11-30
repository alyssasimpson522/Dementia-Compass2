import React, { useId } from 'react';

interface AppLogoIconProps {
  className?: string;
}

export const AppLogoIcon: React.FC<AppLogoIconProps> = ({
  className = 'w-10 h-10',
}) => {
  const gradId = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`babyBlue-${gradId}`}
          x1="0"
          y1="0"
          x2="128"
          y2="128"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#8ecdf9" />
        </linearGradient>
      </defs>

      {/* Pastel baby blue background */}
      <rect x="2" y="2" width="124" height="124" rx="32" fill={`url(#babyBlue-${gradId})`} />
      <rect x="2" y="2" width="124" height="124" rx="32" stroke="#e0f2fe" strokeWidth="2.5" />

      {/* White compass */}
      <circle cx="64" cy="64" r="38" stroke="#ffffff" strokeWidth="6.5" />
      <circle cx="64" cy="64" r="30" stroke="#ffffff" strokeWidth="1.75" strokeOpacity="0.6" />

      {/* Cardinal marks */}
      <line x1="64" y1="19" x2="64" y2="26" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="64" y1="102" x2="64" y2="109" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="19" y1="64" x2="26" y2="64" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="102" y1="64" x2="109" y2="64" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />

      {/* Compass needle */}
      <polygon points="83,45 69,69 59,59" fill="#ffffff" />
      <polygon points="45,83 59,59 69,69" fill="#ffffff" fillOpacity="0.72" />
      <circle cx="64" cy="64" r="4.5" fill="#8ecdf9" stroke="#ffffff" strokeWidth="2.5" />
    </svg>
  );
};
