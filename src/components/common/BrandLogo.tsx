import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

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
    sm: 'h-9',
    md: 'h-12',
    lg: 'h-16'
  };

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group ${className}`}>
      {/* Exact Reference Brand Logo Image */}
      <img
        src="/kalaakriti-logo.jpg"
        alt="Kalaakriti — beyond every craft, lies a story"
        className={`${heightClasses[size]} w-auto object-contain rounded-lg group-hover:opacity-95 transition-opacity mix-blend-multiply`}
      />
    </Link>
  );
};