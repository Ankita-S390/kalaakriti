import { ArtisanProfile, Product, CustomOrderRequest, Order, ProductReview } from '../types';

export const mockArtisans: ArtisanProfile[] = [
  {
    id: "art-1",
    businessName: "Gowda Traditional Lacquer Craft",
    craftSpeciality: "Channapatna Wooden Toys & Lacquerware",
    region: "Karnataka",
    districtVillage: "Channapatna, Ramanagara District",
    tagline: "4th generation master lathe-turner shaping Ivory wood with natural vegetable dyes.",
    bioStory: "My great-grandfather learned the craft of turning Wrightia tinctoria (Aale mara) wood under the royal patronage of the Mysore kingdom. Growing up in the narrow lanes of Channapatna, the rhythmic hum of the hand-lathe was my lullaby. Today, with mass-produced plastic toys everywhere, my family preserves the eco-friendly, non-toxic vegetable dye lacquering tradition so children play with toys made with soul and soil.",
    learningJourney: "Trained under my father, Master Artisan B. K. Gowda, from age 12. Perfected the dry palm leaf polishing technique over 18 years of rigorous daily workshop practice.",
    heritageCommunity: "Traditional Vishwakarma wood-crafting clan of Ramanagara, practicing authentic Channapatna handicraft.",
    workshopDetails: "Small home studio with 4 pedal and electric wood lathes, powered by local solar backup. Uses exclusively natural castor oil, turmeric, indigo, and lac.",
    avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=1200",
    processImages: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=600"
    ],
    acceptsCustomOrders: true,
    isVerified: true,
    isFeatured: true,
    joinedYear: 2021,
    contactEmail: "gowda.crafts@kalaakriti.demo",
    contactPhone: "+91 98450 12345"
  },
  {
    id: "art-2",
    businessName: "Kripal Kumbh Blue Pottery",
    craftSpeciality: "Jaipur Glazed Quartz Blue Pottery",
    region: "Rajasthan",
    districtVillage: "Kot Jewar, Jaipur",
    tagline: "Crafting clay-free Egyptian paste ceramics adorned with Persian floral motifs.",
    bioStory: "Our craft is unique because Jaipur Blue Pottery uses no clay at all! It is made from quartz stone powder, Fuller's earth, and natural glass resin. I am proud to carry forward the delicate hand-painting techniques revived during the mid-20th century. Each vessel is fired just once, requiring extreme precision so the cobalt oxides bloom into deep Persian azures and turquoise greens.",
    learningJourney: "Apprenticed for 15 years under regional master potter Ram Narayan in Kot Jewar. Learned brush control using fine squirrel-hair brushes.",
    heritageCommunity: "Jaipur traditional ceramic artisans maintaining low-temperature kiln firing traditions.",
    workshopDetails: "Courtyard workshop with wood-powder glazing pits, sun-drying racks, and an insulated wood-and-gas kiln.",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=1200",
    processImages: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600"
    ],
    acceptsCustomOrders: true,
    isVerified: true,
    isFeatured: true,
    joinedYear: 2022,
    contactEmail: "kripal.pottery@kalaakriti.demo",
    contactPhone: "+91 94140 23456"
  },
  {
    id: "art-3",
    businessName: "Mirza Shawl Weavers",
    craftSpeciality: "Handspun Cashmere Pashmina & Sozni Needlework",
    region: "Kashmir",
    districtVillage: "Kanihama, Budgam Valley",
    tagline: "Weaving warmth and heritage from the Changthangi highlands of Ladakh.",
    bioStory: "Pashmina is not simply a fabric; it is patience woven into thread. The raw fleece of the Capra Hircus goat is combed by nomads at 14,000 feet, then handspun on the traditional wooden 'Charkha' by women elders in our village. When you touch an authentic shawl, you are feeling months of quiet hand-spinning and weeks of single-needle Sozni embroidery.",
    learningJourney: "Learned the handloom pedal rhythm from my maternal grandfather, a master weaver of the imperial Kani shawl tradition.",
    heritageCommunity: "Budgam valley weaver guild keeping authentic Kashmiri handloom pashmina free from powerloom mixing.",
    workshopDetails: "Traditional sunlit wooden attic loom room housing three oak handlooms.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=1200",
    processImages: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=600"
    ],
    acceptsCustomOrders: true,
    isVerified: true,
    isFeatured: true,
    joinedYear: 2020,
    contactEmail: "mirza.pashmina@kalaakriti.demo",
    contactPhone: "+91 99065 34567"
  },
  {
    id: "art-4",
    businessName: "Bastar Dhokra Collective",
    craftSpeciality: "Lost-Wax Cast Bronze Metalcraft",
    region: "Chhattisgarh",
    districtVillage: "Kondagaon, Bastar",
    tagline: "4,000-year-old Harappan lost-wax casting preserved in the red forests of Bastar.",
    bioStory: "The technique we use is the very same lost-wax (cire perdue) process discovered in the Dancing Girl of Mohenjo-Daro. We gather wild beeswax, resin from the Sal tree, and riverbed clay. Every single piece requires its own individual clay mould that must be broken to reveal the bronze casting inside — meaning no two Dhokra statues can ever be identical duplicates.",
    learningJourney: "Inherited the sacred casting songs and brass smelting metallurgy passed down orally through 8 generations.",
    heritageCommunity: "Ghadwa metal smith community of Bastar tribal belt.",
    workshopDetails: "Open-air earth pit furnace powered by rice husk coals and hand bellows.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
    processImages: [
      "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&q=80&w=600"
    ],
    acceptsCustomOrders: false,
    isVerified: true,
    isFeatured: false,
    joinedYear: 2023,
    contactEmail: "bastar.dhokra@kalaakriti.demo",
    contactPhone: "+91 97520 45678"
  },
  {
    id: "art-5",
    businessName: "Kachchh Ajrakh Sansthan",
    craftSpeciality: "Natural Dye Block Printing",
    region: "Gujarat",
    districtVillage: "Ajrakhpur, Bhuj, Kachchh",
    tagline: "16-stage resist block printing rooted in celestial indigo and madder red alchemy.",
    bioStory: "Ajrakh is derived from 'Azrak', the Arabic word for blue, echoing the night sky. Water is the soul of Ajrakh — we wash the cloth in mineral-rich waters between 16 arduous cycles of lime resist, harde tanning, camel dung scouring, and pomegranate dye baths. In our village, we believe the cloth breathes with the wearer.",
    learningJourney: "Learned under Khatri Ismail Mohammed. Mastered hand-carving teak blocks and testing indigo fermentation pots by smell and touch.",
    heritageCommunity: "Khatri artisan lineage migrating across Sindh to Kachchh over 400 years ago.",
    workshopDetails: "Community print tables, running washing tanks with natural water filtration, and sun-bleaching open fields.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1200",
    processImages: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600"
    ],
    acceptsCustomOrders: true,
    isVerified: true,
    isFeatured: true,
    joinedYear: 2021,
    contactEmail: "ajrakhpur.khatri@kalaakriti.demo",
    contactPhone: "+91 98251 56789"
  }
];

