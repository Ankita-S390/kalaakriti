export interface TranslationDict {
  brandName: string;
  tagline: string;
  taglineSub: string;
  explore: string;
  meetMakers: string;
  sellOnKalaakriti: string;
  artisanLogin: string;
  buyerLogin: string;
  logout: string;
  cart: string;
  wishlist: string;
  searchPlaceholder: string;
  craftedAcrossIndia: string;
  craftedAcrossIndiaSubtitle: string;
  featuredArtisans: string;
  featuredArtisansSubtitle: string;
  behindThePrice: string;
  behindThePriceSubtitle: string;
  whyThisPrice: string;
  requestCustomPiece: string;
  requestCustomDesc: string;
  artisanNote: string;
  craftHistory: string;
  technique: string;
  materials: string;
  timeToMake: string;
  sellerDashboard: string;
  sellerOverview: string;
  myProducts: string;
  addNewProduct: string;
  ordersReceived: string;
  customRequests: string;
  assistedHelp: string;
  languageSelect: string;
  step: string;
  preview: string;
  publish: string;
  saveDraft: string;
  inStock: string;
  outOfStock: string;
  customizable: string;
  handcraftedIn: string;
  filterByRegion: string;
  filterByCraft: string;
  filterByCategory: string;
  allRegions: string;
  allCrafts: string;
  sortByPrice: string;

  // New & enhanced keys for 100% full translation
  theStoryBehind: string;
  materialsAndTechniques: string;
  livingTraditions: string;
  exploreByDiscipline: string;
  curatedMasterpieces: string;
  handmadeTreasures: string;
  artisanSpotlight: string;
  bespokeOrders: string;
  haveAPieceCrafted: string;
  haveAPieceCraftedSub: string;
  forTraditionalArtisans: string;
  sellDirectlyTitle: string;
  sellDirectlySub: string;
  openYourStudio: string;
  requestFreeHelp: string;
  directFromMakers: string;
  zeroMiddlemen: string;
  everyPieceHasAStory: string;
  discoverLineage: string;
  transparentFairPricing: string;
  artisansSetPrices: string;
  bridgingClusters: string;
  handcraftedHeritage: string;
  verifiedLivingHeritage: string;
  zeroMassProduction: string;
  addToCart: string;
  addedToCart: string;
  maker: string;
  fairPrice: string;
  readStory: string;
  viewStory: string;
  myProfile: string;
  profilePicture: string;
  uploadPhoto: string;
  changePhoto: string;
  selectOrPasteUrl: string;
  saveStudioDetails: string;
  profileSavedSuccess: string;
  woodwork: string;
  pottery: string;
  textiles: string;
  metalcraft: string;
  paintings: string;
  karnatakaDesc: string;
  rajasthanDesc: string;
  kashmirDesc: string;
  gujaratDesc: string;
  chhattisgarhDesc: string;
  viewAllCategories: string;
  viewAvailableCreations: string;
  exploreEntireCatalog: string;
  allMasterArtisans: string;

  // Studio navigation & common
  curatorHelpline: string;
  needHelpListing: string;
  requestAssistedListing: string;
  visitMarketplace: string;
  studioNavigation: string;
  orders: string;
  orderManagement: string;
  myOrders: string;
  switchRole: string;

  // Order lifecycle & statuses
  statusPlaced: string;
  statusConfirmed: string;
  statusInPrep: string;
  statusDispatched: string;
  statusDelivered: string;
  markAsDelivered: string;
  confirmDeliveryTitle: string;
  confirmDeliveryPrompt: string;
  confirmDeliveryBtn: string;
  cancel: string;
  deliveredOn: string;
  orderRef: string;
  placedOn: string;
  orderTotal: string;
  orderItems: string;
  deliveryStatusUpdated: string;
  onlyAssignedArtisanCanUpdate: string;
  noOrdersFound: string;
  shippingAddress: string;

  // Reviews & ratings
  customerReviews: string;
  writeReview: string;
  editReview: string;
  verifiedPurchase: string;
  reviewPrompt: string;
  rating: string;
  rating1: string;
  rating2: string;
  rating3: string;
  rating4: string;
  rating5: string;
  reviewTextPlaceholder: string;
  uploadReviewPhotos: string;
  uploadReviewVideo: string;
  submitReview: string;
  reviewSubmittedSuccess: string;
  noReviewsYet: string;
  remove: string;
  close: string;

  // Product detail & cart & wishlist
  specifications: string;
  craftDetails: string;
  dimensions: string;
  careInstructions: string;
  guaranteeHandcrafted: string;
  emptyCart: string;
  emptyWishlist: string;
  proceedToCheckout: string;
  subtotal: string;
  freeShipping: string;
  directToArtisanNote: string;
  addToWishlist: string;
  removeFromWishlist: string;
  quantity: string;
  continueShopping: string;

  // Dashboard cards & banners
  livingCraftSanctuary: string;
  studioWelcomeTitle: string;
  studioWelcomeSub: string;
  activeInStore: string;
  directDispatch: string;
  curatorReview: string;
  awaitingQuote: string;
  recentCustomInquiries: string;
  recentCustomInquiriesSub: string;
  viewAll: string;
  respond: string;
  noCustomRequestsYet: string;
  noProductsListedYet: string;

  // Auth & profile
  email: string;
  password: string;
  fullName: string;
  phone: string;
  login: string;
  register: string;
  dontHaveAccount: string;
  alreadyHaveAccount: string;
  artisanStudioName: string;
  craftSpeciality: string;
  regionState: string;
  villageDistrict: string;
  yourPersonalStory: string;
  learningLineage: string;
  heritageCommunity: string;
  saveChanges: string;

  // Admin curation
  adminCuration: string;
  pendingVerification: string;
  approve: string;
  reject: string;
}

