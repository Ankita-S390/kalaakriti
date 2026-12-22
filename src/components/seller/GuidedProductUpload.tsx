import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Sparkles, 
  Upload, 
  Info, 
  Eye, 
  Save, 
  Plus, 
  Trash2, 
  Clock
} from 'lucide-react';
import { Product } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { PriceExplainerCard } from '../common/PriceExplainerCard';
import { storageService } from '../../services';

const STEPS = [
  { id: 1, title: "Basic Details", desc: "Name, category & craft" },
  { id: 2, title: "Materials & Making", desc: "Natural fibers & techniques" },
  { id: 3, title: "Images", desc: "Visual photography guidance" },
  { id: 4, title: "Video / Media", desc: "Short process video" },
  { id: 5, title: "Story & History", desc: "Beyond every craft lies a story" },
  { id: 6, title: "Behind the Price", desc: "Explain the true value" },
  { id: 7, title: "Customization", desc: "Made-to-order options" },
  { id: 8, title: "Review & Preview", desc: "Verify before publishing" }
];

const PRESET_MATERIALS = [
  "Wrightia Tinctoria (Ivory Wood)",
  "Pure Cashmere Pashmina Wool",
  "Quartz Stone Powder",
  "Lost-Wax Bronze Alloy",
  "Organic Kala Cotton",
  "Natural Indigo Extract",
  "Turmeric & Vegetable Lacquer",
  "Fuller's Earth (Multani Mitti)",
  "Riverbed Clay",
  "Wild Beeswax",
  "Pure Mulberry Silk"
];

