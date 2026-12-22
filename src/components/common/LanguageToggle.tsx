import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageCode } from '../../types';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC<{ variant?: 'light' | 'dark' | 'simple' }> = ({ variant = 'light' }) => {
  const { language, setLanguage } = useLanguage();

  const languages: { code: LanguageCode; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' }
  ];

  const baseClasses = variant === 'dark'
    ? 'bg-charcoal text-parchment-100 border-charcoal-muted'
    : 'bg-parchment-100 text-charcoal border-parchment-300';

  return (
    <div className="relative inline-flex items-center gap-1.5 text-xs font-medium">
      <Globe className="w-3.5 h-3.5 text-dullRed-700" />
      <div className="flex bg-parchment-200/80 rounded-full p-0.5 border border-parchment-300">
        {languages.map(lang => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
              language === lang.code
                ? 'bg-[#B84A39] text-white shadow-sm font-bold'
                : 'text-charcoal-muted hover:text-charcoal'
            }`}
            style={language === lang.code ? { backgroundColor: '#B84A39', color: '#FFFFFF' } : {}}
            title={lang.label}
          >
            {lang.native}
          </button>
        ))}
      </div>
    </div>
  );
};