export const translations: Record<'en' | 'hi' | 'kn', TranslationDict> = {
  en: {
    brandName: "Kalaakriti",
    tagline: "beyond every craft, lies a story",
    taglineSub: "An artisan-first marketplace honouring India's living heritage, master craftspeople, and fair handmade value.",
    explore: "Explore Crafts",
    meetMakers: "Meet the Makers",
    sellOnKalaakriti: "Sell on Kalaakriti",
    artisanLogin: "Artisan Login",
    buyerLogin: "Buyer Login",
    logout: "Log Out",
    cart: "Cart",
    wishlist: "Wishlist",
    searchPlaceholder: "Search by artisan, craft (e.g. Channapatna), region, or product...",
    craftedAcrossIndia: "Crafted Across India",
    craftedAcrossIndiaSubtitle: "Every region holds centuries of living techniques, indigenous materials, and cultural memory.",
    featuredArtisans: "Meet the Custodians of Craft",
    featuredArtisansSubtitle: "Get to know the hands, lineage, and spirit behind each handcrafted treasure.",
    behindThePrice: "Behind the Price",
    behindThePriceSubtitle: "Why handmade costs what it does — valuing skill, patience, and ethical artisan earnings.",
    whyThisPrice: "Behind the Price",
    requestCustomPiece: "Request Custom Piece",
    requestCustomDesc: "Collaborate directly with the maker to customize colors, dimensions, or motifs.",
    artisanNote: "Artisan's Note",
    craftHistory: "History of the Craft",
    technique: "Technique Used",
    materials: "Materials Used",
    timeToMake: "Time Required",
    sellerDashboard: "Artisan Studio Dashboard",
    sellerOverview: "Studio Overview",
    myProducts: "My Creations",
    addNewProduct: "+ Add New Creation",
    ordersReceived: "Orders Received",
    customRequests: "Custom Requests",
    assistedHelp: "Assisted Upload & Help",
    languageSelect: "Language",
    step: "Step",
    preview: "Preview Listing",
    publish: "Submit for Approval",
    saveDraft: "Save as Draft",
    inStock: "In Studio Stock",
    outOfStock: "Made to Order",
    customizable: "Customization Available",
    handcraftedIn: "Handcrafted in",
    filterByRegion: "Filter by Region",
    filterByCraft: "Filter by Craft",
    filterByCategory: "Category",
    allRegions: "All Regions",
    allCrafts: "All Crafts",
    sortByPrice: "Sort by Price",

    theStoryBehind: "The Story Behind This Piece",
    materialsAndTechniques: "Materials, Technique & Workshop Specifications",
    livingTraditions: "Living Traditions",
    exploreByDiscipline: "Explore Crafts by Discipline",
    curatedMasterpieces: "Curated Masterpieces",
    handmadeTreasures: "Handmade Treasures with Verified Stories",
    artisanSpotlight: "Artisan Spotlight",
    bespokeOrders: "Bespoke Handcrafted Orders",
    haveAPieceCrafted: "Have a piece crafted especially for you.",
    haveAPieceCraftedSub: "Unlike industrial factories, our artisans shape raw wood, clay, and wool one piece at a time. Request bespoke dimensions, natural dye hues, or family monograms directly from the maker.",
    forTraditionalArtisans: "For Traditional Artisans & Guilds",
    sellDirectlyTitle: "Sell directly to conscious buyers. Retain fair value for every hour of work.",
    sellDirectlySub: "No digital complexity. Assisted onboarding, zero compulsory discounting, and a simple dashboard designed for first-time digital sellers.",
    openYourStudio: "Open Your Artisan Studio",
    requestFreeHelp: "Request Free Phone Assistance",
    directFromMakers: "Direct From Makers",
    zeroMiddlemen: "Zero middlemen markups. Every rupee directly honors the artisan family.",
    everyPieceHasAStory: "Every Piece Has a Story",
    discoverLineage: "Discover lineage, raw natural materials, and authentic regional heritage.",
    transparentFairPricing: "Transparent Fair Pricing",
    artisansSetPrices: "Artisans set their own prices. No predatory algorithmic discounting.",
    bridgingClusters: "Bridging remote rural craft clusters with conscious buyers worldwide.",
    handcraftedHeritage: "100% Handcrafted Heritage",
    verifiedLivingHeritage: "Verified Living Heritage",
    zeroMassProduction: "Zero Mass Production",
    addToCart: "Add to Cart",
    addedToCart: "Added to Cart ✓",
    maker: "Maker",
    fairPrice: "Fair Artisan Price",
    readStory: "Read Story",
    viewStory: "View Story",
    myProfile: "My Studio Profile",
    profilePicture: "Profile Picture & Studio Banner",
    uploadPhoto: "Upload Photo",
    changePhoto: "Change Photo",
    selectOrPasteUrl: "Or paste image link URL:",
    saveStudioDetails: "Save Studio Details",
    profileSavedSuccess: "Profile details saved successfully!",
    woodwork: "Woodwork & Toys",
    pottery: "Pottery & Ceramics",
    textiles: "Textiles & Weaving",
    metalcraft: "Metalcraft & Dhokra",
    paintings: "Paintings & Folk Art",
    karnatakaDesc: "Centuries of royal heritage, celebrated for eco-friendly vegetable lacquered woodcraft and intricate zinc-copper inlay.",
    rajasthanDesc: "The vibrant heartland of desert artisans, renowned for clay-free quartz ceramics and natural mineral block prints.",
    kashmirDesc: "Himalayan craftsmanship shaped by high mountain looms, revered for unmatched cashmere warmth and fine needlework.",
    gujaratDesc: "Living textile knowledge rooted in the Great Rann, using astronomical geometries and natural river dyeing.",
    chhattisgarhDesc: "4,000-year-old lost-wax metallurgy carefully safeguarded by indigenous tribal communities in the ancient forests.",
    viewAllCategories: "View All Categories",
    viewAvailableCreations: "View Available Creations",
    exploreEntireCatalog: "Explore Entire Catalog",
    allMasterArtisans: "All Master Artisans",

    // Studio navigation & common
    curatorHelpline: "Curator Helpline",
    needHelpListing: "Need help listing your craft?",
    requestAssistedListing: "Request Assisted Listing",
    visitMarketplace: "Visit Marketplace",
    studioNavigation: "Studio Navigation",
    orders: "Orders",
    orderManagement: "Order Management",
    myOrders: "My Handcrafted Orders",
    switchRole: "Switch Role:",

    // Order lifecycle & statuses
    statusPlaced: "Placed",
    statusConfirmed: "Confirmed",
    statusInPrep: "In Preparation",
    statusDispatched: "Dispatched",
    statusDelivered: "Delivered",
    markAsDelivered: "Mark as Delivered",
    confirmDeliveryTitle: "Confirm Order Delivery",
    confirmDeliveryPrompt: "Has this handcrafted creation been delivered safely to the buyer?",
    confirmDeliveryBtn: "Yes, Mark as Delivered",
    cancel: "Cancel",
    deliveredOn: "Delivered on",
    orderRef: "Order Reference",
    placedOn: "Placed On",
    orderTotal: "Order Total",
    orderItems: "Ordered Creations",
    deliveryStatusUpdated: "Order delivery status updated to Delivered successfully!",
    onlyAssignedArtisanCanUpdate: "Only the artisan fulfilling this order can update its delivery status.",
    noOrdersFound: "No orders found.",
    shippingAddress: "Shipping Address",

    // Reviews & ratings
    customerReviews: "Customer Reviews & Experiences",
    writeReview: "Write a Review",
    editReview: "Edit Review",
    verifiedPurchase: "Verified Artisan Purchase",
    reviewPrompt: "Share your experience with this handcrafted creation",
    rating: "Rating",
    rating1: "Poor",
    rating2: "Fair",
    rating3: "Good",
    rating4: "Very Good",
    rating5: "Masterpiece",
    reviewTextPlaceholder: "Describe the craftsmanship, quality of natural materials, finish, and packaging...",
    uploadReviewPhotos: "Add Photos (Optional)",
    uploadReviewVideo: "Add Video Link / File (Optional)",
    submitReview: "Publish Review",
    reviewSubmittedSuccess: "Thank you! Your verified review has been published.",
    noReviewsYet: "No buyer reviews yet. Verified reviews appear once delivered!",
    remove: "Remove",
    close: "Close",

    // Product detail & cart & wishlist
    specifications: "Workshop Specifications",
    craftDetails: "Craft Details",
    dimensions: "Dimensions",
    careInstructions: "Care Instructions",
    guaranteeHandcrafted: "100% Handcrafted Guarantee",
    emptyCart: "Your cart is empty",
    emptyWishlist: "Your wishlist is empty",
    proceedToCheckout: "Proceed to Checkout",
    subtotal: "Subtotal",
    freeShipping: "Free Artisan Delivery Across India",
    directToArtisanNote: "100% of your payment directly supports the artisan family.",
    addToWishlist: "Add to Wishlist",
    removeFromWishlist: "Remove from Wishlist",
    quantity: "Quantity",
    continueShopping: "Continue Exploring",

    // Dashboard cards & banners
    livingCraftSanctuary: "Living Craft Sanctuary",
    studioWelcomeTitle: "Your Creations Are Connected to Buyers Across India",
    studioWelcomeSub: "Every creation you upload carries your name, story, and fair price. No intermediaries, no forced discount pressure.",
    activeInStore: "Active in Store",
    directDispatch: "Direct Dispatch",
    curatorReview: "Curator Review",
    awaitingQuote: "Awaiting Quote",
    recentCustomInquiries: "Recent Custom Inquiries",
    recentCustomInquiriesSub: "Buyers wishing to collaborate on customized sizes, colors, and engravings",
    viewAll: "View All",
    respond: "Respond",
    noCustomRequestsYet: "No pending custom requests at this time.",
    noProductsListedYet: "No creations listed yet.",

    // Auth & profile
    email: "Email Address",
    password: "Password",
    fullName: "Full Name",
    phone: "Phone Number",
    login: "Log In",
    register: "Register",
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    artisanStudioName: "Studio / Business Name",
    craftSpeciality: "Craft Speciality",
    regionState: "Region / State",
    villageDistrict: "Village / District",
    yourPersonalStory: "Your Personal Story (The voice behind the craft)",
    learningLineage: "Craft Lineage & Teachers",
    heritageCommunity: "Artisan Community",
    saveChanges: "Save Changes",

    // Admin curation
    adminCuration: "Admin & Craft Guild Curation",
    pendingVerification: "Pending Verification",
    approve: "Approve",
    reject: "Reject"
  },
  hi: {
    brandName: "कलाकृति",
    tagline: "हर शिल्प के पीछे, एक कहानी बसती है",
    taglineSub: "भारत की सजीव हस्तकला, शिल्पकारों और प्रामाणिक कारीगरी को समर्पित बाजार।",
    explore: "शिल्प देखें",
    meetMakers: "कारीगरों से मिलें",
    sellOnKalaakriti: "कलाकृति पर बेचें",
    artisanLogin: "कारीगर लॉगिन",
    buyerLogin: "खरीदार लॉगिन",
    logout: "लॉग आउट",
    cart: "झोली (Cart)",
    wishlist: "पसंदीदा (Wishlist)",
    searchPlaceholder: "कारीगर, शिल्प (जैसे चन्नापट्टना), राज्य या उत्पाद खोजें...",
    craftedAcrossIndia: "भारत भर से हस्तशिल्प",
    craftedAcrossIndiaSubtitle: "हर क्षेत्र में सदियों पुरानी तकनीक, प्राकृतिक सामग्री और अनमोल परंपराएं जीवित हैं।",
    featuredArtisans: "शिल्प के संरक्षक कारीगर",
    featuredArtisansSubtitle: "हर रचना के पीछे के हुनर, परंपरा और कारीगर की व्यक्तिगत यात्रा को जानें।",
    behindThePrice: "Behind the Price (मूल्य के पीछे)",
    behindThePriceSubtitle: "हस्तनिर्मित कृतियों के सही मूल्य, समय, और कारीगर के सम्मान को समझें।",
    whyThisPrice: "Behind the Price (मूल्य के पीछे का सच)",
    requestCustomPiece: "मनपसंद कृति का अनुरोध करें",
    requestCustomDesc: "रंग, आकार या विशेष नक्काशी के लिए सीधे कारीगर से बात करें।",
    artisanNote: "कारीगर का संदेश",
    craftHistory: "शिल्प का इतिहास",
    technique: "उपयोग की गई तकनीक",
    materials: "प्रयुक्त सामग्री",
    timeToMake: "बनाने में लगा समय",
    sellerDashboard: "कारीगर स्टूडियो डैशबोर्ड",
    sellerOverview: "स्टूडियो विवरण",
    myProducts: "मेरी कृतियाँ",
    addNewProduct: "+ नया उत्पाद जोड़ें",
    ordersReceived: "प्राप्त ऑर्डर",
    customRequests: "कस्टम अनुरोध",
    assistedHelp: "सहायता और संपर्क",
    languageSelect: "भाषा",
    step: "चरण",
    preview: "पूर्वावलोकन",
    publish: "समीक्षा हेतु भेजें",
    saveDraft: "ड्राफ्ट सहेजें",
    inStock: "उपलब्ध है",
    outOfStock: "ऑर्डर पर तैयार",
    customizable: "अनुकूलन संभव",
    handcraftedIn: "हस्तनिर्मित स्थल:",
    filterByRegion: "राज्य अनुसार चुनें",
    filterByCraft: "शिल्प अनुसार चुनें",
    filterByCategory: "श्रेणी",
    allRegions: "सभी राज्य",
    allCrafts: "सभी शिल्प",
    sortByPrice: "मूल्य अनुसार",

    theStoryBehind: "इस कृति के पीछे की कहानी",
    materialsAndTechniques: "सामग्री, तकनीक और कार्यशाला विवरण",
    livingTraditions: "जीवंत परंपराएं",
    exploreByDiscipline: "शिल्प विधा के अनुसार देखें",
    curatedMasterpieces: "विशिष्ट कृतियाँ",
    handmadeTreasures: "सत्यापित कहानियों के साथ हस्तनिर्मित धरोहर",
    artisanSpotlight: "महीने के प्रमुख कारीगर",
    bespokeOrders: "विशेष मनपसंद ऑर्डर्स",
    haveAPieceCrafted: "अपने लिए विशेष कृति तैयार करवाएं।",
    haveAPieceCraftedSub: "कारखानों के विपरीत, हमारे कारीगर लकड़ी, मिट्टी और ऊन को एक-एक करके आकार देते हैं। सीधे कारीगर से अपनी पसंद का रंग, आकार या नाम लिखवाएं।",
    forTraditionalArtisans: "पारंपरिक कारीगरों और संघों के लिए",
    sellDirectlyTitle: "सच्चे कद्रदानों को सीधे बेचें। अपनी मेहनत का पूरा मूल्य पाएं।",
    sellDirectlySub: "कोई तकनीकी झंझट नहीं। फोन पर मुफ्त सहायता, कोई अनिवार्य छूट नहीं, और पहली बार बेचने वालों के लिए सरल डैशबोर्ड।",
    openYourStudio: "अपना स्टूडियो खोलें",
    requestFreeHelp: "फोन पर मुफ्त सहायता लें",
    directFromMakers: "सीधे कारीगरों से",
    zeroMiddlemen: "कोई बिचौलिया नहीं। आपकी पाई-पाई सीधे कारीगर परिवार तक पहुंचती है।",
    everyPieceHasAStory: "हर कृति की एक कहानी है",
    discoverLineage: "पीढ़ियों की सीख, शुद्ध प्राकृतिक सामग्री और अनमोल क्षेत्रीय धरोहर।",
    transparentFairPricing: "पारदर्शी और न्यायसंगत मूल्य",
    artisansSetPrices: "कारीगर खुद तय करते हैं अपना दाम। कोई बनावटी छूट का दबाव नहीं।",
    bridgingClusters: "दूरदराज के ग्रामीण कारीगरों को पूरे देश के खरीदारों से जोड़ना।",
    handcraftedHeritage: "१००% प्रामाणिक हस्तशिल्प",
    verifiedLivingHeritage: "प्रमाणित सजीव धरोहर",
    zeroMassProduction: "मशीनी उत्पादन से मुक्त",
    addToCart: "झोली में जोड़ें",
    addedToCart: "जोड़ दिया गया ✓",
    maker: "कारीगर",
    fairPrice: "न्यायसंगत मूल्य",
    readStory: "कहानी पढ़ें",
    viewStory: "कृति देखें",
    myProfile: "मेरा स्टूडियो प्रोफाइल",
    profilePicture: "प्रोफाइल चित्र और स्टूडियो बैनर",
    uploadPhoto: "चित्र अपलोड करें",
    changePhoto: "चित्र बदलें",
    selectOrPasteUrl: "या चित्र लिंक पेस्ट करें:",
    saveStudioDetails: "स्टूडियो विवरण सहेजें",
    profileSavedSuccess: "प्रोफाइल विवरण सफलतापूर्वक सहेज लिया गया!",
    woodwork: "काष्ठशिल्प व खिलौने",
    pottery: "मृत्तिका शिल्प व बर्तन",
    textiles: "वस्त्र व हथकरघा बुनाई",
    metalcraft: "धातु शिल्प व ढोकरा",
    paintings: "चित्रकला व लोककला",
    karnatakaDesc: "चन्नापट्टना के प्राकृतिक लाख से बने खिलौनों और बीदरी धातु कला के लिए विश्व प्रसिद्ध।",
    rajasthanDesc: "रेगिस्तानी माटी, बिना मिट्टी वाली क्वार्ट्ज ब्लू पॉटरी और प्राकृतिक रंगाई का केंद्र।",
    kashmirDesc: "हिमालयी बकरियों की पश्मीना ऊन और बारीक सुई से की जाने वाली सोज़नी कशीदाकारी।",
    gujaratDesc: "कच्छ की अजरख ब्लॉक प्रिंटिंग, रोगन कला और प्राकृतिक खगोलीय ज्यामिति।",
    chhattisgarhDesc: "बस्तर के आदिवासी कारीगरों द्वारा मोम-ढलाई से तैयार 4000 साल पुरानी धातु कला।",
    viewAllCategories: "सभी श्रेणियां देखें",
    viewAvailableCreations: "उपलब्ध कृतियाँ देखें",
    exploreEntireCatalog: "पूरा संग्रह देखें",
    allMasterArtisans: "सभी शिल्पकार",

    // Studio navigation & common
    curatorHelpline: "क्यूरेटर हेल्पलाइन",
    needHelpListing: "अपनी कला सूचीबद्ध करने में सहायता चाहिए?",
    requestAssistedListing: "सहायता प्राप्त लिस्टिंग का अनुरोध करें",
    visitMarketplace: "मार्केटप्लेस देखें",
    studioNavigation: "स्टूडियो नेविगेशन",
    orders: "ऑर्डर",
    orderManagement: "ऑर्डर प्रबंधन",
    myOrders: "मेरे हस्तनिर्मित ऑर्डर",
    switchRole: "भूमिका बदलें:",

    // Order lifecycle & statuses
    statusPlaced: "ऑर्डर प्राप्त",
    statusConfirmed: "स्वीकृत",
    statusInPrep: "तैयारी में",
    statusDispatched: "भेज दिया गया",
    statusDelivered: "डिलीवर हो गया",
    markAsDelivered: "डिलीवर के रूप में चिह्नित करें",
    confirmDeliveryTitle: "ऑर्डर डिलीवरी की पुष्टि करें",
    confirmDeliveryPrompt: "क्या यह हस्तनिर्मित कृति खरीदार तक सुरक्षित पहुंच चुकी है?",
    confirmDeliveryBtn: "हाँ, डिलीवर हो गया",
    cancel: "रद्द करें",
    deliveredOn: "डिलीवरी की तारीख:",
    orderRef: "ऑर्डर संदर्भ",
    placedOn: "आदेश दिनांक",
    orderTotal: "कुल राशि",
    orderItems: "ऑर्डर की गई कृतियाँ",
    deliveryStatusUpdated: "ऑर्डर डिलीवरी स्थिति सफलतापूर्वक अपडेट की गई!",
    onlyAssignedArtisanCanUpdate: "केवल वही कारीगर इस ऑर्डर की स्थिति बदल सकता है जिसके उत्पाद इसमें शामिल हैं।",
    noOrdersFound: "अभी कोई ऑर्डर नहीं मिला।",
    shippingAddress: "डिलीवरी का पता",

    // Reviews & ratings
    customerReviews: "ग्राहकों की समीक्षाएं और अनुभव",
    writeReview: "समीक्षा लिखें",
    editReview: "समीक्षा संपादित करें",
    verifiedPurchase: "सत्यापित प्रामाणिक खरीदारी",
    reviewPrompt: "इस हस्तनिर्मित रचना के साथ अपना अनुभव साझा करें",
    rating: "रेटिंग",
    rating1: "खराब",
    rating2: "संतोषजनक",
    rating3: "अच्छा",
    rating4: "बहुत अच्छा",
    rating5: "अद्भुत कृति",
    reviewTextPlaceholder: "शिल्पकला, प्राकृतिक सामग्री की गुणवत्ता, फिनिश और पैकेजिंग का अनुभव लिखें...",
    uploadReviewPhotos: "तस्वीरें जोड़ें (वैकल्पिक)",
    uploadReviewVideo: "वीडियो लिंक / फ़ाइल जोड़ें (वैकल्पिक)",
    submitReview: "समीक्षा प्रकाशित करें",
    reviewSubmittedSuccess: "धन्यवाद! आपकी प्रामाणिक समीक्षा प्रकाशित हो गई है।",
    noReviewsYet: "अभी कोई समीक्षा नहीं है। डिलीवरी के बाद समीक्षाएं यहाँ दिखाई देंगी!",
    remove: "हटाएं",
    close: "बंद करें",

    // Product detail & cart & wishlist
    specifications: "कार्यशाला विनिर्देश",
    craftDetails: "शिल्प विवरण",
    dimensions: "माप व आयाम",
    careInstructions: "रखरखाव के निर्देश",
    guaranteeHandcrafted: "१००% हस्तशिल्प गारंटी",
    emptyCart: "आपकी झोली खाली है",
    emptyWishlist: "आपकी पसंद सूची खाली है",
    proceedToCheckout: "भुगतान की ओर बढ़ें",
    subtotal: "उप-योग",
    freeShipping: "पूरे भारत में निःशुल्क सुरक्षित डिलीवरी",
    directToArtisanNote: "आपके भुगतान का शत-प्रतिशत सीधे कारीगर परिवार को जाता है।",
    addToWishlist: "पसंद में जोड़ें",
    removeFromWishlist: "पसंद से हटाएं",
    quantity: "मात्रा",
    continueShopping: "खरीदारी जारी रखें",

    // Dashboard cards & banners
    livingCraftSanctuary: "जीवंत शिल्प आश्रय",
    studioWelcomeTitle: "आपकी रचनाएं भारत भर के कद्रदानों से जुड़ी हैं",
    studioWelcomeSub: "आपके द्वारा अपलोड की गई हर रचना आपका नाम, कहानी और उचित मूल्य दर्शाती है। कोई बिचौलिया नहीं, कोई जबरन छूट नहीं।",
    activeInStore: "दुकान में सक्रिय",
    directDispatch: "सीधा प्रेषण",
    curatorReview: "क्यूरेटर समीक्षा",
    awaitingQuote: "उद्धरण प्रतीक्षित",
    recentCustomInquiries: "हालिया मनपसंद अनुरोध",
    recentCustomInquiriesSub: "आकार, रंग और नक्काशी में बदलाव चाहने वाले खरीदार",
    viewAll: "सभी देखें",
    respond: "उत्तर दें",
    noCustomRequestsYet: "इस समय कोई लंबित कस्टम अनुरोध नहीं है।",
    noProductsListedYet: "अभी कोई कृति सूचीबद्ध नहीं है।",

    // Auth & profile
    email: "ईमेल पता",
    password: "पासवर्ड",
    fullName: "पूरा नाम",
    phone: "फ़ोन नंबर",
    login: "लॉग इन",
    register: "पंजीकरण करें",
    dontHaveAccount: "खाता नहीं है?",
    alreadyHaveAccount: "पहले से खाता है?",
    artisanStudioName: "स्टूडियो / व्यापार का नाम",
    craftSpeciality: "शिल्प विशेषज्ञता",
    regionState: "राज्य / क्षेत्र",
    villageDistrict: "गाँव / जिला",
    yourPersonalStory: "आपकी व्यक्तिगत कहानी (कला के पीछे की आवाज़)",
    learningLineage: "शिल्प परंपरा और गुरु",
    heritageCommunity: "शिल्पकार समुदाय",
    saveChanges: "बदलाव सहेजें",

    // Admin curation
    adminCuration: "व्यवस्थापक व शिल्प संघ समीक्षा",
    pendingVerification: "सत्यापन हेतु लंबित",
    approve: "स्वीकृत करें",
    reject: "अस्वीकृत करें"
  },
  kn: {
    brandName: "ಕಲಾಕೃತಿ",
    tagline: "ಪ್ರತಿಯೊಂದು ಕಲೆಯ ಹಿಂದೆ, ಒಂದು ಕಥೆಯಿದೆ",
    taglineSub: "ಭಾರತದ ಪಾರಂಪರಿಕ ಕರಕುಶಲತೆ ಮತ್ತು ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ನೇರ ವೇದಿಕೆ.",
    explore: "ಕಲೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    meetMakers: "ಕುಶಲಕರ್ಮಿಗಳನ್ನು ಭೇಟಿ ಮಾಡಿ",
    sellOnKalaakriti: "ಕಲಾಕೃತಿಯಲ್ಲಿ ಮಾರಾಟ ಮಾಡಿ",
    artisanLogin: "ಕುಶಲಕರ್ಮಿ ಲಾಗಿನ್",
    buyerLogin: "ಗ್ರಾಹಕ ಲಾಗಿನ್",
    logout: "ನಿರ್ಗಮಿಸಿ (Logout)",
    cart: "ಬುಟ್ಟಿ (Cart)",
    wishlist: "ಇಷ್ಟಪಟ್ಟವು",
    searchPlaceholder: "ಕುಶಲಕರ್ಮಿ, ಕರಕುಶಲ ಕಲೆ (ಉದಾ. ಚನ್ನಪಟ್ಟಣ), ರಾಜ್ಯ ಅಥವಾ ಕೃತಿ ಹುಡುಕಿ...",
    craftedAcrossIndia: "ಭಾರತದಾದ್ಯಂತ ಕರಕುಶಲ ಕೃತಿಗಳು",
    craftedAcrossIndiaSubtitle: "ಪ್ರತಿಯೊಂದು ಪ್ರದೇಶದಲ್ಲೂ ಶತಮಾನಗಳ ಜ್ಞಾನ, ನೈಸರ್ಗಿಕ ವಸ್ತುಗಳು ಮತ್ತು ಸಂಸ್ಕೃತಿ ಅಡಗಿದೆ.",
    featuredArtisans: "ನಮ್ಮ ಹೆಮ್ಮೆಯ ಕುಶಲಕರ್ಮಿಗಳು",
    featuredArtisansSubtitle: "ಪ್ರತಿ ಕರಕುಶಲ ಕೃತಿಯ ಹಿಂದಿರುವ ಪರಿಶ್ರಮ, ವಂಶಪಾರಂಪರ್ಯ ಮತ್ತು ಕಥೆಯನ್ನು ಅರಿಯಿರಿ.",
    behindThePrice: "Behind the Price (ಬೆಲೆಯ ಹಿಂದಿನ ಮೌಲ್ಯ)",
    behindThePriceSubtitle: "ಕೈಕೆಲಸದ ನಿಜವಾದ ಮೌಲ್ಯ, ಶ್ರಮ ಮತ್ತು ನ್ಯಾಯಯುತ ಗಳಿಕೆಯನ್ನು ಗೌರವಿಸಿ.",
    whyThisPrice: "Behind the Price (ಬೆಲೆಯ ಹಿಂದಿನ ಶ್ರಮ)",
    requestCustomPiece: "ವಿಶೇಷ ಕಸ್ಟಮ್ ಆರ್ಡರ್ ಕೋರಿ",
    requestCustomDesc: "ಬಣ್ಣ, ಗಾತ್ರ ಅಥವಾ ವಿನ್ಯಾಸ ಬದಲಾವಣೆಗೆ ನೇರವಾಗಿ ಕುಶಲಕರ್ಮಿಯೊಂದಿಗೆ ಚರ್ಚಿಸಿ.",
    artisanNote: "ಕುಶಲಕರ್ಮಿಯ ಮಾತು",
    craftHistory: "ಕಲೆಯ ಇತಿಹಾಸ",
    technique: "ಬಳಸಿದ ವಿಧಾನ",
    materials: "ಬಳಸಿದ ನೈಸರ್ಗಿಕ ವಸ್ತುಗಳು",
    timeToMake: "ತಯಾರಿಸಲು ಬೇಕಾದ ಸಮಯ",
    sellerDashboard: "ಕುಶಲಕರ್ಮಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    sellerOverview: "ವಿವರಣೆ",
    myProducts: "ನನ್ನ ಕಲಾಕೃತಿಗಳು",
    addNewProduct: "+ ಹೊಸ ಕಲಾಕೃತಿ ಸೇರಿಸಿ",
    ordersReceived: "ಸ್ವೀಕರಿಸಿದ ಆರ್ಡರ್‌ಗಳು",
    customRequests: "ಕಸ್ಟಮ್ ಕೋರಿಕೆಗಳು",
    assistedHelp: "ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ",
    languageSelect: "ಭಾಷೆ",
    step: "ಹಂತ",
    preview: "ವೀಕ್ಷಣೆ",
    publish: "ಅನುಮೋದನೆಗೆ ಸಲ್ಲಿಸಿ",
    saveDraft: "ಡ್ರಾಫ್ಟ್ ಉಳಿಸಿ",
    inStock: "ದಾಸ್ತಾನಿನಲ್ಲಿದೆ",
    outOfStock: "ಕೋರಿಕೆಯ ಮೇರೆಗೆ ತಯಾರಿ",
    customizable: "ಬದಲಾವಣೆ ಸಾಧ್ಯ",
    handcraftedIn: "ತಯಾರಿಸಿದ ಸ್ಥಳ:",
    filterByRegion: "ಪ್ರದೇಶದ ಪ್ರಕಾರ",
    filterByCraft: "ಕಲೆಯ ಪ್ರಕಾರ",
    filterByCategory: "ವರ್ಗ",
    allRegions: "ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು",
    allCrafts: "ಎಲ್ಲಾ ಕಲೆಗಳು",
    sortByPrice: "ಬೆಲೆ ಪ್ರಕಾರ",

    theStoryBehind: "ಈ ಕಲಾಕೃತಿಯ ಹಿಂದಿನ ಕಥೆ",
    materialsAndTechniques: "ಬಳಸಿದ ವಸ್ತುಗಳು, ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಕಾರ್ಯಾಗಾರದ ವಿವರ",
    livingTraditions: "ಸಜೀವ ಸಂಪ್ರದಾಯಗಳು",
    exploreByDiscipline: "ವಿವಿಧ ಕಲಾ ಪ್ರಕಾರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    curatedMasterpieces: "ಆಯ್ದ ಶ್ರೇಷ್ಠ ಕೃತಿಗಳು",
    handmadeTreasures: "ಖಚಿತ ಕಥೆಗಳೊಂದಿಗೆ ಕೈಯಿಂದ ತಯಾರಿಸಿದ ನಿಧಿಗಳು",
    artisanSpotlight: "ಈ ತಿಂಗಳ ಪ್ರಮುಖ ಕುಶಲಕರ್ಮಿ",
    bespokeOrders: "ವಿಶೇಷ ಕಸ್ಟಮ್ ಆರ್ಡರ್‌ಗಳು",
    haveAPieceCrafted: "ನಿಮಗಾಗಿ ಪ್ರತ್ಯೇಕ ಕಲಾಕೃತಿ ತಯಾರಿಸಿಕೊಳ್ಳಿ.",
    haveAPieceCraftedSub: "ಕಾರ್ಖಾನೆಗಳಂತಲ್ಲದೆ, ನಮ್ಮ ಕುಶಲಕರ್ಮಿಗಳು ಮರ, ಮಣ್ಣು ಮತ್ತು ಉಣ್ಣೆಯನ್ನು ಪ್ರೀತಿಯಿಂದ ರೂಪಿಸುತ್ತಾರೆ. ನಿಮ್ಮಿಷ್ಟದ ಬಣ್ಣ ಅಥವಾ ಹೆಸರನ್ನು ನೇರವಾಗಿ ಕೆತ್ತಿಸಿಕೊಳ್ಳಿ.",
    forTraditionalArtisans: "ಸಾಂಪ್ರದಾಯಿಕ ಕುಶಲಕರ್ಮಿಗಳಿಗಾಗಿ",
    sellDirectlyTitle: "ನೇರವಾಗಿ ಖರೀದಿದಾರರಿಗೆ ಮಾರಾಟ ಮಾಡಿ. ನಿಮ್ಮ ಶ್ರಮಕ್ಕೆ ತಕ್ಕ ಪೂರ್ಣ ಪ್ರತಿಫಲ ಪಡೆಯಿರಿ.",
    sellDirectlySub: "ಯಾವುದೇ ಡಿಜಿಟಲ್ ಗೊಂದಲವಿಲ್ಲ. ಫೋನ್ ಮೂಲಕ ಉಚಿತ ನೆರವು, ಯಾವುದೇ ಬಲವಂತದ ರಿಯಾಯಿತಿ ಇಲ್ಲ.",
    openYourStudio: "ನಿಮ್ಮ ಕಲಾ ಸ್ಟುಡಿಯೋ ಪ್ರಾರಂಭಿಸಿ",
    requestFreeHelp: "ಉಚಿತ ಫೋನ್ ಸಹಾಯ ಪಡೆಯಿರಿ",
    directFromMakers: "ನೇರವಾಗಿ ತಯಾರಕರಿಂದ",
    zeroMiddlemen: "ಯಾವುದೇ ದಲ್ಲಾಳಿಗಳಿಲ್ಲ. ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಹಣವು ನೇರವಾಗಿ ಕುಶಲಕರ್ಮಿ ಕುಟುಂಬಕ್ಕೆ ತಲುಪುತ್ತದೆ.",
    everyPieceHasAStory: "ಪ್ರತಿ ಕೃತಿಯಲ್ಲೂ ಒಂದು ಕಥೆಯಿದೆ",
    discoverLineage: "ಪಾರಂಪರಿಕ ಜ್ಞಾನ, ನೈಸರ್ಗಿಕ ಕಚ್ಚಾ ವಸ್ತುಗಳು ಮತ್ತು ಪ್ರಾಮಾಣಿಕತೆ.",
    transparentFairPricing: "ಪಾರದರ್ಶಕ ನ್ಯಾಯಯುತ ಬೆಲೆ",
    artisansSetPrices: "ಕುಶಲಕರ್ಮಿಗಳೇ ಬೆಲೆ ನಿಗದಿಪಡಿಸುತ್ತಾರೆ. ಯಾವುದೇ ಕೃತಕ ರಿಯಾಯಿತಿ ಒತ್ತಡವಿಲ್ಲ.",
    bridgingClusters: "ಗ್ರಾಮೀಣ ಕುಶಲಕರ್ಮಿಗಳನ್ನು ದೇಶಾದ್ಯಂತ ಇರುವ ಕಲಾಪ್ರೇಮಿಗಳೊಂದಿಗೆ ಬೆಸೆಯುವುದು.",
    handcraftedHeritage: "೧೦೦% ನೈಜ ಕೈಕೆಲಸ",
    verifiedLivingHeritage: "ಪ್ರಮಾಣೀಕೃತ ಜೀವಂತ ಪರಂಪರೆ",
    zeroMassProduction: "ಯಂತ್ರಗಳ ಸಾಮೂಹಿಕ ಉತ್ಪಾದನೆಯಿಲ್ಲ",
    addToCart: "ಬುಟ್ಟಿಗೆ ಸೇರಿಸಿ",
    addedToCart: "ಸೇರಿಸಲಾಗಿದೆ ✓",
    maker: "ತಯಾರಕ",
    fairPrice: "ನ್ಯಾಯಯುತ ಬೆಲೆ",
    readStory: "ಕಥೆ ಓದಿ",
    viewStory: "ಕೃತಿ ನೋಡಿ",
    myProfile: "ನನ್ನ ಸ್ಟುಡಿಯೋ ವಿವರ",
    profilePicture: "ಪ್ರೊಫೈಲ್ ಚಿತ್ರ ಮತ್ತು ಬ್ಯಾನರ್",
    uploadPhoto: "ಭಾವಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    changePhoto: "ಚಿತ್ರ ಬದಲಾಯಿಸಿ",
    selectOrPasteUrl: "ಅಥವಾ ಚಿತ್ರದ ಲಿಂಕ್ ಹಾಕಿ:",
    saveStudioDetails: "ವಿವರಗಳನ್ನು ಉಳಿಸಿ",
    profileSavedSuccess: "ವಿವರಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!",
    woodwork: "ಮರದ ಕೆತ್ತನೆ & ಆಟಿಕೆಗಳು",
    pottery: "ಮಣ್ಣಿನ ಪಾತ್ರೆ & ಪಿಂಗಾಣಿ",
    textiles: "ನೇಯ್ಗೆ & ಜವಳಿ",
    metalcraft: "ಲೋಹದ ಕಲೆ & ಡೋಕ್ರಾ",
    paintings: "ಚಿತ್ರಕಲೆ & ಜಾನಪದ ಕಲೆ",
    karnatakaDesc: "ಚನ್ನಪಟ್ಟಣದ ನೈಸರ್ಗಿಕ ಅರಗು ಆಟಿಕೆಗಳು ಮತ್ತು ಬಿದರಿ ಕಲೆಗೆ ಜಗತ್ಪ್ರಸಿದ್ಧ.",
    rajasthanDesc: "ಜೈಪುರದ ಜೇಡಿಮಣ್ಣಿಲ್ಲದ ಕ್ವಾರ್ಟ್ಜ್ ಬ್ಲೂ ಪಾಟರಿ ಮತ್ತು ನೈಸರ್ಗಿಕ ಬ್ಲಾಕ್ ಮುದ್ರಣ.",
    kashmirDesc: "ಹಿಮಾಲಯದ ಚಾಂಗ್‌ಥಾಂಗಿ ಪಶ್ಮೀನಾ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಸೂಜಿ ಕಸೂತಿ ಕಲೆ.",
    gujaratDesc: "ಕಛ್‌ನ ನೈಸರ್ಗಿಕ ಬಣ್ಣಗಳ ಅಜ್ರಖ್ ಮುದ್ರಣ ಮತ್ತು ಪ್ರಾಚೀನ ಜ್ಯಾಮಿತಿ.",
    chhattisgarhDesc: "ಬಸ್ತಾರ್ ಬುಡಕಟ್ಟು ಕುಶಲಕರ್ಮಿಗಳ ೪೦೦೦ ವರ್ಷಗಳ ಪ್ರಾಚೀನ ಮೇಣದ ಎರಕಹೊಯ್ಯುವ ಕಂಚಿನ ಕಲೆ.",
    viewAllCategories: "ಎಲ್ಲಾ ವರ್ಗಗಳನ್ನು ನೋಡಿ",
    viewAvailableCreations: "ಲಭ್ಯವಿರುವ ಕೃತಿಗಳನ್ನು ನೋಡಿ",
    exploreEntireCatalog: "ಸಂಪೂರ್ಣ ಸಂಗ್ರಹ ನೋಡಿ",
    allMasterArtisans: "ಎಲ್ಲಾ ಕುಶಲಕರ್ಮಿಗಳು",

    // Studio navigation & common
    curatorHelpline: "ಕ್ಯುರೇಟರ್ ಸಹಾಯವಾಣಿ",
    needHelpListing: "ನಿಮ್ಮ ಕಲೆಯನ್ನು ಪಟ್ಟಿ ಮಾಡಲು ಸಹಾಯ ಬೇಕೇ?",
    requestAssistedListing: "ಸಹಾಯದೊಂದಿಗೆ ಪಟ್ಟಿಗೆ ವಿನಂತಿಸಿ",
    visitMarketplace: "ಮಾರುಕಟ್ಟೆಗೆ ಭೇಟಿ ನೀಡಿ",
    studioNavigation: "ಸ್ಟುಡಿಯೋ ನ್ಯಾವಿಗೇಷನ್",
    orders: "ಆರ್ಡರ್‌ಗಳು",
    orderManagement: "ಆರ್ಡರ್ ನಿರ್ವಹಣೆ",
    myOrders: "ನನ್ನ ಕರಕುಶಲ ಆರ್ಡರ್‌ಗಳು",
    switchRole: "ಪಾತ್ರ ಬದಲಾಯಿಸಿ:",

    // Order lifecycle & statuses
    statusPlaced: "ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
    statusConfirmed: "ದೃಢೀಕರಿಸಲಾಗಿದೆ",
    statusInPrep: "ತಯಾರಿಯಲ್ಲಿದೆ",
    statusDispatched: "ರವಾನಿಸಲಾಗಿದೆ",
    statusDelivered: "ತಲುಪಿಸಲಾಗಿದೆ",
    markAsDelivered: "ತಲುಪಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    confirmDeliveryTitle: "ಆರ್ಡರ್ ತಲುಪಿಸುವಿಕೆಯನ್ನು ಖಚಿತಪಡಿಸಿ",
    confirmDeliveryPrompt: "ಈ ಕರಕುಶಲ ಕಲಾಕೃತಿಯು ಖರೀದಿದಾರರಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ತಲುಪಿದೆಯೇ?",
    confirmDeliveryBtn: "ಹೌದು, ತಲುಪಿಸಲಾಗಿದೆ",
    cancel: "ರದ್ದುಮಾಡಿ",
    deliveredOn: "ತಲುಪಿಸಿದ ದಿನಾಂಕ:",
    orderRef: "ಆರ್ಡರ್ ಸಂಖ್ಯೆ",
    placedOn: "ಆರ್ಡರ್ ಮಾಡಿದ ದಿನಾಂಕ",
    orderTotal: "ಒಟ್ಟು ಮೊತ್ತ",
    orderItems: "ಆರ್ಡರ್ ಮಾಡಿದ ಕಲಾಕೃತಿಗಳು",
    deliveryStatusUpdated: "ಆರ್ಡರ್ ವಿತರಣಾ ಸ್ಥಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
    onlyAssignedArtisanCanUpdate: "ಈ ಉತ್ಪನ್ನವನ್ನು ತಯಾರಿಸಿದ ಕುಶಲಕರ್ಮಿ ಮಾತ್ರ ವಿತರಣಾ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಬಹುದು.",
    noOrdersFound: "ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
    shippingAddress: "ತಲುಪಿಸಬೇಕಾದ ವಿಳಾಸ",

    // Reviews & ratings
    customerReviews: "ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳು ಮತ್ತು ಅನುಭವಗಳು",
    writeReview: "ವಿಮರ್ಶೆ ಬರೆಯಿರಿ",
    editReview: "ವಿಮರ್ಶೆ ತಿದ್ದುಪಡಿ ಮಾಡಿ",
    verifiedPurchase: "ಖಚಿತವಾದ ಖರೀದಿದಾರರು",
    reviewPrompt: "ಈ ಕರಕುಶಲ ಕೃತಿಯೊಂದಿಗೆ ನಿಮ್ಮ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ",
    rating: "ರೇಟಿಂಗ್",
    rating1: "ಕಳಪೆ",
    rating2: "ಸರಾಸರಿ",
    rating3: "ಉತ್ತಮ",
    rating4: "ಬಹಳ ಉತ್ತಮ",
    rating5: "ಅದ್ಭುತ ಕಲಾಕೃತಿ",
    reviewTextPlaceholder: "ಕರಕುಶಲತೆ, ನೈಸರ್ಗಿಕ ವಸ್ತುಗಳ ಗುಣಮಟ್ಟ, ಸೌಂದರ್ಯ ಮತ್ತು ಪ್ಯಾಕಿಂಗ್ ಅನುಭವವನ್ನು ಬರೆಯಿರಿ...",
    uploadReviewPhotos: "ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ (ಐಚ್ಛಿಕ)",
    uploadReviewVideo: "ವೀಡಿಯೊ ಲಿಂಕ್ / ಫೈಲ್ ಸೇರಿಸಿ (ಐಚ್ಛಿಕ)",
    submitReview: "ವಿಮರ್ಶೆಯನ್ನು ಪ್ರಕಟಿಸಿ",
    reviewSubmittedSuccess: "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ವಿಮರ್ಶೆಯನ್ನು ಪ್ರಕಟಿಸಲಾಗಿದೆ.",
    noReviewsYet: "ಇನ್ನೂ ಯಾವುದೇ ವಿಮರ್ಶೆಗಳಿಲ್ಲ. ತಲುಪಿಸಿದ ನಂತರ ಇಲ್ಲಿ ವಿಮರ್ಶೆಗಳು ಕಾಣಿಸುತ್ತವೆ!",
    remove: "ತೆಗೆದುಹಾಕಿ",
    close: "ಮುಚ್ಚಿ",

    // Product detail & cart & wishlist
    specifications: "ಕಾರ್ಯಾಗಾರದ ವಿವರಗಳು",
    craftDetails: "ಕಲೆಯ ವಿವರ",
    dimensions: "ಗಾತ್ರ / ಅಳತೆ",
    careInstructions: "ನಿರ್ವಹಣಾ ಸೂಚನೆಗಳು",
    guaranteeHandcrafted: "೧೦೦% ನೈಜ ಕೈಕೆಲಸದ ಭರವಸೆ",
    emptyCart: "ನಿಮ್ಮ ಬುಟ್ಟಿ ಖಾಲಿಯಾಗಿದೆ",
    emptyWishlist: "ನಿಮ್ಮ ಇಷ್ಟಪಟ್ಟ ಪಟ್ಟಿ ಖಾಲಿಯಾಗಿದೆ",
    proceedToCheckout: "ಮುಂದಕ್ಕೆ ಸಾಗಿ",
    subtotal: "ಒಟ್ಟು ಮೊತ್ತ",
    freeShipping: "ಭಾರತದಾದ್ಯಂತ ಉಚಿತ ಸುರಕ್ಷಿತ ವಿತರಣೆ",
    directToArtisanNote: "ನಿಮ್ಮ ಪಾವತಿಯ ಶೇ ೧೦೦% ನೇರವಾಗಿ ಕುಶಲಕರ್ಮಿ ಕುಟುಂಬಕ್ಕೆ ತಲುಪುತ್ತದೆ.",
    addToWishlist: "ಇಷ್ಟಪಟ್ಟ ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ",
    removeFromWishlist: "ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಿ",
    quantity: "ಪ್ರಮಾಣ",
    continueShopping: "ಖರೀದಿ ಮುಂದುವರಿಸಿ",

    // Dashboard cards & banners
    livingCraftSanctuary: "ಜೀವಂತ ಕಲಾ ಸಂರಕ್ಷಣೆ",
    studioWelcomeTitle: "ನಿಮ್ಮ ಕಲಾಕೃತಿಗಳು ದೇಶದಾದ್ಯಂತ ಕಲಾಪ್ರೇಮಿಗಳನ್ನು ತಲುಪುತ್ತಿವೆ",
    studioWelcomeSub: "ನೀವು ಅಪ್‌ಲೋಡ್ ಮಾಡುವ ಪ್ರತಿಯೊಂದು ಕೃತಿಯಲ್ಲೂ ನಿಮ್ಮ ಹೆಸರು, ಕಥೆ ಮತ್ತು ನ್ಯಾಯಯುತ ಬೆಲೆ ಇರುತ್ತದೆ. ಯಾವುದೇ ದಲ್ಲಾಳಿಗಳಿಲ್ಲ.",
    activeInStore: "ಅಂಗಡಿಯಲ್ಲಿ ಲಭ್ಯವಿದೆ",
    directDispatch: "ನೇರ ರವಾನೆ",
    curatorReview: "ಕ್ಯುರೇಟರ್ ಪರಿಶೀಲನೆ",
    awaitingQuote: "ಕೋರಿಕೆ ಬಾಕಿ ಇದೆ",
    recentCustomInquiries: "ಇತ್ತೀಚಿನ ಕಸ್ಟಮ್ ಕೋರಿಕೆಗಳು",
    recentCustomInquiriesSub: "ಬಣ್ಣ, ಗಾತ್ರ ಮತ್ತು ಕೆತ್ತನೆ ಬದಲಾವಣೆ ಕೋರುವ ಕಲಾಪ್ರೇಮಿಗಳು",
    viewAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
    respond: "ಉತ್ತರಿಸಿ",
    noCustomRequestsYet: "ಯಾವುದೇ ಕಸ್ಟಮ್ ಕೋರಿಕೆಗಳಿಲ್ಲ.",
    noProductsListedYet: "ಇನ್ನೂ ಯಾವುದೇ ಕಲಾಕೃತಿಯನ್ನು ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ.",

    // Auth & profile
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    login: "ಲಾಗಿನ್",
    register: "ನೋಂದಣಿ ಮಾಡಿ",
    dontHaveAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
    alreadyHaveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಹೊಂದಿದ್ದೀರಾ?",
    artisanStudioName: "ಸ್ಟುಡಿಯೋ / ವ್ಯಾಪಾರದ ಹೆಸರು",
    craftSpeciality: "ಕರಕುಶಲ ವಿಶೇಷತೆ",
    regionState: "ರಾಜ್ಯ / ಪ್ರದೇಶ",
    villageDistrict: "ಗ್ರಾಮ / ಜಿಲ್ಲೆ",
    yourPersonalStory: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕಥೆ (ಕಲೆಯ ಹಿಂದಿನ ಧ್ವನಿ)",
    learningLineage: "ಕಲಾ ಪರಂಪರೆ ಮತ್ತು ಗುರುಗಳು",
    heritageCommunity: "ಕುಶಲಕರ್ಮಿ ಸಮುದಾಯ",
    saveChanges: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",

    // Admin curation
    adminCuration: "ನಿರ್ವಾಹಕ & ಕಲಾ ಸಂಘದ ಕ್ಯೂರೇಶನ್",
    pendingVerification: "ಪರಿಶೀಲನೆಗೆ ಬಾಕಿ ಇದೆ",
    approve: "ಅನುಮೋದಿಸಿ",
    reject: "ತಿರಸ್ಕರಿಸಿ"
  }
};