export const GuidedProductUpload: React.FC = () => {
  const { artisanProfile, user } = useAuth();
  const { addProduct } = useStore();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Product['category']>('Woodwork & Toys');
  const [craftType, setCraftType] = useState(artisanProfile?.craftSpeciality || 'Channapatna Lacquerware');
  const [region, setRegion] = useState(artisanProfile?.region || 'Karnataka');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');

  // Step 2
  const [materials, setMaterials] = useState<string[]>([]);
  const [customMaterial, setCustomMaterial] = useState('');
  const [techniques, setTechniques] = useState<string[]>([]);
  const [customTechnique, setCustomTechnique] = useState('');
  const [approxMakingTime, setApproxMakingTime] = useState('3 days');
  const [dimensions, setDimensions] = useState('');
  const [careInstructions, setCareInstructions] = useState('');

  // Step 3: Images
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800'
  ]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  // Step 4: Video
  const [videoUrl, setVideoUrl] = useState('');

  // Step 5: Story & Heritage
  const [productStory, setProductStory] = useState('');
  const [craftHistory, setCraftHistory] = useState('');

  // Step 6: Pricing - Using STRING state to completely prevent the sticky "0" bug!
  const [priceInput, setPriceInput] = useState<string>('850');
  const [materialCostInput, setMaterialCostInput] = useState<string>('250');
  const [laborHoursInput, setLaborHoursInput] = useState<string>('6');
  const [skillComplexity, setSkillComplexity] = useState<'Foundational' | 'Master Craft' | 'Rare Heritage'>('Master Craft');
  const [explanationText, setExplanationText] = useState('Artisan-controlled pricing valuing natural seasoned wood and child-safe organic lacquer.');
  const [stages, setStages] = useState<string[]>([
    "Ethical wood sourcing & natural seasoning",
    "Hand-lathe turning and fine chisel shaping",
    "Natural friction coating with plant-derived lac"
  ]);
  const [newStage, setNewStage] = useState('');

  // Step 7: Customization
  const [isCustomizable, setIsCustomizable] = useState(true);
  const [customColors, setCustomColors] = useState(true);
  const [customSizes, setCustomSizes] = useState(false);
  const [personalizationText, setPersonalizationText] = useState(true);
  const [customNotes, setCustomNotes] = useState('Maker can carve custom names and adjust color bands.');
  const [stockInput, setStockInput] = useState<string>('10');

  const handleAddMaterial = (item: string) => {
    if (item && !materials.includes(item)) {
      setMaterials([...materials, item]);
    }
  };

  const imageFileRef = React.useRef<HTMLInputElement>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleAddImage = () => {
    if (imageUrlInput.trim() && !images.includes(imageUrlInput.trim())) {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const publicUrl = await storageService.uploadFile(
        'product-media',
        `${artisanProfile?.id || 'artisan'}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`,
        file
      );
      if (publicUrl && !images.includes(publicUrl)) {
        setImages([...images, publicUrl]);
      }
    } catch (err) {
      console.warn('Storage upload error, reading local file:', err);
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string' && !images.includes(reader.result)) {
          setImages([...images, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleAddStage = () => {
    if (newStage.trim()) {
      setStages([...stages, newStage.trim()]);
      setNewStage('');
    }
  };

  const numericPrice = parseInt(priceInput || '0', 10);
  const numericMaterialCost = parseInt(materialCostInput || '0', 10);
  const numericLaborHours = parseInt(laborHoursInput || '0', 10);
  const numericStock = parseInt(stockInput || '1', 10);

  const handleSubmit = async (targetStatus: 'active' | 'draft' = 'active') => {
    if (!title.trim() || numericPrice <= 0) return;

    setIsSubmitting(true);
    try {
      await addProduct({
        artisanId: artisanProfile?.id || 'art-1',
        artisanName: artisanProfile?.businessName || user?.fullName || 'Traditional Artisan',
        artisanRegion: region,
        title,
        shortDescription: shortDescription || title,
        fullDescription: fullDescription || shortDescription || title,
        category,
        craftType,
        region,
        materials: materials.length > 0 ? materials : ['Sustainably harvested natural timber'],
        techniques: techniques.length > 0 ? techniques : ['Handcrafted technique'],
        dimensions: dimensions || 'Standard craft size',
        approxMakingTime,
        careInstructions: careInstructions || 'Wipe with soft clean cloth. Keep away from excessive moisture.',
        productStory,
        craftHistory,
        price: numericPrice,
        priceExplanation: {
          materialCost: numericMaterialCost,
          laborHours: numericLaborHours,
          skillComplexity,
          explanationText,
          transparentStages: stages
        },
        stock: numericStock,
        isCustomizable,
        customizationOptions: isCustomizable ? {
          customColors,
          customSizes,
          personalizationText,
          notes: customNotes
        } : undefined,
        images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800'],
        videoUrl: videoUrl || undefined,
        status: targetStatus,
        isFeatured: false
      });

      navigate('/seller/products');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-parchment-200 shadow-sm overflow-hidden">
      {/* Visual Stepper Header with craft colours */}
      <div className="bg-sand-50 p-4 sm:p-6 border-b border-sand-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-mustard-700">
              Guided Listing Wizard
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal">
              Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1].title}
            </h3>
            <p className="text-xs text-charcoal-muted">
              {STEPS[currentStep - 1].desc}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-1.5">
            {STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${
                  currentStep === step.id
                    ? 'bg-dullRed-600 text-white shadow-sm'
                    : currentStep > step.id
                    ? 'bg-earthyGreen-700 text-white'
                    : 'bg-sand-200 text-charcoal-muted'
                }`}
                title={step.title}
              >
                {currentStep > step.id ? <Check className="w-3.5 h-3.5 mx-auto" /> : step.id}
              </button>
            ))}
          </div>
        </div>

        {/* Progress Bar with vibrant craft accent */}
        <div className="w-full bg-sand-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-dullRed-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Wizard Step Body */}
      <div className="p-6 sm:p-8">
        {/* STEP 1: Basic Details */}
        {currentStep === 1 && (
          <div className="space-y-4 max-w-2xl">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Name of Your Creation *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Channapatna Natural Wood Lathe Toy Engine"
                className="w-full px-3.5 py-2.5 text-sm bg-parchment-50 border border-parchment-300 rounded-xl focus:ring-2 focus:ring-dullRed-500/20"
              />
              <p className="text-[11px] text-charcoal-muted mt-1">
                Tip: Mention the craft and material (e.g. "Hand-carved Sheesham Wood Trinket Box").
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Craft Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
                >
                  <option value="Woodwork & Toys">Woodwork & Toys</option>
                  <option value="Textiles & Weaving">Textiles & Weaving</option>
                  <option value="Pottery & Ceramics">Pottery & Ceramics</option>
                  <option value="Metalcraft & Dhokra">Metalcraft & Dhokra</option>
                  <option value="Paintings & Folk Art">Paintings & Folk Art</option>
                  <option value="Jewellery & Stone">Jewellery & Stone</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Craft Tradition / Specific Technique *
                </label>
                <input
                  type="text"
                  value={craftType}
                  onChange={(e) => setCraftType(e.target.value)}
                  placeholder="e.g. Channapatna Lacquerware, Bidriware, Jaipur Blue Pottery"
                  className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  State / Region of Origin *
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
                >
                  <option value="Karnataka">Karnataka</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Kashmir">Kashmir</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Chhattisgarh">Chhattisgarh</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Odisha">Odisha</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Assam & Northeast">Assam & Northeast</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Available Quantity in Studio
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={stockInput}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
                    setStockInput(cleaned);
                  }}
                  placeholder="e.g. 10"
                  className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Short Summary (In your own words) *
              </label>
              <textarea
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="A sentence explaining what this piece is and why you made it..."
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
              />
            </div>
          </div>
        )}

        {/* STEP 2: Materials & Making */}
        {currentStep === 2 && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-2">
                Materials Used (Select or Add)
              </label>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {PRESET_MATERIALS.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => handleAddMaterial(mat)}
                    className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                      materials.includes(mat)
                        ? 'bg-earthyGreen-700 text-white font-semibold'
                        : 'bg-parchment-100 hover:bg-parchment-200 text-charcoal border border-parchment-300'
                    }`}
                  >
                    + {mat}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={customMaterial}
                  onChange={(e) => setCustomMaterial(e.target.value)}
                  placeholder="Or type custom material..."
                  className="flex-1 px-3 py-1.5 text-xs bg-parchment-50 border border-parchment-300 rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    handleAddMaterial(customMaterial.trim());
                    setCustomMaterial('');
                  }}
                  className="px-3.5 py-1.5 bg-mustard-500 hover:bg-mustard-600 text-white text-xs font-semibold rounded-lg"
                >
                  Add
                </button>
              </div>

              {materials.length > 0 && (
                <div className="mt-3 p-3 bg-parchment-50 rounded-xl border border-parchment-200">
                  <span className="text-[11px] font-semibold text-charcoal-muted uppercase tracking-wider block mb-1">
                    Selected Materials:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {materials.map((m) => (
                      <span key={m} className="px-2.5 py-0.5 rounded-full text-xs bg-white border border-parchment-300 text-charcoal flex items-center gap-1">
                        {m}
                        <button onClick={() => setMaterials(materials.filter(x => x !== m))} className="text-dullRed-600 hover:text-dullRed-800">×</button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Approximate Making Time *
                </label>
                <input
                  type="text"
                  value={approxMakingTime}
                  onChange={(e) => setApproxMakingTime(e.target.value)}
                  placeholder="e.g. 2 days, 48 hours of hand-beating"
                  className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Dimensions / Size
                </label>
                <input
                  type="text"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="e.g. 18 cm x 7 cm x 9 cm"
                  className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Care Instructions for Buyer
              </label>
              <textarea
                rows={2}
                value={careInstructions}
                onChange={(e) => setCareInstructions(e.target.value)}
                placeholder="e.g. Wipe with dry soft cloth. Keep away from water. Store wrapped in cotton..."
                className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
              />
            </div>
          </div>
        )}

        {/* STEP 3: Images */}
        {currentStep === 3 && (
          <div className="space-y-5 max-w-2xl">
            <div className="p-4 bg-mustard-50 border border-mustard-200 rounded-xl text-xs text-charcoal flex items-start gap-3">
              <Info className="w-5 h-5 text-mustard-700 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-mustard-800">Visual Guidance for Artisans</h5>
                <p className="mt-0.5 text-charcoal/90 leading-relaxed">
                  Clear photographs make buyers appreciate handmade skill. Recommended shots: 1) Full front view against plain daylight, 2) Close-up of texture and hand-chisel work, 3) Product held in hands to indicate scale.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-charcoal">
                Add Product Photographs (Upload file or paste link)
              </label>

              {/* Upload directly to Supabase Storage */}
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="file"
                  ref={imageFileRef}
                  onChange={handleImageFileUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingImage}
                  onClick={() => imageFileRef.current?.click()}
                  className="px-4 py-2.5 bg-earthyGreen-800 hover:bg-earthyGreen-900 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 transition-all"
                  style={{ backgroundColor: '#264B38', color: '#FFFFFF' }}
                >
                  <Upload className="w-4 h-4 text-white" />
                  <span>{uploadingImage ? 'Uploading to Storage...' : 'Upload from Device / Camera'}</span>
                </button>
                <span className="text-xs text-charcoal-muted">or paste an online URL:</span>
              </div>

              <div className="flex gap-2">
                <input
                  type="url"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="Paste image link (e.g. https://images.unsplash.com/...)"
                  className="flex-1 px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="px-4 py-2 bg-dullRed-600 text-white rounded-xl text-xs font-semibold hover:bg-dullRed-700 shadow-xs"
                >
                  Add Link
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-parchment-300 group">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded-full">
                    {idx === 0 ? 'Main Cover' : `Photo ${idx + 1}`}
                  </div>
                  <button
                    onClick={() => setImages(images.filter((_, i) => i !== idx))}
                    className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Video / Process Media */}
        {currentStep === 4 && (
          <div className="space-y-4 max-w-2xl">
            <div className="p-4 bg-indigoCraft-50 border border-indigoCraft-200 rounded-xl text-xs text-charcoal">
              <h5 className="font-bold text-indigoCraft-800 mb-1">Behind the Scenes Video (Optional)</h5>
              <p className="text-charcoal-muted leading-relaxed">
                A 15-second clip showing your hands turning the lathe, dipping fabric into indigo, or firing the kiln builds deep trust with buyers.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Process Video URL (YouTube, Vimeo, or Hosted Video)
              </label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
              />
            </div>
          </div>
        )}

        {/* STEP 5: Story & History */}
        {currentStep === 5 && (
          <div className="space-y-5 max-w-2xl">
            <div className="p-3 bg-dullRed-50 border border-dullRed-200 rounded-xl text-xs text-dullRed-900">
              <span className="font-bold">Beyond Every Craft, Lies a Story:</span> Share as much or as little as you wish. Prompt hints are provided below.
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-charcoal">
                  The Story Behind This Piece
                </label>
                <span className="text-[11px] text-dullRed-700 italic">"What inspired this creation?"</span>
              </div>
              <textarea
                rows={3}
                value={productStory}
                onChange={(e) => setProductStory(e.target.value)}
                placeholder="e.g. Inspired by the vintage steam train that connected Ramanagara to Mysore in 1968. My grandfather made the original prototype for his first grandchild..."
                className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-charcoal">
                  History & Lineage of the Craft
                </label>
                <span className="text-[11px] text-dullRed-700 italic">"Who taught you or your community?"</span>
              </div>
              <textarea
                rows={3}
                value={craftHistory}
                onChange={(e) => setCraftHistory(e.target.value)}
                placeholder="e.g. Channapatna craft received royal patronage from Tipu Sultan who invited Persian artisans to train local woodworkers..."
                className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
              />
            </div>
          </div>
        )}

        {/* STEP 6: Pricing & Transparency ("Behind the Price" & Fixed 0 Input) */}
        {currentStep === 6 && (
          <div className="space-y-5 max-w-2xl">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Selling Price (₹ INR) *
              </label>
              <div className="relative max-w-xs">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-dullRed-700 text-base">₹</span>
                {/* FIXED: No leading zero or sticky 0 input! Clean numeric handling */}
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={priceInput}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, ''); // only numbers, no sticky leading zero
                    setPriceInput(cleaned);
                  }}
                  placeholder="Enter price..."
                  className="w-full pl-8 pr-3 py-2.5 text-lg font-bold bg-white border-2 border-mustard-500 rounded-xl text-charcoal focus:outline-none focus:ring-2 focus:ring-mustard-400"
                />
              </div>
              <p className="text-[11px] text-charcoal-muted mt-1">
                You retain 100% control of your price. Kalaakriti never forces discounts.
              </p>
            </div>

            {/* Behind the Price Section (Updated title as requested) */}
            <div className="p-5 bg-sand-50 border border-sand-300 rounded-2xl space-y-4 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-charcoal">
                <div className="p-1.5 bg-mustard-100 text-mustard-700 rounded-lg">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-bold block text-charcoal">Behind the Price</span>
                  <span className="text-[11px] font-normal text-charcoal-muted">Help buyers understand and appreciate the handmade labor</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Behind the Price Explanation (In your own words)
                </label>
                <textarea
                  rows={2}
                  value={explanationText}
                  onChange={(e) => setExplanationText(e.target.value)}
                  placeholder="e.g. Price covers ethically sourced Ivory wood, pure non-toxic vegetable lacquer, and 6 hours of manual hand lathe work..."
                  className="w-full px-3 py-2 text-xs bg-white border border-sand-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-charcoal mb-1">Approx Labor Hours</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={laborHoursInput}
                    onChange={(e) => setLaborHoursInput(e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, ''))}
                    placeholder="e.g. 6"
                    className="w-full px-3 py-1.5 text-xs bg-white border border-sand-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-charcoal mb-1">Craft Lineage</label>
                  <select
                    value={skillComplexity}
                    onChange={(e) => setSkillComplexity(e.target.value as any)}
                    className="w-full px-3 py-1.5 text-xs bg-white border border-sand-300 rounded-lg"
                  >
                    <option value="Foundational">Foundational Handcraft</option>
                    <option value="Master Craft">Master Craft Guild</option>
                    <option value="Rare Heritage">Rare Heritage Tradition</option>
                  </select>
                </div>
              </div>

              {/* Handcrafted Stages */}
              <div>
                <label className="block text-[11px] font-semibold text-charcoal mb-1">Handcrafted Stages of Making</label>
                <div className="space-y-1.5 mb-2">
                  {stages.map((stg, i) => (
                    <div key={i} className="flex items-center justify-between text-xs bg-white px-2.5 py-1.5 rounded-lg border border-sand-200">
                      <span>{i + 1}. {stg}</span>
                      <button onClick={() => setStages(stages.filter((_, idx) => idx !== i))} className="text-dullRed-600 hover:text-dullRed-800 text-xs font-bold">×</button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newStage}
                    onChange={(e) => setNewStage(e.target.value)}
                    placeholder="Add stage (e.g. 3-stage sun drying)..."
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-sand-300 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={handleAddStage}
                    className="px-3.5 py-1.5 bg-earthyGreen-700 hover:bg-earthyGreen-800 text-white text-xs font-semibold rounded-lg"
                  >
                    + Add Stage
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: Customization */}
        {currentStep === 7 && (
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2 p-3 bg-parchment-100 rounded-xl border border-parchment-300">
              <input
                type="checkbox"
                id="isCustomizable"
                checked={isCustomizable}
                onChange={(e) => setIsCustomizable(e.target.checked)}
                className="w-4 h-4 text-dullRed-600 rounded"
              />
              <label htmlFor="isCustomizable" className="text-xs font-bold text-charcoal cursor-pointer">
                I can accept custom order requests for this creation
              </label>
            </div>

            {isCustomizable && (
              <div className="p-4 bg-white border border-parchment-200 rounded-xl space-y-3">
                <span className="text-xs font-semibold text-charcoal block">What can buyers customize?</span>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
                    <input
                      type="checkbox"
                      checked={customColors}
                      onChange={(e) => setCustomColors(e.target.checked)}
                      className="w-3.5 h-3.5 text-dullRed-600"
                    />
                    <span>Custom Colors / Natural Dyes</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
                    <input
                      type="checkbox"
                      checked={customSizes}
                      onChange={(e) => setCustomSizes(e.target.checked)}
                      className="w-3.5 h-3.5 text-dullRed-600"
                    />
                    <span>Custom Dimensions / Sizing</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
                    <input
                      type="checkbox"
                      checked={personalizationText}
                      onChange={(e) => setPersonalizationText(e.target.checked)}
                      className="w-3.5 h-3.5 text-dullRed-600"
                    />
                    <span>Personalized Name / Initial Engraving</span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Customization Note for Buyer
                  </label>
                  <textarea
                    rows={2}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="e.g. Please allow 5 extra days for hand carving names..."
                    className="w-full px-3 py-1.5 text-xs bg-parchment-50 border border-parchment-300 rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 8: Preview Listing */}
        {currentStep === 8 && (
          <div className="space-y-6">
            <div className="p-4 bg-earthyGreen-50 border border-earthyGreen-200 rounded-xl text-xs text-earthyGreen-900 flex items-center justify-between">
              <div>
                <span className="font-bold">Live Preview:</span> This is exactly how buyers will experience your handcrafted piece on Kalaakriti.
              </div>
            </div>

            {/* Editorial Mock Product View */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-parchment-50 p-6 rounded-2xl border border-parchment-300">
              <div>
                <img
                  src={images[0]}
                  alt={title}
                  className="w-full aspect-4/3 object-cover rounded-xl shadow-md"
                />
                {images.length > 1 && (
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {images.slice(1, 4).map((img, i) => (
                      <img key={i} src={img} alt="" className="aspect-square object-cover rounded-lg" />
                    ))}
                  </div>
                )}
              </div>

              <div>
                <span className="text-xs font-bold text-mustard-700 uppercase tracking-wider block mb-1">
                  {craftType} • {region}
                </span>
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">
                  {title || "Untitled Creation"}
                </h3>
                <div className="text-xs text-charcoal-muted mb-3">
                  Crafted by <span className="font-semibold text-charcoal">{artisanProfile?.businessName || user?.fullName}</span>
                </div>

                <div className="text-xl font-serif font-bold text-charcoal mb-4">
                  ₹{numericPrice.toLocaleString('en-IN')}
                </div>

                <p className="text-xs text-charcoal/80 leading-relaxed mb-4">
                  {shortDescription}
                </p>

                <PriceExplainerCard
                  price={numericPrice}
                  breakdown={{
                    materialCost: numericMaterialCost,
                    laborHours: numericLaborHours,
                    skillComplexity,
                    explanationText,
                    transparentStages: stages
                  }}
                  approxMakingTime={approxMakingTime}
                />
              </div>
            </div>
          </div>
        )}

        {/* Stepper Navigation Buttons */}
        <div className="pt-6 mt-6 border-t border-parchment-200 flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-4 py-2 text-xs font-semibold text-charcoal hover:bg-parchment-100 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-3">
            {currentStep < 8 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep + 1)}
                className="px-5 py-2.5 rounded-full text-xs font-semibold bg-dullRed-600 hover:bg-dullRed-700 text-white flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>Continue to Step {currentStep + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleSubmit('draft')}
                  disabled={isSubmitting}
                  className="px-4 py-2 text-xs font-semibold text-charcoal bg-parchment-200 hover:bg-parchment-300 rounded-full transition-colors flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save as Draft</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmit('active')}
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-full text-xs font-bold bg-earthyGreen-700 hover:bg-earthyGreen-800 text-white flex items-center gap-1.5 transition-all shadow-md disabled:opacity-50"
                >
                  <Check className="w-4 h-4" />
                  <span>{isSubmitting ? 'Publishing...' : 'Publish to Marketplace'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};