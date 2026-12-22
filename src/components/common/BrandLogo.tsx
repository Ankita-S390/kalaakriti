import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import kalaakritiLogo from '../../../Screenshot 2026-12-22 215442.png';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = true,
  className = ''
}) => {
  const { t, language } = useLanguage();

  const heightClasses = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12 md:h-14',
    lg: 'h-12 sm:h-14 md:h-16'
  };

  return (
    <Link to="/" className={`inline-flex items-center gap-3 shrink-0 group ${className}`}>
      {/* Official Brand Logo PNG */}
      <img
        src={kalaakritiLogo}
        alt="Kalaakriti — beyond every craft, lies a story"
        className={`${heightClasses[size]} w-auto max-w-full object-contain rounded-lg group-hover:opacity-95 transition-opacity mix-blend-multiply`}
      />
    </Link>
  );
};