export const mockProducts: Product[] = [
  {
    id: "prod-1",
    artisanId: "art-1",
    artisanName: "Gowda Traditional Lacquer Craft",
    artisanRegion: "Karnataka",
    title: "Channapatna Natural Wood Lathe Toy Engine",
    shortDescription: "Hand-turned Wrightia tinctoria wood toy train with organic turmeric and indigo non-toxic vegetable lacquer.",
    fullDescription: "A timeless educational heirloom made using 200-year-old lathe-turning methods. The wood is seasoned naturally for 3 months to prevent splitting, turned against high-speed chisels, and finished with natural lac heated through friction and buffed with dry talipot palm leaf for an enduring silky sheen.",
    category: "Woodwork & Toys",
    craftType: "Channapatna Lacquerware",
    region: "Karnataka",
    materials: ["Wrightia Tinctoria (Ivory Wood)", "Natural Lac", "Turmeric & Indigo vegetable extract", "Talipot palm leaf"],
    techniques: ["Wood Lathe Turning", "Friction Lacquer Buffing", "Dry Leaf Polishing"],
    dimensions: "18 cm x 7 cm x 9 cm",
    approxMakingTime: "2 days (including wood seasoning check)",
    careInstructions: "Wipe with a soft dry cloth. Do not soak in water or expose to direct rain. Keep away from extreme heat sources.",
    productStory: "Inspired by the vintage steam locomotives that first connected Ramanagara to Mysore in the early 20th century. My grandfather made the original prototype for his first grandchild in 1968.",
    craftHistory: "Channapatna craft received royal patronage from Tipu Sultan who invited Persian artisans to train local woodworkers. It is celebrated globally for master lathe craft and non-toxic vegetable lacquer.",
    price: 850,
    priceExplanation: {
      materialCost: 260,
      laborHours: 6,
      skillComplexity: "Master Craft",
      explanationText: "Price covers sustainably sourced seasoned Ivory Wood, pure natural vegetable dyes (child-safe), 6 hours of skilled manual lathe turning, and fair workshop wages.",
      transparentStages: [
        "Ethical wood sourcing & moisture-meter grading",
        "Precision lathe shaping using hand chisels",
        "Non-toxic vegetable dye lac friction coating",
        "High-gloss Talipot palm leaf hand burnishing"
      ]
    },
    stock: 12,
    isCustomizable: true,
    customizationOptions: {
      customColors: true,
      personalizationText: true,
      notes: "Artisan can hand-carve a child's name or initial on the engine cab and customize color bands."
    },
    images: [
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: true,
    createdAt: "2024-01-15T10:00:00Z"
  },
  {
    id: "prod-2",
    artisanId: "art-2",
    artisanName: "Kripal Kumbh Blue Pottery",
    artisanRegion: "Rajasthan",
    title: "Hand-Painted Persian Azure Quartz Planter",
    shortDescription: "Authentic Jaipur clay-free glazed blue pottery planter with hand-painted lotus and arabesque patterns.",
    fullDescription: "A distinct work of ceramic heritage, this planter is shaped from a dough of quartz stone, powdered glass, and Fuller's earth rather than regular clay. Hand-painted with cobalt oxide and copper oxide pigments before being sealed with a transparent lead-free glaze and fired in an open-flame kiln.",
    category: "Pottery & Ceramics",
    craftType: "Jaipur Blue Pottery",
    region: "Rajasthan",
    materials: ["Quartz Powder", "Natural Glass Frit", "Fuller's Earth (Multani Mitti)", "Cobalt Oxide Mineral Pigment"],
    techniques: ["Clay-Free Dough Moulding", "Hand-Brush Persian Painting", "Single Low-Fire Glaze Kiln"],
    dimensions: "Diameter 16 cm, Height 14 cm",
    approxMakingTime: "7 days (requires thorough sun-drying)",
    careInstructions: "Wash gently with mild soap and sponge. Do not clean in automated dishwashers or drop on hard surfaces.",
    productStory: "The motif on this planter mirrors the intricate ceiling frescoes of the Amer Fort courtyards, celebrating the monsoon bloom.",
    craftHistory: "Jaipur Blue Pottery arrived in India via Turko-Persian rulers and was patronized by Maharaja Sawai Ram Singh II in the 19th century.",
    price: 1250,
    priceExplanation: {
      materialCost: 380,
      laborHours: 9,
      skillComplexity: "Master Craft",
      explanationText: "Because blue pottery is fired only once and contains zero clay, breakage rates in the kiln can exceed 25%. The price ensures the artisan is compensated for high breakage risks and meticulous freehand brushwork.",
      transparentStages: [
        "Quartz dough preparation and hand-pressing into open moulds",
        "3 days of gradual shade-drying to prevent hair-cracks",
        "Intricate freehand squirrel-hair brushwork with cobalt oxide",
        "Glass-frit glaze application and wood-kiln firing at 800°C"
      ]
    },
    stock: 8,
    isCustomizable: true,
    customizationOptions: {
      customColors: true,
      customSizes: true,
      notes: "Custom geometric or floral motifs and planter diameters from 12cm to 30cm available."
    },
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: true,
    createdAt: "2024-02-10T14:30:00Z"
  },
  {
    id: "prod-3",
    artisanId: "art-3",
    artisanName: "Mirza Shawl Weavers",
    artisanRegion: "Kashmir",
    title: "Pure Handspun Pashmina Shawl with Sozni Needlework",
    shortDescription: "Ultra-fine Grade-A Changthangi cashmere handwoven on traditional pit loom with delicate paisley embroidery.",
    fullDescription: "Only 12-14 microns in fiber fineness, this ethereal Pashmina shawl is woven from wool harvested ethically by Changpa herders. Spun on a Charkha by village matriarchs and woven on an indigenous pit loom. Decorated with subtle needlework (Sozni) along the border, taking nearly 140 hours of concentrated hand-embroidery.",
    category: "Textiles & Weaving",
    craftType: "Kashmiri Handloom Pashmina",
    region: "Kashmir",
    materials: ["100% Certified Changthangi Cashmere Wool", "Natural Organic Silk Embroidery Thread"],
    techniques: ["Takli & Charkha Handspinning", "Pit Loom Diamond Weave", "Fine Sozni Needle Embroidery"],
    dimensions: "200 cm x 100 cm (Full Stole)",
    approxMakingTime: "28 days",
    careInstructions: "Professional dry clean only. Store wrapped in pure unbleached cotton muslin with cedar balls. Never iron directly.",
    productStory: "This piece carries the traditional 'Badam' (almond/paisley) motif that our family has preserved in pattern books since 1912. The warmth is immediate yet the shawl weighs less than 190 grams.",
    craftHistory: "Kashmir's Pashmina industry was fostered by Sufi saint Mir Sayyid Ali Hamadani in the 14th century and adored by Mughal courts worldwide.",
    price: 14500,
    priceExplanation: {
      materialCost: 5200,
      laborHours: 95,
      skillComplexity: "Rare Heritage",
      explanationText: "Certified genuine Pashmina is scarce: one goat produces only 150 grams of fine fleece annually. The price reflects fair spinning wages for rural Kashmiri women and nearly 100 hours of master loom work.",
      transparentStages: [
        "Hand-sorting & de-hairing mountain goat fleece",
        "Slow hand-spinning on wooden Charkha",
        "Warp preparation with rice starch sizing",
        "Loom weaving and single-stitch Sozni needlework"
      ]
    },
    stock: 3,
    isCustomizable: true,
    customizationOptions: {
      customColors: true,
      personalizationText: false,
      notes: "Custom dye shades (saffron, walnut brown, ivory, midnight navy) upon request."
    },
    images: [
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: true,
    createdAt: "2024-02-18T09:15:00Z"
  },
  {
    id: "prod-4",
    artisanId: "art-4",
    artisanName: "Bastar Dhokra Collective",
    artisanRegion: "Chhattisgarh",
    title: "Lost-Wax Cast Bronze Tribal Musician Figurine",
    shortDescription: "Ancient lost-wax cire perdue bronze sculpture depicting a traditional Maria tribal dhol player.",
    fullDescription: "Crafted without any modern machinery using the 4,000-year-old lost-wax technique. A clay core is shaped by hand, overlaid with beeswax threads to form rhythmic ornaments and instrument details, encased in riverbed mud, and heated in a pit furnace until molten scrap brass replaces the melted wax.",
    category: "Metalcraft & Dhokra",
    craftType: "Bastar Dhokra Metalcraft",
    region: "Chhattisgarh",
    materials: ["Recycled Brass & Bronze Alloy", "Wild Bee Wax", "Dammar Tree Resin", "Bastar Red Clay"],
    techniques: ["Lost-Wax Casting (Cire Perdue)", "Hand-Coiled Wax Filigree", "Coal Pit Smelting"],
    dimensions: "Height 24 cm, Base 8 cm x 8 cm",
    approxMakingTime: "9 days",
    careInstructions: "Dust with a dry bristle brush. For natural bronze gleam, rub gently with lemon rind and salt followed by brasso.",
    productStory: "The Dhol player announces harvest festivals in the Bastar forest. Each filament of wax is rolled between the palms, making this sculpture uniquely textured.",
    craftHistory: "Dhokra casting is one of the earliest known metal casting techniques, directly descended from the Mohenjo-Daro bronze casting tradition.",
    price: 2400,
    priceExplanation: {
      materialCost: 650,
      laborHours: 22,
      skillComplexity: "Master Craft",
      explanationText: "Because the clay mould is destroyed during casting to extract the metal, each piece is a one-of-a-kind original. Includes sustainable beeswax harvesting and intensive manual finishing.",
      transparentStages: [
        "Core clay sculpting with Bastar riverbed mud",
        "Beeswax string extrusions applied with finger pressure",
        "Outer mould jacket binding with clay and straw",
        "Pit firing, molten brass pouring, and manual chisel deburring"
      ]
    },
    stock: 5,
    isCustomizable: false,
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: true,
    createdAt: "2024-03-01T11:45:00Z"
  },
  {
    id: "prod-5",
    artisanId: "art-5",
    artisanName: "Kachchh Ajrakh Sansthan",
    artisanRegion: "Gujarat",
    title: "16-Stage Natural Indigo & Madder Handblock Ajrakh Dupatta",
    shortDescription: "Pure mulberry silk dupatta handblock printed in authentic Kachchh geometric stars with natural plant dyes.",
    fullDescription: "A masterpiece of resist alchemy. The fabric is treated with harde myrobalan, printed with mud resist (Gadh) using hand-carved teak wood blocks, immersed in fermented natural indigo vats, boiled in madder root (alizarin), and washed repeatedly in open river water. Both sides of the fabric are printed in exact alignment.",
    category: "Textiles & Weaving",
    craftType: "Kachchh Ajrakh Block Printing",
    region: "Gujarat",
    materials: ["Pure Mulberry Chanderi Silk", "Natural Fermented Indigo", "Madder Root", "Harde (Myrobalan)"],
    techniques: ["Double-Sided Block Resist (Biti)", "16-Cycle Natural River Dyeing", "Teakwood Block Stamping"],
    dimensions: "2.5 meters x 0.9 meters",
    approxMakingTime: "14 days",
    careInstructions: "First wash dry-clean recommended. Subsequent washes gently in cold water with mild detergent. Dry in shade.",
    productStory: "The central star motif represents the desert constellation that guided nomads at night across the Great Rann of Kachchh.",
    craftHistory: "Ajrakh printing traditions date back to the Indus Valley Civilisation, noted for astronomical geometry and natural plant dye stability.",
    price: 3600,
    priceExplanation: {
      materialCost: 1400,
      laborHours: 26,
      skillComplexity: "Master Craft",
      explanationText: "16 distinct washing and dyeing steps using 100% natural herbs and minerals. Double-sided printing requires the artisan to align wooden blocks blind on the reverse side with millimetric accuracy.",
      transparentStages: [
        "Cloth scouring with camel dung and castor oil",
        "Harde myrobalan mordanting treatment",
        "Precision block printing with lime & gum resist paste",
        "Indigo vat dips and madder root open-copper pot boiling"
      ]
    },
    stock: 9,
    isCustomizable: true,
    customizationOptions: {
      customColors: false,
      customSizes: true,
      notes: "Custom lengths (sarees, unstitched suit fabric) available upon prior order."
    },
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: true,
    createdAt: "2024-03-05T08:20:00Z"
  },
  {
    id: "prod-6",
    artisanId: "art-1",
    artisanName: "Gowda Traditional Lacquer Craft",
    artisanRegion: "Karnataka",
    title: "Handmade Organic Wooden Stacking Rainbow Rings",
    shortDescription: "Montessori-inspired wooden stacking rings colored with spinach, kumkum, and indigo extracts.",
    fullDescription: "Turned on traditional wood lathes using smooth medicinal Wrightia wood without any sharp edges or synthetic varnishes. Polished naturally to a glowing touch with natural lac resin. Safe for toddlers and babies to grasp and explore.",
    category: "Woodwork & Toys",
    craftType: "Channapatna Lacquerware",
    region: "Karnataka",
    materials: ["Ivory Wood (Aale Mara)", "Vegetable Dyes (Spinach, Kumkum, Turmeric)", "Natural Lac"],
    techniques: ["Hand Lathe Turning", "Bevel Smoothing", "Friction Wax Polishing"],
    dimensions: "Height 15 cm, Base Diameter 10 cm",
    approxMakingTime: "1.5 days",
    careInstructions: "Wipe clean with a damp cloth and dry immediately. Apply food-grade coconut oil once a year for shine.",
    productStory: "Created originally for my daughter’s first birthday. Other mothers in our village loved it, encouraging us to craft it for thoughtful parents everywhere.",
    craftHistory: "Channapatna toys are celebrated globally for child safety and ecological consciousness, free from petrochemical plastics.",
    price: 680,
    priceExplanation: {
      materialCost: 210,
      laborHours: 5,
      skillComplexity: "Foundational",
      explanationText: "Zero synthetic chemicals or lead paints. Ensures child safety while supporting rural woodturner cooperatives in Karnataka.",
      transparentStages: [
        "Wood grading and turning into concentric rings",
        "Natural friction coloring with warm organic lac sticks",
        "Edge-smoothing and baby-safe tactile inspection"
      ]
    },
    stock: 20,
    isCustomizable: false,
    images: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: false,
    createdAt: "2024-03-12T16:00:00Z"
  },
  {
    id: "prod-7",
    artisanId: "art-2",
    artisanName: "Kripal Kumbh Blue Pottery",
    artisanRegion: "Rajasthan",
    title: "Handcrafted Blue Pottery Decorative Wall Plates (Set of 3)",
    shortDescription: "Trio of quartz paste wall decorative plates in turquoise, cobalt, and saffron botanical patterns.",
    fullDescription: "Add regal Rajputana grace to living spaces. Each plate is hand-shaped, painted without stencils by senior women painters, and fired together. Fitted with solid brass back hangers for easy wall installation.",
    category: "Pottery & Ceramics",
    craftType: "Jaipur Blue Pottery",
    region: "Rajasthan",
    materials: ["Quartz Stone Powder", "Glass Frit", "Natural Plant Gum", "Mineral Oxides"],
    techniques: ["Clay-Free Dough Pressing", "Hand-Painted Floral Motifs", "Kiln Glaze Vitrification"],
    dimensions: "Diameters: 25 cm, 20 cm, 15 cm",
    approxMakingTime: "10 days",
    careInstructions: "Dust regularly with microfiber cloth. Avoid water exposure to hanging fixtures.",
    productStory: "The three plates represent the three seasons of Rajasthan: Grishma (summer gold), Varsha (monsoon turquoise), and Shishir (winter cobalt).",
    craftHistory: "Blue pottery techniques originated in Central Asia and became an indelible hallmark of Jaipur’s royal palaces.",
    price: 2850,
    priceExplanation: {
      materialCost: 750,
      laborHours: 18,
      skillComplexity: "Master Craft",
      explanationText: "Complete 3-piece coordinated set requiring matched glaze testing across multiple kiln firings.",
      transparentStages: [
        "Quartz dough preparation and plate moulding",
        "Freehand botanical illustration on unglazed surface",
        "Clear glaze coating and high-temperature kiln firing",
        "Installation of integrated wall mounting brackets"
      ]
    },
    stock: 6,
    isCustomizable: true,
    customizationOptions: {
      customColors: true,
      notes: "Custom plate sizes and color harmonies available for home interior projects."
    },
    images: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: false,
    createdAt: "2024-03-20T10:10:00Z"
  },
  {
    id: "prod-8",
    artisanId: "art-3",
    artisanName: "Mirza Shawl Weavers",
    artisanRegion: "Kashmir",
    title: "Hand-Embroidered Pashmina Muffler Scarf",
    shortDescription: "Compact pure cashmere muffler with delicate border needlework for discerning everyday winter luxury.",
    fullDescription: "A versatile, lightweight, yet exceptionally warm pure Pashmina muffler. Designed for effortless modern draping, finished with authentic hand-twisted eyelash fringes at the ends.",
    category: "Textiles & Weaving",
    craftType: "Kashmiri Handloom Pashmina",
    region: "Kashmir",
    materials: ["100% Changthangi Pashmina Wool", "Silk Thread"],
    techniques: ["Handloom Twill Weave", "Hand-Twisted Fringe", "Sozni Needle Accent"],
    dimensions: "180 cm x 35 cm",
    approxMakingTime: "12 days",
    careInstructions: "Dry clean only. Roll in tissue paper for season storage.",
    productStory: "Crafted specifically to make authentic handmade Pashmina accessible to younger professionals who appreciate understated artisan luxury.",
    craftHistory: "Kashmiri shawls were famously treasured by Empress Joséphine of France, igniting global admiration for Himalayan craftsmanship.",
    price: 5200,
    priceExplanation: {
      materialCost: 2100,
      laborHours: 35,
      skillComplexity: "Master Craft",
      explanationText: "Direct artisan pricing without luxury retail boutique markups (which typically charge ₹15,000+ for equivalent grade fleece).",
      transparentStages: [
        "Himalayan raw wool cleaning and carding",
        "Hand-spinning on Charkha spindle",
        "Handloom weaving and fringing",
        "Hand needlework border finish"
      ]
    },
    stock: 7,
    isCustomizable: true,
    customizationOptions: {
      customColors: true,
      personalizationText: true,
      notes: "Hand-embroidered monograms or initials available on the corner."
    },
    images: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: false,
    createdAt: "2024-03-25T13:40:00Z"
  },
  {
    id: "prod-9",
    artisanId: "art-4",
    artisanName: "Bastar Dhokra Collective",
    artisanRegion: "Chhattisgarh",
    title: "Hand-Cast Dhokra Elephant with Royal Howdah",
    shortDescription: "Solid brass lost-wax sculpture of an auspicious ceremonial elephant with hand-wound coil motifs.",
    fullDescription: "An emblematic work of Bastar indigenous art. The elephant's ornate saddlecloth and headdress are made by extruding fine wax threads through a wooden press and draping them meticulously by hand. Represents blessings, grounding strength, and ancient tribal forest sovereignty.",
    category: "Metalcraft & Dhokra",
    craftType: "Bastar Dhokra Metalcraft",
    region: "Chhattisgarh",
    materials: ["Recycled Brass Alloy", "Beeswax", "Natural Sal Resin", "Forest Ant-Hill Mud"],
    techniques: ["Lost-Wax Casting", "Fine Wax Thread Weaving", "Ground Furnace Firing"],
    dimensions: "Length 18 cm, Height 16 cm, Width 9 cm",
    approxMakingTime: "11 days",
    careInstructions: "Wipe with a soft dry cloth. Retains antique patina over time naturally.",
    productStory: "Elephants in Bastar folklore are guardians of the sacred groves. This piece was cast during the full moon according to community tradition.",
    craftHistory: "Practiced by indigenous communities of Central India for over four millennia with unchanged metallurgical principles.",
    price: 3100,
    priceExplanation: {
      materialCost: 900,
      laborHours: 28,
      skillComplexity: "Master Craft",
      explanationText: "Heavy solid brass casting with zero automated machine components. Directly sustains tribal artisans in remote Kondagaon.",
      transparentStages: [
        "Ant-hill clay core sculpting",
        "Intricate beeswax thread surface adornment",
        "Two-coat clay mould envelope curing",
        "Brass crucible melting and manual casting"
      ]
    },
    stock: 4,
    isCustomizable: false,
    images: [
      "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: false,
    createdAt: "2024-04-02T15:20:00Z"
  },
  {
    id: "prod-10",
    artisanId: "art-5",
    artisanName: "Kachchh Ajrakh Sansthan",
    artisanRegion: "Gujarat",
    title: "Hand-Block Printed Organic Cotton Ajrakh Bedspread",
    shortDescription: "King-size 100% organic cotton bedcover stamped with carved teak blocks using turmeric, indigo, and iron black.",
    fullDescription: "Transform your bedroom into a living gallery of Indian textiles. Woven from indigenous organic Kala cotton, printed by master block-printers, and softened through repeated natural river washing. Breathable, durable, and completely free from synthetic dye effluents.",
    category: "Textiles & Weaving",
    craftType: "Kachchh Ajrakh Block Printing",
    region: "Gujarat",
    materials: ["100% Indigenous Kala Cotton", "Fermented Iron Rust (Kashan)", "Indigo", "Tamarind Seed Gum"],
    techniques: ["Handloom Kala Cotton Weaving", "Repeated Symmetrical Block Stamping", "Open Air Sun Curing"],
    dimensions: "270 cm x 270 cm (King Size)",
    approxMakingTime: "18 days",
    careInstructions: "Machine wash cold on gentle cycle with mild liquid soap. Dry in indirect sunlight to preserve natural colors.",
    productStory: "The rhythm of block printing this large tapestry requires over 1,800 precise block impressions by hand, keeping the artisan in a state of moving meditation.",
    craftHistory: "Kachchh block printing preserves ancient botanical wisdom, transforming wild roots, tree bark, and river minerals into enduring hues.",
    price: 4950,
    priceExplanation: {
      materialCost: 1900,
      laborHours: 36,
      skillComplexity: "Master Craft",
      explanationText: "Covers organic rain-fed Kala cotton yarn, master block stamping of 1,800+ impressions, and ecological zero-chemical processing.",
      transparentStages: [
        "Kala cotton fabric scouring and conditioning",
        "Multi-pass teak block stamping by hand",
        "Natural dye bath heating in copper caldrons",
        "Rann river washing and desert sun air-drying"
      ]
    },
    stock: 5,
    isCustomizable: true,
    customizationOptions: {
      customColors: false,
      customSizes: true,
      notes: "Custom single, queen, or super-king sizes can be hand-printed upon request."
    },
    images: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: true,
    createdAt: "2024-04-10T12:00:00Z"
  },
  {
    id: "prod-11",
    artisanId: "art-1",
    artisanName: "Gowda Traditional Lacquer Craft",
    artisanRegion: "Karnataka",
    title: "Channapatna Wooden Salt & Pepper Grinder Mill",
    shortDescription: "Turned Wrightia wood condiment mill with durable ceramic burr mechanism and natural food-safe lacquer.",
    fullDescription: "A fusion of 200-year-old Channapatna woodworking and contemporary kitchen elegance. Turned from single-piece seasoned Ivory wood with earthy saffron and charcoal vegetable lacquer bands, fitted with an adjustable ceramic grinding core.",
    category: "Woodwork & Toys",
    craftType: "Channapatna Lacquerware",
    region: "Karnataka",
    materials: ["Ivory Wood (Aale Mara)", "Ceramic Burr Core", "Natural Vegetable Lacquer"],
    techniques: ["Wood Lathe Turning", "Ceramic Core Fitting", "Natural Palm Leaf Buffing"],
    dimensions: "Height 20 cm, Diameter 6 cm",
    approxMakingTime: "2 days",
    careInstructions: "Wipe with dry or slightly damp cloth. Never submerge in water. Refill with whole peppercorns or rock salt.",
    productStory: "Designed to bring handmade artisan joy to everyday family dining tables, honoring both tradition and modern functional design.",
    craftHistory: "Channapatna's lacquerware craft has expanded from traditional playthings into refined lifestyle artifacts under contemporary artisan initiatives.",
    price: 1100,
    priceExplanation: {
      materialCost: 420,
      laborHours: 6,
      skillComplexity: "Master Craft",
      explanationText: "Combines precision wood-turning tolerances to house the ceramic grinder smoothly with food-grade non-toxic vegetable lacquer.",
      transparentStages: [
        "Aale wood lathe-turning and hollow-boring",
        "Friction coating with natural vegetable dyes",
        "Assembly and testing of ceramic grinding mechanism"
      ]
    },
    stock: 14,
    isCustomizable: true,
    customizationOptions: {
      customColors: true,
      personalizationText: true,
      notes: "Custom color pairs (salt/pepper identifiers) and custom name engraving available."
    },
    images: [
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: false,
    createdAt: "2024-04-18T11:20:00Z"
  },
  {
    id: "prod-12",
    artisanId: "art-2",
    artisanName: "Kripal Kumbh Blue Pottery",
    artisanRegion: "Rajasthan",
    title: "Handcrafted Blue Pottery Ceramic Coasters (Set of 4)",
    shortDescription: "Square quartz-paste coasters with cork backing featuring classic Mughal floral motifs in cobalt blue.",
    fullDescription: "Protect and adorn coffee tables with authentic Jaipur ceramic artistry. Each coaster is cast from quartz paste, painted by hand, fired, and backed with natural soft cork to prevent scratching delicate furniture.",
    category: "Pottery & Ceramics",
    craftType: "Jaipur Blue Pottery",
    region: "Rajasthan",
    materials: ["Quartz Powder", "Glass Frit", "Cobalt Pigment", "Natural Cork Base"],
    techniques: ["Hand Moulding", "Fine Line Brushwork", "Glaze Vitrification"],
    dimensions: "10 cm x 10 cm each (Set of 4)",
    approxMakingTime: "4 days",
    careInstructions: "Wipe with a damp cloth. Do not soak in a sink.",
    productStory: "The four motifs symbolize peace, prosperity, hospitality, and joy — traditional blessings shared with visiting guests in Rajasthani homes.",
    craftHistory: "Jaipur's unique craft does not use traditional clay, making it lighter and giving its colors an unmatched translucent depth.",
    price: 950,
    priceExplanation: {
      materialCost: 280,
      laborHours: 7,
      skillComplexity: "Master Craft",
      explanationText: "4 individually painted coasters, custom kiln firing, and protective cork backing.",
      transparentStages: [
        "Quartz paste batch moulding",
        "Intricate brushwork by skilled women artisans",
        "Glazing & firing in clean kilns",
        "Cork adhesion and edge finishing"
      ]
    },
    stock: 18,
    isCustomizable: true,
    customizationOptions: {
      customColors: true,
      notes: "Custom sets with family crests or wedding favor motifs available."
    },
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800"
    ],
    status: "active",
    isFeatured: false,
    createdAt: "2024-04-22T09:00:00Z"
  }
];

export const mockCustomRequests: CustomOrderRequest[] = [
  {
    id: "cr-1",
    productId: "prod-1",
    productTitle: "Channapatna Natural Wood Lathe Toy Engine",
    artisanId: "art-1",
    artisanName: "Gowda Traditional Lacquer Craft",
    buyerId: "buyer-1",
    buyerName: "Ananya Sharma",
    buyerEmail: "ananya.sharma@example.com",
    buyerPhone: "+91 98765 43210",
    description: "I would love a custom train engine with forest-green and ochre-yellow lacquer instead of red, and with my son's name 'AARAV' hand-carved on the tender.",
    preferredColor: "Forest Green & Warm Ochre",
    preferredSize: "Standard (18 cm)",
    quantity: 1,
    personalizationDetails: "Carve 'AARAV' in clean block letters on the side panel.",
    preferredDeadline: "2024-12-15",
    quotedPrice: 1100,
    estimatedDays: 4,
    artisanMessage: "Namaskara Ananya! Yes, we can prepare the natural spinach green and turmeric yellow vegetable lac for this. I will gladly carve Aarav's name cleanly on the Ivory wood tender.",
    status: "quoted",
    createdAt: "2024-11-10T14:00:00Z",
    updatedAt: "2024-11-11T09:30:00Z"
  },
  {
    id: "cr-2",
    productId: "prod-3",
    productTitle: "Pure Handspun Pashmina Shawl with Sozni Needlework",
    artisanId: "art-3",
    artisanName: "Mirza Shawl Weavers",
    buyerId: "buyer-2",
    buyerName: "Vikramaditya Roy",
    buyerEmail: "vikram.roy@example.com",
    buyerPhone: "+91 98111 22334",
    description: "Requesting a Pashmina stole in deep saffron shade with gold-toned silk embroidery along the borders for a family wedding.",
    preferredColor: "Deep Saffron / Kesar",
    preferredSize: "200 cm x 70 cm",
    quantity: 1,
    personalizationDetails: "Border needlework matching traditional Chinar leaf motif.",
    preferredDeadline: "2025-01-20",
    quotedPrice: 16500,
    estimatedDays: 25,
    artisanMessage: "Salam Vikramaditya ji. We have ethically sourced Changthangi yarn ready to dye in pure saffron herbal extract. The Chinar border will take approximately 22 days of fine Sozni needlework. We are delighted to accept.",
    status: "in_progress",
    createdAt: "2024-10-28T11:20:00Z",
    updatedAt: "2024-10-30T16:00:00Z"
  }
];

export const mockOrders: Order[] = [
  {
    id: "ord-100",
    buyerId: "buyer-1",
    items: [
      {
        productId: "prod-2",
        title: "Jaipur Hand-Carved Blue Pottery Floral Vase",
        price: 1850,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800",
        artisanId: "art-2",
        artisanName: "Rajasthan Blue Pottery Guild"
      }
    ],
    totalAmount: 1850,
    status: "delivered",
    deliveredAt: "2024-11-04T16:30:00Z",
    shippingAddress: {
      fullName: "Ananya Sharma",
      street: "Flat 402, Lotus Apartments, Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
      phone: "+91 98765 43210"
    },
    createdAt: "2024-10-28T09:15:00Z"
  },
  {
    id: "ord-101",
    buyerId: "buyer-1",
    items: [
      {
        productId: "prod-1",
        title: "Channapatna Natural Wood Lathe Toy Engine",
        price: 850,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800",
        artisanId: "art-1",
        artisanName: "Gowda Traditional Lacquer Craft"
      }
    ],
    totalAmount: 850,
    status: "dispatched",
    shippingAddress: {
      fullName: "Ananya Sharma",
      street: "Flat 402, Lotus Apartments, Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
      phone: "+91 98765 43210"
    },
    createdAt: "2024-11-05T10:15:00Z"
  }
];

export const mockReviews: ProductReview[] = [
  {
    id: "rev-1",
    orderId: "ord-100",
    productId: "prod-2",
    buyerId: "buyer-1",
    buyerName: "Ananya Sharma",
    rating: 5,
    reviewText: "The craftsmanship on this Blue Pottery vase is breathtaking! Knowing it was shaped without clay using powdered quartz and hand-painted with cobalt minerals makes it feel like an heirloom piece. Packaged with immense care and arrived safely.",
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800"
    ],
    createdAt: "2024-11-06T11:20:00Z"
  }
];

export const regionalHighlights = [
  {
    region: "Karnataka",
    craftSummary: "Channapatna Lacquerware, Bidriware, Mysore Silk & Sandalwood Carving",
    description: "Centuries of royal Vijayanagara and Mysore heritage, celebrated for eco-friendly vegetable lacquered woodcraft and intricate zinc-copper silver inlay.",
    imageUrl: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800",
    artisanCount: 140,
    productCount: 42
  },
  {
    region: "Rajasthan",
    craftSummary: "Jaipur Blue Pottery, Sanganeri Block Print, Kathputli & Meenakari",
    description: "The vibrant heartland of desert artisans, renowned for clay-free quartz ceramics, natural mineral dyes, and royal enameled jewellery.",
    imageUrl: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800",
    artisanCount: 220,
    productCount: 78
  },
  {
    region: "Kashmir",
    craftSummary: "Pashmina Handloom, Walnut Wood Carving, Paper Mâché & Sozni",
    description: "Himalayan craftsmanship shaped by the Changpa nomads and Sufi weaver traditions, revered for unmatched cashmere warmth and intricate needlework.",
    imageUrl: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800",
    artisanCount: 85,
    productCount: 29
  },
  {
    region: "Gujarat",
    craftSummary: "Kachchh Ajrakh, Rogan Art, Patola Weaving & Bandhani",
    description: "Living textile knowledge rooted in the Great Rann, using astronomical geometries, natural river dyeing, and rare castor oil castor paint techniques.",
    imageUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800",
    artisanCount: 110,
    productCount: 35
  },
  {
    region: "Chhattisgarh",
    craftSummary: "Bastar Dhokra Lost-Wax Cast Bronze, Terracotta & Sisal Craft",
    description: "4,000-year-old Harappan lost-wax metallurgy carefully safeguarded by indigenous tribal communities in the ancient Sal forests of Bastar.",
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    artisanCount: 65,
    productCount: 18
  }
];