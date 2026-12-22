import React, { useState, useRef } from 'react';
import { SellerLayout } from '../../components/seller/SellerLayout';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { Save, CheckCircle2, Camera, Upload, Image as ImageIcon, Sparkles, RefreshCw } from 'lucide-react';
import { storageService } from '../../services';

const PRESET_AVATARS = [
  { label: "Traditional Master Craftsman", url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400" },
  { label: "Jaipur Heritage Potter", url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" },
  { label: "Kashmiri Master Weaver", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
  { label: "Bastar Tribal Sculptor", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400" },
  { label: "Kachchh Textile Master", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
  { label: "Folk Artisan Matriarch", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
];

export const SellerProfilePage: React.FC = () => {
  const { artisanProfile, updateArtisanProfile } = useAuth();
  const { updateArtisan } = useStore();
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [avatarUrl, setAvatarUrl] = useState(
    artisanProfile?.avatarUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400"
  );
  const [coverImageUrl, setCoverImageUrl] = useState(
    artisanProfile?.coverImageUrl || "https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=1200"
  );
  const [businessName, setBusinessName] = useState(artisanProfile?.businessName || '');
  const [craftSpeciality, setCraftSpeciality] = useState(artisanProfile?.craftSpeciality || '');
  const [region, setRegion] = useState(artisanProfile?.region || 'Karnataka');
  const [districtVillage, setDistrictVillage] = useState(artisanProfile?.districtVillage || '');
  const [bioStory, setBioStory] = useState(artisanProfile?.bioStory || '');
  const [learningJourney, setLearningJourney] = useState(artisanProfile?.learningJourney || '');
  const [workshopDetails, setWorkshopDetails] = useState(artisanProfile?.workshopDetails || '');
  const [savedToast, setSavedToast] = useState(false);

  // Handle local file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setAvatarUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    let finalAvatarUrl = avatarUrl;
    if (avatarUrl.startsWith('data:')) {
      try {
        finalAvatarUrl = await storageService.uploadDataUrl(
          'artisan-profiles',
          `${artisanProfile?.id || 'artisan'}/avatar-${Date.now()}.png`,
          avatarUrl
        );
      } catch (err) {
        console.warn('Could not upload avatar to Supabase Storage:', err);
      }
    }

    const updates = {
      avatarUrl: finalAvatarUrl,
      coverImageUrl,
      businessName,
      craftSpeciality,
      region,
      districtVillage,
      bioStory,
      learningJourney,
      workshopDetails
    };

    updateArtisanProfile(updates);
    if (artisanProfile?.id) {
      await updateArtisan(artisanProfile.id, updates);
    }

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <SellerLayout title={t.myProfile}>
      <div className="max-w-3xl bg-white p-6 sm:p-8 rounded-3xl border border-parchment-200 shadow-sm space-y-8">
        <p className="text-xs text-charcoal-muted leading-relaxed">
          Your profile is your digital studio door. Buyers read your journey to appreciate the human lineage behind your craft.
        </p>

        {savedToast && (
          <div className="p-4 bg-earthyGreen-50 border border-earthyGreen-200 rounded-2xl text-xs text-earthyGreen-900 flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-earthyGreen-700 shrink-0" />
            <span className="font-semibold">{t.profileSavedSuccess}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          {/* 1. PROFILE PICTURE UPLOAD SECTION */}
          <div className="p-5 bg-sand-50 rounded-2xl border border-sand-300 space-y-4">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-dullRed-600" />
              <h3 className="font-serif text-base font-bold text-charcoal">
                {t.profilePicture}
              </h3>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              {/* Avatar Preview */}
              <div className="relative group shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-white shadow-md bg-parchment-200">
                  <img
                    src={avatarUrl}
                    alt={businessName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-1 right-1 p-2 rounded-full bg-[#B84A39] text-white shadow-md hover:bg-[#9A3A2C] transition-transform group-hover:scale-105"
                  title={t.uploadPhoto}
                  style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
                >
                  <Upload className="w-3.5 h-3.5 text-white" />
                </button>
              </div>

              {/* Upload Controls */}
              <div className="space-y-2 text-xs flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-sand-300 hover:bg-sand-100 text-charcoal shadow-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5 text-dullRed-600" />
                    <span>{t.uploadPhoto}</span>
                  </button>
                </div>
                <p className="text-[11px] text-charcoal-muted">
                  A warm daylight photo of your face or hands at work helps buyers connect with you.
                </p>

                {/* Preset Avatars for Instant Selection */}
                <div className="pt-2">
                  <span className="text-[11px] font-semibold text-charcoal-muted block mb-1.5">
                    Or select a master craftsperson portrait:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_AVATARS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAvatarUrl(preset.url)}
                        className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all ${
                          avatarUrl === preset.url ? 'border-dullRed-600 scale-110 shadow-sm' : 'border-sand-300 opacity-70 hover:opacity-100'
                        }`}
                        title={preset.label}
                      >
                        <img src={preset.url} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Custom URL Input fallback */}
            <div className="pt-2">
              <label className="block text-[11px] font-semibold text-charcoal mb-1">
                {t.selectOrPasteUrl}
              </label>
              <input
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full px-3 py-1.5 text-xs bg-white border border-sand-300 rounded-lg text-charcoal"
              />
            </div>
          </div>

          {/* 2. STUDIO PROFILE DETAILS */}
          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">{t.artisanStudioName} *</label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.craftSpeciality}</label>
              <input
                type="text"
                value={craftSpeciality}
                onChange={(e) => setCraftSpeciality(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.regionState}</label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">{t.villageDistrict}</label>
            <input
              type="text"
              value={districtVillage}
              onChange={(e) => setDistrictVillage(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">
              {t.yourPersonalStory}
            </label>
            <textarea
              rows={4}
              value={bioStory}
              onChange={(e) => setBioStory(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">
              {t.learningLineage}
            </label>
            <textarea
              rows={2}
              value={learningJourney}
              onChange={(e) => setLearningJourney(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">
              {t.specifications} & Workshop
            </label>
            <textarea
              rows={2}
              value={workshopDetails}
              onChange={(e) => setWorkshopDetails(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white flex items-center gap-1.5 transition-colors shadow-sm"
              style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
            >
              <Save className="w-4 h-4 text-white" />
              <span>{t.saveStudioDetails}</span>
            </button>
          </div>
        </form>
      </div>
    </SellerLayout>
  );
};