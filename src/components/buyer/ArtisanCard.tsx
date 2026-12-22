import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Award, ArrowUpRight, Palette } from 'lucide-react';
import { ArtisanProfile } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface ArtisanCardProps {
  artisan: ArtisanProfile;
}

export const ArtisanCard: React.FC<ArtisanCardProps> = ({ artisan }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-parchment-200 hover:border-mustard-400 hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
      {/* Cover Image & Avatar */}
      <div className="relative h-32 sm:h-36 bg-parchment-200 overflow-hidden">
        <img
          src={artisan.coverImageUrl}
          alt={artisan.businessName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
        
        {artisan.acceptsCustomOrders && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-earthyGreen-800/95 text-white backdrop-blur-md shadow-xs flex items-center gap-1">
            <Palette className="w-3 h-3 text-mustard-400" />
            Accepts Custom Work
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between -mt-10 relative">
        {/* Avatar */}
        <div className="flex items-end justify-between mb-3">
          <div className="w-18 h-18 rounded-full border-4 border-white shadow-md overflow-hidden bg-parchment-100 shrink-0">
            <img
              src={artisan.avatarUrl}
              alt={artisan.businessName}
              className="w-full h-full object-cover"
            />
          </div>
          {artisan.isVerified && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-mustard-100 text-mustard-800 border border-mustard-300">
              <Award className="w-3 h-3 text-mustard-700" />
              Master Craftsman
            </span>
          )}
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-charcoal-muted mb-1">
            <MapPin className="w-3.5 h-3.5 text-dullRed-600" />
            <span>{artisan.districtVillage}, {artisan.region}</span>
          </div>

          <Link to={`/artisan/${artisan.id}`}>
            <h3 className="font-serif text-lg font-bold text-charcoal group-hover:text-dullRed-700 transition-colors">
              {artisan.businessName}
            </h3>
          </Link>

          <p className="text-xs font-semibold text-indigoCraft-700 mt-0.5 mb-2">
            {artisan.craftSpeciality}
          </p>

          <p className="text-xs text-charcoal-muted leading-relaxed line-clamp-3 mb-4 italic">
            "{artisan.bioStory}"
          </p>
        </div>

        {/* Footer Link */}
        <div className="pt-3 border-t border-parchment-100 flex items-center justify-between mt-auto">
          <span className="text-[11px] text-charcoal-muted">
            Preserving heritage since {artisan.joinedYear}
          </span>
          <Link
            to={`/artisan/${artisan.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-dullRed-700 group-hover:text-dullRed-800 transition-colors"
          >
            <span>{t.readStory}</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};