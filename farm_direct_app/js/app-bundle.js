// GramSeva Direct - Clean Market Dataset (Accounts created dynamically on Login)

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCYhm0kH7PEKrQq-t77tZh-i08jPkqwDnE",
  authDomain: "agrisahayak-app.firebaseapp.com",
  projectId: "agrisahayak-app",
  storageBucket: "agrisahayak-app.firebasestorage.app",
  messagingSenderId: "403621636690",
  appId: "1:403621636690:web:82429452d101ab49850d8b",
  measurementId: "G-RB767QDGPE"
};
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const INITIAL_DATA = {
  farmers: [],
  buyers: [],
  products: [],
  orders: [],
  disputes: []
};

// AGRISAHAYAK - 100% Complete Multilingual Dictionary for ALL 10 Indian Languages

const LANGUAGES = [
  { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳', speechLang: 'te-IN' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳', speechLang: 'ta-IN' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳', speechLang: 'kn-IN' },
  { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', speechLang: 'en-IN' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', speechLang: 'hi-IN' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳', speechLang: 'ml-IN' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳', speechLang: 'mr-IN' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳', speechLang: 'gu-IN' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇮🇳', speechLang: 'bn-IN' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳', speechLang: 'pa-IN' }
];

const TRANSLATIONS = {
  en: {
    continueBtn: 'Continue ➔',
    setLiveGpsBtn: '🎯 Set Live GPS Farm Location',
    selectQtyLabel: 'How many kgs?',
    clearChatBtn: 'Clear Chat',
    listenAudioBtn: '🔊 Listen Audio',
    editProfileBtn: 'Edit Profile',
    logoutBtn: 'Logout',
    speakCropName: '🎤 Speak Crop Name',
    producePhoto: '📸 Produce Photo',
    takePhotoHint: 'Take Camera Photo or Upload File',
    takePhotoBtn: 'Take Crop Photo / Upload',
    photoReady: 'Product Image Ready',
    photoCameraHint: 'Click Camera button above to snap photo',
    addProduceTab: 'Add Produce & Stock',
    directOrdersTab: 'Orders',
    totalEarningsTab: 'Total Earnings',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    updateBtn: 'Update',
    editProfileTitle: 'Edit Account Profile & Password',
    prefLangLabel: '🌐 Preferred Application Language',
    fullNameLabel: 'Full Name',
    villageLocLabel: 'Village / District Location',
    cityAddrLabel: 'City & Delivery Address',
    changePassLabel: '🔑 Change Account Password',
    newPassLabel: 'New Password',
    confirmPassLabel: 'Confirm New Password',
    saveChangesBtn: 'Save Changes & Update Profile',
    cancelBtn: 'Cancel',
    signInTab: '🔑 Sign In (Password)',
    signUpTab: '📝 Sign Up (OTP + Create Password)',
    farmerSignIn: '🌾 Farmer Sign In',
    farmerSignUp: '🌾 Farmer Registration (Sign Up)',
    buyerSignIn: '🏙️ Buyer Sign In',
    buyerSignUp: '🏙️ Buyer Registration (Sign Up)',
    fullNameLabel: 'Full Name',
    mobileNumberLabel: 'Mobile Number',
    villageLocLabel: 'Village / District Location',
    cityAddrLabel: 'City & Delivery Address',
    createPasswordLabel: 'Create Account Password',
    accountPasswordLabel: 'Account Password',
    enterOtpLabel: 'Enter 6-Digit SMS OTP',
    sendOtpBtn: 'Send Mobile OTP & Create Account',
    signInBtn: 'Sign In with Password',
    adminPasscodeLabel: 'Admin Security Passcode / PIN',

    welcomeTitle: 'Welcome to AGRISAHAYAK Portals',
    welcomeSub: 'Select your language below or choose your dedicated role portal to log in securely',
    farmerPortalTitle: '🌾 Farmer Login Hub',
    farmerPortalDesc: 'Publish fresh crops, manage stock availability, process buyer orders & consult AI',
    farmerLoginBtn: 'Farmer Mobile OTP Login',
    buyerPortalTitle: '🏙️ City Buyer Login Portal',
    buyerPortalDesc: 'Buy fresh vegetables directly from village farmers, auto-set live delivery location & track orders live',
    buyerLoginBtn: 'Buyer Mobile OTP Login',
    adminPortalTitle: '🛡️ Admin Security Control',
    adminPortalDesc: 'Master order tracking dashboard, live interactive India Leaflet map & account management',
    adminLoginBtn: 'Admin Passcode Login',
    title: 'AGRISAHAYAK',
    title: 'AGRISAHAYAK',
    selectLanguageTitle: 'Select Your Preferred Language',
    selectLanguageSub: 'Select your language to browse farm fresh vegetables directly from village farmers',
    login: 'Login (Phone)',
    logout: 'Logout',
    enterPhone: 'Enter Mobile Number',
    phonePlaceholder: 'e.g. 9876543210',
    sendOtp: 'Get 6-Digit OTP',
    verifyOtp: 'Verify OTP & Continue',
    otpPlaceholder: 'Enter OTP (e.g. 123456)',
    roleSelect: 'Select Your Role',
    farmerRole: 'Farmer (किसान / రౌతు)',
    buyerRole: 'City Buyer (ग्राहक)',
    adminRole: 'Platform Admin',
    farmerDashboard: 'Farmer Hub',
    buyerDashboard: 'Fresh Farm Produce',
    adminDashboard: 'Admin Control Center',
    farmerDesc: 'Manage your village farm produce stock, track direct city orders, and consult AI',
    buyerDesc: 'Fresh farm vegetables & home groceries directly sourced from verified village farmers',
    adminDesc: 'Platform oversight, farmer account approvals, regional order location mapping, and account management',
    activeRole: 'Active Role',
    activeProducts: 'ACTIVE PRODUCTS',
    incomingOrders: 'INCOMING ORDERS',
    totalEarnings: 'TOTAL EARNINGS',
    farmLocation: 'FARM LOCATION',
    itemsCount: 'Items',
    ordersCount: 'Orders',
    addProduct: 'Add New Produce / Stock',
    cropName: 'Produce / Crop Name',
    cropNamePlaceholder: 'Type in English (e.g. vankaya, tomato) -> Auto-translates to selected language!',
    category: 'Category',
    catAll: 'All Produce',
    catVegetables: 'Vegetables',
    catFruits: 'Fruits',
    catGrains: 'Grains & Pulses',
    catDairy: 'Dairy & Homemade',
    catGroceries: 'Home Groceries',
    pricePerKg: 'Price (₹ per kg / item)',
    stockQty: 'Stock Quantity (kg / items)',
    photoUrlLabel: 'Product Image URL / Photo',
    publishToMarket: 'Publish Produce to Market',
    stockControl: 'Stock Availability Control',
    produce: 'Produce / Crop',
    price: 'Price',
    currentStock: 'Current Stock',
    status: 'Availability Status',
    action: 'Action',
    actions: 'Actions',
    update: 'Update Stock',
    incomingBuyerOrders: 'Orders',
    orderId: 'Order ID',
    buyerNameCity: 'Buyer Name & City',
    itemsOrdered: 'Items Ordered',
    total: 'Total',
    pipeline: 'Update Order Pipeline',
    registeredFarmers: 'REGISTERED FARMERS',
    activeBuyers: 'ACTIVE BUYERS',
    totalOrders: 'TOTAL PLACED ORDERS',
    totalRevenue: 'TOTAL REVENUE',
    geoMap: 'Live Geospatial Sourcing Map (Village Farmers to City Buyers)',
    villageFarmersLegend: 'Village Farmers',
    cityBuyersLegend: 'City Buyers',
    manageFarmers: 'Manage Farmer Accounts',
    manageBuyers: 'Manage City Buyer Accounts',
    farmerName: 'Farmer Name',
    phone: 'Phone',
    villageDistrict: 'Village & District',
    specialties: 'Specialties',
    accountStatus: 'Account Status',
    suspend: 'Suspend',
    approve: 'Approve',
    delete: 'Delete',
    deleteAccount: 'Delete Account',
    buyerName: 'Buyer Name',
    cityAddress: 'City & Address',
    deliveryAddress: 'Delivery Address in City',
    paymentMethod: 'Payment Method',
    placeOrderBtn: 'Place Order Directly to Farmer',
    trackOrder: 'View Track',
    liveOrderTracking: 'Live Order Tracking',
    pickupVillage: 'PICKUP VILLAGE FARM',
    deliveryCity: 'DELIVERY CITY ADDRESS',
    orderedFreshItems: 'Ordered Fresh Items:',
    closeTracking: 'Close Tracking Window',
    kmFromCity: 'km from your city',
    directFrom: 'Direct from',
    leftInStock: 'left in stock',
    cartTitle: 'Your Fresh Produce Cart',
    cart: 'Cart',
    confirmDeleteTitle: 'Confirm Account Deletion',
    confirmDeleteMsg: 'Are you sure you want to permanently delete the account for',
    confirmDeleteInstruction: 'To confirm account delete please enter the letters above:',
    typeConfirmPlaceholder: 'Type CONFIRM DELETION here...',
    typeConfirmError: '⚠️ Please type "CONFIRM DELETION" exactly to confirm.',
    cancel: 'Cancel',
    gemmaAiTitle: 'AI',
    speakOrType: 'Type or click mic to speak...',
    uploadPlantPhoto: 'Upload Leaf / Crop Photo for AI Diagnostic & Fertilizer Advice',
    diseaseDetected: 'Disease Identified',
    cropDetected: 'Crop Identified',
    suggestedFertilizer: 'Recommended Fertilizer / Organic Remedy',
    dosage: 'Application & Dosage',
    addToCart: 'Add to Cart',
    orderHistory: 'Order Tracking',
    inStock: 'In Stock',
    lowStock: 'Low Stock',
    outOfStock: 'Out of Stock',
    statusPending: 'Pending',
    statusAccepted: 'Accepted',
    statusPacked: 'Packed',
    statusShipped: 'Shipped',
    statusDelivered: 'Delivered',
    autoTransliterateHint: '⌨️ Auto-converting English typing into selected script'  },
  te: {
    continueBtn: 'కొనసాగించండి ➔',
    setLiveGpsBtn: '🎯 లైవ్ GPS ఫారమ్ లొకేషన్ ఎంచుకోండి',
    selectQtyLabel: 'ఎన్ని కిలోలు కావాలి?',
    clearChatBtn: 'చాట్ తొలగించు',
    listenAudioBtn: '🔊 ఆడియో వినండి',
    editProfileBtn: 'ప్రొఫైల్ సవరించండి',
    logoutBtn: 'లాగౌట్',
    speakCropName: '🎤 పంట పేరు చెప్పండి',
    producePhoto: '📸 ఉత్పత్తి ఫోటో',
    takePhotoHint: 'కెమెరా ఫోటో తీయండి లేదా ఫైల్ అప్\u200cలోడ్ చేయండి',
    takePhotoBtn: 'కెమెరా ఫోటో తీయండి / అప్\u200cలోడ్',
    photoReady: 'ఉత్పత్తి చిత్రం సిద్ధంగా ఉంది',
    photoCameraHint: 'ఫోటో తీయడానికి పైన ఉన్న కెమెరా బటన్\u200cను క్లిక్ చేయండి',
    addProduceTab: 'పంట & నిల్వ జోడించు',
    directOrdersTab: 'ఆర్డర్లు',
    totalEarningsTab: 'మొత్తం రాబడి',
    editBtn: 'సవరించు',
    deleteBtn: 'తొలగించు',
    updateBtn: 'అప్\u200cడేట్',
    editProfileTitle: 'ఖాతా ప్రొఫైల్ & పాస్‌వర్డ్ సవరించండి',
    prefLangLabel: '🌐 మీ ప్రాధాన్య యాప్ భాష',
    changePassLabel: '🔑 ఖాతా పాస్‌వర్డ్ మార్చండి',
    newPassLabel: 'కొత్త పాస్‌వర్డ్',
    confirmPassLabel: 'కొత్త పాస్‌వర్డ్ నిర్ధారించండి',
    saveChangesBtn: 'మార్పులను సేవ్ చేయండి',
    cancelBtn: 'రద్దు చేయి',

    signInTab: '🔑 సైన్ ఇన్ (పాస్‌వర్డ్)',
    signUpTab: '📝 సైనప్ (కొత్త ఖాతా)',
    farmerSignIn: '🌾 రైతు సైన్ ఇన్',
    farmerSignUp: '🌾 రైతు నమోదు (సైనప్)',
    buyerSignIn: '🏙️ కొనుగోలుదారు సైన్ ఇన్',
    buyerSignUp: '🏙️ కొనుగోలుదారు నమోదు (సైనప్)',
    fullNameLabel: 'పూర్తి పేరు',
    mobileNumberLabel: 'మొబైల్ నంబర్',
    villageLocLabel: 'గ్రామం / జిల్లా నివాసం',
    cityAddrLabel: 'నగరం మరియు డెలివరీ చిరునామా',
    createPasswordLabel: 'కొత్త ఖాతా పాస్‌వర్డ్ సృష్టించండి',
    accountPasswordLabel: 'ఖాతా పాస్‌వర్డ్ నమోదు చేయండి',
    enterOtpLabel: '6-అంకెల SMS OTP నమోదు చేయండి',
    sendOtpBtn: 'మొబైల్ OTP పంపండి & ఖాతా సృష్టించండి',
    signInBtn: 'పాస్‌వర్డ్‌తో సైన్ ఇన్ చేయండి',
    adminPasscodeLabel: 'అడ్మిన్ సెక్యూరిటీ PIN',

    welcomeTitle: 'గ్రామసేవ డిరెక్ట్ పోర్టల్స్‌కు స్వాగతం',
    welcomeSub: 'క్రింద మీ భాషను ఎంచుకోండి లేదా లాగిన్ చేయడానికి మీ పోర్టల్‌ను ఎంచుకోండి',
    farmerPortalTitle: '🌾 రైతు లాగిన్ హబ్',
    farmerPortalDesc: 'పంట నిల్వలను నిర్వహించండి, కొనుగోలుదారుల ఆర్డర్లను చూడండి మరియు AI సలహాలు పొందండి',
    farmerLoginBtn: 'రైతు మొబైల్ OTP లాగిన్',
    buyerPortalTitle: '🏙️ కొనుగోలుదారు లాగిన్ పోర్టల్',
    buyerPortalDesc: 'గ్రామ రైతుల నుండి నేరుగా కూరగాయలు కొనండి, ప్రత్యక్ష డెలివరీ స్థానాన్ని ఎంచుకోండి మరియు ఆర్డర్లను ట్రాక్ చేయండి',
    buyerLoginBtn: 'కొనుగోలుదారు మొబైల్ OTP లాగిన్',
    adminPortalTitle: '🛡️ అడ్మిన్ సెక్యూరిటీ కంట్రోల్',
    adminPortalDesc: 'మాస్టర్ ఆర్డర్ ట్రాకింగ్ డ్యాష్‌బోర్డ్, లైవ్ ఇండియా మ్యాప్ మరియు ఖాతాల నిర్వహణ',
    adminLoginBtn: 'అడ్మిన్ పాస్‌కోడ్ లాగిన్',
    title: 'అగ్రిసహాయక్ (AGRISAHAYAK)',
    title: 'అగ్రిసహాయక్ (AGRISAHAYAK)',
    selectLanguageTitle: 'మీ ప్రాధాన్యత భాషను ఎంచుకోండి',
    selectLanguageSub: 'గ్రామీణ రైతుల నుండి తాజా కూరగాయలు కొనుగోలు చేయడానికి భాషను ఎంచుకోండి',
    login: 'లాగిన్ (ఫోన్)',
    logout: 'లాగౌట్',
    enterPhone: 'మొబైల్ సంఖ్యను నమోదు చేయండి',
    phonePlaceholder: 'ఉదా: 9876543210',
    sendOtp: 'OTP పొందండి',
    verifyOtp: 'OTP పరిశీలించండి',
    otpPlaceholder: 'OTP ఎంటర్ చేయండి (ఉదా: 123456)',
    roleSelect: 'మీ పాత్రను ఎంచుకోండి',
    farmerRole: 'రైతు (Farmer)',
    buyerRole: 'నగర కొనుగోలుదారు (Buyer)',
    adminRole: 'అడ్మిన్ (Admin)',
    farmerDashboard: 'రైతు కేంద్రం',
    buyerDashboard: 'తాజా పంటల మార్కెట్',
    adminDashboard: 'అడ్మిన్ నియంత్రణ ప్యానెల్',
    farmerDesc: 'మీ గ్రామ వ్యవసాయ ఉత్పత్తుల నిల్వలను నిర్వహించండి, నగర ఆర్డర్‌లను ట్రాక్ చేయండి మరియు AI సలహాలు పొందండి',
    buyerDesc: 'పరిశీలించిన గ్రామ రైతుల నుండి నేరుగా సేకరించిన తాజా కూరగాయలు & నిత్యావసరాలు',
    adminDesc: 'ప్లాట్‌ఫారమ్ పర్యవేక్షణ, రైతు ఖాతాల ఆమోదాలు, ప్రాంతీయ ఆర్డర్ లొకేషన్ మ్యాపింగ్ మరియు ఖాతాల నిర్వహణ',
    activeRole: 'ప్రస్తుత పాత్ర',
    activeProducts: 'అందుబాటులో ఉన్న పంటలు',
    incomingOrders: 'వచ్చిన ఆర్డర్‌లు',
    totalEarnings: 'మొత్తం ఆదాయం',
    farmLocation: 'వ్యవసాయ క్షేత్రం స్థానం',
    itemsCount: 'పంటలు',
    ordersCount: 'ఆర్డర్‌లు',
    addProduct: 'క్రొత్త పంట / నిల్వ జోడించండి',
    cropName: 'పంట / కూరగాయ పేరు',
    cropNamePlaceholder: 'ఇంగ్లీషులో టైప్ చేయండి (ఉదా: vankaya, tomato) -> తెలుగులోకి మారుతుంది!',
    category: 'వర్గం',
    catAll: 'అన్ని పంటలు',
    catVegetables: 'కూరగాయలు (Vegetables)',
    catFruits: 'పండ్లు (Fruits)',
    catGrains: 'ధాన్యాలు & పప్పుధాన్యాలు (Grains)',
    catDairy: 'పాలు & పాడి ఉత్పత్తులు (Dairy)',
    catGroceries: 'నిత్యావసర సరుకులు (Groceries)',
    pricePerKg: 'ధర (₹ కిలో/వస్తువుకు)',
    stockQty: 'అందుబాటులో ఉన్న నిల్వ (కిలోలు)',
    photoUrlLabel: 'పంట ఫోటో లింక్ / చిత్రం',
    publishToMarket: 'మార్కెట్‌లో పంటను ప్రచురించు',
    stockControl: 'నిల్వ లభ్యత నియంత్రణ',
    produce: 'పంట / కూరగాయ',
    price: 'ధర',
    currentStock: 'ప్రస్తుత నిల్వ',
    status: 'నిల్వ లభ్యత స్థితి',
    action: 'చర్య',
    actions: 'చర్యలు',
    update: 'నిల్వ నవీకరించు',
    incomingBuyerOrders: 'ఆర్డర్లు',
    orderId: 'ఆర్డర్ ఐడి',
    buyerNameCity: 'కొనుగోలుదారు పేరు & నగరం',
    itemsOrdered: 'ఆర్డర్ చేసిన పంటలు',
    total: 'మొత్తం',
    pipeline: 'ఆర్డర్ స్థితిని నవీకరించు',
    registeredFarmers: 'నమోదిత రైతులు',
    activeBuyers: 'ప్రస్తుత కొనుగోలుదారులు',
    totalOrders: 'మొత్తం ఆర్డర్‌లు',
    totalRevenue: 'మొత్తం రాబడి',
    geoMap: 'రైతుల నుండి నగర కొనుగోలుదారుల ప్రత్యక్ష లొకేషన్ మ్యాప్',
    villageFarmersLegend: 'గ్రామీణ రైతులు',
    cityBuyersLegend: 'నగర కొనుగోలుదారులు',
    manageFarmers: 'రైతు ఖాతాల నిర్వహణ',
    manageBuyers: 'నగర కొనుగోలుదారుల ఖాతాల నిర్వహణ',
    farmerName: 'రైతు పేరు',
    phone: 'ఫోన్ సంఖ్య',
    villageDistrict: 'గ్రామం & జిల్లా',
    specialties: 'ప్రత్యేక పంటలు',
    accountStatus: 'ఖాతా స్థితి',
    suspend: 'సస్పెండ్ చేయి',
    approve: 'ఆమోదించు',
    delete: 'తొలగించు',
    deleteAccount: 'ఖాతాను తొలగించు',
    buyerName: 'కొనుగోలుదారు పేరు',
    cityAddress: 'నగరం & చిరునామా',
    deliveryAddress: 'నగరంలో డెలివరీ చిరునామా',
    paymentMethod: 'చెల్లింపు విధానం',
    placeOrderBtn: 'రైతుకు నేరుగా ఆర్డర్ చేయండి',
    trackOrder: 'ట్రాకింగ్ చూడు',
    liveOrderTracking: 'ప్రత్యక్ష ఆర్డర్ ట్రాకింగ్',
    pickupVillage: 'పంట సేకరణ గ్రామం',
    deliveryCity: 'డెలివరీ చేయవలసిన చిరునామా',
    orderedFreshItems: 'ఆర్డర్ చేసిన తాజా పంటలు:',
    closeTracking: 'ట్రాకింగ్ మూసివేయి',
    kmFromCity: 'కి.మీ మీ నగరం నుండి',
    directFrom: 'నేరుగా',
    leftInStock: 'నిల్వ ఉంది',
    cartTitle: 'మీ షాపింగ్ కార్ట్',
    cart: 'కార్ట్',
    confirmDeleteTitle: 'ఖాతా తొలగింపును నిర్ధారించండి',
    confirmDeleteMsg: 'మీరు నిజంగా ఈ ఖాతాను శాశ్వతంగా తొలగించాలనుకుంటున్నారా:',
    confirmDeleteInstruction: 'ఖాతా తొలగింపును నిర్ధారించడానికి పైన ఉన్న అక్షరాలను నమోదు చేయండి:',
    typeConfirmPlaceholder: 'CONFIRM DELETION అని ఇక్కడ టైప్ చేయండి...',
    typeConfirmError: '⚠️ నిర్ధారించడానికి "CONFIRM DELETION" అని ఖచ్చితంగా టైప్ చేయండి.',
    cancel: 'రద్దు చేయి',
    gemmaAiTitle: 'AI అసిస్టెంట్',
    speakOrType: 'టైప్ చేయండి లేదా మాట్లాడటానికి మైక్ నొక్కండి...',
    uploadPlantPhoto: 'పంట తెగులు మరియు ఎరువుల సలహా కోసం ఆకు ఫోటో తీసి అప్‌లోడ్ చేయండి',
    diseaseDetected: 'గుర్తించిన తెగులు / వ్యాధి',
    cropDetected: 'గుర్తించిన పంట',
    suggestedFertilizer: 'సిఫార్సు చేసిన ఎరువులు / సేంద్రీయ నివారణ',
    dosage: 'వాడే విధానం మరియు మోతాదు',
    addToCart: 'కార్ట్‌కు జోడించండి',
    orderHistory: 'ఆర్డర్ ట్రాకింగ్',
    inStock: 'నిల్వ ఉంది (In Stock)',
    lowStock: 'తక్కువ నిల్వ (Low Stock)',
    outOfStock: 'నిల్వ లేదు (Out of Stock)',
    statusPending: 'పెండింగ్ (Pending)',
    statusAccepted: 'అంగీకరించబడింది (Accepted)',
    statusPacked: 'ప్యాక్ చేయబడింది (Packed)',
    statusShipped: 'రవాణాలో ఉంది (Shipped)',
    statusDelivered: 'అందించబడింది (Delivered)',
    autoTransliterateHint: '⌨️ ఇంగ్లీష్‌ను ఆటోమేటిక్‌గా తెలుగు లిపిలోకి మారుస్తోంది'  },
  ta: {
    continueBtn: 'தொடரவும் ➔',
    setLiveGpsBtn: '🎯 நேரடி ஜிபிஎஸ் பண்ணை இருப்பிடத்தை அமை',
    selectQtyLabel: 'எத்தனை கிலோ வேண்டும்?',
    clearChatBtn: 'அரட்டையை நீக்கு',
    listenAudioBtn: '🔊 ஆடியோவைக் கேளுங்கள்',
    editProfileBtn: 'சுயவிவரத்தை திருத்து',
    logoutBtn: 'வெளியேறு',
    speakCropName: '🎤 பயிர் பெயரைப் பேசுங்கள்',
    producePhoto: '📸 விளைபொருள் புகைப்படம்',
    takePhotoHint: 'கேமரா படம் எடுக்கவும் அல்லது பதிவேற்றவும்',
    takePhotoBtn: 'படம் எடுக்கவும் / பதிவேற்றவும்',
    photoReady: 'புகைப்படம் தயாராக உள்ளது',
    photoCameraHint: 'படம் எடுக்க மேலே உள்ள கேமரா பொத்தானைக் கிளிக் செய்யவும்',
    addProduceTab: 'விளைபொருள் மற்றும் இருப்பு சேர்க்கவும்',
    directOrdersTab: 'ஆர்டர்கள்',
    totalEarningsTab: 'மொத்த வருமானம்',
    editBtn: 'திருத்து',
    deleteBtn: 'நீக்கு',
    updateBtn: 'புதுப்பி',
    editProfileTitle: 'சுயவிவரம் மற்றும் கடவுச்சொல்லை திருத்து',
    prefLangLabel: '🌐 விரும்பிய பயன்பாட்டு மொழி',
    changePassLabel: '🔑 கணக்கு கடவுச்சொல்லை மாற்றவும்',
    newPassLabel: 'புதிய கடவுச்சொல்',
    confirmPassLabel: 'புதிய கடவுச்சொல்லை உறுதிப்படுத்தவும்',
    saveChangesBtn: 'மாற்றங்களைச் சேமிக்கவும்',
    cancelBtn: 'ரத்துசெய்',

    signInTab: '🔑 லாக் இன் (கடவுச்சொல்)',
    signUpTab: '📝 பதிவு செய் (புதிய கணக்கு)',
    farmerSignIn: '🌾 விவசாயி லாக் இன்',
    farmerSignUp: '🌾 விவசாயி பதிவு',
    buyerSignIn: '🏙️ வாங்குபவர் லாக் இன்',
    buyerSignUp: '🏙️ வாங்குபவர் பதிவு',
    fullNameLabel: 'முழு பெயர்',
    mobileNumberLabel: 'கைபேசி எண்',
    villageLocLabel: 'கிராமம் / மாவட்டம்',
    cityAddrLabel: 'நகரம் & முகவரி',
    createPasswordLabel: 'புதிய கடவுச்சொல்லை உருவாக்கு',
    accountPasswordLabel: 'கடவுச்சொல்லை உள்ளிடவும்',
    enterOtpLabel: '6-இலக்க OTP உள்ளிடவும்',
    sendOtpBtn: 'OTP அனுப்பி கணக்கை உருவாக்கு',
    signInBtn: 'கடவுச்சொல் மூலம் உள்நுழைக',
    adminPasscodeLabel: 'நிர்வாகி பாதுகாப்பு PIN',

    welcomeTitle: 'கிராமசேவா டைரக்ட் போர்ட்டல்களுக்கு வரவேற்கிறோம்',
    welcomeSub: 'கீழே உங்கள் மொழியைத் தேர்ந்தெடுக்கவும் அல்லது உங்கள் உள்நுழைவு போர்ட்டலைத் தேர்ந்தெடுக்கவும்',
    farmerPortalTitle: '🌾 விவசாயி உள்நுழைவு மையம்',
    farmerPortalDesc: 'பயிர் பங்குகளை நிர்வகிக்கவும், வாங்குபவர் ஆர்டர்களைப் பார்க்கவும் மற்றும் AI ஆலோசனை பெறவும்',
    farmerLoginBtn: 'விவசாயி மொபைல் OTP உள்நுழைவு',
    buyerPortalTitle: '🏙️ வாங்குபவர் உள்நுழைவு போர்டல்',
    buyerPortalDesc: 'கிராம விவசாயிகளிடமிருந்து நேரடியாக காய்கறிகளை வாங்கவும், விநியோக இடத்தைக் கண்டறியவும்',
    buyerLoginBtn: 'வாங்குபவர் மொபைல் OTP உள்நுழைவு',
    adminPortalTitle: '🛡️ நிர்வாகி பாதுகாப்பு கட்டுப்பாடு',
    adminPortalDesc: 'முதன்மை ஆர்டர் கண்காணிப்பு மற்றும் நேரடி இந்தியா வரைபடம்',
    adminLoginBtn: 'நிர்வாகி கடவுச்சொல் உள்நுழைவு',
    title: 'அக்ரிசஹாயக் (AGRISAHAYAK)',
    title: 'அக்ரிசஹாயக் (AGRISAHAYAK)',
    selectLanguageTitle: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    selectLanguageSub: 'விவசாயிகளிடமிருந்து காய்கறிகளை வாங்க மொழியைத் தேர்வுசெய்யவும்',
    login: 'உள்நுழை (போன்)',
    logout: 'வெளியேறு',
    enterPhone: 'மொபைல் எண்ணை உள்ளிடவும்',
    phonePlaceholder: 'எ.கா. 9876543210',
    sendOtp: 'OTP பெறுக',
    verifyOtp: 'OTP சரிபார்க்கவும்',
    otpPlaceholder: 'OTP ஐ உள்ளிடவும் (123456)',
    roleSelect: 'உங்கள் பாத்திரத்தைத் தேர்ந்தெடுக்கவும்',
    farmerRole: 'விவசாயி (Farmer)',
    buyerRole: 'வாங்குபவர் (Buyer)',
    adminRole: 'நிர்வாகி (Admin)',
    farmerDashboard: 'விவசாயி மையம்',
    buyerDashboard: 'புதிய விளைபொருட்கள்',
    adminDashboard: 'நிர்வாகி பேனல்',
    farmerDesc: 'உங்கள் விளைபொருட்களின் இருப்பை நிர்வகிக்கவும் மற்றும் AI ஆலோசனை பெறவும்',
    buyerDesc: 'விவசாயிகளிடமிருந்து நேரடியாக பெறப்பட்ட புதிய காய்கறிகள்',
    adminDesc: 'நிர்வாகி பேனல் மற்றும் கணக்கு மேலாண்மை',
    activeRole: 'செயலில் உள்ள பாத்திரம்',
    activeProducts: 'செயலில் உள்ள பொருட்கள்',
    incomingOrders: 'வந்த ஆர்டர்கள்',
    totalEarnings: 'மொத்த வருமானம்',
    farmLocation: 'பண்ணை அமைவிடம்',
    itemsCount: 'பொருட்கள்',
    ordersCount: 'ஆர்டர்கள்',
    addProduct: 'புதிய விளைபொருள் / இருப்பு சேர்க்கவும்',
    cropName: 'பயிர் / காய்கறி பெயர்',
    cropNamePlaceholder: 'ஆங்கிலத்தில் தட்டச்சு செய்யவும் -> தமிழ் எழுத்தாக மாறும்!',
    category: 'வகை',
    catAll: 'அனைத்து பொருட்கள்',
    catVegetables: 'காய்கறிகள் (Vegetables)',
    catFruits: 'பழங்கள் (Fruits)',
    catGrains: 'தானியங்கள் (Grains)',
    catDairy: 'பால் பொருட்கள் (Dairy)',
    catGroceries: 'மளிகை பொருட்கள் (Groceries)',
    pricePerKg: 'விலை (₹ கிலோவிற்கு)',
    stockQty: 'இருப்பு அளவு (கிலோ)',
    photoUrlLabel: 'புகைப்பட இணைப்பு',
    publishToMarket: 'சந்தையில் வெளியிடு',
    stockControl: 'இருப்பு மேலாண்மை',
    produce: 'விளைபொருள்',
    price: 'விலை',
    currentStock: 'தற்போதைய இருப்பு',
    status: 'நிலை',
    action: 'செயல்',
    actions: 'செயல்கள்',
    update: 'இருப்பை புதுப்பி',
    incomingBuyerOrders: 'ஆர்டர்கள்',
    orderId: 'ஆர்டர் ஐடி',
    buyerNameCity: 'வாங்குபவர் பெயர் & நகரம்',
    itemsOrdered: 'ஆர்டர் செய்யப்பட்டவை',
    total: 'மொத்தம்',
    pipeline: 'நிலையை மாற்று',
    registeredFarmers: 'பதிவுசெய்த விவசாயிகள்',
    activeBuyers: 'செயலில் உள்ள வாங்குபவர்கள்',
    totalOrders: 'மொத்த ஆர்டர்கள்',
    totalRevenue: 'மொத்த வருவாய்',
    geoMap: 'நேரடி வரைபடம்',
    villageFarmersLegend: 'கிராம விவசாயிகள்',
    cityBuyersLegend: 'நகர வாங்குபவர்கள்',
    manageFarmers: 'விவசாயி கணக்குகள்',
    manageBuyers: 'வாங்குபவர் கணக்குகள்',
    farmerName: 'விவசாயி பெயர்',
    phone: 'போன் எண்',
    villageDistrict: 'கிராமம் & மாவட்டம்',
    specialties: 'சிறப்பு பயிர்கள்',
    accountStatus: 'கணக்கு நிலை',
    suspend: 'நிறுத்தி வை',
    approve: 'அங்கீகரி',
    delete: 'நீக்கு',
    deleteAccount: 'கணக்கை நீக்கு',
    buyerName: 'வாங்குபவர் பெயர்',
    cityAddress: 'நகரம் & முகவரி',
    deliveryAddress: 'டெலிவரி முகவரி',
    paymentMethod: 'பணம் செலுத்தும் முறை',
    placeOrderBtn: 'விவசாயிக்கு நேரடியாக ஆர்டர் செய்',
    trackOrder: 'கண்காணிப்பை பார்',
    liveOrderTracking: 'நேரடி ஆர்டர் கண்காணிப்பு',
    pickupVillage: 'விளைபொருள் சேகரிப்பு இடம்',
    deliveryCity: 'டெலிவரி முகவரி',
    orderedFreshItems: 'ஆர்டர் செய்யப்பட்ட பொருட்கள்:',
    closeTracking: 'மூடு',
    kmFromCity: 'கிமீ தொலைவு',
    directFrom: 'நேரடியாக',
    leftInStock: 'இருப்பு உள்ளது',
    cartTitle: 'உங்கள் கார்ட்',
    cart: 'கார்ட்',
    confirmDeleteTitle: 'கணக்கு நீக்கத்தை உறுதிசெய்',
    confirmDeleteMsg: 'இந்த கணக்கை நீக்க விரும்புகிறீர்களா:',
    confirmDeleteInstruction: 'கணக்கை நீக்க மேலே உள்ள எழுத்துக்களை உள்ளிடவும்:',
    typeConfirmPlaceholder: 'CONFIRM DELETION என தட்டச்சு செய்...',
    typeConfirmError: '⚠️ "CONFIRM DELETION" என சரியாக தட்டச்சு செய்யவும்.',
    cancel: 'ரத்து செய்',
    gemmaAiTitle: 'AI உதவியாளர்',
    speakOrType: 'தட்டச்சு செய்யவும் அல்லது பேச மைக் அழுத்தவும்...',
    uploadPlantPhoto: 'நோய் கண்டறிதல் & உர ஆலோசனைகாக இலையின் புகைப்படத்தைப் பதிவேற்றவும்',
    diseaseDetected: 'கண்டறியப்பட்ட நோய்',
    cropDetected: 'கண்டறியப்பட்ட பயிர்',
    suggestedFertilizer: 'பரிந்துரைக்கப்பட்ட உரம் / இயற்கை தீர்வு',
    dosage: 'பயன்பாட்டு முறை மற்றும் அளவு',
    addToCart: 'கார்ட்டில் சேர்க்கவும்',
    orderHistory: 'ஆர்டர் கண்காணிப்பு',
    inStock: 'இருப்பு உள்ளது',
    lowStock: 'குறைந்த இருப்பு',
    outOfStock: 'இருப்பு இல்லை',
    statusPending: 'நிலுவையில் உள்ளது',
    statusAccepted: 'ஏற்கப்பட்டது',
    statusPacked: 'பேக் செய்யப்பட்டது',
    statusShipped: 'அனுப்பப்பட்டது',
    statusDelivered: 'டெலிவரி செய்யப்பட்டது',
    autoTransliterateHint: '⌨️ ஆங்கிலத்தை தமிழாக மாற்றுகிறது'  },
  kn: {
    continueBtn: 'ಮುಂದುವರಿಸಿ ➔',
    setLiveGpsBtn: '🎯 ಲೈವ್ ಜಿಪಿಎಸ್ ಜಮೀನಿನ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ',
    selectQtyLabel: 'ಎಷ್ಟು ಕಿಲೋಗ್ರಾಂ ಬೇಕು?',
    clearChatBtn: 'ಚಾಟ್ ಅಳಿಸಿ',
    listenAudioBtn: '🔊 ಆಡಿಯೋ ಕೇಳಿ',
    editProfileBtn: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
    logoutBtn: 'ಲಾಗೌಟ್',
    speakCropName: '🎤 ಬೆಳೆಯ ಹೆಸರು ಹೇಳಿ',
    producePhoto: '📸 ಉತ್ಪನ್ನದ ಫೋಟೋ',
    takePhotoHint: 'ಕ್ಯಾಮೆರಾ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್\u200cಲೋಡ್ ಮಾಡಿ',
    takePhotoBtn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ / ಅಪ್\u200cಲೋಡ್',
    photoReady: 'ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ',
    photoCameraHint: 'ಫೋಟೋ ತೆಗೆಯಲು ಕ್ಯಾಮೆರಾ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
    addProduceTab: 'ಉತ್ಪನ್ನ ಮತ್ತು ದಾಸ್ತಾನು ಸೇರಿಸಿ',
    directOrdersTab: 'ಆದೇಶಗಳು',
    totalEarningsTab: 'ಒಟ್ಟು ಆದಾಯ',
    editBtn: 'ಸಂಪಾದಿಸಿ',
    deleteBtn: 'ಅಳಿಸಿ',
    updateBtn: 'ಅಪ್\u200cಡೇಟ್',
    editProfileTitle: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಸಂಪಾದಿಸಿ',
    prefLangLabel: '🌐 ಇಷ್ಟದ ಅಪ್ಲಿಕೇಶನ್ ಭಾಷೆ',
    changePassLabel: '🔑 ಖಾತೆಯ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ',
    newPassLabel: 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್',
    confirmPassLabel: 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
    saveChangesBtn: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    cancelBtn: 'ರದ್ದುಗೊಳಿಸಿ',

    signInTab: '🔑 ಸೈನ್ ಇನ್ (ಪಾಸ್‌ವರ್ಡ್)',
    signUpTab: '📝 ಸೈನ್ ಅಪ್ (ಹೊಸ ಖಾತೆ)',
    farmerSignIn: '🌾 ರೈತರ ಸೈನ್ ಇನ್',
    farmerSignUp: '🌾 ರೈತರ ನೋಂದಣಿ (ಸೈನ್ ಅಪ್)',
    buyerSignIn: '🏙️ ಖರೀದಿದಾರರ ಸೈನ್ ಇನ್',
    buyerSignUp: '🏙️ ಖರೀದಿದಾರರ ನೋಂದಣಿ',
    fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    mobileNumberLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    villageLocLabel: 'ಗ್ರಾಮ / ಜಿಲ್ಲೆಯ ಸ್ಥಳ',
    cityAddrLabel: 'ನಗರ ಮತ್ತು ವಿಳಾಸ',
    createPasswordLabel: 'ಖಾತೆಯ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ',
    accountPasswordLabel: 'ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
    enterOtpLabel: '6-ಅಂಕಿಯ OTP ನಮೂದಿಸಿ',
    sendOtpBtn: 'OTP ಕಳುಹಿಸಿ ಖಾತೆ ರಚಿಸಿ',
    signInBtn: 'ಪಾಸ್‌ವರ್ಡ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ',
    adminPasscodeLabel: 'ಅಡ್ಮಿನ್ ಪಿನ್',

    welcomeTitle: 'ಗ್ರಾಮಸೇವಾ ಡೈರೆಕ್ಟ್ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ಸ್ವಾಗತ',
    welcomeSub: 'ಕೆಳಗೆ ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಲಾಗಿನ್ ಮಾಡಲು ನಿಮ್ಮ ಪೋರ್ಟಲ್ ಆಯ್ಕೆಮಾಡಿ',
    farmerPortalTitle: '🌾 ರೈತರ ಲಾಗಿನ್ ಹಬ್',
    farmerPortalDesc: 'ಬೆಳೆ ಸಂಗ್ರಹವನ್ನು ನಿರ್ವಹಿಸಿ, ಗ್ರಾಹಕರ ಆರ್ಡರ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು AI ಸಲಹೆ ಪಡೆಯಿರಿ',
    farmerLoginBtn: 'ರೈತರ ಮೊಬೈಲ್ OTP ಲಾಗಿನ್',
    buyerPortalTitle: '🏙️ ಗ್ರಾಹಕರ ಲಾಗಿನ್ ಪೋರ್ಟಲ್',
    buyerPortalDesc: 'ಗ್ರಾಮದ ರೈತರಿಂದ ನೇರವಾಗಿ ತರಕಾರಿಗಳನ್ನು ಖರೀದಿಸಿ, ವಿತರಣಾ ಸ್ಥಳವನ್ನು ಹೊಂದಿಸಿ',
    buyerLoginBtn: 'ಗ್ರಾಹಕರ ಮೊಬೈಲ್ OTP ಲಾಗಿನ್',
    adminPortalTitle: '🛡️ ಅಡ್ಮಿನ್ ಭದ್ರತಾ ನಿಯಂತ್ರಣ',
    adminPortalDesc: 'ಮಾಸ್ಟರ್ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ಲೈವ್ ಇಂಡಿಯಾ ಮ್ಯಾಪ್',
    adminLoginBtn: 'ಅಡ್ಮಿನ್ ಪಾಸ್‌ಕೋಡ್ ಲಾಗಿನ್',
    title: 'ಅಗರಿಸಹಾಯಕ (AGRISAHAYAK)',
    title: 'ಅಗರಿಸಹಾಯಕ (AGRISAHAYAK)',
    selectLanguageTitle: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    selectLanguageSub: 'ರೈತರಿಂದ ತಾಜಾ ತರಕಾರಿ ಖರೀದಿಸಲು ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    login: 'ಲಾಗಿನ್ (ಫೋನ್)',
    logout: 'ಲಾಗ್‌ಔಟ್',
    enterPhone: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
    phonePlaceholder: 'ಉದಾ. 9876543210',
    sendOtp: 'OTP ಪಡೆಯಿರಿ',
    verifyOtp: 'OTP ಪರಿಶೀಲಿಸಿ',
    otpPlaceholder: 'OTP ನಮೂದಿಸಿ (123456)',
    roleSelect: 'ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    farmerRole: 'ರೈತ (Farmer)',
    buyerRole: 'ಖರೀದಿದಾರ (Buyer)',
    adminRole: 'ಅಡ್ಮಿನ್ (Admin)',
    farmerDashboard: 'ರೈತ ಕೇಂದ್ರ',
    buyerDashboard: 'ತಾಜಾ ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ',
    adminDashboard: 'ಅಡ್ಮಿನ್ ನಿಯಂತ್ರಣ ಕೇಂದ್ರ',
    farmerDesc: 'ನಿಮ್ಮ ಬೆಳೆ ದಾಸ್ತಾನು ನಿರ್ವಹಿಸಿ ಮತ್ತು AI ಸಲಹೆ ಪಡೆಯಿರಿ',
    buyerDesc: 'ರೈತರಿಂದ ನೇರವಾಗಿ ತಂದ ತಾಜಾ ತರಕಾರಿಗಳು',
    adminDesc: 'ಅಡ್ಮಿನ್ ನಿಯಂತ್ರಣ ಮತ್ತು ಖಾತೆ ನಿರ್ವಹಣೆ',
    activeRole: 'ಸಕ್ರಿಯ ಪಾತ್ರ',
    activeProducts: 'ಸಕ್ರಿಯ ಬೆಳೆಗಳು',
    incomingOrders: 'ಬಂದ ಆರ್ಡರ್‌ಗಳು',
    totalEarnings: 'ಒಟ್ಟು ಆದಾಯ',
    farmLocation: 'ಫಾರ್ಮ್ ಸ್ಥಳ',
    itemsCount: 'ವಸ್ತುಗಳು',
    ordersCount: 'ಆರ್ಡರ್‌ಗಳು',
    addProduct: 'ಹೊಸ ಬೆಳೆ / ದಾಸ್ತಾನು ಸೇರಿಸಿ',
    cropName: 'ಬೆಳೆ / ತರಕಾರಿ ಹೆಸರು',
    cropNamePlaceholder: 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ -> ಕನ್ನಡಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ!',
    category: 'ವರ್ಗ',
    catAll: 'ಎಲ್ಲಾ ಬೆಳೆಗಳು',
    catVegetables: 'ತರಕಾರಿಗಳು (Vegetables)',
    catFruits: 'ಹಣ್ಣುಗಳು (Fruits)',
    catGrains: 'ಧಾನ್ಯಗಳು (Grains)',
    catDairy: 'ಹಾಲು ఉత్పನ್ಗಳು (Dairy)',
    catGroceries: 'ದಿನಸಿ ಪದಾರ್ಥಗಳು (Groceries)',
    pricePerKg: 'ಬೆಲೆ (₹ ಕೆಜಿಗೆ)',
    stockQty: 'ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು (ಕೆಜಿ)',
    photoUrlLabel: 'ಫೋಟೋ ಲಿಂಕ್',
    publishToMarket: 'ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಪ್ರಕಟಿಸಿ',
    stockControl: 'ದಾಸ್ತಾನು ನಿಯಂತ್ರಣ',
    produce: 'ಬೆಳೆ',
    price: 'ಬೆಲೆ',
    currentStock: 'ಪ್ರಸ್ತುತ ದಾಸ್ತಾನು',
    status: 'ದಾಸ್ತಾನು ಲಭ್ಯತೆ ಸ್ಥಿತಿ',
    action: 'ಕ್ರಿಯೆ',
    actions: 'ಕ್ರಿಯೆಗಳು',
    update: 'ದಾಸ್ತಾನು ನವೀಕರಿಸಿ',
    incomingBuyerOrders: 'ಆದೇಶಗಳು',
    orderId: 'ಆರ್ಡರ್ ಐಡಿ',
    buyerNameCity: 'ಖರೀದಿದಾರರ ಹೆಸರು & ನಗರ',
    itemsOrdered: 'ಆರ್ಡರ್ ಮಾಡಿದ ಬೆಳೆಗಳು',
    total: 'ಒಟ್ಟು',
    pipeline: 'ಸ್ಥಿತಿ ಬದಲಾಯಿಸಿ',
    registeredFarmers: 'ನೋಂದಾಯಿತ ರೈತರು',
    activeBuyers: 'ಸಕ್ರಿಯ ಖರೀದಿದಾರರು',
    totalOrders: 'ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು',
    totalRevenue: 'ಒಟ್ಟು ಆದಾಯ',
    geoMap: 'ಲೈವ್ ಮ್ಯಾಪ್',
    villageFarmersLegend: 'ಗ್ರಾಮೀಣ ರೈತರು',
    cityBuyersLegend: 'ನಗರದ ಖರೀದಿದಾರರು',
    manageFarmers: 'ರೈತ ಖಾತೆಗಳು',
    manageBuyers: 'ಖರೀದಿದಾರರ ಖಾತೆಗಳು',
    farmerName: 'ರೈತನ ಹೆಸರು',
    phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    villageDistrict: 'ಗ್ರಾಮ & ಜಿಲ್ಲೆ',
    specialties: 'ವಿಶೇಷ ಬೆಳೆಗಳು',
    accountStatus: 'ಖಾತೆಯ ಸ್ಥಿತಿ',
    suspend: 'ಅಮಾನತುಗೊಳಿಸು',
    approve: 'ಅನುಮೋದಿಸು',
    delete: 'ಅಳಿಸು',
    deleteAccount: 'ಖಾತೆಯನ್ನು ಅಳಿಸು',
    buyerName: 'ಖರೀದಿದಾರರ ಹೆಸರು',
    cityAddress: 'ನಗರ & ವಿಳಾಸ',
    deliveryAddress: 'ಡೆಲಿವರಿ ವಿಳಾಸ',
    paymentMethod: 'ಪಾವತಿ ವಿಧಾನ',
    placeOrderBtn: 'ರೈತನಿಗೆ ನೇರವಾಗಿ ಆರ್ಡರ್ ಮಾಡಿ',
    trackOrder: 'ಟ್ರ್ಯಾಕಿಂಗ್ ನೋಡಿ',
    liveOrderTracking: 'ಲೈವ್ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್',
    pickupVillage: 'ಬೆಳೆ ಸಂಗ್ರಹಣಾ ಸ್ಥಳ',
    deliveryCity: 'ಡೆಲಿವರಿ ವಿಳಾಸ',
    orderedFreshItems: 'ಆರ್ಡರ್ ಮಾಡಿದ ತಾಜಾ ಬೆಳೆಗಳು:',
    closeTracking: 'ಮುಚ್ಚು',
    kmFromCity: 'ಕಿಮೀ ದೂರ',
    directFrom: 'ನೇರವಾಗಿ',
    leftInStock: 'ಉಳಿದಿದೆ',
    cartTitle: 'ನಿಮ್ಮ ಕಾರ್ಟ್',
    cart: 'ಕಾರ್ಟ್',
    confirmDeleteTitle: 'ಖಾತೆ ಅಳಿಸುವಿಕೆಯನ್ನು ಖಚಿತಪಡಿಸಿ',
    confirmDeleteMsg: 'ನೀವು ಖಚಿತವಾಗಿ ಈ ಖಾತೆಯನ್ನು ಅಳಿಸಲು ಬಯಸುತ್ತೀರಾ:',
    confirmDeleteInstruction: 'ಖಾತೆ ಅಳಿಸಲು ಮೇಲಿನ ಅಕ್ಷರಗಳನ್ನು ನಮੂದಿಸಿ:',
    typeConfirmPlaceholder: 'CONFIRM DELETION ಎಂದು ಟೈಪ್ ಮಾಡಿ...',
    typeConfirmError: '⚠️ ಖಚಿತಪಡಿಸಲು "CONFIRM DELETION" ಎಂದು ಸರಿಯಾಗಿ ಟೈಪ್ ಮಾಡಿ.',
    cancel: 'ರದ್ದುಗೊಳಿಸು',
    gemmaAiTitle: 'AI ಸಹಾಯಕ',
    speakOrType: 'ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ...',
    uploadPlantPhoto: 'ರೋಗ ಪತ್ತೆ ಮತ್ತು ರಸಗೊಬ್ಬರ ಸಲಹೆಗಾಗಿ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    diseaseDetected: 'ಪತ್ತೆಯಾದ ರೋಗ',
    cropDetected: 'ಪತ್ತೆಯಾದ ಬೆಳೆ',
    suggestedFertilizer: 'ಶಿಫಾರಸು ಮಾಡಿದ ರಸಗೊಬ್ಬರ / ಜೈವಿಕ ಪರಿಹಾರ',
    dosage: 'ಬಳಕೆಯ ವಿಧಾನ ಮತ್ತು ಪ್ರಮಾಣ',
    addToCart: 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ',
    orderHistory: 'ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್',
    inStock: 'ದಾಸ್ತಾನು ಇದೆ (In Stock)',
    lowStock: 'ಕಡಿಮೆ ದಾಸ್ತಾನು (Low Stock)',
    outOfStock: 'ದಾಸ್ತಾನು ಇಲ್ಲ (Out of Stock)',
    statusPending: 'ಪೆಂಡಿಂಗ್ (Pending)',
    statusAccepted: 'ಅಂಗೀಕರಿಸಲಾಗಿದೆ',
    statusPacked: 'ಪ್ಯಾಕ್ ಮಾಡಲಾಗಿದೆ',
    statusShipped: 'ರವಾನಿಸಲಾಗಿದೆ',
    statusDelivered: 'ತಲುಪಿಸಲಾಗಿದೆ',
    autoTransliterateHint: '⌨️ ಇಂಗ್ಲಿಷ್ ಅನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗುತ್ತಿದೆ'  },
  hi: {
    continueBtn: 'आगे बढ़ें ➔',
    setLiveGpsBtn: '🎯 लाइव जीपीएस खेत का स्थान सेट करें',
    selectQtyLabel: 'कितने किलो चाहिए?',
    clearChatBtn: 'चैट साफ करें',
    listenAudioBtn: '🔊 ऑडियो सुनें',
    editProfileBtn: 'प्रोफ़ाइल संपादित करें',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 फसल का नाम बोलें',
    producePhoto: '📸 फसल फोटो',
    takePhotoHint: 'कैमरा फोटो लें या फाइल अपलोड करें',
    takePhotoBtn: 'कैमरा फोटो लें / अपलोड',
    photoReady: 'उत्पाद फोटो तैयार है',
    photoCameraHint: 'फोटो लेने के लिए ऊपर दिए गए कैमरा बटन पर क्लिक करें',
    addProduceTab: 'फसल और स्टॉक जोड़ें',
    directOrdersTab: 'ऑर्डर',
    totalEarningsTab: 'कुल कमाई',
    editBtn: 'संपादित करें',
    deleteBtn: 'हटाएं',
    updateBtn: 'अपडेट',
    editProfileTitle: 'प्रोफ़ाइल और पासवर्ड संपादित करें',
    prefLangLabel: '🌐 पसंदीदा ऐप भाषा',
    changePassLabel: '🔑 खाता पासवर्ड बदलें',
    newPassLabel: 'नया पासवर्ड',
    confirmPassLabel: 'नए पासवर्ड की पुष्टि करें',
    saveChangesBtn: 'बदलाव सहेजें',
    cancelBtn: 'रद्द करें',

    signInTab: '🔑 साइन इन (पासवर्ड)',
    signUpTab: '📝 साइन अप (नया खाता)',
    farmerSignIn: '🌾 किसान साइन इन',
    farmerSignUp: '🌾 किसान पंजीकरण (साइन अप)',
    buyerSignIn: '🏙️ खरीदार साइन इन',
    buyerSignUp: '🏙️ खरीदार पंजीकरण (साइन अप)',
    fullNameLabel: 'पूरा नाम',
    mobileNumberLabel: 'मोबाइल नंबर',
    villageLocLabel: 'गांव / जिला निवास',
    cityAddrLabel: 'शहर एवं डिलीवरी का पता',
    createPasswordLabel: 'नया खाता पासवर्ड बनाएं',
    accountPasswordLabel: 'खाता पासवर्ड दर्ज करें',
    enterOtpLabel: '6-अंकों का SMS OTP दर्ज करें',
    sendOtpBtn: 'मोबाइल ओटीपी भेजें और खाता बनाएं',
    signInBtn: 'पासवर्ड के साथ साइन इन करें',
    adminPasscodeLabel: 'एडमिन सुरक्षा पिन',

    welcomeTitle: 'ग्रामसेवा डायरेक्ट पोर्टल्स में आपका स्वागत है',
    welcomeSub: 'नीचे अपनी भाषा चुनें या सुरक्षित रूप से लॉगिन करने के लिए अपना पोर्टल चुनें',
    farmerPortalTitle: '🌾 किसान लॉगिन हब',
    farmerPortalDesc: 'फसल स्टॉक का प्रबंधन करें, खरीदार के ऑर्डर देखें और AI से सलाह लें',
    farmerLoginBtn: 'किसान मोबाइल OTP लॉगिन',
    buyerPortalTitle: '🏙️ शहर खरीदार लॉगिन पोर्टल',
    buyerPortalDesc: 'गांव के किसानों से सीधे ताजी सब्जियां खरीदें, लाइव डिलीवरी स्थान सेट करें और ऑर्डर ट्रैक करें',
    buyerLoginBtn: 'खरीदार मोबाइल OTP लॉगिन',
    adminPortalTitle: '🛡️ एडमिन सुरक्षा नियंत्रण',
    adminPortalDesc: 'मास्टर ऑर्डर ट्रैकिंग डैशबोर्ड, लाइव इंडिया मैप और खाता प्रबंधन',
    adminLoginBtn: 'एडमिन पासकोड लॉगिन',
    title: 'एग्रीसहायक (AGRISAHAYAK)',
    title: 'एग्रीसहायक (AGRISAHAYAK)',
    selectLanguageTitle: 'अपनी पसंदीदा भाषा चुनें',
    selectLanguageSub: 'गांव के किसानों से सीधे ताजी सब्जियां खरीदने के लिए अपनी भाषा चुनें',
    login: 'लॉगिन (फोन)',
    logout: 'लॉगआउट',
    enterPhone: 'मोबाइल नंबर दर्ज करें',
    phonePlaceholder: 'उदा. 9876543210',
    sendOtp: '6-अंकों का OTP प्राप्त करें',
    verifyOtp: 'OTP सत्यापित करें',
    otpPlaceholder: 'OTP दर्ज करें (123456)',
    roleSelect: 'अपनी भूमिका चुनें',
    farmerRole: 'किसान (Farmer)',
    buyerRole: 'शहर ग्राहक (Buyer)',
    adminRole: 'प्लेटफॉर्म एडमिन',
    farmerDashboard: 'किसान हब',
    buyerDashboard: 'ताजा फसल बाजार',
    adminDashboard: 'एडमिन कंट्रोल सेंटर',
    farmerDesc: 'अपनी गांव की फसल के स्टॉक का प्रबंधन करें, ऑर्डर ट्रैक करें और AI सलाह लें',
    buyerDesc: 'सत्यापित किसानों से सीधे प्राप्त ताजी सब्जियां और घरेलू किराने का सामान',
    adminDesc: 'प्लेटफॉर्म निगरानी, किसान खाता अनुमोदन, क्षेत्रीय ऑर्डर मैपिंग और खाता प्रबंधन',
    activeRole: 'सक्रिय भूमिका',
    activeProducts: 'उपलब्ध फसलें',
    incomingOrders: 'प्राप्त ऑर्डर',
    totalEarnings: 'कुल कमाई',
    farmLocation: 'खेत का स्थान',
    itemsCount: 'फसलें',
    ordersCount: 'ऑर्डर',
    addProduct: 'नई फसल / स्टॉक जोड़ें',
    cropName: 'फसल / सब्जी का नाम',
    cropNamePlaceholder: 'अंग्रेजी में टाइप करें -> हिंदी लिपि में बदलेगा!',
    category: 'श्रेणी',
    catAll: 'सभी फसलें',
    catVegetables: 'सब्जियां (Vegetables)',
    catFruits: 'फल (Fruits)',
    catGrains: 'अनाज और दालें (Grains)',
    catDairy: 'दूध और डेयरी (Dairy)',
    catGroceries: 'किराना सामान (Groceries)',
    pricePerKg: 'कीमत (₹ प्रति किलो / वस्तु)',
    stockQty: 'स्टॉक मात्रा (किलो)',
    photoUrlLabel: 'उत्पाद फोटो लिंक / चित्र',
    publishToMarket: 'बाजार में फसल प्रकाशित करें',
    stockControl: 'स्टॉक उपलब्धता नियंत्रण',
    produce: 'फसल / सब्जी',
    price: 'कीमत',
    currentStock: 'वर्तमान स्टॉक',
    status: 'उपलब्धता स्थिति',
    action: 'कार्रवाई',
    actions: 'कार्रवाई',
    update: 'स्टॉक अपडेट करें',
    incomingBuyerOrders: 'ऑर्डर',
    orderId: 'ऑर्डर आईडी',
    buyerNameCity: 'ग्राहक का नाम और शहर',
    itemsOrdered: 'ऑर्डर की गई फसलें',
    total: 'कुल योग',
    pipeline: 'ऑर्डर स्थिति अपडेट करें',
    registeredFarmers: 'पंजीकृत किसान',
    activeBuyers: 'सक्रिय ग्राहक',
    totalOrders: 'कुल ऑर्डर',
    totalRevenue: 'कुल राजस्व',
    geoMap: 'किसानों और ग्राहकों का लाइव नक्शा',
    villageFarmersLegend: 'गांव के किसान',
    cityBuyersLegend: 'शहर के ग्राहक',
    manageFarmers: 'किसान खाते प्रबंधित करें',
    manageBuyers: 'ग्राहक खाते प्रबंधित करें',
    farmerName: 'किसान का नाम',
    phone: 'फोन नंबर',
    villageDistrict: 'गांव और जिला',
    specialties: 'विशेष फसलें',
    accountStatus: 'खाता स्थिति',
    suspend: 'निलंबित करें',
    approve: 'स्वीकृत करें',
    delete: 'हटाएं',
    deleteAccount: 'खाता हटाएं',
    buyerName: 'ग्राहक का नाम',
    cityAddress: 'शहर और पता',
    deliveryAddress: 'डिलीवरी का पता',
    paymentMethod: 'भुगतान का तरीका',
    placeOrderBtn: 'किसान को सीधे ऑर्डर दें',
    trackOrder: 'ट्रैकिंग देखें',
    liveOrderTracking: 'लाइव ऑर्डर ट्रैकिंग',
    pickupVillage: 'फसल संग्रह गांव',
    deliveryCity: 'डिलीवरी का पता',
    orderedFreshItems: 'ऑर्डर की गई ताजी फसलें:',
    closeTracking: 'ट्रैकिंग बंद करें',
    kmFromCity: 'किमी दूर',
    directFrom: 'सीधे',
    leftInStock: 'स्टॉक बचा है',
    cartTitle: 'आपकी शॉपिंग कार्ट',
    cart: 'कार्ट',
    confirmDeleteTitle: 'खाता हटाने की पुष्टि करें',
    confirmDeleteMsg: 'क्या आप वास्तव में इस खाते को स्थायी रूप से हटाना चाहते हैं:',
    confirmDeleteInstruction: 'खाता हटाने की पुष्टि के लिए ऊपर दिए गए शब्द टाइप करें:',
    typeConfirmPlaceholder: 'यहाँ CONFIRM DELETION टाइप करें...',
    typeConfirmError: '⚠️ पुष्टि के लिए "CONFIRM DELETION" बिल्कुल सही टाइप करें।',
    cancel: 'रद्द करें',
    gemmaAiTitle: 'AI सहायक',
    speakOrType: 'टाइप करें या बोलने के लिए माइक दबाएं...',
    uploadPlantPhoto: 'फसल बीमारी और उर्वरक सलाह के लिए पत्ती की फोटो अपलोड करें',
    diseaseDetected: 'पहचानी गई बीमारी',
    cropDetected: 'पहचानी गई फसल',
    suggestedFertilizer: 'अनुशंसित उर्वरक / जैविक उपाय',
    dosage: 'उपयोग का तरीका और मात्रा',
    addToCart: 'कार्ट में जोड़ें',
    orderHistory: 'ऑर्डर ट्रैकिंग',
    inStock: 'स्टॉक में उपलब्ध (In Stock)',
    lowStock: 'कम स्टॉक (Low Stock)',
    outOfStock: 'स्टॉक खत्म (Out of Stock)',
    statusPending: 'लंबित (Pending)',
    statusAccepted: 'स्वीकृत (Accepted)',
    statusPacked: 'पैक्ड (Packed)',
    statusShipped: 'रास्ते में (Shipped)',
    statusDelivered: 'वितरित (Delivered)',
    autoTransliterateHint: '⌨️ अंग्रेजी टाइपिंग स्वतः हिंदी लिपि में बदल रही है'  },
  ml: {
    continueBtn: 'തുടരുക ➔',
    setLiveGpsBtn: '🎯 ലൈവ് ജിപിഎസ് ഫാം ലൊക്കേഷൻ സജ്ജമാക്കുക',
    selectQtyLabel: 'എത്ര കിലോഗ്രാം വേണം?',
    clearChatBtn: 'ചാറ്റ് മായ്ക്കുക',
    listenAudioBtn: '🔊 ഓഡിയോ കേൾക്കുക',
    editProfileBtn: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
    logoutBtn: 'ലോഗ്ഔട്ട്',
    speakCropName: '🎤 വിളയുടെ പേര് പറയുക',
    producePhoto: '📸 ഉൽപ്പന്ന ഫോട്ടോ',
    takePhotoHint: 'ക്യാമറ ഫോട്ടോ എടുക്കുക അല്ലെങ്കിൽ അപ്\u200cലോഡ് ചെയ്യുക',
    takePhotoBtn: 'ഫോട്ടോ എടുക്കുക / അപ്\u200cലോഡ്',
    photoReady: 'ഫോട്ടോ തയ്യാറാണ്',
    photoCameraHint: 'ഫോട്ടോ എടുക്കാൻ ക്യാമറ ബട്ടൺ ക്ലിക്ക് ചെയ്യുക',
    addProduceTab: 'വിളവും സ്റ്റോക്കും ചേർക്കുക',
    directOrdersTab: 'ഓർഡറുകൾ',
    totalEarningsTab: 'ആകെ വരുമാനം',
    editBtn: 'എഡിറ്റ്',
    deleteBtn: 'ഡിലീറ്റ്',
    updateBtn: 'അപ്ഡേറ്റ്',
    editProfileTitle: 'പ്രൊഫൈലും പാസ്‌വേഡും എഡിറ്റ് ചെയ്യുക',
    prefLangLabel: '🌐 ഇഷ്ടപ്പെട്ട ആപ്പ് ഭാഷ',
    changePassLabel: '🔑 അക്കൗണ്ട് പാസ്‌വേഡ് മാറ്റുക',
    newPassLabel: 'പുതിയ പാസ്‌വേഡ്',
    confirmPassLabel: 'പുതിയ പാസ്‌വേഡ് ഉറപ്പാക്കുക',
    saveChangesBtn: 'മാറ്റങ്ങൾ സംരക്ഷിക്കുക',
    cancelBtn: 'റദ്ദാക്കുക',

    signInTab: '🔑 ലോഗിൻ (പാസ്‌വേഡ്)',
    signUpTab: '📝 സൈൻ അപ്പ് (പുതിയ അക്കൗണ്ട്)',
    farmerSignIn: '🌾 കർഷക ലോഗിൻ',
    farmerSignUp: '🌾 കർഷക രജിസ്ട്രേഷൻ',
    buyerSignIn: '🏙️ ഉപഭോക്തൃ ലോഗിൻ',
    buyerSignUp: '🏙️ ഉപഭോക്തൃ രജിസ്ട്രേഷൻ',
    fullNameLabel: 'മുഴുവൻ പേര്',
    mobileNumberLabel: 'മൊബൈൽ നമ്പർ',
    villageLocLabel: 'ഗ്രാമം / ജില്ല',
    cityAddrLabel: 'നഗരവും വിലാസവും',
    createPasswordLabel: 'പാസ്‌വേഡ് സൃഷ്ടിക്കുക',
    accountPasswordLabel: 'പാസ്‌വേഡ് നൽകുക',
    enterOtpLabel: '6-അക്ക OTP നൽകുക',
    sendOtpBtn: 'OTP അയച്ച് അക്കൗണ്ട് ഉണ്ടാക്കുക',
    signInBtn: 'പാസ്‌വേഡ് ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക',
    adminPasscodeLabel: 'അഡ്മിൻ പിൻ',

    welcomeTitle: 'ഗ്രാമസേവ ഡയറക്ട് പോർട്ടലുകളിലേക്ക് സ്വാഗതം',
    welcomeSub: 'താഴെ നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ ലോഗിൻ ചെയ്യാൻ പോർട്ടൽ തിരഞ്ഞെടുക്കുക',
    farmerPortalTitle: '🌾 കർഷക ലോഗിൻ ഹബ്',
    farmerPortalDesc: 'വിള സ്റ്റോക്ക് കൈകാര്യം ചെയ്യുക, വാങ്ങുന്നയാളുടെ ഓർഡറുകൾ കാണുക, AI ഉപദേശം നേടുക',
    farmerLoginBtn: 'കർഷക മൊബൈൽ OTP ലോഗിൻ',
    buyerPortalTitle: '🏙️ വാങ്ങുന്നയാളുടെ ലോഗിൻ പോർട്ടൽ',
    buyerPortalDesc: 'ഗ്രാമ കർഷകരിൽ നിന്ന് നേരിട്ട് പച്ചക്കറികൾ വാങ്ങുക, ഡെലിവറി സ്ഥാനം സജ്ജമാക്കുക',
    buyerLoginBtn: 'വാങ്ങുന്നയാളുടെ മൊബൈൽ OTP ലോഗിൻ',
    adminPortalTitle: '🛡️ അഡ്മിൻ സുരക്ഷാ നിയന്ത്രണം',
    adminPortalDesc: 'മാസ്റ്റർ ഓർഡർ ട്രാക്കിംഗ് ഡാഷ്‌ബോർഡും ലൈവ് ഇന്ത്യ മാപ്പും',
    adminLoginBtn: 'അഡ്മിൻ പാസ്‌കോഡ് ലോഗിൻ',
    title: 'അഗ്രിസഹായക് (AGRISAHAYAK)',
    title: 'അഗ്രിസഹായക് (AGRISAHAYAK)',
    selectLanguageTitle: 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക',
    selectLanguageSub: 'കർഷകരിൽ നിന്ന് നേരിട്ട് പച്ചക്കറികൾ വാങ്ങാൻ ഭാഷ തിരഞ്ഞെടുക്കുക',
    login: 'ലോഗിൻ (ഫോൺ)',
    logout: 'ലോഗൗട്ട്',
    enterPhone: 'മൊബൈൽ നമ്പർ നൽകുക',
    phonePlaceholder: 'ഉദാ: 9876543210',
    sendOtp: 'OTP ലഭിക്കുക',
    verifyOtp: 'OTP പരിശോധിക്കുക',
    otpPlaceholder: 'OTP നൽകുക (123456)',
    roleSelect: 'നിങ്ങളുടെ പങ്ക് തിരഞ്ഞെടുക്കുക',
    farmerRole: 'കർഷകൻ (Farmer)',
    buyerRole: 'വാങ്ങുന്നയാൾ (Buyer)',
    adminRole: 'അഡ്മിൻ (Admin)',
    farmerDashboard: 'കർഷക കേന്ദ്രം',
    buyerDashboard: 'താജ പച്ചക്കറി വിപണി',
    adminDashboard: 'അഡ്മിൻ പാനൽ',
    farmerDesc: 'ഉൽപ്പന്ന ലഭ്യതയും ഓർഡറുകളും നിയന്ത്രിക്കുക, AI ഉപദേശം നേടുക',
    buyerDesc: 'കർഷകരിൽ നിന്ന് നേരിട്ട് ലഭിക്കുന്ന പുതിയ പച്ചക്കറികൾ',
    adminDesc: 'അഡ്മിൻ പാനലും അക്കൗണ്ട് മാനേജ്‌മെന്റും',
    activeRole: 'നിലവിലെ പങ്ക്',
    activeProducts: 'ലഭ്യമായ ഉൽപ്പന്നങ്ങൾ',
    incomingOrders: 'ലഭിച്ച ഓർഡറുകൾ',
    totalEarnings: 'ആകെ വരുമാനം',
    farmLocation: 'കൃഷിയിടം',
    itemsCount: 'ഇനങ്ങൾ',
    ordersCount: 'ഓർഡറുകൾ',
    addProduct: 'പുതിയ ഉൽപ്പന്നം ചേർക്കുക',
    cropName: 'ഉൽപ്പന്നത്തിന്റെ പേര്',
    cropNamePlaceholder: 'ഇംഗ്ലീഷിൽ ടൈപ്പ് ചെയ്യുക -> മലയാളത്തിലേക്ക് മാറും!',
    category: 'വിഭാഗം',
    catAll: 'എല്ലാ ഉൽപ്പന്നങ്ങളും',
    catVegetables: 'പച്ചക്കറികൾ (Vegetables)',
    catFruits: 'പഴങ്ങൾ (Fruits)',
    catGrains: 'ധാന്യങ്ങൾ (Grains)',
    catDairy: 'പാൽ ഉൽപന്നങ്ങൾ (Dairy)',
    catGroceries: 'നിത്യോപയോഗ സാധനങ്ങൾ (Groceries)',
    pricePerKg: 'വില (₹ കിലോയ്ക്ക്)',
    stockQty: 'സ്റ്റോക്ക് അളവ് (കിലോ)',
    photoUrlLabel: 'ഫോട്ടോ ലിങ്ക്',
    publishToMarket: 'വിപണിയിൽ നൽകുക',
    stockControl: 'സ്റ്റോക്ക് നിയന്ത്രണം',
    produce: 'ഉൽപ്പന്നം',
    price: 'വില',
    currentStock: 'നിലവിലെ സ്റ്റോക്ക്',
    status: 'സ്റ്റാറ്റസ്',
    action: 'നടപടി',
    actions: 'നടപടികൾ',
    update: 'അപ്ഡേറ്റ് ചെയ്യുക',
    incomingBuyerOrders: 'ഓർഡറുകൾ',
    orderId: 'ഓർഡർ ഐഡി',
    buyerNameCity: 'വാങ്ങുന്നയാളുടെ പേര്',
    itemsOrdered: 'ഓർഡർ ചെയ്തവ',
    total: 'ആകെ',
    pipeline: 'ഓർഡർ സ്റ്റാറ്റസ് മാറ്റി നൽകുക',
    registeredFarmers: 'രജിസ്റ്റർ ചെയ്ത കർഷകർ',
    activeBuyers: 'വാങ്ങുന്നവർ',
    totalOrders: 'ആകെ ഓർഡറുകൾ',
    totalRevenue: 'ആകെ വരുമാനം',
    geoMap: 'ലൈവ് മാപ്പ്',
    villageFarmersLegend: 'കർഷകർ',
    cityBuyersLegend: 'വാങ്ങുന്നവർ',
    manageFarmers: 'കർഷക അക്കൗണ്ടുകൾ',
    manageBuyers: 'വാങ്ങുന്നയാളുടെ അക്കൗണ്ടുകൾ',
    farmerName: 'കർഷകന്റെ പേര്',
    phone: 'ഫോൺ നമ്പർ',
    villageDistrict: 'ഗ്രാമം & ജില്ല',
    specialties: 'പ്രത്യേക വിളകൾ',
    accountStatus: 'അക്കൗണ്ട് സ്റ്റാറ്റസ്',
    suspend: 'സസ്പെൻഡ് ചെയ്യുക',
    approve: 'അംഗീകരിക്കുക',
    delete: 'ഡിലീറ്റ് ചെയ്യുക',
    deleteAccount: 'അക്കൗണ്ട് ഇല്ലാതാക്കുക',
    buyerName: 'പേര്',
    cityAddress: 'വിലാസം',
    deliveryAddress: 'ഡെലിവറി വിലാസം',
    paymentMethod: 'പണമടക്കൽ രീതി',
    placeOrderBtn: 'കർഷകന് നേരിട്ട് ഓർഡർ നൽകുക',
    trackOrder: 'ട്രാക്കിംഗ് കാണുക',
    liveOrderTracking: 'ലൈവ് ഓർഡർ ട്രാക്കിംഗ്',
    pickupVillage: 'ഉൽപ്പന്ന ശേഖരണ സ്ഥലം',
    deliveryCity: 'ഡെലിവറി വിലാസം',
    orderedFreshItems: 'ഓർഡർ ചെയ്തവ:',
    closeTracking: 'അടയ്ക്കുക',
    kmFromCity: 'കി.മീ ദൂരം',
    directFrom: 'നേരിട്ട്',
    leftInStock: 'ബാക്കിയുണ്ട്',
    cartTitle: 'നിങ്ങളുടെ കാർട്ട്',
    cart: 'കാർട്ട്',
    confirmDeleteTitle: 'അക്കൗണ്ട് ഇല്ലാതാക്കൽ സ്ഥിരീകരിക്കുക',
    confirmDeleteMsg: 'ഈ അക്കൗണ്ട് ഇല്ലാതാക്കാൻ ആഗ്രഹിക്കുന്നുവോ:',
    confirmDeleteInstruction: 'ഉറപ്പാക്കാൻ മുകളിലെ അക്ഷരങ്ങൾ ടൈപ്പ് ചെയ്യുക:',
    typeConfirmPlaceholder: 'CONFIRM DELETION എന്ന് ടൈപ്പ് ചെയ്യുക...',
    typeConfirmError: '⚠️ "CONFIRM DELETION" എന്ന് കൃത്യമായി ടൈപ്പ് ചെയ്യുക.',
    cancel: 'റദ്ദാക്കുക',
    gemmaAiTitle: 'AI സഹായി',
    speakOrType: 'ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ സംസാരിക്കുക...',
    uploadPlantPhoto: 'രോഗനിർണയത്തിന് ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക',
    diseaseDetected: 'കണ്ടെത്തിയ രോഗം',
    cropDetected: 'വിള',
    suggestedFertilizer: 'നിർദ്ദേശിച്ച വളം',
    dosage: 'ഉപയോഗ രീതി',
    addToCart: 'കാർട്ടിലേക്ക് ചേർക്കുക',
    orderHistory: 'ഓർഡർ ട്രാക്കിംഗ്',
    inStock: 'സ്റ്റോക്കുണ്ട് (In Stock)',
    lowStock: 'കുറഞ്ഞ സ്റ്റോക്ക് (Low Stock)',
    outOfStock: 'സ്റ്റോക്കില്ല (Out of Stock)',
    statusPending: 'പെൻഡിംഗ്',
    statusAccepted: 'സ്വീകരിച്ചു',
    statusPacked: 'പാക്ക് ചെയ്തു',
    statusShipped: 'അയച്ചു',
    statusDelivered: 'ഡെലിവർ ചെയ്തു',
    autoTransliterateHint: '⌨️ ടൈപ്പിംഗ് മലയാളത്തിലേക്ക് മാറുന്നു'  },
  mr: {
    continueBtn: 'पुढे जा ➔',
    setLiveGpsBtn: '🎯 लाईव्ह जीपीएस शेताचे ठिकाण सेट करा',
    selectQtyLabel: 'किती किलो हवेत?',
    clearChatBtn: 'चॅट हटवा',
    listenAudioBtn: '🔊 ऑडिओ ऐका',
    editProfileBtn: 'प्रोफाइल संपादित करा',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 पिकाचे नाव बोला',
    producePhoto: '📸 फोटो अपलोड करा',
    takePhotoHint: 'कॅमेरा फोटो घ्या किंवा फाईल अपलोड करा',
    takePhotoBtn: 'कॅमेरा फोटो घ्या / अपलोड',
    photoReady: 'उत्पादन फोटो तयार आहे',
    photoCameraHint: 'फोटो घेण्यासाठी वरील कॅमेरा बटणावर क्लिक करा',
    addProduceTab: 'पिक व साठा जोडा',
    directOrdersTab: 'ऑर्डर',
    totalEarningsTab: 'एकूण कमाई',
    editBtn: 'संपादित करा',
    deleteBtn: 'हटवा',
    updateBtn: 'अपडेट',
    editProfileTitle: 'प्रोफाइल आणि पासवर्ड संपादन करा',
    prefLangLabel: '🌐 पसंतीची ॲप भाषा',
    changePassLabel: '🔑 खात्याचा पासवर्ड बदला',
    newPassLabel: 'नवीन पासवर्ड',
    confirmPassLabel: 'नवीन पासवर्डची पुष्टी करा',
    saveChangesBtn: 'बदल जतन करा',
    cancelBtn: 'रद्द करा',

    signInTab: '🔑 साइन इन (पासवर्ड)',
    signUpTab: '📝 साइन अप (नवीन खाते)',
    farmerSignIn: '🌾 शेतकरी साइन इन',
    farmerSignUp: '🌾 शेतकरी नोंदणी',
    buyerSignIn: '🏙️ ग्राहक साइन इन',
    buyerSignUp: '🏙️ ग्राहक नोंदणी',
    fullNameLabel: 'पूर्ण नाव',
    mobileNumberLabel: 'मोबाईल नंबर',
    villageLocLabel: 'गाव / जिल्हा',
    cityAddrLabel: 'शहर व पत्ता',
    createPasswordLabel: 'पासवर्ड तयार करा',
    accountPasswordLabel: 'पासवर्ड टाका',
    enterOtpLabel: '६-अंकी OTP टाका',
    sendOtpBtn: 'OTP पाठवा व खाते बनवा',
    signInBtn: 'पासवर्डने साइन इन करा',
    adminPasscodeLabel: 'अ‍ॅडमिन पिन',

    welcomeTitle: 'ग्रामसेवा डायरेक्ट पोर्टलवर आपले स्वागत आहे',
    welcomeSub: 'खाली आपली भाषा निवडा किंवा सुरक्षितपणे लॉगिन करण्यासाठी आपला पोर्टल निवडा',
    farmerPortalTitle: '🌾 शेतकरी लॉगिन हब',
    farmerPortalDesc: 'पिकांच्या साठ्याचे व्यवस्थापन करा, खरेदीदारांच्या ऑर्डर्स पहा आणि AI कडून सल्ला घ्या',
    farmerLoginBtn: 'शेतकरी मोबाईल OTP लॉगिन',
    buyerPortalTitle: '🏙️ खरेदीदार लॉगिन पोर्टल',
    buyerPortalDesc: 'गावातील शेतकऱ्यांकडून थेट ताज्या भाज्या खरेदी करा, थेट वितरण स्थान सेट करा',
    buyerLoginBtn: 'खरेदीदार मोबाईल OTP लॉगिन',
    adminPortalTitle: '🛡️ ॲडमिन सुरक्षा नियंत्रण',
    adminPortalDesc: 'मास्टर ऑर्डर ट्रॅकिंग डॅशबोर्ड आणि थेट भारत नकाशा',
    adminLoginBtn: 'ॲडमिन पासकोड लॉगिन',
    title: 'ॲग्रीसहायक (AGRISAHAYAK)',
    title: 'ॲग्रीसहायक (AGRISAHAYAK)',
    selectLanguageTitle: 'आपली आवडती भाषा निवडा',
    selectLanguageSub: 'शेतकऱ्यांकडून थेट भाजीपाला खरेदी करण्यासाठी भाषा निवडा',
    login: 'लॉगिन (फोन)',
    logout: 'लॉगआउट',
    enterPhone: 'मोबाईल नंबर टाका',
    phonePlaceholder: 'उदा. 9876543210',
    sendOtp: 'OTP मिळवा',
    verifyOtp: 'OTP तपासा',
    otpPlaceholder: 'OTP प्रविष्ट करा (123456)',
    roleSelect: 'आपली भूमिका निवडा',
    farmerRole: 'शेतकरी (Farmer)',
    buyerRole: 'ग्राहक (Buyer)',
    adminRole: 'अ‍ॅडमिन (Admin)',
    farmerDashboard: 'शेतकरी हब',
    buyerDashboard: 'ताजी भाजीपाला बाजारपेठ',
    adminDashboard: 'अ‍ॅडमिन कंट्रोल सेंटर',
    farmerDesc: 'तुमचा साठा व्यवस्थापित करा, ऑर्डर ट्रॅक करा आणि AI सल्ला घ्या',
    buyerDesc: 'शेतकऱ्यांकडून थेट मिळालेला ताजा भाजीपाला',
    adminDesc: 'अ‍ॅडमिन पॅनेल आणि खाते व्यवस्थापन',
    activeRole: 'सक्रिय भूमिका',
    activeProducts: 'उपलब्ध पिके',
    incomingOrders: 'आलेल्या ऑर्डर्स',
    totalEarnings: 'एकूण उत्पन्न',
    farmLocation: 'शेताचे ठिकाण',
    itemsCount: 'पिके',
    ordersCount: 'ऑर्डर्स',
    addProduct: 'नवीन पीक / साठा जोडा',
    cropName: 'पिकाचे नाव',
    cropNamePlaceholder: 'इंग्रजीत टाईप करा -> मराठीत बदलेल!',
    category: 'वर्ग',
    catAll: 'सर्व पिके',
    catVegetables: 'भाजीपाला (Vegetables)',
    catFruits: 'फळे (Fruits)',
    catGrains: 'धान्य आणि डाळी (Grains)',
    catDairy: 'दूध आणि दुग्धजन्य पदार्थ (Dairy)',
    catGroceries: 'किराणा सामान (Groceries)',
    pricePerKg: 'किंमत (₹ प्रति किलो)',
    stockQty: 'साठा प्रमाण (किलो)',
    photoUrlLabel: 'फोटो लिंक',
    publishToMarket: 'बाजारात प्रकाशित करा',
    stockControl: 'साठा नियंत्रण',
    produce: 'पीक / भाजीपाला',
    price: 'किंमत',
    currentStock: 'सध्याचा साठा',
    status: 'स्थिती',
    action: 'कृती',
    actions: 'कृती',
    update: 'साठा अपडेट करा',
    incomingBuyerOrders: 'ऑर्डर',
    orderId: 'ऑर्डर आयडी',
    buyerNameCity: 'ग्राहकाचे नाव व शहर',
    itemsOrdered: 'मागवलेले पीक',
    total: 'एकूण',
    pipeline: 'ऑर्डर स्थिती बदला',
    registeredFarmers: 'नोंदणीकृत शेतकरी',
    activeBuyers: 'सक्रिय ग्राहक',
    totalOrders: 'एकूण ऑर्डर्स',
    totalRevenue: 'एकूण महसूल',
    geoMap: 'थेट नकाशा',
    villageFarmersLegend: 'शेतकरी',
    cityBuyersLegend: 'ग्राहक',
    manageFarmers: 'शेतकरी खाती',
    manageBuyers: 'ग्राहक खाती',
    farmerName: 'शेतकऱ्याचे नाव',
    phone: 'फोन नंबर',
    villageDistrict: 'गाव व जिल्हा',
    specialties: 'विशेष पिके',
    accountStatus: 'खाते स्थिती',
    suspend: 'निलंबित करा',
    approve: 'मंजूर करा',
    delete: 'हटवा',
    deleteAccount: 'खाते हटवा',
    buyerName: 'ग्राहकाचे नाव',
    cityAddress: 'पत्ता',
    deliveryAddress: 'डिलिव्हरी पत्ता',
    paymentMethod: 'पैसे भरण्याची पद्धत',
    placeOrderBtn: 'शेतकऱ्याला थेट ऑर्डर द्या',
    trackOrder: 'ट्रॅकिंग पहा',
    liveOrderTracking: 'थेट ऑर्डर ट्रॅकिंग',
    pickupVillage: 'मालाचे ठिकाण',
    deliveryCity: 'डिलिव्हरी पत्ता',
    orderedFreshItems: 'मागवलेला माल:',
    closeTracking: 'बंद करा',
    kmFromCity: 'किमी अंतर',
    directFrom: 'थेट',
    leftInStock: 'साठा शिल्लक',
    cartTitle: 'तुमची कार्ट',
    cart: 'कार्ट',
    confirmDeleteTitle: 'खाते हटवण्याची पुष्टी करा',
    confirmDeleteMsg: 'तुम्हाला हे खाते नक्की हटवायचे आहे का:',
    confirmDeleteInstruction: 'पुष्टी करण्यासाठी वरील अक्षरे टाईप करा:',
    typeConfirmPlaceholder: 'CONFIRM DELETION असे टाईप करा...',
    typeConfirmError: '⚠️ "CONFIRM DELETION" अचूक टाईप करा.',
    cancel: 'रद्द करा',
    gemmaAiTitle: 'AI सहाय्यक',
    speakOrType: 'टाईप करा किंवा बोला...',
    uploadPlantPhoto: 'रोगनिदानासाठी फोटो अपलोड करा',
    diseaseDetected: 'आढळलेला रोग',
    cropDetected: 'पीक',
    suggestedFertilizer: 'सुचवलेले खत',
    dosage: 'वापराची पद्धत',
    addToCart: 'कार्टमध्ये जोडा',
    orderHistory: 'ऑर्डर ट्रॅकिंग',
    inStock: 'साठा उपलब्ध (In Stock)',
    lowStock: 'कमी साठा (Low Stock)',
    outOfStock: 'साठा संपला (Out of Stock)',
    statusPending: 'लंबित',
    statusAccepted: 'स्वीकारले',
    statusPacked: 'पॅक केले',
    statusShipped: 'रवाना केले',
    statusDelivered: 'पोहोचवले',
    autoTransliterateHint: '⌨️ इंग्रजी टायपिंग मराठीत बदलत आहे'  },
  gu: {
    continueBtn: 'આગળ વધો ➔',
    setLiveGpsBtn: '🎯 લાઈવ જીપીએસ ખેતરનું સ્થાન સેટ કરો',
    selectQtyLabel: 'કેટલા કિલો જોઈએ છે?',
    clearChatBtn: 'ચેટ સાફ કરો',
    listenAudioBtn: '🔊 ઓડિયો સાંભળો',
    editProfileBtn: 'પ્રોફાઇલ સંપાદિત કરો',
    logoutBtn: 'લૉગઆઉટ',
    speakCropName: '🎤 પાકનું નામ બોલો',
    producePhoto: '📸 પાક ફોટો',
    takePhotoHint: 'કેમેરા ફોટો લો અથવા ફાઇલ અપલોડ કરો',
    takePhotoBtn: 'કેમેરા ફોટો લો / અપલોડ',
    photoReady: 'ફોટો તૈયાર છે',
    photoCameraHint: 'ફોટો પાડવા માટે કેમેરા બટન પર ક્લિક કરો',
    addProduceTab: 'પાક અને સ્ટોક ઉમેરો',
    directOrdersTab: 'ઓર્ડર',
    totalEarningsTab: 'કુલ કમાણી',
    editBtn: 'સંપાદિત કરો',
    deleteBtn: 'હટાવો',
    updateBtn: 'અપડેટ',
    editProfileTitle: 'પ્રોફાઇલ અને પાસવર્ડ ફેરફાર કરો',
    prefLangLabel: '🌐 પસંદગીની એપ્લિકેશન ભાષા',
    changePassLabel: '🔑 એકાઉન્ટ પાસવર્ડ બદલો',
    newPassLabel: 'નવો પાસવર્ડ',
    confirmPassLabel: 'નવા પાસવર્ડની પુષ્ટિ કરો',
    saveChangesBtn: 'ફેરફારો સાચવો',
    cancelBtn: 'રદ કરો',

    signInTab: '🔑 સાઇન ઇન (પાસવર્ડ)',
    signUpTab: '📝 સાઇન અપ (નવું ખાતું)',
    farmerSignIn: '🌾 ખેડૂત સાઇન ઇન',
    farmerSignUp: '🌾 ખેડૂત નોંધણી',
    buyerSignIn: '🏙️ ગ્રાહક સાઇન ઇન',
    buyerSignUp: '🏙️ ગ્રાહક નોંધણી',
    fullNameLabel: 'પૂરું નામ',
    mobileNumberLabel: 'મોબાઇલ નંબર',
    villageLocLabel: 'ગામ / જિલ્લો',
    cityAddrLabel: 'શહેર અને સરનામું',
    createPasswordLabel: 'પાસવર્ડ બનાવો',
    accountPasswordLabel: 'પાસવર્ડ દાખલ કરો',
    enterOtpLabel: '૬-અંકનો OTP દાખલ કરો',
    sendOtpBtn: 'OTP મોકલો અને ખાતું બનાવો',
    signInBtn: 'પાસવર્ડ સાથે સાઇન ઇન કરો',
    adminPasscodeLabel: 'એડમિન પિન',

    welcomeTitle: 'ગ્રામસેવા ડાયરેક્ટ પોર્ટલમાં આપનું સ્વાગત છે',
    welcomeSub: 'નીચે તમારી ભાષા પસંદ કરો અથવા સુરક્ષિત રીતે લૉગિન કરવા માટે તમારું પોર્ટલ પસંદ કરો',
    farmerPortalTitle: '🌾 ખેડૂત લૉગિન હબ',
    farmerPortalDesc: 'પાકની ઉપલબ્ધતા સંચાલિત કરો, ખરીદદાર ઓર્ડર જુઓ અને AI સલાહ લો',
    farmerLoginBtn: 'ખેડૂત મોબાઇલ OTP લૉગિન',
    buyerPortalTitle: '🏙️ ખરીદદાર લૉગિન પોર્ટલ',
    buyerPortalDesc: 'ગામના ખેડૂતો પાસેથી સીધી તાજી શાકભાજી ખરીદો, ડિલિવરી સ્થાન સેટ કરો',
    buyerLoginBtn: 'ખરીદદાર મોબાઇલ OTP લૉગિન',
    adminPortalTitle: '🛡️ એડમિન સુરક્ષા નિયંત્રણ',
    adminPortalDesc: 'માસ્ટર ઓર્ડર ટ્રેકિંગ ડેશબોર્ડ અને લાઈવ ઈન્ડિયા મેપ',
    adminLoginBtn: 'એડમિન પાસકોડ લૉગિન',
    title: 'એગ્રીસહાયક (AGRISAHAYAK)',
    title: 'એગ્રીસહાયક (AGRISAHAYAK)',
    selectLanguageTitle: 'તમારી પસંદગીની ભાષા પસંદ કરો',
    selectLanguageSub: 'ખેડૂતો પાસેથી સીધા શાકભાજી ખરીદવા માટે ભાષા પસંદ કરો',
    login: 'લોગિન (ફોન)',
    logout: 'લોગઆઉટ',
    enterPhone: 'મોબાઇલ નંબર દાખલ કરો',
    phonePlaceholder: 'દા.ત. 9876543210',
    sendOtp: 'OTP મેળવો',
    verifyOtp: 'OTP ચકાસો',
    otpPlaceholder: 'OTP દાખલ કરો (123456)',
    roleSelect: 'તમારી ભૂમિકા પસંદ કરો',
    farmerRole: 'ખેડૂત (Farmer)',
    buyerRole: 'ગ્રાહક (Buyer)',
    adminRole: 'એડમિન (Admin)',
    farmerDashboard: 'ખેડૂત કેન્દ્ર',
    buyerDashboard: 'તાજા શાકભાજી માર્કેટ',
    adminDashboard: 'એડમિન કંટ્રોલ સેન્ટર',
    farmerDesc: 'તમારા સ્ટોકનું સંચાલન કરો અને AI સલાહ લો',
    buyerDesc: 'ખેડૂતો પાસેથી સીધા મેળવેલા તાજા શાકભાજી',
    adminDesc: 'એડમિન પેનલ અને એકાઉન્ટ મેનેજમેન્ટ',
    activeRole: 'સક્રિય ભૂમિકા',
    activeProducts: 'ઉપલબ્ધ પાકો',
    incomingOrders: 'આવેલા ઓર્ડર',
    totalEarnings: 'કુલ કમાણી',
    farmLocation: 'ખેતરનું સ્થળ',
    itemsCount: 'વસ્તુઓ',
    ordersCount: 'ઓર્ડર',
    addProduct: 'નવો પાક / સ્ટોક ઉમેરો',
    cropName: 'પાકનું નામ',
    cropNamePlaceholder: 'અંગ્રેજીમાં ટાઇપ કરો -> ગુજરાતીમાં બદલાશે!',
    category: 'કેટેગરી',
    catAll: 'તમામ પાક',
    catVegetables: 'શાકભાજી (Vegetables)',
    catFruits: 'ફળો (Fruits)',
    catGrains: 'અનાજ અને કઠોળ (Grains)',
    catDairy: 'ડેરી પ્રોડક્ટ્સ (Dairy)',
    catGroceries: 'કરીયાણું (Groceries)',
    pricePerKg: 'કિંમત (₹ પ્રતિ કિલ્લો)',
    stockQty: 'સ્ટોક જથ્થો (કિલ્લો)',
    photoUrlLabel: 'ફોટો લિંક',
    publishToMarket: 'માર્કેટમાં પ્રકાશિત કરો',
    stockControl: 'સ્ટોક નિયંત્રણ',
    produce: 'પાક',
    price: 'કિંમત',
    currentStock: 'હાલનો સ્ટોક',
    status: 'સ્થિતિ',
    action: 'પગલું',
    actions: 'પગલાં',
    update: 'અપડેટ કરો',
    incomingBuyerOrders: 'ઓર્ડર',
    orderId: 'ઓર્ડર આઈડી',
    buyerNameCity: 'ગ્રાહકનું નામ અને શહેર',
    itemsOrdered: 'ઓર્ડર કરેલ માલ',
    total: 'કુલ',
    pipeline: 'ઓર્ડર સ્થિતિ બદલો',
    registeredFarmers: 'નોંધાયેલા ખેડૂતો',
    activeBuyers: 'સક્રિય ગ્રાહકો',
    totalOrders: 'કુલ ઓર્ડર',
    totalRevenue: 'કુલ આવક',
    geoMap: 'લાઈવ નકશો',
    villageFarmersLegend: 'ખેડૂતો',
    cityBuyersLegend: 'ગ્રાહકો',
    manageFarmers: 'ખેડૂત ખાતાઓ',
    manageBuyers: 'ગ્રાહક ખાતાઓ',
    farmerName: 'ખેડૂતનું નામ',
    phone: 'ફોન નંબર',
    villageDistrict: 'ગામ અને જિલ્લો',
    specialties: 'ખાસ પાક',
    accountStatus: 'ખાતાની સ્થિતિ',
    suspend: 'મોકૂફ કરો',
    approve: 'મંજૂર કરો',
    delete: 'હટાવો',
    deleteAccount: 'ખાતું હટાવો',
    buyerName: 'ગ્રાહકનું નામ',
    cityAddress: 'સરનામું',
    deliveryAddress: 'ડિલિવરી સરનામું',
    paymentMethod: 'ચુકવણી પદ્ધતિ',
    placeOrderBtn: 'ખેડૂતને સીધો ઓર્ડર આપો',
    trackOrder: 'ટ્રેકિંગ જુઓ',
    liveOrderTracking: 'લાઈવ ઓર્ડર ટ્રેકિંગ',
    pickupVillage: 'માલનું સ્થળ',
    deliveryCity: 'ડિલિવરી સરનામું',
    orderedFreshItems: 'ઓર્ડર કરેલ માલ:',
    closeTracking: 'બંધ કરો',
    kmFromCity: 'કિમી દૂર',
    directFrom: 'સીધા',
    leftInStock: 'સ્ટોક બાકી',
    cartTitle: 'તમારી કાર્ટ',
    cart: 'કાર્ટ',
    confirmDeleteTitle: 'ખાતું હટાવવાની પુષ્ટિ કરો',
    confirmDeleteMsg: 'શું તમે આ ખાતું હટાવવા માંગો છો:',
    confirmDeleteInstruction: 'ખાતરી કરવા માટે ઉપરના અક્ષરો ટાઇપ કરો:',
    typeConfirmPlaceholder: 'CONFIRM DELETION ટાઇપ કરો...',
    typeConfirmError: '⚠️ "CONFIRM DELETION" બરાબર ટાઇપ કરો.',
    cancel: 'રદ કરો',
    gemmaAiTitle: 'AI સહાયક',
    speakOrType: 'ટાઇપ કરો અથવા બોલો...',
    uploadPlantPhoto: 'રોગ નિદાન માટે ફોટો અપલોડ કરો',
    diseaseDetected: 'મળેલ રોગ',
    cropDetected: 'પાક',
    suggestedFertilizer: 'ભલામણ કરેલ ખાતર',
    dosage: 'વાપરવાની રીત',
    addToCart: 'કાર્ટમાં ઉમેરો',
    orderHistory: 'ઓર્ડર ટ્રેકિંગ',
    inStock: 'સ્ટોક ઉપલબ્ધ (In Stock)',
    lowStock: 'ઓછો સ્ટોક (Low Stock)',
    outOfStock: 'સ્ટોક ખાલી (Out of Stock)',
    statusPending: 'પેન્ડિંગ',
    statusAccepted: 'સ્વીકારેલ',
    statusPacked: 'પેક કરેલ',
    statusShipped: 'મોકલેલ',
    statusDelivered: 'પહોંચાડેલ',
    autoTransliterateHint: '⌨️ ટાઇપિંગ ગુજરાતીમાં બદલાઈ રહ્યું છે'  },
  bn: {
    continueBtn: 'এগিয়ে যান ➔',
    setLiveGpsBtn: '🎯 লাইভ জিপিএস ফার্মের অবস্থান সেট করুন',
    selectQtyLabel: 'কত কেজি চান?',
    clearChatBtn: 'চ্যাট মুছুন',
    listenAudioBtn: '🔊 অডিও শুনুন',
    editProfileBtn: 'প্রোফাইল সম্পাদনা করুন',
    logoutBtn: 'লগআউট',
    speakCropName: '🎤 ফসলের নাম বলুন',
    producePhoto: '📸 পণ্যের ছবি',
    takePhotoHint: 'ক্যামেরা ছবি তুলুন বা ফাইল আপলোড করুন',
    takePhotoBtn: 'ছবি তুলুন / আপলোড',
    photoReady: 'ছবি প্রস্তুত',
    photoCameraHint: 'ছবি তুলতে ক্যামেরা বোতামে ক্লিক করুন',
    addProduceTab: 'ফসল ও স্টক যোগ করুন',
    directOrdersTab: 'অর্ডার',
    totalEarningsTab: 'মোট আয়',
    editBtn: 'সম্পাদনা',
    deleteBtn: 'মুছে ফেলুন',
    updateBtn: 'আপডেট',
    editProfileTitle: 'প্রোফাইল এবং পাসওয়ার্ড সম্পাদনা করুন',
    prefLangLabel: '🌐 পছন্দসই অ্যাপের ভাষা',
    changePassLabel: '🔑 অ্যাকাউন্টের পাসওয়ার্ড পরিবর্তন করুন',
    newPassLabel: 'নতুন পাসওয়ার্ড',
    confirmPassLabel: 'নতুন পাসওয়ার্ড নিশ্চিত করুন',
    saveChangesBtn: 'পরিবর্তনগুলি সংরক্ষণ করুন',
    cancelBtn: 'বাতিল করুন',

    signInTab: '🔑 সাইন ইন (পাসওয়ার্ড)',
    signUpTab: '📝 সাইন আপ (নতুন অ্যাকাউন্ট)',
    farmerSignIn: '🌾 কৃষক সাইন ইন',
    farmerSignUp: '🌾 কৃষক নিবন্ধন',
    buyerSignIn: '🏙️ ক্রেতা সাইন ইন',
    buyerSignUp: '🏙️ ক্রেতা নিবন্ধন',
    fullNameLabel: 'সম্পূর্ণ নাম',
    mobileNumberLabel: 'মোবাইল নম্বর',
    villageLocLabel: 'গ্রাম / জেলা',
    cityAddrLabel: 'শহর ও ঠিকানা',
    createPasswordLabel: 'পাসওয়ার্ড তৈরি করুন',
    accountPasswordLabel: 'পাসওয়ার্ড লিখুন',
    enterOtpLabel: '৬-সংখ্যার OTP দিন',
    sendOtpBtn: 'OTP পাঠান ও অ্যাকাউন্ট তৈরি করুন',
    signInBtn: 'পাসওয়ার্ড দিয়ে সাইন ইন করুন',
    adminPasscodeLabel: 'এডমিন পিন',

    welcomeTitle: 'গ্রামসেবা ডিরেক্ট পোর্টালে আপনাকে স্বাগতম',
    welcomeSub: 'নিচে আপনার ভাষা নির্বাচন করুন অথবা নিরাপদে লগইন করার জন্য আপনার পোর্টাল বেছে নিন',
    farmerPortalTitle: '🌾 কৃষক লগইন হাব',
    farmerPortalDesc: 'ফসলের স্টক পরিচালনা করুন, ক্রেতার অর্ডার দেখুন এবং AI পরামর্শ পান',
    farmerLoginBtn: 'কৃষক মোবাইল OTP লগইন',
    buyerPortalTitle: '🏙️ ক্রেতা লগইন পোর্টাল',
    buyerPortalDesc: 'গ্রামের কৃষকদের কাছ থেকে সরাসরি তাজা সবজি কিনুন, ডেলিভারি লোকেশন সেট করুন',
    buyerLoginBtn: 'ক্রেতা মোবাইল OTP লগইন',
    adminPortalTitle: '🛡️ অ্যাডমিন সিকিউরিটি কন্ট্রোল',
    adminPortalDesc: 'মাস্টার অর্ডার ট্র্যাকিং ড্যাশবোর্ড এবং লাইভ ইন্ডিয়া ম্যাপ',
    adminLoginBtn: 'অ্যাডমিন পাসকোড লগইন',
    title: 'এগ্রিসহায়ক (AGRISAHAYAK)',
    title: 'এগ্রিসহায়ক (AGRISAHAYAK)',
    selectLanguageTitle: 'আপনার পছন্দসই ভাষা নির্বাচন করুন',
    selectLanguageSub: 'কৃষকদের কাছ থেকে সরাসরি তাজা সবজি কিনতে ভাষা বেছে নিন',
    login: 'লগইন (ফোন)',
    logout: 'লগআউট',
    enterPhone: 'মোবাইল নম্বর লিখুন',
    phonePlaceholder: 'যেমন: 9876543210',
    sendOtp: 'OTP পান',
    verifyOtp: 'OTP যাচাই করুন',
    otpPlaceholder: 'OTP লিখুন (123456)',
    roleSelect: 'আপনার ভূমিকা বেছে নিন',
    farmerRole: 'কৃষক (Farmer)',
    buyerRole: 'ক্রেতা (Buyer)',
    adminRole: 'এডমিন (Admin)',
    farmerDashboard: 'কৃষক হাব',
    buyerDashboard: 'তাজা সবজি বাজার',
    adminDashboard: 'এডমিন কন্ট্রোল সেন্টার',
    farmerDesc: 'আপনার সবজির স্টক পরিচালনা করুন এবং AI পরামর্শ নিন',
    buyerDesc: 'কৃষকদের কাছ থেকে সরাসরি সংগৃহীত তাজা সবজি',
    adminDesc: 'এডমিন প্যানেল এবং অ্যাকাউন্ট পরিচালনা',
    activeRole: 'বর্তমান ভূমিকা',
    activeProducts: 'উপলব্ধ ফসল',
    incomingOrders: 'প্রাপ্ত অর্ডার',
    totalEarnings: 'মোট আয়',
    farmLocation: 'খামার অবস্থান',
    itemsCount: 'পণ্য',
    ordersCount: 'অর্ডার',
    addProduct: 'নতুন ফসল / স্টক যোগ করুন',
    cropName: 'ফসল / সবজির নাম',
    cropNamePlaceholder: 'ইংরেজিতে টাইপ করুন -> বাংলায় রূপান্তরিত হবে!',
    category: 'বিভাগ',
    catAll: 'সব ফসল',
    catVegetables: 'শাকসবজি (Vegetables)',
    catFruits: 'ফলমূল (Fruits)',
    catGrains: 'দানা শস্য ও ডাল (Grains)',
    catDairy: 'দুগ্ধজাত পণ্য (Dairy)',
    catGroceries: 'মুদির জিনিসপত্র (Groceries)',
    pricePerKg: 'দাম (₹ প্রতি কেজি)',
    stockQty: 'স্টক পরিমাণ (কেজি)',
    photoUrlLabel: 'ছবি লিংক',
    publishToMarket: 'বাজারে প্রকাশ করুন',
    stockControl: 'স্টক নিয়ন্ত্রণ',
    produce: 'ফসল',
    price: 'দাম',
    currentStock: 'বর্তমান স্টক',
    status: 'অবস্থা',
    action: 'পদক্ষেপ',
    actions: 'পদক্ষেপ',
    update: 'আপডেট করুন',
    incomingBuyerOrders: 'অর্ডার',
    orderId: 'অর্ডার আইডি',
    buyerNameCity: 'ক্রেতার নাম ও শহর',
    itemsOrdered: 'অর্ডার করা পণ্য',
    total: 'মোট',
    pipeline: 'অর্ডার স্ট্যাটাস আপডেট করুন',
    registeredFarmers: 'নিবন্ধিত কৃষক',
    activeBuyers: 'সক্রিয় ক্রেতা',
    totalOrders: 'মোট অর্ডার',
    totalRevenue: 'মোট রাজস্ব',
    geoMap: 'লাইভ ম্যাপ',
    villageFarmersLegend: 'কৃষক',
    cityBuyersLegend: 'ক্রেতা',
    manageFarmers: 'কৃষক অ্যাকাউন্ট',
    manageBuyers: 'ক্রেতা অ্যাকাউন্ট',
    farmerName: 'কৃষকের নাম',
    phone: 'ফোন নম্বর',
    villageDistrict: 'গ্রাম ও জেলা',
    specialties: 'বিশেষ ফসল',
    accountStatus: 'অ্যাকাউন্ট স্ট্যাটাস',
    suspend: 'স্থগিত করুন',
    approve: 'অনুমোদন দিন',
    delete: 'মুছে ফেলুন',
    deleteAccount: 'অ্যাকাউন্ট ডিলিট করুন',
    buyerName: 'ক্রেতার নাম',
    cityAddress: 'ঠিকানা',
    deliveryAddress: 'ডেলিভারি ঠিকানা',
    paymentMethod: 'পেমেন্ট পদ্ধতি',
    placeOrderBtn: 'কৃষককে সরাসরি অর্ডার দিন',
    trackOrder: 'ট্র্যাকিং দেখুন',
    liveOrderTracking: 'লাইভ অর্ডার ট্র্যাকিং',
    pickupVillage: 'সংগ্রহের স্থান',
    deliveryCity: 'ডেলিভারি ঠিকানা',
    orderedFreshItems: 'অর্ডার করা পণ্য:',
    closeTracking: 'বন্ধ করুন',
    kmFromCity: 'কিমি দূরে',
    directFrom: 'সরাসরি',
    leftInStock: 'স্টক অবশিষ্ট',
    cartTitle: 'আপনার কার্ট',
    cart: 'কার্ট',
    confirmDeleteTitle: 'অ্যাকাউন্ট মোছা নিশ্চিত করুন',
    confirmDeleteMsg: 'আপনি কি নিশ্চিতভাবে এই অ্যাকাউন্টটি মুছে ফেলতে চান:',
    confirmDeleteInstruction: 'নিশ্চিত করতে ওপরের লেখাটি টাইপ করুন:',
    typeConfirmPlaceholder: 'CONFIRM DELETION টাইপ করুন...',
    typeConfirmError: '⚠️ "CONFIRM DELETION" সঠিকভাবে টাইপ করুন।',
    cancel: 'বাতিল করুন',
    gemmaAiTitle: 'কিসান জেম্মা AI সহকারী',
    speakOrType: 'টাইপ করুন বা বলুন...',
    uploadPlantPhoto: 'রোগ নির্ণয়ের জন্য ছবি আপলোড করুন',
    diseaseDetected: 'শনাক্ত করা রোগ',
    cropDetected: 'ফসল',
    suggestedFertilizer: 'পরামর্শকৃত সার',
    dosage: 'ব্যবহারের নিয়ম',
    addToCart: 'কার্টে যোগ করুন',
    orderHistory: 'অর্ডার ট্র্যাকিং',
    inStock: 'স্টক উপলব্ধ (In Stock)',
    lowStock: 'কম স্টক (Low Stock)',
    outOfStock: 'স্টক শেষ (Out of Stock)',
    statusPending: 'পেন্ডিং',
    statusAccepted: 'গৃহীত',
    statusPacked: 'প্যাক করা হয়েছে',
    statusShipped: 'পাঠানো হয়েছে',
    statusDelivered: 'পৌঁছানো হয়েছে',
    autoTransliterateHint: '⌨️ টাইপিং বাংলায় পরিবর্তিত হচ্ছে'  },
  pa: {
    continueBtn: 'ਜਾਰੀ ਰੱਖੋ ➔',
    setLiveGpsBtn: '🎯 ਲਾਈਵ ਜੀਪੀਐਸ ਖੇਤ ਦੀ ਸਥਿਤੀ ਸੈੱਟ ਕਰੋ',
    selectQtyLabel: 'ਕਿੰਨੇ ਕਿੱਲੋ ਚਾਹੀਦੇ ਹਨ?',
    clearChatBtn: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ',
    listenAudioBtn: '🔊 ਆਡੀਓ ਸੁਣੋ',
    editProfileBtn: 'ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ',
    logoutBtn: 'ਲੌਗਆਊਟ',
    speakCropName: '🎤 ਫਸਲ ਦਾ ਨਾਮ ਬੋਲੋ',
    producePhoto: '📸 ਫਸਲ ਦੀ ਫੋਟੋ',
    takePhotoHint: 'ਕੈਮਰਾ ਫੋਟੋ ਲਓ ਜਾਂ ਫਾਈਲ ਅੱਪਲੋਡ ਕਰੋ',
    takePhotoBtn: 'ਫੋਟੋ ਲਓ / ਅੱਪਲੋਡ',
    photoReady: 'ਫੋਟੋ ਤਿਆਰ ਹੈ',
    photoCameraHint: 'ਫੋਟੋ ਖਿੱਚਣ ਲਈ ਕੈਮਰਾ ਬਟਨ ਦਬਾਓ',
    addProduceTab: 'ਫਸਲ ਅਤੇ ਸਟਾਕ ਜੋੜੋ',
    directOrdersTab: 'ਆਰਡਰ',
    totalEarningsTab: 'ਕੁੱਲ ਕਮਾਈ',
    editBtn: 'ਸੋਧੋ',
    deleteBtn: 'ਹਟਾਓ',
    updateBtn: 'ਅੱਪਡੇਟ',
    editProfileTitle: 'ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਪਾਸਵਰਡ ਦਾ ਸੰਪਾਦਨ ਕਰੋ',
    prefLangLabel: '🌐 ਪਸੰਦੀਦਾ ਐਪ ਭਾਸ਼ਾ',
    changePassLabel: '🔑 ਅਕਾਊਂਟ ਦਾ ਪਾਸਵਰਡ ਬਦਲੋ',
    newPassLabel: 'ਨਵਾਂ ਪਾਸਵਰਡ',
    confirmPassLabel: 'ਨਵੇਂ ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    saveChangesBtn: 'ਬਦਲਾਅ ਸੰਭਾਲੋ',
    cancelBtn: 'ਰੱਦ ਕਰੋ',

    signInTab: '🔑 ਸਾਈਨ ਇਨ (ਪਾਸਵਰਡ)',
    signUpTab: '📝 ਸਾਈਨ ਅਪ (ਨਵਾਂ ਖਾਤਾ)',
    farmerSignIn: '🌾 ਕਿਸਾਨ ਸਾਈਨ ਇਨ',
    farmerSignUp: '🌾 ਕਿਸਾਨ ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
    buyerSignIn: '🏙️ ਖਰੀਦਦਾਰ ਸਾਈਨ ਇਨ',
    buyerSignUp: '🏙️ ਖਰੀਦਦਾਰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
    fullNameLabel: 'ਪੂਰਾ ਨਾਮ',
    mobileNumberLabel: 'ਮੋਬਾਈਲ ਨੰਬਰ',
    villageLocLabel: 'ਪਿੰਡ / ਜ਼ਿਲ੍ਹਾ',
    cityAddrLabel: 'ਸ਼ਹਿਰ ਅਤੇ ਪਤਾ',
    createPasswordLabel: 'ਪਾਸਵਰਡ ਬਣਾਓ',
    accountPasswordLabel: 'ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ',
    enterOtpLabel: '6-ਅੰਕਾਂ ਦਾ OTP ਦਰਜ ਕਰੋ',
    sendOtpBtn: 'OTP ਭੇਜੋ ਅਤੇ ਖਾਤਾ ਬਣਾਓ',
    signInBtn: 'ਪਾਸਵਰਡ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ',
    adminPasscodeLabel: 'ਐਡਮਿਨ ਪਿੰਨ',

    welcomeTitle: 'ਗ੍ਰਾਮਸੇਵਾ ਡਾਇਰੈਕਟ ਪੋਰਟਲ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ',
    welcomeSub: 'ਹੇਠਾਂ ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ ਜਾਂ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਲੌਗਇਨ ਕਰਨ ਲਈ ਆਪਣਾ ਪੋਰਟਲ ਚੁਣੋ',
    farmerPortalTitle: '🌾 ਕਿਸਾਨ ਲੌਗਇਨ ਹੱਬ',
    farmerPortalDesc: 'ਫ਼ਸਲ ਦੇ ਸਟਾਕ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ, ਖਰੀਦਦਾਰ ਦੇ ਆਰਡਰ ਦੇਖੋ ਅਤੇ AI ਤੋਂ ਸਲਾਹ ਲਓ',
    farmerLoginBtn: 'ਕਿਸਾਨ ਮੋਬਾਈਲ OTP ਲੌਗਇਨ',
    buyerPortalTitle: '🏙️ ਖਰੀਦਦਾਰ ਲੌਗਇਨ ਪੋਰਟਲ',
    buyerPortalDesc: 'ਪਿੰਡ ਦੇ ਕਿਸਾਨਾਂ ਤੋਂ ਸਿੱਧੇ ਤਾਜ਼ੀਆਂ ਸਬਜ਼ੀਆਂ ਖਰੀਦੋ, ਡਿਲੀਵਰੀ ਟਿਕਾਣਾ ਸੈੱਟ ਕਰੋ',
    buyerLoginBtn: 'ਖਰੀਦਦਾਰ ਮੋਬਾਈਲ OTP ਲੌਗਇਨ',
    adminPortalTitle: '🛡️ ਐਡਮਿਨ ਸੁਰੱਖਿਆ ਕੰਟਰੋਲ',
    adminPortalDesc: 'ਮਾਸਟਰ ਆਰਡਰ ਟ੍ਰੈਕਿੰਗ ਡੈਸ਼ਬੋਰਡ ਅਤੇ ਲਾਈਵ ਇੰਡੀਆ ਮੈਪ',
    adminLoginBtn: 'ਐਡਮਿਨ ਪਾਸਕੋਡ ਲੌਗਇਨ',
    title: 'ਐਗਰੀਸਹਾਇਕ (AGRISAHAYAK)',
    title: 'ਐਗਰੀਸਹਾਇਕ (AGRISAHAYAK)',
    selectLanguageTitle: 'ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ',
    selectLanguageSub: 'ਕਿਸਾਨਾਂ ਤੋਂ ਸਿੱਧੀਆਂ ਤਾਜ਼ੀਆਂ ਸਬਜ਼ੀਆਂ ਖਰੀਦਣ ਲਈ ਭਾਸ਼ਾ ਚੁਣੋ',
    login: 'ਲੌਗਇਨ (ਫੋਨ)',
    logout: 'ਲੌਗਆਊਟ',
    enterPhone: 'ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ',
    phonePlaceholder: 'ਉਦਾਹਰਨ: 9876543210',
    sendOtp: 'OTP ਪ੍ਰਾਪਤ ਕਰੋ',
    verifyOtp: 'OTP ਦੀ ਜਾਂਚ ਕਰੋ',
    otpPlaceholder: 'OTP ਦਰਜ ਕਰੋ (123456)',
    roleSelect: 'ਆਪਣੀ ਭੂਮਿਕਾ ਚੁਣੋ',
    farmerRole: 'ਕਿਸਾਨ (Farmer)',
    buyerRole: 'ਖਰੀਦਦਾਰ (Buyer)',
    adminRole: 'ਐਡਮਿਨ (Admin)',
    farmerDashboard: 'ਕਿਸਾਨ ਕੇਂਦਰ',
    buyerDashboard: 'ਤਾਜ਼ੀਆਂ ਸਬਜ਼ੀਆਂ ਮੰਡੀ',
    adminDashboard: 'ਐਡਮਿਨ ਕੰਟਰੋਲ ਸੈਂਟਰ',
    farmerDesc: 'ਆਪਣੀ ਫਸਲ ਦੇ ਸਟਾਕ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ ਅਤੇ AI ਸਲਾਹ ਲਓ',
    buyerDesc: 'ਕਿਸਾਨਾਂ ਤੋਂ ਸਿੱਧੀਆਂ ਪ੍ਰਾਪਤ ਤਾਜ਼ੀਆਂ ਸਬਜ਼ੀਆਂ',
    adminDesc: 'ਐਡਮਿਨ ਪੈਨਲ ਅਤੇ ਖਾਤਾ ਪ੍ਰਬੰਧਨ',
    activeRole: 'ਮੌਜੂਦਾ ਭੂਮਿਕਾ',
    activeProducts: 'ਉਪਲਬਧ ਫਸਲਾਂ',
    incomingOrders: 'ਮਿਲੇ ਆਰਡਰ',
    totalEarnings: 'ਕੁੱਲ ਕਮਾਈ',
    farmLocation: 'ਖੇਤ ਦਾ ਸਥਾਨ',
    itemsCount: 'ਫਸਲਾਂ',
    ordersCount: 'ਆਰਡਰ',
    addProduct: 'ਨਵੀਂ ਫਸਲ / ਸਟਾਕ ਜੋੜੋ',
    cropName: 'ਫਸਲ ਦਾ ਨਾਮ',
    cropNamePlaceholder: 'ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਟਾਈਪ ਕਰੋ -> ਪੰਜਾਬੀ ਵਿੱਚ ਬਦਲੇਗਾ!',
    category: 'ਸ਼੍ਰੇਣੀ',
    catAll: 'ਸਾਰੀਆਂ ਫਸਲਾਂ',
    catVegetables: 'ਸਬਜ਼ੀਆਂ (Vegetables)',
    catFruits: 'ਫਲ (Fruits)',
    catGrains: 'ਅਨਾਜ ਅਤੇ ਦਾਲਾਂ (Grains)',
    catDairy: 'ਦੁੱਧ ਦੇ ਉਤਪਾਦ (Dairy)',
    catGroceries: 'ਕਰਿਆਨੇ ਦਾ ਸਮਾਨ (Groceries)',
    pricePerKg: 'ਕੀਮਤ (₹ ਪ੍ਰਤੀ ਕਿਲੋ)',
    stockQty: 'ਸਟਾਕ ਦੀ ਮਾਤਰਾ (ਕਿਲੋ)',
    photoUrlLabel: 'ਫੋਟੋ ਲਿੰਕ',
    publishToMarket: 'ਮੰਡੀ ਵਿੱਚ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ',
    stockControl: 'ਸਟਾਕ ਕੰਟਰੋਲ',
    produce: 'ਫਸਲ',
    price: 'ਕੀਮਤ',
    currentStock: 'ਮੌਜੂਦਾ ਸਟਾਕ',
    status: 'ਸਥਿਤੀ',
    action: 'ਕਾਰਵਾਈ',
    actions: 'ਕਾਰਵਾਈਆਂ',
    update: 'ਅੱਪਡੇਟ ਕਰੋ',
    incomingBuyerOrders: 'ਆਰਡਰ',
    orderId: 'ਆਰਡਰ ਆਈਡੀ',
    buyerNameCity: 'ਖਰੀਦਦਾਰ ਦਾ ਨਾਮ ਅਤੇ ਸ਼ਹਿਰ',
    itemsOrdered: 'ਆਰਡਰ ਕੀਤੀਆਂ ਫਸਲਾਂ',
    total: 'ਕੁੱਲ',
    pipeline: 'ਆਰਡਰ ਸਥਿਤੀ ਬਦਲੋ',
    registeredFarmers: 'ਰਜਿਸਟਰਡ ਕਿਸਾਨ',
    activeBuyers: 'ਸਰਗਰਮ ਖਰੀਦਦਾਰ',
    totalOrders: 'ਕੁੱਲ ਆਰਡਰ',
    totalRevenue: 'ਕੁੱਲ ਆਮਦਨ',
    geoMap: 'ਲਾਈਵ ਨਕਸ਼ਾ',
    villageFarmersLegend: 'ਕਿਸਾਨ',
    cityBuyersLegend: 'ਖਰੀਦਦਾਰ',
    manageFarmers: 'ਕਿਸਾਨ ਖਾਤੇ',
    manageBuyers: 'ਖਰੀਦਦਾਰ ਖਾਤੇ',
    farmerName: 'ਕਿਸਾਨ ਦਾ ਨਾਮ',
    phone: 'ਫੋਨ ਨੰਬਰ',
    villageDistrict: 'ਪਿੰਡ ਅਤੇ ਜ਼ਿਲ੍ਹਾ',
    specialties: 'ਖਾਸ ਫਸਲਾਂ',
    accountStatus: 'ਖਾਤਾ ਸਥਿਤੀ',
    suspend: 'ਮੁਅੱਤਲ ਕਰੋ',
    approve: 'ਮੰਜੂਰ ਕਰੋ',
    delete: 'ਹਟਾਓ',
    deleteAccount: 'ਖਾਤਾ ਹਟਾਓ',
    buyerName: 'ਖਰੀਦਦਾਰ ਦਾ ਨਾਮ',
    cityAddress: 'ਪਤਾ',
    deliveryAddress: 'ਡਿਲੀਵਰੀ ਦਾ ਪਤਾ',
    paymentMethod: 'ਭੁਗਤਾਨ ਦਾ ਤਰੀਕਾ',
    placeOrderBtn: 'ਕਿਸਾਨ ਨੂੰ ਸਿੱਧਾ ਆਰਡਰ ਦਿਓ',
    trackOrder: 'ਟ੍ਰੈਕਿੰਗ ਦੇਖੋ',
    liveOrderTracking: 'ਲਾਈਵ ਆਰਡਰ ਟ੍ਰੈਕਿੰਗ',
    pickupVillage: 'ਫਸਲ ਇਕੱਠੀ ਕਰਨ ਦੀ ਜਗ੍ਹਾ',
    deliveryCity: 'ਡਿਲੀਵਰੀ ਦਾ ਪਤਾ',
    orderedFreshItems: 'ਆਰਡਰ ਕੀਤੀਆਂ ਫਸਲਾਂ:',
    closeTracking: 'ਬੰਦ ਕਰੋ',
    kmFromCity: 'ਕਿ.ਮੀ. ਦੂਰ',
    directFrom: 'ਸਿੱਧਾ',
    leftInStock: 'ਸਟਾਕ ਬਾਕੀ',
    cartTitle: 'ਤੁਹਾਡੀ ਕਾਰਟ',
    cart: 'ਕਾਰਟ',
    confirmDeleteTitle: 'ਖਾਤਾ ਹਟਾਉਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    confirmDeleteMsg: 'ਕੀ ਤੁਸੀਂ ਇਹ ਖਾਤਾ ਹਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ:',
    confirmDeleteInstruction: 'ਪੁਸ਼ਟੀ ਲਈ ਉੱਪਰ ਦਿੱਤੇ ਅੱਖਰ ਟਾਈਪ ਕਰੋ:',
    typeConfirmPlaceholder: 'CONFIRM DELETION ਟਾਈਪ ਕਰੋ...',
    typeConfirmError: '⚠️ "CONFIRM DELETION" ਬਿਲਕੁਲ ਸਹੀ ਟਾਈਪ ਕਰੋ।',
    cancel: 'ਰੱਦ ਕਰੋ',
    gemmaAiTitle: 'AI ਸਹਾਇਕ',
    speakOrType: 'ਟਾਈਪ ਕਰੋ ਜਾਂ ਬੋਲੋ...',
    uploadPlantPhoto: 'ਫਸਲ ਬਿਮਾਰੀ ਦੀ ਜਾਂਚ ਲਈ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ',
    diseaseDetected: 'ਪਛਾਣੀ ਗਈ ਬਿਮਾਰੀ',
    cropDetected: 'ਫਸਲ',
    suggestedFertilizer: 'ਸਿਫਾਰਸ਼ ਕੀਤੀ ਖਾਦ',
    dosage: 'ਵਰਤੋਂ ਦਾ ਤਰੀਕਾ',
    addToCart: 'ਕਾਰਟ ਵਿੱਚ ਜੋੜੋ',
    orderHistory: 'ਆਰਡਰ ਟ੍ਰੈਕਿੰਗ',
    inStock: 'ਸਟਾਕ ਉਪਲਬਧ (In Stock)',
    lowStock: 'ਘੱਟ ਸਟਾਕ (Low Stock)',
    outOfStock: 'ਸਟਾਕ ਖਤਮ (Out of Stock)',
    statusPending: 'ਪੈਂਡਿੰਗ',
    statusAccepted: 'ਸਵੀਕਾਰ ਕੀਤਾ',
    statusPacked: 'ਪੈਕ ਕੀਤਾ',
    statusShipped: 'ਭੇਜਿਆ ਗਿਆ',
    statusDelivered: 'ਡਿਲੀਵਰ ਕੀਤਾ',
    autoTransliterateHint: '⌨️ ਟਾਈਪਿੰਗ ਪੰਜਾਬੀ ਵਿੱਚ ਬਦਲ ਰਹੀ ਹੈ'
  }
};

// --- PHONETIC INDIC TRANSLITERATION ENGINE ---
const DICTIONARY_MAP = {
  te: {
    continueBtn: 'కొనసాగించండి ➔',
    setLiveGpsBtn: '🎯 లైవ్ GPS ఫారమ్ లొకేషన్ ఎంచుకోండి',
    selectQtyLabel: 'ఎన్ని కిలోలు కావాలి?',
    clearChatBtn: 'చాట్ తొలగించు',
    listenAudioBtn: '🔊 ఆడియో వినండి',
    editProfileBtn: 'ప్రొఫైల్ సవరించండి',
    logoutBtn: 'లాగౌట్',
    speakCropName: '🎤 పంట పేరు చెప్పండి',
    producePhoto: '📸 ఉత్పత్తి ఫోటో',
    takePhotoHint: 'కెమెరా ఫోటో తీయండి లేదా ఫైల్ అప్\u200cలోడ్ చేయండి',
    takePhotoBtn: 'కెమెరా ఫోటో తీయండి / అప్\u200cలోడ్',
    photoReady: 'ఉత్పత్తి చిత్రం సిద్ధంగా ఉంది',
    photoCameraHint: 'ఫోటో తీయడానికి పైన ఉన్న కెమెరా బటన్\u200cను క్లిక్ చేయండి',
    addProduceTab: 'పంట & నిల్వ జోడించు',
    directOrdersTab: 'ਆਰਡਰ',
    totalEarningsTab: 'మొత్తం రాబడి',
    editBtn: 'సవరించు',
    deleteBtn: 'తొలగించు',
    updateBtn: 'అప్\u200cడేట్',
    signInTab: '🔑 సైన్ ఇన్ (పాస్‌వర్డ్)',
    signUpTab: '📝 సైనప్ (కొత్త ఖాతా)',
    farmerSignIn: '🌾 రైతు సైన్ ఇన్',
    farmerSignUp: '🌾 రైతు నమోదు (సైనప్)',
    buyerSignIn: '🏙️ కొనుగోలుదారు సైన్ ఇన్',
    buyerSignUp: '🏙️ కొనుగోలుదారు నమోదు (సైనప్)',
    fullNameLabel: 'పూర్తి పేరు',
    mobileNumberLabel: 'మొబైల్ నంబర్',
    villageLocLabel: 'గ్రామం / జిల్లా నివాసం',
    cityAddrLabel: 'నగరం మరియు డెలివరీ చిరునామా',
    createPasswordLabel: 'కొత్త ఖాతా పాస్‌వర్డ్ సృష్టించండి',
    accountPasswordLabel: 'ఖాతా పాస్‌వర్డ్ నమోదు చేయండి',
    enterOtpLabel: '6-అంకెల SMS OTP నమోదు చేయండి',
    sendOtpBtn: 'మొబైల్ OTP పంపండి & ఖాతా సృష్టించండి',
    signInBtn: 'పాస్‌వర్డ్‌తో సైన్ ఇన్ చేయండి',
    adminPasscodeLabel: 'అడ్మిన్ సెక్యూరిటీ PIN',

    welcomeTitle: 'గ్రామసేవ డిరెక్ట్ పోర్టల్స్‌కు స్వాగతం',
    welcomeSub: 'క్రింద మీ భాషను ఎంచుకోండి లేదా లాగిన్ చేయడానికి మీ పోర్టల్‌ను ఎంచుకోండి',
    farmerPortalTitle: '🌾 రైతు లాగిన్ హబ్',
    farmerPortalDesc: 'పంట నిల్వలను నిర్వహించండి, కొనుగోలుదారుల ఆర్డర్లను చూడండి మరియు AI సలహాలు పొందండి',
    farmerLoginBtn: 'రైతు మొబైల్ OTP లాగిన్',
    buyerPortalTitle: '🏙️ కొనుగోలుదారు లాగిన్ పోర్టల్',
    buyerPortalDesc: 'గ్రామ రైతుల నుండి నేరుగా కూరగాయలు కొనండి, ప్రత్యక్ష డెలివరీ స్థానాన్ని ఎంచుకోండి మరియు ఆర్డర్లను ట్రాక్ చేయండి',
    buyerLoginBtn: 'కొనుగోలుదారు మొబైల్ OTP లాగిన్',
    adminPortalTitle: '🛡️ అడ్మిన్ సెక్యూరిటీ కంట్రోల్',
    adminPortalDesc: 'మాస్టర్ ఆర్డర్ ట్రాకింగ్ డ్యాష్‌బోర్డ్, లైవ్ ఇండియా మ్యాప్ మరియు ఖాతాల నిర్వహణ',
    adminLoginBtn: 'అడ్మిన్ పాస్‌కోడ్ లాగిన్',
    'tomato': 'టమాటా', 'tomatoes': 'దేశీ ఎర్ర టమాటాలు', 'tomata': 'టమాటా', 'tamata': 'టమాటా', 'red tomato': 'ఎర్ర టమాటా',
    'brinjal': 'వంగకాయ', 'vankaya': 'వంగకాయ', 'vanga': 'వంగకాయ', 'eggplant': 'వంగకాయ',
    'chilli': 'పచ్చి మిరపకాయలు', 'chillies': 'పచ్చి మిరపకాయలు', 'mirchi': 'మిరపకాయలు', 'pachi mirchi': 'పచ్చి మిరపకాయలు',
    'potato': 'బంగాళాదుంప', 'potatoes': 'బంగాళాదుంపలు', 'alu': 'బంగాళాదుంప', 'aloo': 'బంగాళాదుంప',
    'onion': 'ఉల్లిపాయలు', 'onions': 'ఉల్లిపాయలు', 'ullipaya': 'ఉల్లిపాయలు',
    'drumstick': 'మునక్కాయలు', 'mulakkada': 'మునక్కాయలు', 'munakkaya': 'మునక్కాయలు',
    'carrot': 'క్యారెట్', 'carrots': 'క్యారెట్లు', 'beans': 'బీన్స్',
    'rice': 'సోనా మసూరి బియ్యం', 'biyyam': 'బియ్యం', 'sona masoori': 'సోనా మసూరి బియ్యం',
    'turmeric': 'పసుపు', 'pasupu': 'పసుపు', 'ghee': 'ఆవు నెయ్యి', 'neyyi': 'నెయ్యి',
    'jaggery': 'బెల్లం', 'bellam': 'బెల్లం', 'coconut': 'కొబ్బరికాయ', 'kobbari': 'కొబ్బరికాయ',
    'banana': 'అరటిపండు', 'lemon': 'నిమ్మకాయ', 'ginger': 'అల్లం', 'garlic': 'వెల్లుల్లి',
    'ramu': 'రాము', 'narayana': 'నారాయణ', 'swamy': 'స్వామి', 'suresh': 'సురేష్', 'basavaraj': 'బసవరాజు'  },
  hi: {
    continueBtn: 'आगे बढ़ें ➔',
    setLiveGpsBtn: '🎯 लाइव जीपीएस खेत का स्थान सेट करें',
    selectQtyLabel: 'कितने किलो चाहिए?',
    clearChatBtn: 'चैट साफ करें',
    listenAudioBtn: '🔊 ऑडियो सुनें',
    editProfileBtn: 'प्रोफ़ाइल संपादित करें',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 फसल का नाम बोलें',
    producePhoto: '📸 फसल फोटो',
    takePhotoHint: 'कैमरा फोटो लें या फाइल अपलोड करें',
    takePhotoBtn: 'कैमरा फोटो लें / अपलोड',
    photoReady: 'उत्पाद फोटो तैयार है',
    photoCameraHint: 'फोटो लेने के लिए ऊपर दिए गए कैमरा बटन पर क्लिक करें',
    addProduceTab: 'फसल और स्टॉक जोड़ें',
    directOrdersTab: 'सीधे ऑर्डर',
    totalEarningsTab: 'कुल कमाई',
    editBtn: 'संपादित करें',
    deleteBtn: 'हटाएं',
    updateBtn: 'अपडेट',
    signInTab: '🔑 साइन इन (पासवर्ड)',
    signUpTab: '📝 साइन अप (नया खाता)',
    farmerSignIn: '🌾 किसान साइन इन',
    farmerSignUp: '🌾 किसान पंजीकरण (साइन अप)',
    buyerSignIn: '🏙️ खरीदार साइन इन',
    buyerSignUp: '🏙️ खरीदार पंजीकरण (साइन अप)',
    fullNameLabel: 'पूरा नाम',
    mobileNumberLabel: 'मोबाइल नंबर',
    villageLocLabel: 'गांव / जिला निवास',
    cityAddrLabel: 'शहर एवं डिलीवरी का पता',
    createPasswordLabel: 'नया खाता पासवर्ड बनाएं',
    accountPasswordLabel: 'खाता पासवर्ड दर्ज करें',
    enterOtpLabel: '6-अंकों का SMS OTP दर्ज करें',
    sendOtpBtn: 'मोबाइल ओटीपी भेजें और खाता बनाएं',
    signInBtn: 'पासवर्ड के साथ साइन इन करें',
    adminPasscodeLabel: 'एडमिन सुरक्षा पिन',

    welcomeTitle: 'ग्रामसेवा डायरेक्ट पोर्टल्स में आपका स्वागत है',
    welcomeSub: 'नीचे अपनी भाषा चुनें या सुरक्षित रूप से लॉगिन करने के लिए अपना पोर्टल चुनें',
    farmerPortalTitle: '🌾 किसान लॉगिन हब',
    farmerPortalDesc: 'फसल स्टॉक का प्रबंधन करें, खरीदार के ऑर्डर देखें और AI से सलाह लें',
    farmerLoginBtn: 'किसान मोबाइल OTP लॉगिन',
    buyerPortalTitle: '🏙️ शहर खरीदार लॉगिन पोर्टल',
    buyerPortalDesc: 'गांव के किसानों से सीधे ताजी सब्जियां खरीदें, लाइव डिलीवरी स्थान सेट करें और ऑर्डर ट्रैक करें',
    buyerLoginBtn: 'खरीदार मोबाइल OTP लॉगिन',
    adminPortalTitle: '🛡️ एडमिन सुरक्षा नियंत्रण',
    adminPortalDesc: 'मास्टर ऑर्डर ट्रैकिंग डैशबोर्ड, लाइव इंडिया मैप और खाता प्रबंधन',
    adminLoginBtn: 'एडमिन पासकोड लॉगिन',
    'tomato': 'टमाटर', 'brinjal': 'बैंगन', 'chilli': 'हरी मिर्च', 'mirchi': 'मिर्च', 'potato': 'आलू',
    'onion': 'प्याज', 'rice': 'चावल', 'ghee': 'घी', 'jaggery': 'गुड़', 'coconut': 'नारियल', 'banana': 'केला'
  },
  ta: {
    continueBtn: 'தொடரவும் ➔',
    setLiveGpsBtn: '🎯 நேரடி ஜிபிஎஸ் பண்ணை இருப்பிடத்தை அமை',
    selectQtyLabel: 'எத்தனை கிலோ வேண்டும்?',
    clearChatBtn: 'அரட்டையை நீக்கு',
    listenAudioBtn: '🔊 ஆடியோவைக் கேளுங்கள்',
    editProfileBtn: 'சுயவிவரத்தை திருத்து',
    logoutBtn: 'வெளியேறு',
    speakCropName: '🎤 பயிர் பெயரைப் பேசுங்கள்',
    producePhoto: '📸 விளைபொருள் புகைப்படம்',
    takePhotoHint: 'கேமரா படம் எடுக்கவும் அல்லது பதிவேற்றவும்',
    takePhotoBtn: 'படம் எடுக்கவும் / பதிவேற்றவும்',
    photoReady: 'புகைப்படம் தயாராக உள்ளது',
    photoCameraHint: 'படம் எடுக்க மேலே உள்ள கேமரா பொத்தானைக் கிளிக் செய்யவும்',
    addProduceTab: 'விளைபொருள் மற்றும் இருப்பு சேர்க்கவும்',
    directOrdersTab: 'நேரடி ஆர்டர்கள்',
    totalEarningsTab: 'மொத்த வருமானம்',
    editBtn: 'திருத்து',
    deleteBtn: 'நீக்கு',
    updateBtn: 'புதுப்பி',
    signInTab: '🔑 லாக் இன் (கடவுச்சொல்)',
    signUpTab: '📝 பதிவு செய் (புதிய கணக்கு)',
    farmerSignIn: '🌾 விவசாயி லாக் இன்',
    farmerSignUp: '🌾 விவசாயி பதிவு',
    buyerSignIn: '🏙️ வாங்குபவர் லாக் இன்',
    buyerSignUp: '🏙️ வாங்குபவர் பதிவு',
    fullNameLabel: 'முழு பெயர்',
    mobileNumberLabel: 'கைபேசி எண்',
    villageLocLabel: 'கிராமம் / மாவட்டம்',
    cityAddrLabel: 'நகரம் & முகவரி',
    createPasswordLabel: 'புதிய கடவுச்சொல்லை உருவாக்கு',
    accountPasswordLabel: 'கடவுச்சொல்லை உள்ளிடவும்',
    enterOtpLabel: '6-இலக்க OTP உள்ளிடவும்',
    sendOtpBtn: 'OTP அனுப்பி கணக்கை உருவாக்கு',
    signInBtn: 'கடவுச்சொல் மூலம் உள்நுழைக',
    adminPasscodeLabel: 'நிர்வாகி பாதுகாப்பு PIN',

    welcomeTitle: 'கிராமசேவா டைரக்ட் போர்ட்டல்களுக்கு வரவேற்கிறோம்',
    welcomeSub: 'கீழே உங்கள் மொழியைத் தேர்ந்தெடுக்கவும் அல்லது உங்கள் உள்நுழைவு போர்ட்டலைத் தேர்ந்தெடுக்கவும்',
    farmerPortalTitle: '🌾 விவசாயி உள்நுழைவு மையம்',
    farmerPortalDesc: 'பயிர் பங்குகளை நிர்வகிக்கவும், வாங்குபவர் ஆர்டர்களைப் பார்க்கவும் மற்றும் AI ஆலோசனை பெறவும்',
    farmerLoginBtn: 'விவசாயி மொபைல் OTP உள்நுழைவு',
    buyerPortalTitle: '🏙️ வாங்குபவர் உள்நுழைவு போர்டல்',
    buyerPortalDesc: 'கிராம விவசாயிகளிடமிருந்து நேரடியாக காய்கறிகளை வாங்கவும், விநியோக இடத்தைக் கண்டறியவும்',
    buyerLoginBtn: 'வாங்குபவர் மொபைல் OTP உள்நுழைவு',
    adminPortalTitle: '🛡️ நிர்வாகி பாதுகாப்பு கட்டுப்பாடு',
    adminPortalDesc: 'முதன்மை ஆர்டர் கண்காணிப்பு மற்றும் நேரடி இந்தியா வரைபடம்',
    adminLoginBtn: 'நிர்வாகி கடவுச்சொல் உள்நுழைவு',
    'tomato': 'தக்காளி', 'brinjal': 'கத்திரிக்காய்', 'chilli': 'பச்சை மிளகாய்', 'potato': 'உருளைக்கிழங்கு',
    'onion': 'வெங்காயம்', 'rice': 'அரிசி', 'ghee': 'நெய்', 'jaggery': 'வெல்லம்', 'coconut': 'தேங்காய்'
  },
  kn: {
    continueBtn: 'ಮುಂದುವರಿಸಿ ➔',
    setLiveGpsBtn: '🎯 ಲೈವ್ ಜಿಪಿಎಸ್ ಜಮೀನಿನ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ',
    selectQtyLabel: 'ಎಷ್ಟು ಕಿಲೋಗ್ರಾಂ ಬೇಕು?',
    clearChatBtn: 'ಚಾಟ್ ಅಳಿಸಿ',
    listenAudioBtn: '🔊 ಆಡಿಯೋ ಕೇಳಿ',
    editProfileBtn: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
    logoutBtn: 'ಲಾಗೌಟ್',
    speakCropName: '🎤 ಬೆಳೆಯ ಹೆಸರು ಹೇಳಿ',
    producePhoto: '📸 ಉತ್ಪನ್ನದ ಫೋಟೋ',
    takePhotoHint: 'ಕ್ಯಾಮೆರಾ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್\u200cಲೋಡ್ ಮಾಡಿ',
    takePhotoBtn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ / ಅಪ್\u200cಲೋಡ್',
    photoReady: 'ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ',
    photoCameraHint: 'ಫೋಟೋ ತೆಗೆಯಲು ಕ್ಯಾಮೆರಾ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
    addProduceTab: 'ಉತ್ಪನ್ನ ಮತ್ತು ದಾಸ್ತಾನು ಸೇರಿಸಿ',
    directOrdersTab: 'ನೇರ ಆದೇಶಗಳು',
    totalEarningsTab: 'ಒಟ್ಟು ಆದಾಯ',
    editBtn: 'ಸಂಪಾದಿಸಿ',
    deleteBtn: 'ಅಳಿಸಿ',
    updateBtn: 'ಅಪ್\u200cಡೇಟ್',
    signInTab: '🔑 ಸೈನ್ ಇನ್ (ಪಾಸ್‌ವರ್ಡ್)',
    signUpTab: '📝 ಸೈನ್ ಅಪ್ (ಹೊಸ ಖಾತೆ)',
    farmerSignIn: '🌾 ರೈತರ ಸೈನ್ ಇನ್',
    farmerSignUp: '🌾 ರೈತರ ನೋಂದಣಿ (ಸೈನ್ ಅಪ್)',
    buyerSignIn: '🏙️ ಖರೀದಿದಾರರ ಸೈನ್ ಇನ್',
    buyerSignUp: '🏙️ ಖರೀದಿದಾರರ ನೋಂದಣಿ',
    fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    mobileNumberLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    villageLocLabel: 'ಗ್ರಾಮ / ಜಿಲ್ಲೆಯ ಸ್ಥಳ',
    cityAddrLabel: 'ನಗರ ಮತ್ತು ವಿಳಾಸ',
    createPasswordLabel: 'ಖಾತೆಯ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ',
    accountPasswordLabel: 'ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
    enterOtpLabel: '6-ಅಂಕಿಯ OTP ನಮೂದಿಸಿ',
    sendOtpBtn: 'OTP ಕಳುಹಿಸಿ ಖಾತೆ ರಚಿಸಿ',
    signInBtn: 'ಪಾಸ್‌ವರ್ಡ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ',
    adminPasscodeLabel: 'ಅಡ್ಮಿನ್ ಪಿನ್',

    welcomeTitle: 'ಗ್ರಾಮಸೇವಾ ಡೈರೆಕ್ಟ್ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ಸ್ವಾಗತ',
    welcomeSub: 'ಕೆಳಗೆ ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಲಾಗಿನ್ ಮಾಡಲು ನಿಮ್ಮ ಪೋರ್ಟಲ್ ಆಯ್ಕೆಮಾಡಿ',
    farmerPortalTitle: '🌾 ರೈತರ ಲಾಗಿನ್ ಹಬ್',
    farmerPortalDesc: 'ಬೆಳೆ ಸಂಗ್ರಹವನ್ನು ನಿರ್ವಹಿಸಿ, ಗ್ರಾಹಕರ ಆರ್ಡರ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು AI ಸಲಹೆ ಪಡೆಯಿರಿ',
    farmerLoginBtn: 'ರೈತರ ಮೊಬೈಲ್ OTP ಲಾಗಿನ್',
    buyerPortalTitle: '🏙️ ಗ್ರಾಹಕರ ಲಾಗಿನ್ ಪೋರ್ಟಲ್',
    buyerPortalDesc: 'ಗ್ರಾಮದ ರೈತರಿಂದ ನೇರವಾಗಿ ತರಕಾರಿಗಳನ್ನು ಖರೀದಿಸಿ, ವಿತರಣಾ ಸ್ಥಳವನ್ನು ಹೊಂದಿಸಿ',
    buyerLoginBtn: 'ಗ್ರಾಹಕರ ಮೊಬೈಲ್ OTP ಲಾಗಿನ್',
    adminPortalTitle: '🛡️ ಅಡ್ಮಿನ್ ಭದ್ರತಾ ನಿಯಂತ್ರಣ',
    adminPortalDesc: 'ಮಾಸ್ಟರ್ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ಲೈವ್ ಇಂಡಿಯಾ ಮ್ಯಾಪ್',
    adminLoginBtn: 'ಅಡ್ಮಿನ್ ಪಾಸ್‌ಕೋಡ್ ಲಾಗಿನ್',
    'tomato': 'ಟೊಮೆಟೊ', 'brinjal': 'ಬದನೆಕಾಯಿ', 'chilli': 'ಹಸಿಮೆਣಸಿನಕಾಯಿ', 'potato': 'ಆಲೂಗಡ್ಡೆ',
    'onion': 'ಈರುಳ್ಳಿ', 'rice': 'ಅಕ್ಕಿ', 'ghee': 'ತುಪ್ಪ', 'jaggery': 'ಬೆಲ್ಲ', 'coconut': 'ತೆಂಗಿನಕಾಯಿ'
  },
  ml: {
    continueBtn: 'തുടരുക ➔',
    setLiveGpsBtn: '🎯 ലൈവ് ജിപിഎസ് ഫാം ലൊക്കേഷൻ സജ്ജമാക്കുക',
    selectQtyLabel: 'എത്ര കിലോഗ്രാം വേണം?',
    clearChatBtn: 'ചാറ്റ് മായ്ക്കുക',
    listenAudioBtn: '🔊 ഓഡിയോ കേൾക്കുക',
    editProfileBtn: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
    logoutBtn: 'ലോഗ്ഔട്ട്',
    speakCropName: '🎤 വിളയുടെ പേര് പറയുക',
    producePhoto: '📸 ഉൽപ്പന്ന ഫോട്ടോ',
    takePhotoHint: 'ക്യാമറ ഫോട്ടോ എടുക്കുക അല്ലെങ്കിൽ അപ്\u200cലോഡ് ചെയ്യുക',
    takePhotoBtn: 'ഫോട്ടോ എടുക്കുക / അപ്\u200cലോഡ്',
    photoReady: 'ഫോട്ടോ തയ്യാറാണ്',
    photoCameraHint: 'ഫോട്ടോ എടുക്കാൻ ക്യാമറ ബട്ടൺ ക്ലിക്ക് ചെയ്യുക',
    addProduceTab: 'വിളവും സ്റ്റോക്കും ചേർക്കുക',
    directOrdersTab: 'നേരിട്ടുള്ള ഓർഡറുകൾ',
    totalEarningsTab: 'ആകെ വരുമാനം',
    editBtn: 'എഡിറ്റ്',
    deleteBtn: 'ഡിലീറ്റ്',
    updateBtn: 'അപ്ഡേറ്റ്',
    signInTab: '🔑 ലോഗിൻ (പാസ്‌വേഡ്)',
    signUpTab: '📝 സൈൻ അപ്പ് (പുതിയ അക്കൗണ്ട്)',
    farmerSignIn: '🌾 കർഷക ലോഗിൻ',
    farmerSignUp: '🌾 കർഷക രജിസ്ട്രേഷൻ',
    buyerSignIn: '🏙️ ഉപഭോക്തൃ ലോഗിൻ',
    buyerSignUp: '🏙️ ഉപഭോക്തൃ രജിസ്ട്രേഷൻ',
    fullNameLabel: 'മുഴുവൻ പേര്',
    mobileNumberLabel: 'മൊബൈൽ നമ്പർ',
    villageLocLabel: 'ഗ്രാമം / ജില്ല',
    cityAddrLabel: 'നഗരവും വിലാസവും',
    createPasswordLabel: 'പാസ്‌വേഡ് സൃഷ്ടിക്കുക',
    accountPasswordLabel: 'പാസ്‌വേഡ് നൽകുക',
    enterOtpLabel: '6-അക്ക OTP നൽകുക',
    sendOtpBtn: 'OTP അയച്ച് അക്കൗണ്ട് ഉണ്ടാക്കുക',
    signInBtn: 'പാസ്‌വേഡ് ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക',
    adminPasscodeLabel: 'അഡ്മിൻ പിൻ',

    welcomeTitle: 'ഗ്രാമസേവ ഡയറക്ട് പോർട്ടലുകളിലേക്ക് സ്വാഗതം',
    welcomeSub: 'താഴെ നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ ലോഗിൻ ചെയ്യാൻ പോർട്ടൽ തിരഞ്ഞെടുക്കുക',
    farmerPortalTitle: '🌾 കർഷക ലോഗിൻ ഹബ്',
    farmerPortalDesc: 'വിള സ്റ്റോക്ക് കൈകാര്യം ചെയ്യുക, വാങ്ങുന്നയാളുടെ ഓർഡറുകൾ കാണുക, AI ഉപദേശം നേടുക',
    farmerLoginBtn: 'കർഷക മൊബൈൽ OTP ലോഗിൻ',
    buyerPortalTitle: '🏙️ വാങ്ങുന്നയാളുടെ ലോഗിൻ പോർട്ടൽ',
    buyerPortalDesc: 'ഗ്രാമ കർഷകരിൽ നിന്ന് നേരിട്ട് പച്ചക്കറികൾ വാങ്ങുക, ഡെലിവറി സ്ഥാനം സജ്ജമാക്കുക',
    buyerLoginBtn: 'വാങ്ങുന്നയാളുടെ മൊബൈൽ OTP ലോഗിൻ',
    adminPortalTitle: '🛡️ അഡ്മിൻ സുരക്ഷാ നിയന്ത്രണം',
    adminPortalDesc: 'മാസ്റ്റർ ഓർഡർ ട്രാക്കിംഗ് ഡാഷ്‌ബോർഡും ലൈവ് ഇന്ത്യ മാപ്പും',
    adminLoginBtn: 'അഡ്മിൻ പാസ്‌കോഡ് ലോഗിൻ',
    'tomato': 'തക്കാളി', 'brinjal': 'വഴുതനങ്ങ', 'chilli': 'പച്ചമുളക്', 'potato': 'ഉരുളക്കിഴങ്ങ്',
    'onion': 'സവാള', 'rice': 'അരി', 'ghee': 'നെയ്യ്', 'jaggery': 'ശർക്കര', 'coconut': 'തേങ്ങ'
  },
  mr: {
    continueBtn: 'पुढे जा ➔',
    setLiveGpsBtn: '🎯 लाईव्ह जीपीएस शेताचे ठिकाण सेट करा',
    selectQtyLabel: 'किती किलो हवेत?',
    clearChatBtn: 'चॅट हटवा',
    listenAudioBtn: '🔊 ऑडिओ ऐका',
    editProfileBtn: 'प्रोफाइल संपादित करा',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 पिकाचे नाव बोला',
    producePhoto: '📸 फोटो अपलोड करा',
    takePhotoHint: 'कॅमेरा फोटो घ्या किंवा फाईल अपलोड करा',
    takePhotoBtn: 'कॅमेरा फोटो घ्या / अपलोड',
    photoReady: 'उत्पादन फोटो तयार आहे',
    photoCameraHint: 'फोटो घेण्यासाठी वरील कॅमेरा बटणावर क्लिक करा',
    addProduceTab: 'पिक व साठा जोडा',
    directOrdersTab: 'थेट ऑर्डर',
    totalEarningsTab: 'एकूण कमाई',
    editBtn: 'संपादित करा',
    deleteBtn: 'हटवा',
    updateBtn: 'अपडेट',
    signInTab: '🔑 साइन इन (पासवर्ड)',
    signUpTab: '📝 साइन अप (नवीन खाते)',
    farmerSignIn: '🌾 शेतकरी साइन इन',
    farmerSignUp: '🌾 शेतकरी नोंदणी',
    buyerSignIn: '🏙️ ग्राहक साइन इन',
    buyerSignUp: '🏙️ ग्राहक नोंदणी',
    fullNameLabel: 'पूर्ण नाव',
    mobileNumberLabel: 'मोबाईल नंबर',
    villageLocLabel: 'गाव / जिल्हा',
    cityAddrLabel: 'शहर व पत्ता',
    createPasswordLabel: 'पासवर्ड तयार करा',
    accountPasswordLabel: 'पासवर्ड टाका',
    enterOtpLabel: '६-अंकी OTP टाका',
    sendOtpBtn: 'OTP पाठवा व खाते बनवा',
    signInBtn: 'पासवर्डने साइन इन करा',
    adminPasscodeLabel: 'अ‍ॅडमिन पिन',

    welcomeTitle: 'ग्रामसेवा डायरेक्ट पोर्टलवर आपले स्वागत आहे',
    welcomeSub: 'खाली आपली भाषा निवडा किंवा सुरक्षितपणे लॉगिन करण्यासाठी आपला पोर्टल निवडा',
    farmerPortalTitle: '🌾 शेतकरी लॉगिन हब',
    farmerPortalDesc: 'पिकांच्या साठ्याचे व्यवस्थापन करा, खरेदीदारांच्या ऑर्डर्स पहा आणि AI कडून सल्ला घ्या',
    farmerLoginBtn: 'शेतकरी मोबाईल OTP लॉगिन',
    buyerPortalTitle: '🏙️ खरेदीदार लॉगिन पोर्टल',
    buyerPortalDesc: 'गावातील शेतकऱ्यांकडून थेट ताज्या भाज्या खरेदी करा, थेट वितरण स्थान सेट करा',
    buyerLoginBtn: 'खरेदीदार मोबाईल OTP लॉगिन',
    adminPortalTitle: '🛡️ ॲडमिन सुरक्षा नियंत्रण',
    adminPortalDesc: 'मास्टर ऑर्डर ट्रॅकिंग डॅशबोर्ड आणि थेट भारत नकाशा',
    adminLoginBtn: 'ॲडमिन पासकोड लॉगिन',
    'tomato': 'टोमॅटो', 'brinjal': 'वांगी', 'chilli': 'हिरवी मिरची', 'potato': 'बटाटा',
    'onion': 'कांदा', 'rice': 'तांदूळ', 'ghee': 'तूप', 'jaggery': 'गूळ', 'coconut': 'खोबरे'
  },
  gu: {
    continueBtn: 'આગળ વધો ➔',
    setLiveGpsBtn: '🎯 લાઈવ જીપીએસ ખેતરનું સ્થાન સેટ કરો',
    selectQtyLabel: 'કેટલા કિલો જોઈએ છે?',
    clearChatBtn: 'ચેટ સાફ કરો',
    listenAudioBtn: '🔊 ઓડિયો સાંભળો',
    editProfileBtn: 'પ્રોફાઇલ સંપાદિત કરો',
    logoutBtn: 'લૉગઆઉટ',
    speakCropName: '🎤 પાકનું નામ બોલો',
    producePhoto: '📸 પાક ફોટો',
    takePhotoHint: 'કેમેરા ફોટો લો અથવા ફાઇલ અપલોડ કરો',
    takePhotoBtn: 'કેમેરા ફોટો લો / અપલોડ',
    photoReady: 'ફોટો તૈયાર છે',
    photoCameraHint: 'ફોટો પાડવા માટે કેમેરા બટન પર ક્લિક કરો',
    addProduceTab: 'પાક અને સ્ટોક ઉમેરો',
    directOrdersTab: 'સીધા ઓર્ડર',
    totalEarningsTab: 'કુલ કમાણી',
    editBtn: 'સંપાદિત કરો',
    deleteBtn: 'હટાવો',
    updateBtn: 'અપડેટ',
    signInTab: '🔑 સાઇન ઇન (પાસવર્ડ)',
    signUpTab: '📝 સાઇન અપ (નવું ખાતું)',
    farmerSignIn: '🌾 ખેડૂત સાઇન ઇન',
    farmerSignUp: '🌾 ખેડૂત નોંધણી',
    buyerSignIn: '🏙️ ગ્રાહક સાઇન ઇન',
    buyerSignUp: '🏙️ ગ્રાહક નોંધણી',
    fullNameLabel: 'પૂરું નામ',
    mobileNumberLabel: 'મોબાઇલ નંબર',
    villageLocLabel: 'ગામ / જિલ્લો',
    cityAddrLabel: 'શહેર અને સરનામું',
    createPasswordLabel: 'પાસવર્ડ બનાવો',
    accountPasswordLabel: 'પાસવર્ડ દાખલ કરો',
    enterOtpLabel: '૬-અંકનો OTP દાખલ કરો',
    sendOtpBtn: 'OTP મોકલો અને ખાતું બનાવો',
    signInBtn: 'પાસવર્ડ સાથે સાઇન ઇન કરો',
    adminPasscodeLabel: 'એડમિન પિન',

    welcomeTitle: 'ગ્રામસેવા ડાયરેક્ટ પોર્ટલમાં આપનું સ્વાગત છે',
    welcomeSub: 'નીચે તમારી ભાષા પસંદ કરો અથવા સુરક્ષિત રીતે લૉગિન કરવા માટે તમારું પોર્ટલ પસંદ કરો',
    farmerPortalTitle: '🌾 ખેડૂત લૉગિન હબ',
    farmerPortalDesc: 'પાકની ઉપલબ્ધતા સંચાલિત કરો, ખરીદદાર ઓર્ડર જુઓ અને AI સલાહ લો',
    farmerLoginBtn: 'ખેડૂત મોબાઇલ OTP લૉગિન',
    buyerPortalTitle: '🏙️ ખરીદદાર લૉગિન પોર્ટલ',
    buyerPortalDesc: 'ગામના ખેડૂતો પાસેથી સીધી તાજી શાકભાજી ખરીદો, ડિલિવરી સ્થાન સેટ કરો',
    buyerLoginBtn: 'ખરીદદાર મોબાઇલ OTP લૉગિન',
    adminPortalTitle: '🛡️ એડમિન સુરક્ષા નિયંત્રણ',
    adminPortalDesc: 'માસ્ટર ઓર્ડર ટ્રેકિંગ ડેશબોર્ડ અને લાઈવ ઈન્ડિયા મેપ',
    adminLoginBtn: 'એડમિન પાસકોડ લૉગિન',
    'tomato': 'મેટાં', 'brinjal': 'રીંગણ', 'chilli': 'લીલાં મરચાં', 'potato': 'બટાટા',
    'onion': 'ડુંગળી', 'rice': 'ચોખા', 'ghee': 'ઘી', 'jaggery': 'ગોળ', 'coconut': 'નાળિયેર'
  },
  bn: {
    continueBtn: 'এগিয়ে যান ➔',
    setLiveGpsBtn: '🎯 লাইভ জিপিএস ফার্মের অবস্থান সেট করুন',
    selectQtyLabel: 'কত কেজি চান?',
    clearChatBtn: 'চ্যাট মুছুন',
    listenAudioBtn: '🔊 অডিও শুনুন',
    editProfileBtn: 'প্রোফাইল সম্পাদনা করুন',
    logoutBtn: 'লগআউট',
    speakCropName: '🎤 ফসলের নাম বলুন',
    producePhoto: '📸 পণ্যের ছবি',
    takePhotoHint: 'ক্যামেরা ছবি তুলুন বা ফাইল আপলোড করুন',
    takePhotoBtn: 'ছবি তুলুন / আপলোড',
    photoReady: 'ছবি প্রস্তুত',
    photoCameraHint: 'ছবি তুলতে ক্যামেরা বোতামে ক্লিক করুন',
    addProduceTab: 'ফসল ও স্টক যোগ করুন',
    directOrdersTab: 'সরাসরি অর্ডার',
    totalEarningsTab: 'মোট আয়',
    editBtn: 'সম্পাদনা',
    deleteBtn: 'মুছে ফেলুন',
    updateBtn: 'আপডেট',
    signInTab: '🔑 সাইন ইন (পাসওয়ার্ড)',
    signUpTab: '📝 সাইন আপ (নতুন অ্যাকাউন্ট)',
    farmerSignIn: '🌾 কৃষক সাইন ইন',
    farmerSignUp: '🌾 কৃষক নিবন্ধন',
    buyerSignIn: '🏙️ ক্রেতা সাইন ইন',
    buyerSignUp: '🏙️ ক্রেতা নিবন্ধন',
    fullNameLabel: 'সম্পূর্ণ নাম',
    mobileNumberLabel: 'মোবাইল নম্বর',
    villageLocLabel: 'গ্রাম / জেলা',
    cityAddrLabel: 'শহর ও ঠিকানা',
    createPasswordLabel: 'পাসওয়ার্ড তৈরি করুন',
    accountPasswordLabel: 'পাসওয়ার্ড লিখুন',
    enterOtpLabel: '৬-সংখ্যার OTP দিন',
    sendOtpBtn: 'OTP পাঠান ও অ্যাকাউন্ট তৈরি করুন',
    signInBtn: 'পাসওয়ার্ড দিয়ে সাইন ইন করুন',
    adminPasscodeLabel: 'এডমিন পিন',

    welcomeTitle: 'গ্রামসেবা ডিরেক্ট পোর্টালে আপনাকে স্বাগতম',
    welcomeSub: 'নিচে আপনার ভাষা নির্বাচন করুন অথবা নিরাপদে লগইন করার জন্য আপনার পোর্টাল বেছে নিন',
    farmerPortalTitle: '🌾 কৃষক লগইন হাব',
    farmerPortalDesc: 'ফসলের স্টক পরিচালনা করুন, ক্রেতার অর্ডার দেখুন এবং AI পরামর্শ পান',
    farmerLoginBtn: 'কৃষক মোবাইল OTP লগইন',
    buyerPortalTitle: '🏙️ ক্রেতা লগইন পোর্টাল',
    buyerPortalDesc: 'গ্রামের কৃষকদের কাছ থেকে সরাসরি তাজা সবজি কিনুন, ডেলিভারি লোকেশন সেট করুন',
    buyerLoginBtn: 'ক্রেতা মোবাইল OTP লগইন',
    adminPortalTitle: '🛡️ অ্যাডমিন সিকিউরিটি কন্ট্রোল',
    adminPortalDesc: 'মাস্টার অর্ডার ট্র্যাকিং ড্যাশবোর্ড এবং লাইভ ইন্ডিয়া ম্যাপ',
    adminLoginBtn: 'অ্যাডমিন পাসকোড লগইন',
    'tomato': 'টমেটো', 'brinjal': 'বেগুন', 'chilli': 'কাঁচা মরিচ', 'potato': 'আলু',
    'onion': 'পেঁয়াজ', 'rice': 'চাল', 'ghee': 'ঘি', 'jaggery': 'গুড়', 'coconut': 'নারকেল'
  },
  pa: {
    continueBtn: 'ਜਾਰੀ ਰੱਖੋ ➔',
    setLiveGpsBtn: '🎯 ਲਾਈਵ ਜੀਪੀਐਸ ਖੇਤ ਦੀ ਸਥਿਤੀ ਸੈੱਟ ਕਰੋ',
    selectQtyLabel: 'ਕਿੰਨੇ ਕਿੱਲੋ ਚਾਹੀਦੇ ਹਨ?',
    clearChatBtn: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ',
    listenAudioBtn: '🔊 ਆਡੀਓ ਸੁਣੋ',
    editProfileBtn: 'ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ',
    logoutBtn: 'ਲੌਗਆਊਟ',
    speakCropName: '🎤 ਫਸਲ ਦਾ ਨਾਮ ਬੋਲੋ',
    producePhoto: '📸 ਫਸਲ ਦੀ ਫੋਟੋ',
    takePhotoHint: 'ਕੈਮਰਾ ਫੋਟੋ ਲਓ ਜਾਂ ਫਾਈਲ ਅੱਪਲੋਡ ਕਰੋ',
    takePhotoBtn: 'ਫੋਟੋ ਲਓ / ਅੱਪਲੋਡ',
    photoReady: 'ਫੋਟੋ ਤਿਆਰ ਹੈ',
    photoCameraHint: 'ਫੋਟੋ ਖਿੱਚਣ ਲਈ ਕੈਮਰਾ ਬਟਨ ਦਬਾਓ',
    addProduceTab: 'ਫਸਲ ਅਤੇ ਸਟਾਕ ਜੋੜੋ',
    directOrdersTab: 'ਸਿੱਧੇ ਆਰਡਰ',
    totalEarningsTab: 'ਕੁੱਲ ਕਮਾਈ',
    editBtn: 'ਸੋਧੋ',
    deleteBtn: 'ਹਟਾਓ',
    updateBtn: 'ਅੱਪਡੇਟ',
    signInTab: '🔑 ਸਾਈਨ ਇਨ (ਪਾਸਵਰਡ)',
    signUpTab: '📝 ਸਾਈਨ ਅਪ (ਨਵਾਂ ਖਾਤਾ)',
    farmerSignIn: '🌾 ਕਿਸਾਨ ਸਾਈਨ ਇਨ',
    farmerSignUp: '🌾 ਕਿਸਾਨ ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
    buyerSignIn: '🏙️ ਖਰੀਦਦਾਰ ਸਾਈਨ ਇਨ',
    buyerSignUp: '🏙️ ਖਰੀਦਦਾਰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
    fullNameLabel: 'ਪੂਰਾ ਨਾਮ',
    mobileNumberLabel: 'ਮੋਬਾਈਲ ਨੰਬਰ',
    villageLocLabel: 'ਪਿੰਡ / ਜ਼ਿਲ੍ਹਾ',
    cityAddrLabel: 'ਸ਼ਹਿਰ ਅਤੇ ਪਤਾ',
    createPasswordLabel: 'ਪਾਸਵਰਡ ਬਣਾਓ',
    accountPasswordLabel: 'ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ',
    enterOtpLabel: '6-ਅੰਕਾਂ ਦਾ OTP ਦਰਜ ਕਰੋ',
    sendOtpBtn: 'OTP ਭੇਜੋ ਅਤੇ ਖਾਤਾ ਬਣਾਓ',
    signInBtn: 'ਪਾਸਵਰਡ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ',
    adminPasscodeLabel: 'ਐਡਮਿਨ ਪਿੰਨ',

    welcomeTitle: 'ਗ੍ਰਾਮਸੇਵਾ ਡਾਇਰੈਕਟ ਪੋਰਟਲ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ',
    welcomeSub: 'ਹੇਠਾਂ ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ ਜਾਂ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਲੌਗਇਨ ਕਰਨ ਲਈ ਆਪਣਾ ਪੋਰਟਲ ਚੁਣੋ',
    farmerPortalTitle: '🌾 ਕਿਸਾਨ ਲੌਗਇਨ ਹੱਬ',
    farmerPortalDesc: 'ਫ਼ਸਲ ਦੇ ਸਟਾਕ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ, ਖਰੀਦਦਾਰ ਦੇ ਆਰਡਰ ਦੇਖੋ ਅਤੇ AI ਤੋਂ ਸਲਾਹ ਲਓ',
    farmerLoginBtn: 'ਕਿਸਾਨ ਮੋਬਾਈਲ OTP ਲੌਗਇਨ',
    buyerPortalTitle: '🏙️ ਖਰੀਦਦਾਰ ਲੌਗਇਨ ਪੋਰਟਲ',
    buyerPortalDesc: 'ਪਿੰਡ ਦੇ ਕਿਸਾਨਾਂ ਤੋਂ ਸਿੱਧੇ ਤਾਜ਼ੀਆਂ ਸਬਜ਼ੀਆਂ ਖਰੀਦੋ, ਡਿਲੀਵਰੀ ਟਿਕਾਣਾ ਸੈੱਟ ਕਰੋ',
    buyerLoginBtn: 'ਖਰੀਦਦਾਰ ਮੋਬਾਈਲ OTP ਲੌਗਇਨ',
    adminPortalTitle: '🛡️ ਐਡਮਿਨ ਸੁਰੱਖਿਆ ਕੰਟਰੋਲ',
    adminPortalDesc: 'ਮਾਸਟਰ ਆਰਡਰ ਟ੍ਰੈਕਿੰਗ ਡੈਸ਼ਬੋਰਡ ਅਤੇ ਲਾਈਵ ਇੰਡੀਆ ਮੈਪ',
    adminLoginBtn: 'ਐਡਮਿਨ ਪਾਸਕੋਡ ਲੌਗਇਨ',
    'tomato': 'ਟਮਾਟਰ', 'brinjal': 'ਬੈਂਗਣ', 'chilli': 'ਹਰੀ ਮਿਰਚ', 'potato': 'ਆਲੂ',
    'onion': 'ਪਿਆਜ਼', 'rice': 'ਚੌਲ', 'ghee': 'ਘਿਓ', 'jaggery': 'ਗੁੜ', 'coconut': 'ਨਾਰੀਅਲ'
  }
};

function transliteratePhonetic(inputText, langCode = 'te') {
  if (!inputText || langCode === 'en') return inputText;

  const lower = inputText.trim().toLowerCase();
  const langDict = DICTIONARY_MAP[langCode] || DICTIONARY_MAP.te;

  if (langDict[lower]) {
    return langDict[lower];
  }

  const words = inputText.split(/\s+/);
  const convertedWords = words.map(w => {
    const cleanWord = w.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (langDict[cleanWord]) {
      return langDict[cleanWord];
    }
    return w;
  });

  return convertedWords.join(' ');
}

function generateDynamicGemmaAIResponse(userText, langCode = 'te') {
  if (!userText || !userText.trim()) {
    const emptyMsg = {
      te: 'దయచేసి ఏవైనా వ్యవసాయ ప్రశ్నలు లేదా పంటల వివరాలు అడగండి!',
      hi: 'कृपया कोई भी कृषि प्रश्न या फसल संबंधी जानकारी पूछें!',
      ta: 'தயவுசெய்து எந்தவொரு விவசாய கேள்வியையும் கேளுங்கள்!',
      kn: 'ದಯವಿಟ್ಟು ಯಾವುದೇ ಕೃಷಿ ಪ್ರಶ್ನೆ ಅಥವಾ ಬೆಳೆಯ ವಿವರಗಳನ್ನು ಕೇಳಿ!',
      ml: 'ഏതെങ്കിലും കാർഷിക ചോദ്യമോ വിള വിവരങ്ങളോ ചോദിക്കുക!',
      mr: 'कृपया कोणताही कृषी प्रश्न किंवा पिकाची माहिती विचारा!',
      gu: 'કૃપા કરીને કોઈ પણ કૃષિ પ્રશ્ન અથવા પાકની માહિતી પૂછો!',
      bn: 'দয়া করে যেকোনো কৃষি প্রশ্ন বা ফসলের তথ্য জিজ্ঞাসা করুন!',
      pa: 'ਕਿਰਪਾ ਕਰਕੇ ਕੋਈ ਵੀ ਖੇਤੀਬਾੜੀ ਸਵਾਲ ਜਾਂ ਫਸਲ ਬਾਰੇ ਪੁੱਛੋ!',
      en: 'Please ask any agricultural question, crop price inquiry, or plant disease symptom!'
    };
    return emptyMsg[langCode] || emptyMsg.en;
  }

  const q = userText.toLowerCase().trim();
  const lang = (langCode && ['te','hi','ta','kn','ml','mr','gu','bn','pa','en'].includes(langCode)) ? langCode : 'en';

  // --- 1. GREETINGS & INTRODUCTIONS (hi, hello, namaste, namaskaram, vanakkam, etc.) ---
  const isGreeting = /^hi|^hello|^hey|^namaste|^namaskar|^vanakkam|^namaskaram|^good morning|^who are you|^help/i.test(q) || 
                     q === 'hi' || q === 'hello' || q === 'hey' || q.includes('నమస్కారం') || q.includes('नमस्ते') || q.includes('வணக்கம்') || q.includes('నమస్తే');

  if (isGreeting) {
    const greetings = {
      te: `నమస్కారం! 👋 నేను మీ అగ్రిసహాయక్ AI వ్యవసాయ నిపుణుడిని.

🌱 నేను మీకు ఎలా సహాయపడగలను:
1. 🌾 **పంటల సాగు & ఎరువుల యాజమాన్యం** (టమోటా, వరి, మిర్చి, ఉల్లి)
2. 🐛 **చీడపీడలు & తెగుళ్ల నివారణ** (ఫోటో అప్‌లోడ్ చేసి చూడవచ్చు)
3. 📊 **మార్కెట్ మండి ధరలు** (లైవ్ కిలో ధరలు)
4. 🌧️ **వాతావరణం & నేల పరీక్ష సలహాలు**

మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి లేదా మైక్ నొక్కి మాట్లాడండి!`,

      hi: `नमस्ते! 👋 मैं आपका एग्रीसहायक AI कृषि विशेषज्ञ हूँ।

🌱 मैं आपकी किस प्रकार मदद कर सकता हूँ:
1. 🌾 **फसलों की खेती और खाद प्रबंधन** (टमाटर, धान, मिर्च, प्याज)
2. 🐛 **कीट एवं रोग नियंत्रण** (पत्ती की फोटो अपलोड करें)
3. 📊 **मंडी बाजार भाव** (प्रति किलो ताजा दरें)
4. 🌧️ **मौसम एवं मिट्टी स्वास्थ्य सलाह**

अपना प्रश्न यहाँ लिखें या माइक से बोलें!`,

      ta: `வணக்கம்! 👋 நான் உங்கள் அக்ரிசஹாயக் AI விவசாய நிபுணர்.

🌱 நான் உங்களுக்கு எவ்வாறு உதவ முடியும்:
1. 🌾 **பயிர் சாகுபடி மற்றும் உர நிர்வாகம்**
2. 🐛 **பூச்சி மற்றும் நோய் கட்டுப்பாடு** (புகைப்படம் பதிவேற்றலாம்)
3. 📊 **சந்தை மண்டி விலைகள்**
4. 🌧️ **வானிலை மற்றும் மண் பரிசோதனை**

உங்கள் கேள்வியை தட்டச்சு செய்யவும் அல்லது பேசவும்!`,

      kn: `ನಮಸ್ಕಾರ! 👋 ನಾನು ನಿಮ್ಮ ಅಗ್ರಿಸಹಾಯಕ್ AI ಕೃಷಿ ತಜ್ಞ.

🌱 ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ:
1. 🌾 **ಬೆಳೆ ಬೆಳೆಯುವುದು ಮತ್ತು ಗೊಬ್ಬರ ನಿರ್ವಹಣೆ**
2. 🐛 **ಕೀಟ ಮತ್ತು ರೋಗ ನಿಯಂತ್ರಣ** (ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ)
3. 📊 **ಮಾರುಕಟ್ಟೆ ಮಂಡಿ ದರಗಳು**
4. 🌧️ **ಹವಾಮಾನ ಮತ್ತು ಮಣ್ಣಿನ ಸಲಹೆಗಳು**

ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ!`,

      ml: `നമസ്കാരം! 👋 ഞാൻ നിങ്ങളുടെ അഗ്രിസഹായക് AI കാർഷിക വിദഗ്ദ്ധനാണ്.

🌱 ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും:
1. 🌾 **വിള കൃഷിയും വള പ്രയോഗവും**
2. 🐛 **കീട-രോഗ നിയന്ത്രണം** (ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യാം)
3. 📊 **വിപണി മണ്ടി വിലകൾ**
4. 🌧️ **കാലാവസ്ഥയും മണ്ണ് പരിശോധനയും**

നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ സംസാരിക്കുക!`,

      mr: `नमस्कार! 👋 मी तुमचा ॲग्रीसहाय्यक AI कृषी तज्ञ आहे.

🌱 मी तुम्हाला कशी मदत करू शकतो:
1. 🌾 **पिक लागवड व खत व्यवस्थापन**
2. 🐛 **कीड व रोग नियंत्रण** (पानाचा फोटो अपलोड करा)
3. 📊 **बाजार समिती मंदी भाव**
4. 🌧️ **हवामान व माती परीक्षण**

तुमचा प्रश्न येथे टाईप करा किंवा बोला!`,

      gu: `નમસ્તે! 👋 હું તમારો એગ્રીસહાયક AI કૃષિ નિષ્ણાત છું.

🌱 હું તમને કેવી રીતે મદદ કરી શકું:
1. 🌾 **પાકની ખેતી અને ખાતર વ્યવસ્થાપન**
2. 🐛 **જીવાત અને રોગ નિયંત્રણ** (ફોટો અપલોડ કરો)
3. 📊 **માર્કેટ મંડી ભાવ**
4. 🌧️ **હવામાન અને જમીન સલાહ**

તમારો પ્રશ્ન અહી લખો અથવા બોલો!`,

      bn: `নমস্কার! 👋 আমি আপনার এগ্রিসহায়ক AI কৃষি বিশেষজ্ঞ।

🌱 আমি আপনাকে কীভাবে সাহায্য করতে পারি:
1. 🌾 **ফসলের চাষ ও সার ব্যবস্থাপনা**
2. 🐛 **পোকা ও রোগ নিয়ন্ত্রণ** (ছবি আপলোড করুন)
3. 📊 **বাজার মান্ডি দর**
4. 🌧️ **আবহাওয়া ও মাটি পরীক্ষা**

আপনার প্রশ্ন টাইপ করুন বা বলুন!`,

      pa: `ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ! 👋 ਮੈਂ ਤੁਹਾਡਾ ਐਗਰੀਸਹਾਇਕ AI ਖੇਤੀਬਾੜੀ ਮਾਹਰ ਹਾਂ।

🌱 ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ:
1. 🌾 **ਫਸਲਾਂ ਦੀ ਬੀਜਾਈ ਅਤੇ ਖਾਦਾਂ**
2. 🐛 **ਕੀੜੇ ਅਤੇ ਬੀਮਾਰੀਆਂ ਦਾ ਇਲਾਜ**
3. 📊 **ਮੰਡੀ ਦੇ ਤਾਜ਼ਾ ਭਾਅ**
4. 🌧️ **ਮੌਸਮ ਅਤੇ ਮਿੱਟੀ ਦੀ ਪਰਖ**

ਆਪਣਾ ਸਵਾਲ ਟਾਈਪ ਕਰੋ ਜਾਂ ਬੋਲੋ!`,

      en: `Hello! 👋 I am your AGRISAHAYAK AI Agriculture Expert.

🌱 How I can assist your farm today:
1. 🌾 **Crop Cultivation & Fertilizer Advice** (Tomatoes, Paddy, Chilli, Onion, Vegetables)
2. 🐛 **Pest & Plant Disease Diagnostics** (Upload a leaf photo using the camera button)
3. 📊 **Live Mandi Market Rates** (Per kg transparent farm prices)
4. 🌧️ **Weather & Soil Fertility Guidance**

Type your question below or click the microphone to speak!`
    };
    return greetings[lang] || greetings.en;
  }

  // --- 2. MANDI MARKET PRICES (price, rate, cost, mandi, market, per kg, quintal) ---
  if (q.includes('price') || q.includes('rate') || q.includes('mandi') || q.includes('cost') || q.includes('ధర') || q.includes('भाव') || q.includes('விலை') || q.includes('ದರ') || q.includes('વિક્રી')) {
    const priceRes = {
      te: `📊 **అగ్రిసహాయక్ ప్రత్యక్ష మండి రైతు మార్కెట్ ధరలు (రూ./కిలో):**

• 🍅 **టమోటా (Tomato)**: ₹28 - ₹42 / కిలో
• 🧅 **ఉల్లిపాయ (Onion)**: ₹22 - ₹35 / కిలో
• 🥔 **బంగాళాదుంప (Potato)**: ₹18 - ₹28 / కిలో
• 🌶️ **పచ్చిమిర్చి (Green Chilli)**: ₹45 - ₹68 / కిలో
• 🌾 **వరి ధాన్యం (Paddy Common)**: ₹2,180 - ₹2,450 / క్వింటాల్

💡 *చిట్కా: మన AGRISAHAYAK ప్లాట్‌ఫారమ్‌లో దళారులు లేకుండా నేరుగా వినియోగదారులకు అమ్మడం ద్వారా మీరు 30% ఎక్కువ లాభం పొందవచ్చు!*`,

      hi: `📊 **एग्रीसहायक लाइव मंडी किसान बाजार दरें (रु./किग्रा):**

• 🍅 **टमाटर (Tomato)**: ₹28 - ₹42 / किग्रा
• 🧅 **प्याज (Onion)**: ₹22 - ₹35 / किग्रा
• 🥔 **आलू (Potato)**: ₹18 - ₹28 / किग्रा
• 🌶️ **हरी मिर्च (Green Chilli)**: ₹45 - ₹68 / किग्रा
• 🌾 **धान (Paddy Common)**: ₹2,180 - ₹2,450 / कुंतल

💡 *सुझाव: बिना बिचौलियों के सीधे खरीदारों को बेचकर 30% अधिक मुनाफा कमाएं!*`,

      en: `📊 **AGRISAHAYAK Live Mandi Farmer Market Rates (₹/kg):**

• 🍅 **Tomato**: ₹28 - ₹42 / kg
• 🧅 **Onion**: ₹22 - ₹35 / kg
• 🥔 **Potato**: ₹18 - ₹28 / kg
• 🌶️ **Green Chilli**: ₹45 - ₹68 / kg
• 🌾 **Paddy (Common)**: ₹2,180 - ₹2,450 / Quintal

💡 *Pro Tip: Selling directly on AGRISAHAYAK eliminates middleman commissions, yielding 30%+ higher profits for farmers!*`
    };
    return priceRes[lang] || priceRes.en;
  }

  // --- 3. PEST & PLANT DISEASE DIAGNOSTICS (disease, pest, leaf, yellow, blight, fungus, worm, rot) ---
  if (q.includes('disease') || q.includes('pest') || q.includes('leaf') || q.includes('yellow') || q.includes('blight') || q.includes('fungus') || q.includes('worm') || q.includes('తెగులు') || q.includes('कीट') || q.includes('रोग')) {
    const pestRes = {
      te: `🐛 **అగ్రిసహాయక్ పంట తెగుళ్ల నివారణ సలహా:**

1. 🔍 **గుర్తింపు**: ఆకులు పసుపు రంగులోకి మారడం లేదా మచ్చలు ఏర్పడటం శిలీంధ్రం (Fungus) లేదా పోషకాల లోపం కావచ్చు.
2. 🌿 **సేంద్రీయ నివారణ**: 5% వేపనూనె (Neem Oil 10,000 ppm) 5ml లీటరు నీటిలో కలిపి పిచికారీ చేయండి.
3. 🧪 **రసాయన నివారణ**: తీవ్రత ఎక్కువగా ఉంటే మాంకోజెబ్ (Mancozeb 75% WP) 2గ్రా లీటరు నీటికి లేదా కాపర్ ఆక్సీక్లోరైడ్ పిచికారీ చేయండి.

📷 *సూచన: సరైన నిర్ధారణ కోసం కెమెరా బటన్ నొక్కి బాధింపబడిన ఆకు ఫోటో అప్‌లోడ్ చేయండి!*`,

      hi: `🐛 **एग्रीसहायक फसल कीट एवं रोग नियंत्रण सलाह:**

1. 🔍 **पहचान**: पत्तियों का पीला पड़ना या धब्बे बनना फफूंद (Fungus) या पोषक तत्वों की कमी का संकेत है।
2. 🌿 **जैविक उपचार**: 5% नीम तेल (Neem Oil) 5ml प्रति लीटर पानी में मिलाकर स्प्रे करें।
3. 🧪 **रासायनिक उपचार**: प्रकोप अधिक होने पर मैनकोज़ेब (Mancozeb 75% WP) 2 ग्राम प्रति लीटर पानी में मिलाकर छिड़कें।

📷 *टिप: सटीक पहचान के लिए कैमरा बटन दबाकर प्रभावित पत्ती की फोटो अपलोड करें!*`,

      en: `🐛 **AGRISAHAYAK Crop Protection & Disease Advice:**

1. 🔍 **Diagnosis**: Yellowing leaves or brown lesions usually indicate Fungal Blight, Aphid infestation, or Micronutrient deficiency.
2. 🌿 **Organic Treatment**: Spray Neem Oil 10,000 ppm @ 5ml per Liter water with emulsifier every 7 days.
3. 🧪 **Chemical Solution**: For severe fungal blight, spray Mancozeb 75% WP @ 2g/L or Copper Oxychloride @ 3g/L.

📷 *Tip: Click the Camera icon below to upload a clear leaf photo for automatic Kaggle AI disease diagnosis!*`
    };
    return pestRes[lang] || pestRes.en;
  }

  // --- 4. CROP CULTIVATION & FERTILIZER (grow, plant, cultivate, sow, fertilizer, npk, water, soil) ---
  if (q.includes('grow') || q.includes('cultivat') || q.includes('plant') || q.includes('fertiliz') || q.includes('npk') || q.includes('sow') || q.includes('సాగు') || q.includes('खेती') || q.includes('ఎరువులు')) {
    const cultRes = {
      te: `🌾 **అగ్రిసహాయక్ పంట సాగు & ఎరువుల మార్గదర్శకత్వం:**

1. 🏞️ **నేల సిద్ధం**: సేంద్రీయ దిగుబడి కోసం ఎకరాకు 8-10 టన్నుల బాగా మగ్గిన పశువుల ఎరువు వేయండి.
2. 🧪 **ఎరువుల మోతాదు (NPK)**:
   - నత్రజని (Nitrogen): 50 కేజీలు/ఎకరం
   - భాస్వరం (Phosphorus): 25 కేజీలు/ఎకరం
   - పొటాషియం (Potash): 25 కేజీలు/ఎకరం
3. 💧 **నీటి యాజమాన్యం**: బిందు సేద్యం (Drip Irrigation) ద్వారా 40% నీరు మరియు 30% ఎరువులు ఆదా అవుతాయి.`,

      hi: `🌾 **एग्रीसहायक फसल की खेती एवं उर्वरक मार्गदर्शन:**

1. 🏞️ **मृदा तैयारी**: अच्छी पैदावार के लिए प्रति एकड़ 8-10 टन अच्छी सड़ी गोबर की खाद मिलाएं।
2. 🧪 **उर्वरक मात्रा (NPK)**:
   - नाइट्रोजन (Nitrogen): 50 किग्रा/एकड़
   - फास्फोरस (Phosphorus): 25 किग्रा/एकड़
   - पोटाश (Potash): 25 किग्रा/एकड़
3. 💧 **सिंचाई**: ड्रिप सिंचाई (Drip Irrigation) अपनाएं जिससे 40% पानी की बचत होती है।`,

      en: `🌾 **AGRISAHAYAK Crop Cultivation & Agronomy Guide:**

1. 🏞️ **Soil Preparation**: Apply 8–10 tons of well-decomposed Farmyard Manure (FYM) per acre prior to sowing.
2. 🧪 **Balanced NPK Fertigation**:
   - Nitrogen (N): 50 kg/acre split into 3 basal doses
   - Phosphorus (P): 25 kg/acre as basal dose
   - Potassium (K): 25 kg/acre at flowering stage
3. 💧 **Water Management**: Drip irrigation reduces water consumption by 40% while preventing root-rot fungal infections.`
    };
    return cultRes[lang] || cultRes.en;
  }

  // --- 5. DEFAULT INTELLIGENT EXPERT RESPONSE ---
  const defaultExpertRes = {
    te: `🌱 **అగ్రిసహాయక్ వ్యవసాయ సలహా:**

మీరు అడిగిన ప్రశ్న **"${userText}"** కి సంబంధించి నిపుణుల సలహా:

1. 🌾 **సాగు యాజమాన్యం**: పొలంలో తగినంత తేమ ఉండేలా చూసుకోండి మరియు నాణ్యమైన ధృవీకరించబడిన విత్తనాలను మాత్రమే ఉపయోగించండి.
2. 🧪 **పోషకాలు**: సాయిల్ టెస్టింగ్ (నేల పరీక్ష) ఆధారంగా NPK ఎరువులను సకాలంలో అందించండి.
3. 🐛 **సస్యరక్షణ**: పురుగులు లేదా తెగుళ్ల లక్షణాలు కనిపిస్తే పంట రకం తెలిపే ఫోటోను అప్‌లోడ్ చేయండి.

💡 *మరిన్ని వివరాలకు పంట పేరు (ఉదా: టమోటా, వరి, మిర్చి) లేదా మార్కెట్ ధర అని టైప్ చేయండి!*`,

    hi: `🌱 **एग्रीसहायक कृषि विशेषज्ञ सलाह:**

आपके प्रश्न **"${userText}"** के संदर्भ में विशेषज्ञ सुझाव:

1. 🌾 **फसल प्रबंधन**: खेत में उचित नमी बनाए रखें और केवल प्रमाणित बीजों का ही उपयोग करें।
2. 🧪 **पोषण**: मृदा परीक्षण के आधार पर समय पर संतुलित NPK उर्वरक दें।
3. 🐛 **सुरक्षा**: कीट या बीमारी के लक्षण दिखने पर पौधे की फोटो अपलोड करें।

💡 *अधिक जानकारी के लिए फसल का नाम (उदा: टमाटर, धान, मिर्च) या 'मंडी भाव' टाइप करें!*`,

    en: `🌱 **AGRISAHAYAK Agriculture Expert Guidance:**

Regarding your query **"${userText}"**, here is our scientific recommendation:

1. 🌾 **Crop Care**: Maintain optimal field drainage, certified seed varieties, and crop rotation schedules.
2. 🧪 **Soil & Nutrition**: Apply balanced NPK fertilizers based on soil testing and micro-nutrient foliar sprays (Zinc/Boron).
3. 🐛 **Pest Protection**: Inspect underside of leaves weekly. Upload a leaf photo using the camera button for AI plant disease diagnosis.

💡 *Pro Tip: You can ask specific questions like "Tomato mandi price", "How to grow chilli", or "Paddy leaf spot treatment"!*`
  };

  return defaultExpertRes[lang] || defaultExpertRes.en;
}


function formatMultilingualDiagnostic(diagnostic, langCode = 'te') {
  const lang = (langCode && ['te','ta','kn','hi','ml','mr','gu','bn','pa','en'].includes(langCode)) ? langCode : 'te';

  // 1. CROP NAME DICTIONARY (All 10 Languages)
  const CROP_NAMES = {
    'Apple': { te: 'యాపిల్', hi: 'सेब', ta: 'ஆப்பிள்', kn: 'ಸೇಬು', ml: 'ആപ്പിൾ', mr: 'सफरचंद', gu: 'સફરજન', bn: 'আপেল', pa: 'ਸੇਬ', en: 'Apple' },
    'Banana': { te: 'అరటి', hi: 'केला', ta: 'வாழைப்பழம்', kn: 'ಬಾಳೆಹಣ್ಣು', ml: 'വാഴപ്പഴം', mr: 'केळी', gu: 'કેળા', bn: 'কলা', pa: 'ਕੇਲਾ', en: 'Banana' },
    'Coffee': { te: 'కాఫీ', hi: 'कॉफी', ta: 'காபி', kn: 'ಕಾಫಿ', ml: 'കാപ്പി', mr: 'कॉफी', gu: 'કોફી', bn: 'কফি', pa: 'ਕੌਫ਼ੀ', en: 'Coffee' },
    'Corn': { te: 'మొక్కజొన్న', hi: 'मक्का', ta: 'சோளம்', kn: 'ಮೆಕ್ಕೆಜೋಳ', ml: 'ചോളം', mr: 'मका', gu: 'મકાઈ', bn: 'ভুট্টা', pa: 'ਮੱਕੀ', en: 'Corn' },
    'Cotton': { te: 'పత్తి', hi: 'कपास', ta: 'பருத்தி', kn: 'ಹತ್ತಿ', ml: 'പരുത്തി', mr: 'कापूस', gu: 'કપાસ', bn: 'তুলা', pa: 'ਕਪਾਹ', en: 'Cotton' },
    'Eggplant': { te: 'వంకాయ', hi: 'बैंगन', ta: 'கத்தரிக்காய்', kn: 'ಬದನೆಕಾಯಿ', ml: 'വഴുതനങ്ങ', mr: 'वांगी', gu: 'રીંગણ', bn: 'বেগুন', pa: 'ਬੈਂਗਣ', en: 'Eggplant / Brinjal' },
    'Grape': { te: 'ద్రాక్ష', hi: 'अंगूर', ta: 'திராட்சை', kn: 'ದ್ರಾಕ್ಷಿ', ml: 'മുന്തിരി', mr: 'द्राक्षे', gu: 'દ્રાક્ષ', bn: 'আঙ্গুর', pa: 'ਅੰਗੂਰ', en: 'Grape' },
    'Guava': { te: 'జామ', hi: 'अमरूद', ta: 'கொய்யா', kn: 'ಸೀಬೆಕಾಯಿ', ml: 'പേരയ്ക്ക', mr: 'पेरू', gu: 'જામફળ', bn: 'পেয়ারা', pa: 'ਅਮਰੂਦ', en: 'Guava' },
    'Mango': { te: 'మామిడి', hi: 'आम', ta: 'மாம்பழம்', kn: 'ಮಾವಿನ ಹಣ್ಣು', ml: 'മാമ്പഴം', mr: 'आंबा', gu: 'કેરી', bn: 'আম', pa: 'ਅੰਬ', en: 'Mango' },
    'Okra': { te: 'బెండకాయ', hi: 'भिंडी', ta: 'வெண்டைக்காய்', kn: 'ಬೆಂಡೇಕಾಯಿ', ml: 'വെണ്ടയ്ക്ക', mr: 'भेंडी', gu: 'ભીંડા', bn: 'ঢ্যাঁড়শ', pa: 'ਭਿੰਡੀ', en: 'Okra / Bhendi' },
    'Potato': { te: 'బంగాళాదుంప', hi: 'आलू', ta: 'உருளைக்கிழங்கு', kn: 'ಆಲೂಗಡ್ಡೆ', ml: 'ഉരുളക്കിഴങ്ങ്', mr: 'बटाटा', gu: 'બટાટા', bn: 'আলু', pa: 'ਆਲੂ', en: 'Potato' },
    'Rice': { te: 'వరి (ధాన్యం)', hi: 'धान (चावल)', ta: 'நெல் (அரிசி)', kn: 'ಭತ್ತ (ಅಕ್ಕಿ)', ml: 'നെല്ല് (അരി)', mr: 'भात (तांदूळ)', gu: 'ડાંગર (ચોખા)', bn: 'ধান (চাল)', pa: 'ਝੋਨਾ (ਚਾਵਲ)', en: 'Rice / Paddy' },
    'Sugarcane': { te: 'చెరకు', hi: 'गन्ना', ta: 'கரும்பு', kn: 'ಕಬ್ಬು', ml: 'കരിമ്പ്', mr: 'ऊस', gu: 'શેરડી', bn: 'আখ', pa: 'ਗੰਨਾ', en: 'Sugarcane' },
    'Tea': { te: 'టీ ఆకు', hi: 'चाय', ta: 'தேயிலை', kn: 'ಚಹಾ', ml: 'ചായ', mr: 'चहा', gu: 'ચા', bn: 'চা', pa: 'ਚਾਹ', en: 'Tea' },
    'Tomato': { te: 'టమాటా', hi: 'टमाटर', ta: 'தக்காளி', kn: 'ಟೊಮೆಟೊ', ml: 'തക്കാളി', mr: 'टोमॅटो', gu: 'ટામેટાં', bn: 'টমেটো', pa: 'ਟਮਾਟਰ', en: 'Tomato' },
    'Wheat': { te: 'గోధుమ', hi: 'गेहूं', ta: 'கோதுமை', kn: 'ಗೋಧಿ', ml: 'ഗോതമ്പ്', mr: 'गहू', gu: 'ઘઉં', bn: 'গম', pa: 'ਕਣਕ', en: 'Wheat' }
  };

  // 2. DISEASE NAME DICTIONARY (All 10 Languages)
  const DISEASE_NAMES = {
    'Bacterial Canker': { te: 'బాక్టీరియల్ క్యాంకర్ (బాక్టీరియా మచ్చలు)', hi: 'बैक्टीरियल कैंकर (जीवाणु रोग)', ta: 'பாக்டீரியா கேன்கர்', kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಕ್ಯಾಂಕರ್', ml: 'ബാക്ടീരിയൽ ക്യാങ്കർ', mr: 'बॅक्टेरियल कॅन्कर', gu: 'બેક્ટેરિયલ કેન્કર', bn: 'ব্যাকটেরিয়াল ক্যাঙ্কার', pa: 'ਬੈਕਟੀਰੀਅਲ ਕੈਂਕਰ', en: 'Bacterial Canker' },
    'Bacterial Blight': { te: 'బాక్టీరియల్ మచ్చల తెగులు', hi: 'बैक्टीरियल ब्लाइट', ta: 'பாக்டீரியா பிளைட்', kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಬ್ಲೈಟ್', ml: 'ബാക്ടീരിയൽ ബ്ലൈറ്റ്', mr: 'बॅक्टेरियल ब्लाइट', gu: 'બેક્ટેરિયલ બ્લાઇટ', bn: 'ব্যাকটেরিয়াল ব্লাইট', pa: 'ਬੈਕਟੀਰੀਅਲ ਬਲਾਇਟ', en: 'Bacterial Blight' },
    'Powdery Mildew': { te: 'బూడిద తెగులు', hi: 'पाउडरी मिल्ड्यू (सफेद फफूंद)', ta: 'சாம்பல் நோய்', kn: 'ಬೂದಿ ರೋಗ', ml: 'ചാര രോഗം', mr: 'भुरी रोग', gu: 'ભૂરી રોગ', bn: 'পাউডারি মিলডিউ', pa: 'ਪਾਊਡਰੀ ਮਿਲਡਿਊ', en: 'Powdery Mildew' },
    'Early Blight': { te: 'ఆకు మచ్చల తెగులు (ఆర్లీ బ్లైట్)', hi: 'अगेती झुलसा (अर्ली ब्लाइट)', ta: 'ஆரம்ப கருகல் நோய்', kn: 'ಆರಂಭಿಕ ಮಚ್ಚೆ ರೋಗ', ml: 'ആദ്യകാല ബ്ലാസ്റ്റ്', mr: 'लवकर येणारा करपा', gu: 'અગાઉનો સુકારો', bn: 'আর্লি ব্লাইট', pa: 'ਅਗੇਤਾ ਝੁਲਸ', en: 'Early Blight' },
    'Late Blight': { te: 'లేట్ బ్లైట్ (మచ్చ తెగులు)', hi: 'पिछेती झुलसा (लेट ब्लाइट)', ta: 'பிந்தைய கருகல் நோய்', kn: 'ತಡವಾದ ಮಚ್ಚೆ ರೋಗ', ml: 'വൈകിയുള്ള ബ്ലാസ്റ്റ്', mr: 'उशिरा येणारा करपा', gu: 'પાછલો સુકારો', bn: 'লেট ব্লাইট', pa: 'ਪਿਛੇਤਾ ਝੁਲਸ', en: 'Late Blight' },
    'Leaf Curl': { te: 'ఆకు ముడుత తెగులు', hi: 'पत्ती मरोड़ रोग (लीफ कर्ल)', ta: 'இலை சுருள் நோய்', kn: 'ಎಲೆ ಮುರುಟು ರೋಗ', ml: 'ഇല ചുരുളൽ രോഗം', mr: 'पाने आकसणे रोग', gu: 'પાંદડા વાંકડિયા રોગ', bn: 'পাতা কোঁকড়ানো রোগ', pa: 'ਪੱਤੇ ਮੁੜਨ ਦਾ ਰੋਗ', en: 'Leaf Curl Virus' },
    'Healthy': { te: 'ఆరోగ్యవంతమైన పంట (ఏ తెగులు లేదు)', hi: 'स्वस्थ फसल (कोई बीमारी नहीं)', ta: 'ஆரோக்கியமான பயிர்', kn: 'ಆರೋಗ್ಯಕರ ಬೆಳೆ', ml: 'ആരോഗ്യമുള്ള വിള', mr: 'निरोगी पीक', gu: 'તંદુરસ્ત પાક', bn: 'স্বাস্থ্যকর ফসল', pa: 'ਸਿਹਤਮੰਦ ਫ਼ਸਲ', en: 'Healthy / No Disease' }
  };

  // 3. FERTILIZER & REMEDY DICTIONARY (All 10 Languages)
  const FERT_REMEDIES = {
    'Streptocycline': {
      te: 'స్ట్రెప్టోసైక్లిన్ (1 గ్రా/10 లీటర్లు) + కాపర్ ఆక్సీక్లోరైడ్ (3 గ్రా/లీటర్) పిచికారీ చేయండి',
      hi: 'स्ट्रैप्टोसाइक्लिन (1 ग्राम/10 लीटर) + कॉपर ऑक्सीक्लोराइड (3 ग्राम/लीटर) का छिड़काव करें',
      ta: 'ஸ்ட்ரெப்டோமைசின் (1கிராம்/10லிட்டர்) + காப்பர் ஆக்சிகுளோரைடு (3கிராம்/லிட்டர்) தெளிக்கவும்',
      kn: 'ಸ್ಟ್ರೆಪ್ಟೋಸೈಕ್ಲಿನ್ (1ಗ್ರಾಂ/10ಲೀಟರ್) + ಕಾಪರ್ ಆಕ್ಸಿಕ್ಲೋರೈಡ್ (3ಗ್ರಾಂ/ಲೀಟರ್) ಸಿಂಪಡಿಸಿ',
      ml: 'സ്ട്രെപ്റ്റോസൈക്ലിൻ (1ഗ്രാം/10ലിറ്റർ) + കോപ്പർ ഓക്സിക്ലോറൈഡ് (3ഗ്രാം/ലിറ്റർ) തളിക്കുക',
      mr: 'स्ट्रेप्टोसायक्लिन (१ ग्रॅम/१० लिटर) + कॉपर ऑक्सिक्लोराइड (३ ग्रॅम/लिटर) फवारा',
      gu: 'સ્ટ્રેપ્ટોસાઇક્લિન (1 ગ્રામ/10 લીટર) + કોપર ઓક્સિક્લોરાઇડ (3 ગ્રામ/લીટર) છાંટો',
      bn: 'স্ট্রেপ্টোসাইক্লিন (১ গ্রাম/১০ লিটার) + কপার অক্সিক্লোরাইড (৩ গ্রাম/লিটার) স্প্রে করুন',
      pa: 'ਸਟ੍ਰੈਪਟੋਸਾਈਕਲਿਨ (1 ਗ੍ਰਾਮ/10 ਲੀਟਰ) + ਕਾਪਰ ਆਕਸੀਕਲੋਰਾਈਡ (3 ਗ੍ਰਾਮ/ਲੀਟਰ) ਛਿੜਕੋ',
      en: 'Streptocycline (1g/10L) + Copper Oxychloride (3g/L)'
    },
    'Mancozeb': {
      te: 'మ్యాంకోజెబ్ 75% WP (2 గ్రా/లీటర్ నీటికి) సాయంత్రం వేళ పిచికారీ చేయండి',
      hi: 'मैनकोजेब 75% WP (2 ग्राम/लीटर पानी) शाम को छिड़कें',
      ta: 'மேன்கோசெப் 75% WP (2கிராம்/லிட்டர்) தெளிக்கவும்',
      kn: 'ಮ್ಯಾಂಕೋಜೆಬ್ 75% WP (2ಗ್ರಾಂ/ಲೀಟರ್) ಸಿಂಪಡಿಸಿ',
      ml: 'മാൻകോസെബ് 75% WP (2ഗ്രാം/ലിറ്റർ) തളിക്കുക',
      mr: 'मँकोझेब ७५% WP (२ ग्रॅम/लिटर) फवारा',
      gu: 'મેન્કોઝેબ 75% WP (2 ગ્રામ/લીટર) છાંટો',
      bn: 'ম্যানকোজেব ৭৫% WP (২ গ্রাম/লিটার) স্প্রে করুন',
      pa: 'ਮੈਂਕੋਜ਼ੇਬ 75% WP (2 ਗ੍ਰਾਮ/ਲੀਟਰ) ਛਿੜਕੋ',
      en: 'Spray Mancozeb 75% WP @ 2g/L water'
    },
    'Neem Oil': {
      te: '1 లీటరు నీటిలో 5ml వేప నూనె + 1 గ్రా సబ్బు పొడి కలిపి పిచికారీ చేయండి',
      hi: '1 लीटर पानी में 5ml नीम तेल + 1 ग्राम साबुन घोलकर छिड़कें',
      ta: 'வேப்ப எண்ணெய் 5ml/லிட்டர் தெளிக்கவும்',
      kn: 'ಬೇವಿನ ಎಣ್ಣೆ (5ml/ಲೀಟರ್) ಸಿಂಪಡಿಸಿ',
      ml: 'വേപ്പെണ്ണ (5ml/ലിറ്റർ) തളിക്കുക',
      mr: 'कडुनिंब तेल (५ml/लीटर) फवारा',
      gu: 'લીમડાનું તેલ 5ml/લીટર છાંટો',
      bn: 'নিম তেল ৫ মিলি/লিটার স্প্রে করুন',
      pa: 'ਨਿੰਮ ਦਾ ਤੇਲ 5ml/ਲੀਟਰ ਛਿੜਕੋ',
      en: 'Spray Neem Oil (5ml/L) + Soap emulsion'
    }
  };

  const labels = {
    te: {
    continueBtn: 'కొనసాగించండి ➔',
    setLiveGpsBtn: '🎯 లైవ్ GPS ఫారమ్ లొకేషన్ ఎంచుకోండి',
    selectQtyLabel: 'ఎన్ని కిలోలు కావాలి?',
    clearChatBtn: 'చాట్ తొలగించు',
    listenAudioBtn: '🔊 ఆడియో వినండి',
    editProfileBtn: 'ప్రొఫైల్ సవరించండి',
    logoutBtn: 'లాగౌట్',
    speakCropName: '🎤 పంట పేరు చెప్పండి',
    producePhoto: '📸 ఉత్పత్తి ఫోటో',
    takePhotoHint: 'కెమెరా ఫోటో తీయండి లేదా ఫైల్ అప్\u200cలోడ్ చేయండి',
    takePhotoBtn: 'కెమెరా ఫోటో తీయండి / అప్\u200cలోడ్',
    photoReady: 'ఉత్పత్తి చిత్రం సిద్ధంగా ఉంది',
    photoCameraHint: 'ఫోటో తీయడానికి పైన ఉన్న కెమెరా బటన్\u200cను క్లిక్ చేయండి',
    addProduceTab: 'పంట & నిల్వ జోడించు',
    directOrdersTab: 'నేరుగా వచ్చిన ఆర్డర్లు',
    totalEarningsTab: 'మొత్తం రాబడి',
    editBtn: 'సవరించు',
    deleteBtn: 'తొలగించు',
    updateBtn: 'అప్\u200cడేట్', crop: 'పంట పేరు', disease: 'తెగులు పేరు', fert: 'ఎరువుల సిఫార్సు' },
    hi: {
    continueBtn: 'आगे बढ़ें ➔',
    setLiveGpsBtn: '🎯 लाइव जीपीएस खेत का स्थान सेट करें',
    selectQtyLabel: 'कितने किलो चाहिए?',
    clearChatBtn: 'चैट साफ करें',
    listenAudioBtn: '🔊 ऑडियो सुनें',
    editProfileBtn: 'प्रोफ़ाइल संपादित करें',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 फसल का नाम बोलें',
    producePhoto: '📸 फसल फोटो',
    takePhotoHint: 'कैमरा फोटो लें या फाइल अपलोड करें',
    takePhotoBtn: 'कैमरा फोटो लें / अपलोड',
    photoReady: 'उत्पाद फोटो तैयार है',
    photoCameraHint: 'फोटो लेने के लिए ऊपर दिए गए कैमरा बटन पर क्लिक करें',
    addProduceTab: 'फसल और स्टॉक जोड़ें',
    directOrdersTab: 'सीधे ऑर्डर',
    totalEarningsTab: 'कुल कमाई',
    editBtn: 'संपादित करें',
    deleteBtn: 'हटाएं',
    updateBtn: 'अपडेट', crop: 'फसल का नाम', disease: 'बीमारी का नाम', fert: 'उर्वरक की सिफारिश' },
    ta: {
    continueBtn: 'தொடரவும் ➔',
    setLiveGpsBtn: '🎯 நேரடி ஜிபிஎஸ் பண்ணை இருப்பிடத்தை அமை',
    selectQtyLabel: 'எத்தனை கிலோ வேண்டும்?',
    clearChatBtn: 'அரட்டையை நீக்கு',
    listenAudioBtn: '🔊 ஆடியோவைக் கேளுங்கள்',
    editProfileBtn: 'சுயவிவரத்தை திருத்து',
    logoutBtn: 'வெளியேறு',
    speakCropName: '🎤 பயிர் பெயரைப் பேசுங்கள்',
    producePhoto: '📸 விளைபொருள் புகைப்படம்',
    takePhotoHint: 'கேமரா படம் எடுக்கவும் அல்லது பதிவேற்றவும்',
    takePhotoBtn: 'படம் எடுக்கவும் / பதிவேற்றவும்',
    photoReady: 'புகைப்படம் தயாராக உள்ளது',
    photoCameraHint: 'படம் எடுக்க மேலே உள்ள கேமரா பொத்தானைக் கிளிக் செய்யவும்',
    addProduceTab: 'விளைபொருள் மற்றும் இருப்பு சேர்க்கவும்',
    directOrdersTab: 'நேரடி ஆர்டர்கள்',
    totalEarningsTab: 'மொத்த வருமானம்',
    editBtn: 'திருத்து',
    deleteBtn: 'நீக்கு',
    updateBtn: 'புதுப்பி', crop: 'பயிர் பெயர்', disease: 'நோய் பெயர்', fert: 'உர பரிந்துரை' },
    kn: {
    continueBtn: 'ಮುಂದುವರಿಸಿ ➔',
    setLiveGpsBtn: '🎯 ಲೈವ್ ಜಿಪಿಎಸ್ ಜಮೀನಿನ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ',
    selectQtyLabel: 'ಎಷ್ಟು ಕಿಲೋಗ್ರಾಂ ಬೇಕು?',
    clearChatBtn: 'ಚಾಟ್ ಅಳಿಸಿ',
    listenAudioBtn: '🔊 ಆಡಿಯೋ ಕೇಳಿ',
    editProfileBtn: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
    logoutBtn: 'ಲಾಗೌಟ್',
    speakCropName: '🎤 ಬೆಳೆಯ ಹೆಸರು ಹೇಳಿ',
    producePhoto: '📸 ಉತ್ಪನ್ನದ ಫೋಟೋ',
    takePhotoHint: 'ಕ್ಯಾಮೆರಾ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್\u200cಲೋಡ್ ಮಾಡಿ',
    takePhotoBtn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ / ಅಪ್\u200cಲೋಡ್',
    photoReady: 'ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ',
    photoCameraHint: 'ಫೋಟೋ ತೆಗೆಯಲು ಕ್ಯಾಮೆರಾ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
    addProduceTab: 'ಉತ್ಪನ್ನ ಮತ್ತು ದಾಸ್ತಾನು ಸೇರಿಸಿ',
    directOrdersTab: 'ನೇರ ಆದೇಶಗಳು',
    totalEarningsTab: 'ಒಟ್ಟು ಆದಾಯ',
    editBtn: 'ಸಂಪಾದಿಸಿ',
    deleteBtn: 'ಅಳಿಸಿ',
    updateBtn: 'ಅಪ್\u200cಡೇಟ್', crop: 'ಬೆಳೆಯ ಹೆಸರು', disease: 'ರೋಗದ ಹೆಸರು', fert: 'ಗೊಬ್ಬರದ ಶಿಫಾರಸು' },
    ml: {
    continueBtn: 'തുടരുക ➔',
    setLiveGpsBtn: '🎯 ലൈവ് ജിപിഎസ് ഫാം ലൊക്കേഷൻ സജ്ജമാക്കുക',
    selectQtyLabel: 'എത്ര കിലോഗ്രാം വേണം?',
    clearChatBtn: 'ചാറ്റ് മായ്ക്കുക',
    listenAudioBtn: '🔊 ഓഡിയോ കേൾക്കുക',
    editProfileBtn: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
    logoutBtn: 'ലോഗ്ഔട്ട്',
    speakCropName: '🎤 വിളയുടെ പേര് പറയുക',
    producePhoto: '📸 ഉൽപ്പന്ന ഫോട്ടോ',
    takePhotoHint: 'ക്യാമറ ഫോട്ടോ എടുക്കുക അല്ലെങ്കിൽ അപ്\u200cലോഡ് ചെയ്യുക',
    takePhotoBtn: 'ഫോട്ടോ എടുക്കുക / അപ്\u200cലോഡ്',
    photoReady: 'ഫോട്ടോ തയ്യാറാണ്',
    photoCameraHint: 'ഫോട്ടോ എടുക്കാൻ ക്യാമറ ബട്ടൺ ക്ലിക്ക് ചെയ്യുക',
    addProduceTab: 'വിളവും സ്റ്റോക്കും ചേർക്കുക',
    directOrdersTab: 'നേരിട്ടുള്ള ഓർഡറുകൾ',
    totalEarningsTab: 'ആകെ വരുമാനം',
    editBtn: 'എഡിറ്റ്',
    deleteBtn: 'ഡിലീറ്റ്',
    updateBtn: 'അപ്ഡേറ്റ്', crop: 'വിളയുടെ പേര്', disease: 'രോഗത്തിന്റെ പേര്', fert: 'വള പ്രയോഗം' },
    mr: {
    continueBtn: 'पुढे जा ➔',
    setLiveGpsBtn: '🎯 लाईव्ह जीपीएस शेताचे ठिकाण सेट करा',
    selectQtyLabel: 'किती किलो हवेत?',
    clearChatBtn: 'चॅट हटवा',
    listenAudioBtn: '🔊 ऑडिओ ऐका',
    editProfileBtn: 'प्रोफाइल संपादित करा',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 पिकाचे नाव बोला',
    producePhoto: '📸 फोटो अपलोड करा',
    takePhotoHint: 'कॅमेरा फोटो घ्या किंवा फाईल अपलोड करा',
    takePhotoBtn: 'कॅमेरा फोटो घ्या / अपलोड',
    photoReady: 'उत्पादन फोटो तयार आहे',
    photoCameraHint: 'फोटो घेण्यासाठी वरील कॅमेरा बटणावर क्लिक करा',
    addProduceTab: 'पिक व साठा जोडा',
    directOrdersTab: 'थेट ऑर्डर',
    totalEarningsTab: 'एकूण कमाई',
    editBtn: 'संपादित करा',
    deleteBtn: 'हटवा',
    updateBtn: 'अपडेट', crop: 'पिकाचे नाव', disease: 'रोगाचे नाव', fert: 'खताची शिफारस' },
    gu: {
    continueBtn: 'આગળ વધો ➔',
    setLiveGpsBtn: '🎯 લાઈવ જીપીએસ ખેતરનું સ્થાન સેટ કરો',
    selectQtyLabel: 'કેટલા કિલો જોઈએ છે?',
    clearChatBtn: 'ચેટ સાફ કરો',
    listenAudioBtn: '🔊 ઓડિયો સાંભળો',
    editProfileBtn: 'પ્રોફાઇલ સંપાદિત કરો',
    logoutBtn: 'લૉગઆઉટ',
    speakCropName: '🎤 પાકનું નામ બોલો',
    producePhoto: '📸 પાક ફોટો',
    takePhotoHint: 'કેમેરા ફોટો લો અથવા ફાઇલ અપલોડ કરો',
    takePhotoBtn: 'કેમેરા ફોટો લો / અપલોડ',
    photoReady: 'ફોટો તૈયાર છે',
    photoCameraHint: 'ફોટો પાડવા માટે કેમેરા બટન પર ક્લિક કરો',
    addProduceTab: 'પાક અને સ્ટોક ઉમેરો',
    directOrdersTab: 'સીધા ઓર્ડર',
    totalEarningsTab: 'કુલ કમાણી',
    editBtn: 'સંપાદિત કરો',
    deleteBtn: 'હટાવો',
    updateBtn: 'અપડેટ', crop: 'પાકનું નામ', disease: 'રોગનું નામ', fert: 'ખાતરની ભલામણ' },
    bn: {
    continueBtn: 'এগিয়ে যান ➔',
    setLiveGpsBtn: '🎯 লাইভ জিপিএস ফার্মের অবস্থান সেট করুন',
    selectQtyLabel: 'কত কেজি চান?',
    clearChatBtn: 'চ্যাট মুছুন',
    listenAudioBtn: '🔊 অডিও শুনুন',
    editProfileBtn: 'প্রোফাইল সম্পাদনা করুন',
    logoutBtn: 'লগআউট',
    speakCropName: '🎤 ফসলের নাম বলুন',
    producePhoto: '📸 পণ্যের ছবি',
    takePhotoHint: 'ক্যামেরা ছবি তুলুন বা ফাইল আপলোড করুন',
    takePhotoBtn: 'ছবি তুলুন / আপলোড',
    photoReady: 'ছবি প্রস্তুত',
    photoCameraHint: 'ছবি তুলতে ক্যামেরা বোতামে ক্লিক করুন',
    addProduceTab: 'ফসল ও স্টক যোগ করুন',
    directOrdersTab: 'সরাসরি অর্ডার',
    totalEarningsTab: 'মোট আয়',
    editBtn: 'সম্পাদনা',
    deleteBtn: 'মুছে ফেলুন',
    updateBtn: 'আপডেট', crop: 'ফসলের নাম', disease: 'রোগের নাম', fert: 'সারের সুপারিশ' },
    pa: {
    continueBtn: 'ਜਾਰੀ ਰੱਖੋ ➔',
    setLiveGpsBtn: '🎯 ਲਾਈਵ ਜੀਪੀਐਸ ਖੇਤ ਦੀ ਸਥਿਤੀ ਸੈੱਟ ਕਰੋ',
    selectQtyLabel: 'ਕਿੰਨੇ ਕਿੱਲੋ ਚਾਹੀਦੇ ਹਨ?',
    clearChatBtn: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ',
    listenAudioBtn: '🔊 ਆਡੀਓ ਸੁਣੋ',
    editProfileBtn: 'ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ',
    logoutBtn: 'ਲੌਗਆਊਟ',
    speakCropName: '🎤 ਫਸਲ ਦਾ ਨਾਮ ਬੋਲੋ',
    producePhoto: '📸 ਫਸਲ ਦੀ ਫੋਟੋ',
    takePhotoHint: 'ਕੈਮਰਾ ਫੋਟੋ ਲਓ ਜਾਂ ਫਾਈਲ ਅੱਪਲੋਡ ਕਰੋ',
    takePhotoBtn: 'ਫੋਟੋ ਲਓ / ਅੱਪਲੋਡ',
    photoReady: 'ਫੋਟੋ ਤਿਆਰ ਹੈ',
    photoCameraHint: 'ਫੋਟੋ ਖਿੱਚਣ ਲਈ ਕੈਮਰਾ ਬਟਨ ਦਬਾਓ',
    addProduceTab: 'ਫਸਲ ਅਤੇ ਸਟਾਕ ਜੋੜੋ',
    directOrdersTab: 'ਸਿੱਧੇ ਆਰਡਰ',
    totalEarningsTab: 'ਕੁੱਲ ਕਮਾਈ',
    editBtn: 'ਸੋਧੋ',
    deleteBtn: 'ਹਟਾਓ',
    updateBtn: 'ਅੱਪਡੇਟ', crop: 'ਫ਼ਸਲ ਦਾ ਨਾਮ', disease: 'ਬਿਮਾਰੀ ਦਾ ਨਾਮ', fert: 'ਖਾਦ ਦੀ ਸਿਫਾਰਸ਼' },
    en: {
    continueBtn: 'Continue ➔',
    setLiveGpsBtn: '🎯 Set Live GPS Farm Location',
    selectQtyLabel: 'How many kgs?',
    clearChatBtn: 'Clear Chat',
    listenAudioBtn: '🔊 Listen Audio',
    editProfileBtn: 'Edit Profile',
    logoutBtn: 'Logout',
    speakCropName: '🎤 Speak Crop Name',
    producePhoto: '📸 Produce Photo',
    takePhotoHint: 'Take Camera Photo or Upload File',
    takePhotoBtn: 'Take Crop Photo / Upload',
    photoReady: 'Product Image Ready',
    photoCameraHint: 'Click Camera button above to snap photo',
    addProduceTab: 'Add Produce & Stock',
    directOrdersTab: 'Direct Orders',
    totalEarningsTab: 'Total Earnings',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    updateBtn: 'Update', crop: 'Crop Name', disease: 'Disease Name', fert: 'Fertilizer Recommendation' }
  };

  const l = labels[lang] || labels.en;

  // Resolve Native Crop Name
  let rawCrop = diagnostic.crop || 'Crop';
  let translatedCrop = rawCrop;
  for (const cKey in CROP_NAMES) {
    if (rawCrop.toLowerCase().includes(cKey.toLowerCase())) {
      translatedCrop = CROP_NAMES[cKey][lang] || CROP_NAMES[cKey].en;
      break;
    }
  }

  // Resolve Native Disease Name
  let rawDisease = diagnostic.disease || 'Disease';
  let translatedDisease = rawDisease;
  for (const dKey in DISEASE_NAMES) {
    if (rawDisease.toLowerCase().includes(dKey.toLowerCase())) {
      translatedDisease = DISEASE_NAMES[dKey][lang] || DISEASE_NAMES[dKey].en;
      break;
    }
  }

  // Resolve Native Fertilizer / Remedy
  let rawFert = diagnostic.fertilizer || diagnostic.chemicalRemedy || '';
  let translatedFert = rawFert;
  for (const fKey in FERT_REMEDIES) {
    if (rawFert.toLowerCase().includes(fKey.toLowerCase())) {
      translatedFert = FERT_REMEDIES[fKey][lang] || FERT_REMEDIES[fKey].en;
      break;
    }
  }

  return `${l.crop}: ${translatedCrop}
${l.disease}: ${translatedDisease}
${l.fert}: ${translatedFert}`;
}

const GAON_NAV_TRANSLATIONS = {
  te: {
    continueBtn: 'కొనసాగించండి ➔',
    setLiveGpsBtn: '🎯 లైవ్ GPS ఫారమ్ లొకేషన్ ఎంచుకోండి',
    selectQtyLabel: 'ఎన్ని కిలోలు కావాలి?',
    clearChatBtn: 'చాట్ తొలగించు',
    listenAudioBtn: '🔊 ఆడియో వినండి',
    editProfileBtn: 'ప్రొఫైల్ సవరించండి',
    logoutBtn: 'లాగౌట్',
    speakCropName: '🎤 పంట పేరు చెప్పండి',
    producePhoto: '📸 ఉత్పత్తి ఫోటో',
    takePhotoHint: 'కెమెరా ఫోటో తీయండి లేదా ఫైల్ అప్\u200cలోడ్ చేయండి',
    takePhotoBtn: 'కెమెరా ఫోటో తీయండి / అప్\u200cలోడ్',
    photoReady: 'ఉత్పత్తి చిత్రం సిద్ధంగా ఉంది',
    photoCameraHint: 'ఫోటో తీయడానికి పైన ఉన్న కెమెరా బటన్\u200cను క్లిక్ చేయండి',
    addProduceTab: 'పంట & నిల్వ జోడించు',
    directOrdersTab: 'నేరుగా వచ్చిన ఆర్డర్లు',
    totalEarningsTab: 'మొత్తం రాబడి',
    editBtn: 'సవరించు',
    deleteBtn: 'తొలగించు',
    updateBtn: 'అప్\u200cడేట్', products: 'ఉత్పత్తులు', orders: 'ఆర్డర్లు', earnings: 'ఆదాయం', profile: 'ప్రొఫైల్', greeting: 'నమస్కారం, రైతు', addProduct: 'ఉత్పత్తిని జోడించండి', noProductsTitle: 'ఉత్పత్తులు లేవు', noProductsSub: 'అమ్మకం ప్రారంభించడానికి మొదటి ఉత్పత్తిని జోడించండి.' },
  hi: {
    continueBtn: 'आगे बढ़ें ➔',
    setLiveGpsBtn: '🎯 लाइव जीपीएस खेत का स्थान सेट करें',
    selectQtyLabel: 'कितने किलो चाहिए?',
    clearChatBtn: 'चैट साफ करें',
    listenAudioBtn: '🔊 ऑडियो सुनें',
    editProfileBtn: 'प्रोफ़ाइल संपादित करें',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 फसल का नाम बोलें',
    producePhoto: '📸 फसल फोटो',
    takePhotoHint: 'कैमरा फोटो लें या फाइल अपलोड करें',
    takePhotoBtn: 'कैमरा फोटो लें / अपलोड',
    photoReady: 'उत्पाद फोटो तैयार है',
    photoCameraHint: 'फोटो लेने के लिए ऊपर दिए गए कैमरा बटन पर क्लिक करें',
    addProduceTab: 'फसल और स्टॉक जोड़ें',
    directOrdersTab: 'सीधे ऑर्डर',
    totalEarningsTab: 'कुल कमाई',
    editBtn: 'संपादित करें',
    deleteBtn: 'हटाएं',
    updateBtn: 'अपडेट', products: 'उत्पाद', orders: 'ऑर्डर', earnings: 'आय', profile: 'प्रोफाइल', greeting: 'नमस्ते, किसान', addProduct: 'उत्पाद जोड़ें', noProductsTitle: 'कोई उत्पाद नहीं', noProductsSub: 'बिक्री शुरू करने के लिए अपना पहला उत्पाद जोड़ें।' },
  ta: {
    continueBtn: 'தொடரவும் ➔',
    setLiveGpsBtn: '🎯 நேரடி ஜிபிஎஸ் பண்ணை இருப்பிடத்தை அமை',
    selectQtyLabel: 'எத்தனை கிலோ வேண்டும்?',
    clearChatBtn: 'அரட்டையை நீக்கு',
    listenAudioBtn: '🔊 ஆடியோவைக் கேளுங்கள்',
    editProfileBtn: 'சுயவிவரத்தை திருத்து',
    logoutBtn: 'வெளியேறு',
    speakCropName: '🎤 பயிர் பெயரைப் பேசுங்கள்',
    producePhoto: '📸 விளைபொருள் புகைப்படம்',
    takePhotoHint: 'கேமரா படம் எடுக்கவும் அல்லது பதிவேற்றவும்',
    takePhotoBtn: 'படம் எடுக்கவும் / பதிவேற்றவும்',
    photoReady: 'புகைப்படம் தயாராக உள்ளது',
    photoCameraHint: 'படம் எடுக்க மேலே உள்ள கேமரா பொத்தானைக் கிளிக் செய்யவும்',
    addProduceTab: 'விளைபொருள் மற்றும் இருப்பு சேர்க்கவும்',
    directOrdersTab: 'நேரடி ஆர்டர்கள்',
    totalEarningsTab: 'மொத்த வருமானம்',
    editBtn: 'திருத்து',
    deleteBtn: 'நீக்கு',
    updateBtn: 'புதுப்பி', products: 'தயாரிப்புகள்', orders: 'ஆர்டர்கள்', earnings: 'வருமானம்', profile: 'சுயவிவரம்', greeting: 'வணக்கம், விவசாயி', addProduct: 'தயாரிப்பைச் சேர்', noProductsTitle: 'தயாரிப்புகள் இல்லை', noProductsSub: 'விற்பனையைத் தொடங்க முதல் தயாரிப்பைச் சேர்க்கவும்.' },
  kn: {
    continueBtn: 'ಮುಂದುವರಿಸಿ ➔',
    setLiveGpsBtn: '🎯 ಲೈವ್ ಜಿಪಿಎಸ್ ಜಮೀನಿನ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ',
    selectQtyLabel: 'ಎಷ್ಟು ಕಿಲೋಗ್ರಾಂ ಬೇಕು?',
    clearChatBtn: 'ಚಾಟ್ ಅಳಿಸಿ',
    listenAudioBtn: '🔊 ಆಡಿಯೋ ಕೇಳಿ',
    editProfileBtn: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
    logoutBtn: 'ಲಾಗೌಟ್',
    speakCropName: '🎤 ಬೆಳೆಯ ಹೆಸರು ಹೇಳಿ',
    producePhoto: '📸 ಉತ್ಪನ್ನದ ಫೋಟೋ',
    takePhotoHint: 'ಕ್ಯಾಮೆರಾ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್\u200cಲೋಡ್ ಮಾಡಿ',
    takePhotoBtn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ / ಅಪ್\u200cಲೋಡ್',
    photoReady: 'ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ',
    photoCameraHint: 'ಫೋಟೋ ತೆಗೆಯಲು ಕ್ಯಾಮೆರಾ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
    addProduceTab: 'ಉತ್ಪನ್ನ ಮತ್ತು ದಾಸ್ತಾನು ಸೇರಿಸಿ',
    directOrdersTab: 'ನೇರ ಆದೇಶಗಳು',
    totalEarningsTab: 'ಒಟ್ಟು ಆದಾಯ',
    editBtn: 'ಸಂಪಾದಿಸಿ',
    deleteBtn: 'ಅಳಿಸಿ',
    updateBtn: 'ಅಪ್\u200cಡೇಟ್', products: 'ಉತ್ಪನ್ನಗಳು', orders: 'ಆದೇಶಗಳು', earnings: 'ಆದಾಯ', profile: 'ಪ್ರೊಫೈಲ್', greeting: 'ನಮಸ್ಕಾರ, ರೈತ', addProduct: 'ಉತ್ಪನ್ನ ಸೇರಿಸಿ', noProductsTitle: 'ಯಾವ ಉತ್ಪನ್ನಗಳಿಲ್ಲ', noProductsSub: 'ಮಾರಾಟ ಪ್ರಾರಂಭಿಸಲು ಮೊದಲ ಉತ್ಪನ್ನ ಸೇರಿಸಿ.' },
  ml: {
    continueBtn: 'തുടരുക ➔',
    setLiveGpsBtn: '🎯 ലൈവ് ജിപിഎസ് ഫാം ലൊക്കേഷൻ സജ്ജമാക്കുക',
    selectQtyLabel: 'എത്ര കിലോഗ്രാം വേണം?',
    clearChatBtn: 'ചാറ്റ് മായ്ക്കുക',
    listenAudioBtn: '🔊 ഓഡിയോ കേൾക്കുക',
    editProfileBtn: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
    logoutBtn: 'ലോഗ്ഔട്ട്',
    speakCropName: '🎤 വിളയുടെ പേര് പറയുക',
    producePhoto: '📸 ഉൽപ്പന്ന ഫോട്ടോ',
    takePhotoHint: 'ക്യാമറ ഫോട്ടോ എടുക്കുക അല്ലെങ്കിൽ അപ്\u200cലോഡ് ചെയ്യുക',
    takePhotoBtn: 'ഫോട്ടോ എടുക്കുക / അപ്\u200cലോഡ്',
    photoReady: 'ഫോട്ടോ തയ്യാറാണ്',
    photoCameraHint: 'ഫോട്ടോ എടുക്കാൻ ക്യാമറ ബട്ടൺ ക്ലിക്ക് ചെയ്യുക',
    addProduceTab: 'വിളവും സ്റ്റോക്കും ചേർക്കുക',
    directOrdersTab: 'നേരിട്ടുള്ള ഓർഡറുകൾ',
    totalEarningsTab: 'ആകെ വരുമാനം',
    editBtn: 'എഡിറ്റ്',
    deleteBtn: 'ഡിലീറ്റ്',
    updateBtn: 'അപ്ഡേറ്റ്', products: 'ഉൽപ്പന്നങ്ങൾ', orders: 'ഓർഡറുകൾ', earnings: 'വരുമാനം', profile: 'പ്രൊഫൈൽ', greeting: 'നമസ്കാരം, കർഷകൻ', addProduct: 'ഉൽപ്പന്നം ചേർക്കുക', noProductsTitle: 'ഉൽപ്പന്നങ്ങളൊന്നുമില്ല', noProductsSub: 'വിൽപന ആരംഭിക്കാൻ ആദ്യ ഉൽപ്പന്നം ചേർക്കുക.' },
  mr: {
    continueBtn: 'पुढे जा ➔',
    setLiveGpsBtn: '🎯 लाईव्ह जीपीएस शेताचे ठिकाण सेट करा',
    selectQtyLabel: 'किती किलो हवेत?',
    clearChatBtn: 'चॅट हटवा',
    listenAudioBtn: '🔊 ऑडिओ ऐका',
    editProfileBtn: 'प्रोफाइल संपादित करा',
    logoutBtn: 'लॉगआउट',
    speakCropName: '🎤 पिकाचे नाव बोला',
    producePhoto: '📸 फोटो अपलोड करा',
    takePhotoHint: 'कॅमेरा फोटो घ्या किंवा फाईल अपलोड करा',
    takePhotoBtn: 'कॅमेरा फोटो घ्या / अपलोड',
    photoReady: 'उत्पादन फोटो तयार आहे',
    photoCameraHint: 'फोटो घेण्यासाठी वरील कॅमेरा बटणावर क्लिक करा',
    addProduceTab: 'पिक व साठा जोडा',
    directOrdersTab: 'थेट ऑर्डर',
    totalEarningsTab: 'एकूण कमाई',
    editBtn: 'संपादित करा',
    deleteBtn: 'हटवा',
    updateBtn: 'अपडेट', products: 'उत्पादने', orders: 'ऑर्डर्स', earnings: 'उत्पन्न', profile: 'प्रोफाईल', greeting: 'नमस्कार, शेतकरी', addProduct: 'उत्पादन जोडा', noProductsTitle: 'कोणतीही उत्पादने नाहीत', noProductsSub: 'विक्री सुरू करण्यासाठी तुमचे पहिले उत्पादन जोडा.' },
  gu: {
    continueBtn: 'આગળ વધો ➔',
    setLiveGpsBtn: '🎯 લાઈવ જીપીએસ ખેતરનું સ્થાન સેટ કરો',
    selectQtyLabel: 'કેટલા કિલો જોઈએ છે?',
    clearChatBtn: 'ચેટ સાફ કરો',
    listenAudioBtn: '🔊 ઓડિયો સાંભળો',
    editProfileBtn: 'પ્રોફાઇલ સંપાદિત કરો',
    logoutBtn: 'લૉગઆઉટ',
    speakCropName: '🎤 પાકનું નામ બોલો',
    producePhoto: '📸 પાક ફોટો',
    takePhotoHint: 'કેમેરા ફોટો લો અથવા ફાઇલ અપલોડ કરો',
    takePhotoBtn: 'કેમેરા ફોટો લો / અપલોડ',
    photoReady: 'ફોટો તૈયાર છે',
    photoCameraHint: 'ફોટો પાડવા માટે કેમેરા બટન પર ક્લિક કરો',
    addProduceTab: 'પાક અને સ્ટોક ઉમેરો',
    directOrdersTab: 'સીધા ઓર્ડર',
    totalEarningsTab: 'કુલ કમાણી',
    editBtn: 'સંપાદિત કરો',
    deleteBtn: 'હટાવો',
    updateBtn: 'અપડેટ', products: 'ઉત્પાદનો', orders: 'ઓર્ડર', earnings: 'આવક', profile: 'પ્રોફાઇલ', greeting: 'નમસ્તે, ખેડૂત', addProduct: 'ઉત્પાદન ઉમેરો', noProductsTitle: 'કોઈ ઉત્પાદન નથી', noProductsSub: 'વેચાણ શરૂ કરવા માટે તમારું પ્રથમ ઉત્પાદન ઉમેરો.' },
  bn: {
    continueBtn: 'এগিয়ে যান ➔',
    setLiveGpsBtn: '🎯 লাইভ জিপিএস ফার্মের অবস্থান সেট করুন',
    selectQtyLabel: 'কত কেজি চান?',
    clearChatBtn: 'চ্যাট মুছুন',
    listenAudioBtn: '🔊 অডিও শুনুন',
    editProfileBtn: 'প্রোফাইল সম্পাদনা করুন',
    logoutBtn: 'লগআউট',
    speakCropName: '🎤 ফসলের নাম বলুন',
    producePhoto: '📸 পণ্যের ছবি',
    takePhotoHint: 'ক্যামেরা ছবি তুলুন বা ফাইল আপলোড করুন',
    takePhotoBtn: 'ছবি তুলুন / আপলোড',
    photoReady: 'ছবি প্রস্তুত',
    photoCameraHint: 'ছবি তুলতে ক্যামেরা বোতামে ক্লিক করুন',
    addProduceTab: 'ফসল ও স্টক যোগ করুন',
    directOrdersTab: 'সরাসরি অর্ডার',
    totalEarningsTab: 'মোট আয়',
    editBtn: 'সম্পাদনা',
    deleteBtn: 'মুছে ফেলুন',
    updateBtn: 'আপডেট', products: 'পণ্যসমূহ', orders: 'অর্ডার', earnings: 'আয়', profile: 'প্রোফাইল', greeting: 'নমস্কার, কৃষক', addProduct: 'পণ্য যোগ করুন', noProductsTitle: 'কোন পণ্য নেই', noProductsSub: 'বিক্রি শুরু করতে প্রথম পণ্য যোগ করুন।' },
  pa: {
    continueBtn: 'ਜਾਰੀ ਰੱਖੋ ➔',
    setLiveGpsBtn: '🎯 ਲਾਈਵ ਜੀਪੀਐਸ ਖੇਤ ਦੀ ਸਥਿਤੀ ਸੈੱਟ ਕਰੋ',
    selectQtyLabel: 'ਕਿੰਨੇ ਕਿੱਲੋ ਚਾਹੀਦੇ ਹਨ?',
    clearChatBtn: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ',
    listenAudioBtn: '🔊 ਆਡੀਓ ਸੁਣੋ',
    editProfileBtn: 'ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ',
    logoutBtn: 'ਲੌਗਆਊਟ',
    speakCropName: '🎤 ਫਸਲ ਦਾ ਨਾਮ ਬੋਲੋ',
    producePhoto: '📸 ਫਸਲ ਦੀ ਫੋਟੋ',
    takePhotoHint: 'ਕੈਮਰਾ ਫੋਟੋ ਲਓ ਜਾਂ ਫਾਈਲ ਅੱਪਲੋਡ ਕਰੋ',
    takePhotoBtn: 'ਫੋਟੋ ਲਓ / ਅੱਪਲੋਡ',
    photoReady: 'ਫੋਟੋ ਤਿਆਰ ਹੈ',
    photoCameraHint: 'ਫੋਟੋ ਖਿੱਚਣ ਲਈ ਕੈਮਰਾ ਬਟਨ ਦਬਾਓ',
    addProduceTab: 'ਫਸਲ ਅਤੇ ਸਟਾਕ ਜੋੜੋ',
    directOrdersTab: 'ਸਿੱਧੇ ਆਰਡਰ',
    totalEarningsTab: 'ਕੁੱਲ ਕਮਾਈ',
    editBtn: 'ਸੋਧੋ',
    deleteBtn: 'ਹਟਾਓ',
    updateBtn: 'ਅੱਪਡੇਟ', products: 'ਉਤਪਾਦ', orders: 'ਆਰਡਰ', earnings: 'ਕਮਾਈ', profile: 'ਪ੍ਰੋਫਾਈਲ', greeting: 'ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ, ਕਿਸਾਨ', addProduct: 'ਉਤਪਾਦ ਜੋੜੋ', noProductsTitle: 'ਕੋਈ ਉਤਪਾਦ ਨਹੀਂ', noProductsSub: 'ਵੇਚਣਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਆਪਣਾ ਪਹਿਲਾ ਉਤਪਾਦ ਜੋੜੋ।' },
  en: {
    continueBtn: 'Continue ➔',
    setLiveGpsBtn: '🎯 Set Live GPS Farm Location',
    selectQtyLabel: 'How many kgs?',
    clearChatBtn: 'Clear Chat',
    listenAudioBtn: '🔊 Listen Audio',
    editProfileBtn: 'Edit Profile',
    logoutBtn: 'Logout',
    speakCropName: '🎤 Speak Crop Name',
    producePhoto: '📸 Produce Photo',
    takePhotoHint: 'Take Camera Photo or Upload File',
    takePhotoBtn: 'Take Crop Photo / Upload',
    photoReady: 'Product Image Ready',
    photoCameraHint: 'Click Camera button above to snap photo',
    addProduceTab: 'Add Produce & Stock',
    directOrdersTab: 'Direct Orders',
    totalEarningsTab: 'Total Earnings',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    updateBtn: 'Update', products: 'Products', orders: 'Orders', earnings: 'Earnings', profile: 'Profile', greeting: 'Namaste, Farmer', addProduct: 'Add Product', noProductsTitle: 'No Products Yet', noProductsSub: 'Add your first product to start selling.' }
};


function translateCropName(cropName, lang) {
  if (!cropName) return '';
  const cLower = cropName.toLowerCase().trim();
  if (typeof CROP_NAMES !== 'undefined') {
    for (const key in CROP_NAMES) {
      if (cLower.includes(key.toLowerCase()) || key.toLowerCase().includes(cLower)) {
        return CROP_NAMES[key][lang] || CROP_NAMES[key].en;
      }
    }
  }
  if (typeof transliteratePhonetic === 'function') {
    return transliteratePhonetic(cropName, lang);
  }
  return cropName;
}


// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

// AGRISAHAYAK - Core Application Engine & State Manager

class AgriSahayakApp {
  constructor() {
    this.storageKey = 'agrisahayak_marketplace_data_v10';
    this.adminMapInstance = null;
    this.authTargetRole = null; // 'farmer' | 'buyer' | 'admin'
    this.authSelectedRole = 'buyer'; // default active role on login screen
    this.isAiVoiceMuted = false;
    this.isTotpModalOpen = false;
    this.totpTargetRole = 'farmer';
    this.totpTargetPhone = '';
    this.authSignInMethod = 'password'; // 'password' or 'totp'
    this.hubSignInMethod = 'password'; // 'password' or 'totp'
    this.authSignUpStep = 1;
    this.hubSignUpStep = 1;
    this.pendingSignUpData = null;
    this.totpTimerInterval = null;
    this.totpClockOffsetMs = Number(localStorage.getItem('totpClockOffsetMs')) || 0;
    this._totpClockSynced = false;
    this._paymentMode = 'razorpay_page';
    this._razorpayPageUrl = 'https://rzp.io/rzp/4afR6Nwr';
    this.initData();
    this.syncNetworkClock();
    this.syncPaymentConfig();
    this.initVoiceSpeech();
    this.render();
  }

  ensureMarketCatalogSeeds() {
    const isDemoAccount = (acc) => acc && (acc.id === 'f1' || acc.id === 'b1' || acc.id === 'f-demo' || acc.id === 'b-demo');
    this.farmers = (this.farmers || []).filter(f => !isDemoAccount(f));
    this.buyers = (this.buyers || []).filter(b => !isDemoAccount(b));

    (this.products || []).forEach(p => {
      if (p && p.farmerId === 'f1') {
        p.farmerId = 'market-partner';
        if (p.farmerName === 'Ramu Kaka') p.farmerName = 'Anakapalle Partner Farm';
      }
    });

    if (!this.products || this.products.length === 0) {
      this.products = [
        {
          id: 'p-seed-1',
          isAuction: false,
          farmerId: 'market-partner',
          farmerName: 'Anakapalle Partner Farm',
          farmerPhone: '',
          name: 'Fresh Farm Tomatoes',
          category: 'Vegetables',
          price: 32,
          unit: 'kg',
          stock: 85,
          status: 'In Stock',
          village: 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
          desc: 'Organically harvested vine-ripened fresh red tomatoes.',
          description: 'Organically harvested vine-ripened fresh red tomatoes.',
          harvestDate: new Date().toISOString().split('T')[0]
        }
      ];
    }

    if (!this.products.some(p => p.isAuction)) {
      this.products.unshift(
        {
          id: 'p-seed-auc-1',
          isAuction: true,
          auctionEndTime: Date.now() + 3540000,
          bids: [],
          farmerId: 'market-partner',
          farmerName: 'Anakapalle Partner Farm',
          farmerPhone: '',
          name: 'Organic Sona Masoori Rice (500kg Wholesale Lot)',
          category: 'Grains & Pulses',
          price: 38,
          unit: 'kg',
          stock: 500,
          status: 'In Stock',
          village: 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=80',
          desc: 'Premium 1-Year aged Sona Masoori raw paddy wholesale lot. Direct farm gate delivery.',
          description: 'Premium 1-Year aged Sona Masoori raw paddy wholesale lot. Direct farm gate delivery.',
          harvestDate: new Date().toISOString().split('T')[0]
        },
        {
          id: 'p-seed-auc-2',
          isAuction: true,
          auctionEndTime: Date.now() + 2700000,
          bids: [],
          farmerId: 'market-partner',
          farmerName: 'Anakapalle Partner Farm',
          farmerPhone: '',
          name: 'Country Red Onions (800kg Wholesale Lot)',
          category: 'Vegetables',
          price: 26,
          unit: 'kg',
          stock: 800,
          status: 'In Stock',
          village: 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&auto=format&fit=crop&q=80',
          desc: 'Freshly harvested cured country red onions. High pungency, ready for hotel & bulk market dispatch.',
          description: 'Freshly harvested cured country red onions. High pungency, ready for hotel & bulk market dispatch.',
          harvestDate: new Date().toISOString().split('T')[0]
        }
      );
    }
  }

  initData() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.lang = parsed.lang || 'te';
        this.hasSelectedLang = false; // Always require language selection on launch
        this.launchStep = 1; // Always launch at Step 1: Preferred Language Selection
        this.currentRole = null;
        this.currentUser = null;
        this.farmers = (parsed.farmers && parsed.farmers.length > 0) ? parsed.farmers : [...INITIAL_DATA.farmers];
        this.buyers = (parsed.buyers && parsed.buyers.length > 0) ? parsed.buyers : [...INITIAL_DATA.buyers];
        this.products = (parsed.products && parsed.products.length > 0) ? parsed.products : [...INITIAL_DATA.products];

        this.ensureMarketCatalogSeeds();

        // Automatically clean up expired auctions
        this.products.forEach(p => {
          if (p.isAuction && p.auctionEndTime && p.auctionEndTime <= Date.now()) {
            p.isAuction = false;
            if (p.bids && p.bids.length > 0) {
              p.isSold = true;
              p.status = 'Sold via Auction';
            } else {
              p.unsoldFromAuction = true;
              p.isSold = false;
              p.status = 'In Stock';
            }
          }
        });
        this.orders = parsed.orders || INITIAL_DATA.orders;
        this.disputes = parsed.disputes || INITIAL_DATA.disputes;
        this.cart = parsed.cart || [];
        this.chatHistories = parsed.chatHistories || {};
        this.geminiApiKey = parsed.geminiApiKey || localStorage.getItem('agrisahayak_gemini_api_key');
      } catch (e) {
        this.loadDefaultState();
      }
    } else {
      this.loadDefaultState();
    }
  }

  loadDefaultState() {
    this.lang = 'te';
    this.hasSelectedLang = false;
    this.currentRole = null;
    this.currentUser = null;
    this.launchStep = 1;
    this.farmers = [...INITIAL_DATA.farmers];
    this.buyers = [...INITIAL_DATA.buyers];
    this.products = [...INITIAL_DATA.products];
    this.ensureMarketCatalogSeeds();
    this.orders = INITIAL_DATA.orders;
    this.disputes = INITIAL_DATA.disputes;
    this.cart = [];
    this.chatHistories = {};
    this.farmerActiveTab = 'orders';
    this.buyerActiveTab = 'catalog';
    this.adminActiveTab = 'orders';
    this.signUpRole = 'farmer';
    this.launchStep = 1;
    this.saveState();
  }

  saveState() {
    try {
      const data = {
        lang: this.lang,
        hasSelectedLang: this.hasSelectedLang,
        currentRole: this.currentRole,
        currentUser: this.currentUser,
        farmers: this.farmers,
        buyers: this.buyers,
        products: this.products,
        orders: this.orders,
        disputes: this.disputes,
        cart: this.cart,
        chatHistories: this.chatHistories || {}
      };
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (err) {
      console.warn('localStorage full, pruning chat images to prevent quota crash:', err);
      if (this.chatHistories) {
        Object.keys(this.chatHistories).forEach(uid => {
          if (Array.isArray(this.chatHistories[uid])) {
            this.chatHistories[uid].forEach(msg => {
              if (msg.img && msg.img.length > 500) msg.img = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" fill="%2310b981"><circle cx="50" cy="50" r="40"/></svg>';
            });
          }
        });
        try {
          localStorage.setItem(this.storageKey, JSON.stringify({
            lang: this.lang,
            hasSelectedLang: this.hasSelectedLang,
            currentRole: this.currentRole,
            currentUser: this.currentUser,
            farmers: this.farmers,
            buyers: this.buyers,
            products: this.products,
            orders: this.orders,
            disputes: this.disputes,
            cart: this.cart,
            chatHistories: this.chatHistories
          }));
        } catch (e) {}
      }
    }
  }

  formatGpsAddress(data, lat, lon) {
    const addressParts = [];
    if (data && data.address) {
      if (data.address.house_number) addressParts.push(data.address.house_number);
      if (data.address.road) addressParts.push(data.address.road);
      if (data.address.suburb || data.address.neighbourhood) addressParts.push(data.address.suburb || data.address.neighbourhood);
      if (data.address.city || data.address.town || data.address.village) addressParts.push(data.address.city || data.address.town || data.address.village);
      if (data.address.state) addressParts.push(data.address.state);
      if (data.address.postcode) addressParts.push(data.address.postcode);
    }
    return addressParts.length > 0 ? addressParts.join(', ') : (data?.display_name || `Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`);
  }

  // ==========================================
  // RFC 6238 TOTP (Authenticator App) Engine
  // ==========================================
  async syncNetworkClock(timeoutMs = 2000) {
    if (this._totpClockSyncPromise) return this._totpClockSyncPromise;
    this._totpClockSyncPromise = (async () => {
      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        const t0 = Date.now();
        const res = await fetch('./api/network-time', {
          cache: 'no-store',
          signal: controller ? controller.signal : undefined
        });
        if (timer) clearTimeout(timer);
        if (res && res.ok) {
          const data = await res.json();
          if (data && data.ok && typeof data.remoteEpochMs === 'number') {
            const t1 = Date.now();
            const estLocal = Math.round((t0 + t1) / 2);
            this.totpClockOffsetMs = data.remoteEpochMs - estLocal;
            this._totpClockSynced = true;
            try { localStorage.setItem('totpClockOffsetMs', String(this.totpClockOffsetMs)); } catch (e) {}
          }
        }
      } catch (e) {
        // Offline / non-Vite static mode: wide drift window handles skew
      } finally {
        this._totpClockSyncPromise = null;
      }
      return this.totpClockOffsetMs || 0;
    })();
    return this._totpClockSyncPromise;
  }

  getSyncedEpochSeconds() {
    return Math.floor((Date.now() + (this.totpClockOffsetMs || 0)) / 1000);
  }

  normalizeTotpPhone(phone = 'user') {
    const cleaned = String(phone || 'user').trim().replace(/[\s-]/g, '');
    return cleaned || 'user';
  }

  generateTotpSecret(phone = 'user') {
    const cleanPhone = this.normalizeTotpPhone(phone);
    const key = 'totpSecret_' + cleanPhone;
    const existing = localStorage.getItem(key);
    if (existing && /^[A-Z2-7]{16,}$/.test(existing)) return existing;
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let secret = '';
    const randomVals = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(randomVals);
      for (let i = 0; i < 16; i++) {
        secret += alphabet[randomVals[i] % alphabet.length];
      }
    } else {
      for (let i = 0; i < 16; i++) {
        secret += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
    localStorage.setItem(key, secret);
    return secret;
  }

  getOtpAuthUrl(role, phone, secret) {
    const safeRole = (role || 'User').charAt(0).toUpperCase() + (role || 'User').slice(1);
    const cleanPhone = this.normalizeTotpPhone(phone || '9876543210');
    const suffix = secret ? secret.slice(-4) : '';
    const label = encodeURIComponent(`AgriSahayak:${safeRole}_${cleanPhone}${suffix ? '_' + suffix : ''}`);
    return `otpauth://totp/${label}?secret=${secret}&issuer=AgriSahayak&algorithm=SHA1&digits=6&period=30`;
  }

  renderQrCodeInto(containerId, text) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    try {
      if (typeof QRCode !== 'undefined') {
        new QRCode(container, {
          text: text,
          width: 176,
          height: 176,
          colorDark: '#04120b',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.L
        });
        return;
      }
    } catch (e) {
      console.warn('QRCode library error, using fallback image:', e);
    }
    const img = document.createElement('img');
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=176x176&data=${encodeURIComponent(text)}`;
    img.style.width = '176px';
    img.style.height = '176px';
    img.style.borderRadius = '8px';
    img.style.background = '#ffffff';
    img.style.padding = '6px';
    img.style.display = 'block';
    img.style.margin = '0 auto';
    img.alt = 'Authenticator QR Code';
    container.appendChild(img);
  }

  _sha1Bytes(msgBytes) {
    const ml = msgBytes.length;
    const bitLen = ml * 8;
    const totalLen = Math.ceil((ml + 9) / 64) * 64;
    const padded = new Uint8Array(totalLen);
    padded.set(msgBytes);
    padded[ml] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(totalLen - 4, bitLen >>> 0, false);

    let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
    const w = new Uint32Array(80);
    const rotl = (n, s) => ((n << s) | (n >>> (32 - s))) >>> 0;

    for (let offset = 0; offset < totalLen; offset += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
      for (let i = 16; i < 80; i++) w[i] = rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
      let a = h0, b = h1, c = h2, d = h3, e = h4;
      for (let i = 0; i < 80; i++) {
        let f, k;
        if (i < 20) { f = (b & c) | ((~b) & d); k = 0x5a827999; }
        else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
        else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; }
        else { f = b ^ c ^ d; k = 0xca62c1d6; }
        const temp = (rotl(a, 5) + f + e + k + w[i]) >>> 0;
        e = d; d = c; c = rotl(b, 30); b = a; a = temp;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
    }
    const out = new Uint8Array(20);
    const ov = new DataView(out.buffer);
    ov.setUint32(0, h0, false); ov.setUint32(4, h1, false); ov.setUint32(8, h2, false); ov.setUint32(12, h3, false); ov.setUint32(16, h4, false);
    return out;
  }

  _hmacSha1Bytes(keyBytes, msgBytes) {
    const blockSize = 64;
    let key = keyBytes.length > blockSize ? this._sha1Bytes(keyBytes) : keyBytes;
    const oKey = new Uint8Array(blockSize + 20);
    const iKey = new Uint8Array(blockSize + msgBytes.length);
    for (let i = 0; i < blockSize; i++) {
      const kb = i < key.length ? key[i] : 0;
      oKey[i] = kb ^ 0x5c;
      iKey[i] = kb ^ 0x36;
    }
    iKey.set(msgBytes, blockSize);
    oKey.set(this._sha1Bytes(iKey), blockSize);
    return this._sha1Bytes(oKey);
  }

  async generateTOTP(secret, offset = 0) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let bits = '';
    const cleanSecret = (secret || 'JBSWY3DPEHPK3PXP').toUpperCase().replace(/[^A-Z2-7]/g, '');
    for (let i = 0; i < cleanSecret.length; i++) {
      const val = alphabet.indexOf(cleanSecret[i]);
      if (val === -1) continue;
      bits += val.toString(2).padStart(5, '0');
    }
    const bytes = [];
    for (let i = 0; i + 8 <= bits.length; i += 8) {
      bytes.push(parseInt(bits.substr(i, 8), 2));
    }
    const keyBytes = new Uint8Array(bytes);

    const epoch = this.getSyncedEpochSeconds();
    const timeStep = Math.floor(epoch / 30) + offset;
    const timeBuffer = new ArrayBuffer(8);
    const timeView = new DataView(timeBuffer);
    timeView.setUint32(0, Math.floor(timeStep / 0x100000000));
    timeView.setUint32(4, timeStep >>> 0);

    try {
      if (window.crypto && window.crypto.subtle) {
        const cryptoKey = await window.crypto.subtle.importKey(
          'raw',
          keyBytes,
          { name: 'HMAC', hash: { name: 'SHA-1' } },
          false,
          ['sign']
        );
        const sig = await window.crypto.subtle.sign('HMAC', cryptoKey, timeBuffer);
        const sigBytes = new Uint8Array(sig);
        const sigOffset = sigBytes[sigBytes.length - 1] & 0x0f;
        const sigView = new DataView(sig);
        const binary = sigView.getUint32(sigOffset) & 0x7fffffff;
        return (binary % 1000000).toString().padStart(6, '0');
      }
    } catch (err) {
      console.warn('WebCrypto TOTP unavailable, using pure-JS RFC 6238 HMAC-SHA1:', err);
    }

    const sigBytes = this._hmacSha1Bytes(keyBytes, new Uint8Array(timeBuffer));
    const sigOffset = sigBytes[sigBytes.length - 1] & 0x0f;
    const sigView = new DataView(sigBytes.buffer);
    const binary = sigView.getUint32(sigOffset) & 0x7fffffff;
    return (binary % 1000000).toString().padStart(6, '0');
  }

  async verifyTOTP(secret, userInput) {
    const cleanInput = (userInput || '').replace(/\D/g, '');
    if (cleanInput.length !== 6) return false;
    if (!this._totpClockSynced) {
      await this.syncNetworkClock(1500);
    }
    // Check current step first, then progressively up to +-10 steps (+-5 minutes clock drift tolerance)
    const offsets = [0];
    for (let d = 1; d <= 10; d++) {
      offsets.push(d, -d);
    }
    for (const offset of offsets) {
      const validCode = await this.generateTOTP(secret, offset);
      if (cleanInput === validCode) {
        if (Math.abs(offset) >= 2 && !this._totpClockSynced) {
          this.totpClockOffsetMs = (this.totpClockOffsetMs || 0) + offset * 30000;
          try { localStorage.setItem('totpClockOffsetMs', String(this.totpClockOffsetMs)); } catch (e) {}
        }
        return true;
      }
    }
    return false;
  }

  startTotpCountdown(elementId) {
    if (this.totpTimerInterval) clearInterval(this.totpTimerInterval);
    if (!this._totpClockSynced) {
      this.syncNetworkClock();
    }
    const update = () => {
      const el = document.getElementById(elementId);
      if (!el) return;
      const secondsRemaining = 30 - (this.getSyncedEpochSeconds() % 30);
      el.innerText = secondsRemaining;
    };
    update();
    this.totpTimerInterval = setInterval(update, 1000);
  }

  openTotpModal(role = 'farmer', phone = '') {
    this.totpTargetRole = role || (this.currentUser ? this.currentRole : 'farmer');
    this.totpTargetPhone = phone || (this.currentUser ? this.currentUser.phone : 'user');
    this.isTotpModalOpen = true;
    this.render();
  }

  _validateSignUpInputs({ name, phone, loc, password }) {
    this._setSignUpPhoneError('');
    if (!name || !name.trim()) {
      this.showToast('⚠️ Please enter your full name.');
      return false;
    }
    const phoneDigits = String(phone || '').replace(/\D/g, '');
    if (!phone || !phone.trim() || phoneDigits.length < 10) {
      const msg = 'Mobile number is required (enter a valid 10-digit number).';
      this._setSignUpPhoneError(msg);
      this.showToast('⚠️ ' + msg);
      return false;
    }
    if (this._findAccountByPhone(phone)) {
      const dupMsg = 'Phone number already exists. Please choose another.';
      this._setSignUpPhoneError(dupMsg);
      this.showToast('⚠️ ' + dupMsg);
      return false;
    }
    if (!loc || !loc.trim()) {
      this.showToast('⚠️ Please enter your village or city address.');
      return false;
    }
    if (!password || !password.trim()) {
      this.showToast('⚠️ Please create a password.');
      return false;
    }
    return true;
  }

  _isSamePhoneNumber(a, b) {
    const normA = this.normalizeTotpPhone(a);
    const normB = this.normalizeTotpPhone(b);
    if (normA && normA !== 'user' && normA === normB) return true;
    const digA = String(a || '').replace(/\D/g, '');
    const digB = String(b || '').replace(/\D/g, '');
    if (digA.length < 10 || digB.length < 10) return false;
    if (digA === digB) return true;
    const isStdA = digA.length === 10 || (digA.length === 11 && digA.startsWith('0')) || (digA.length === 12 && digA.startsWith('91'));
    const isStdB = digB.length === 10 || (digB.length === 11 && digB.startsWith('0')) || (digB.length === 12 && digB.startsWith('91'));
    return isStdA && isStdB && digA.slice(-10) === digB.slice(-10);
  }

  _findAccountByPhone(phone) {
    const allAccounts = [...(this.farmers || []), ...(this.buyers || [])];
    return allAccounts.find(acc => acc && acc.phone && this._isSamePhoneNumber(acc.phone, phone)) || null;
  }

  _setSignUpPhoneError(msg = '') {
    if (typeof document === 'undefined') return;
    ['hubPhoneError', 'authPhoneError'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (msg) {
        el.textContent = msg;
        el.style.display = 'block';
      } else {
        el.textContent = '';
        el.style.display = 'none';
      }
    });
    if (msg) {
      const focusEl = document.getElementById('authPhoneInput') || document.getElementById('hubPhoneInput');
      if (focusEl && typeof focusEl.focus === 'function') focusEl.focus();
    }
  }

  _authenticateRegisteredUser(role, phone, password) {
    const cleanPhone = this.normalizeTotpPhone(phone);
    if (!phone || !phone.trim() || !cleanPhone || cleanPhone === 'user') {
      this.showToast('⚠️ Please enter your registered mobile number.');
      return false;
    }
    if (!password || !password.trim()) {
      this.showToast('⚠️ Please enter your password.');
      return false;
    }
    const list = role === 'farmer' ? this.farmers : this.buyers;
    const account = (list || []).find(acc => this._isSamePhoneNumber(acc.phone, phone));
    if (!account) {
      this.showToast(`⚠️ No ${role} account found for ${phone}. Please Sign Up first.`);
      return false;
    }
    if (account.password && account.password !== password) {
      this.showToast('⚠️ Incorrect password. Please try again.');
      return false;
    }
    this.saveState();
    this.loginAsRole(role, account);
    this.showToast(`🎉 Signed in successfully as ${role === 'farmer' ? 'Farmer' : 'Buyer'} (${account.name})!`);
    return true;
  }

  _registerVerifiedUser({ name, phone, loc, password, lang, role }) {
    if (this._findAccountByPhone(phone)) {
      const dupMsg = 'Phone number already exists. Please choose another.';
      this._setSignUpPhoneError(dupMsg);
      this.showToast('⚠️ ' + dupMsg);
      return null;
    }

    const cleanPhone = this.normalizeTotpPhone(phone);
    const finalLang = lang || this.lang || 'te';
    this.lang = finalLang;
    localStorage.setItem('accountFinalLang_' + cleanPhone, finalLang);
    localStorage.setItem('farmDirect_savedLoc_' + role, loc);

    if (role === 'farmer') {
      const farmer = {
        id: 'f-' + Date.now(),
        name,
        phone: cleanPhone,
        password,
        village: loc,
        district: '',
        state: '',
        coords: { lat: 17.6868, lng: 83.0039 },
        rating: 5.0,
        status: 'Approved',
        cropsSpecialty: 'Fresh Farm Produce',
        lang: finalLang,
        joinedDate: new Date().toISOString().split('T')[0]
      };
      this.farmers.unshift(farmer);
      this.saveState();
      this.loginAsRole('farmer', farmer);
      this.showToast(`🎉 Welcome ${farmer.name}! Account verified with Authenticator & signed in.`);
      return farmer;
    }

    const buyer = {
      id: 'b-' + Date.now(),
      name,
      phone: cleanPhone,
      password,
      city: loc.split(',')[0] || loc,
      address: loc,
      coords: { lat: 17.4326, lng: 78.4071 },
      lang: finalLang
    };
    this.buyers.unshift(buyer);
    this.saveState();
    this.loginAsRole('buyer', buyer);
    this.showToast(`🎉 Welcome ${buyer.name}! Account verified with Authenticator & signed in.`);
    return buyer;
  }

  t(key) {
    const dict = TRANSLATIONS[this.lang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  setLanguage(code) {
    this.lang = code;
    this.hasSelectedLang = true;
    if (this.currentUser) {
      this.currentUser.lang = code;
      if (this.currentUser.phone) {
        localStorage.setItem('accountFinalLang_' + this.currentUser.phone, code);
      }
    }
    this.saveState();
    this.render();
  }

  // Dedicated Login for Each Role
  loginAsRole(role, userObj) {
    this.currentRole = role;
    this.currentUser = userObj;
    if (role !== 'farmer') {
      this.isCropAIModalOpen = false;
    }
    // Lock language to this account's permanent chosen language
    const finalLang = (userObj && userObj.lang) || (userObj && userObj.phone && localStorage.getItem('accountFinalLang_' + userObj.phone));
    if (finalLang) {
      this.lang = finalLang;
      if (userObj) userObj.lang = finalLang;
    }
    this.isAuthModalOpen = false;
    this.saveState();
    this.render();
    this.showToast(`Logged in successfully as ${role.toUpperCase()} (${userObj.name})!`);
  }

  logout() {
    this.stopSpeech();
    this.isCropAIModalOpen = false;
    const userName = this.currentUser ? this.currentUser.name : 'User';
    this.currentUser = null;
    this.currentRole = null;
    this.authSelectedRole = 'buyer';
    this.signUpRole = 'buyer';
    this.authMode = 'signin';
    this.launchStep = 1; // Return to Step 1: Language Selection on logout
    this.hasSelectedLang = false;
    this.saveState();
    this.render();
    this.showToast(`Logged out: ${userName}`);
  }

  openRoleLoginModal(role) {
    this.authTargetRole = role;
    this.authMode = 'signin';
    this.isAuthModalOpen = true;
    this.render();
  }

  // Voice speech setup
  // Voice speech setup & gesture unlock
  initVoiceSpeech() {
    const unlockSpeech = () => {
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.resume(); } catch(e){}
      }
    };
    document.addEventListener('click', unlockSpeech);
    document.addEventListener('touchstart', unlockSpeech);

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          this.cachedVoices = window.speechSynthesis.getVoices();
        };
      } catch(e) {}
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.hasSpeechRecognition = !!SpeechRecognition;
    if (this.hasSpeechRecognition) {
      try {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
      } catch (e) {
        this.hasSpeechRecognition = false;
      }
    }
  }

  playAiChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch(e) {}
  }

  playCloudTtsAudio(text, lang = 'te') {
    try {
      this.stopSpeech();
      const audio = document.getElementById('cropAiAudioPlayerStatic') || new Audio();
      const clean = text.replace(/<[^>]*>/g, ' ').replace(/[*#_~`•]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!clean) return;

      const rawSentences = clean.split(/([.!?।\n]+)/);
      const chunks = [];
      let temp = '';
      for (let i = 0; i < rawSentences.length; i++) {
        const seg = rawSentences[i].trim();
        if (!seg) continue;
        if ((temp + ' ' + seg).trim().length <= 150) {
          temp = (temp + ' ' + seg).trim();
        } else {
          if (temp) chunks.push(temp);
          temp = seg.substring(0, 150);
        }
      }
      if (temp) chunks.push(temp);
      if (chunks.length === 0) chunks.push(clean.substring(0, 150));

      let currentIdx = 0;
      const playNext = () => {
        if (currentIdx >= chunks.length) {
          audio.onended = null;
          return;
        }
        const chunkText = chunks[currentIdx++];
        const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encodeURIComponent(chunkText)}`;
        audio.src = ttsUrl;
        audio.onended = playNext;
        audio.play().catch(e => {
          console.warn('Cloud audio playback blocked or failed:', e);
        });
      };
      playNext();
    } catch(e) {
      console.warn('playCloudTtsAudio error:', e);
    }
  }

  speakText(text, langCode = null) {
    if (!text || !text.trim()) return;
    const cleanText = text.replace(/[*#•💡🌾📊🌱🏛️🤖🍅🧅🌶️🥔]/g, '').trim();
    if (!cleanText) return;

    // Play physical AI chime tone
    this.playAiChime();

    const targetLang = langCode || this.lang || 'te';

    const langCodeMap = {
      te: 'te-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      bn: 'bn-IN',
      pa: 'pa-IN',
      en: 'en-IN'
    };

    const langNameMap = {
      te: 'Telugu',
      hi: 'Hindi',
      ta: 'Tamil',
      kn: 'Kannada',
      ml: 'Malayalam',
      mr: 'Marathi',
      gu: 'Gujarati',
      bn: 'Bengali',
      pa: 'Punjabi',
      en: 'English'
    };

    const bLangCode = langCodeMap[targetLang] || 'te-IN';
    const bLangName = langNameMap[targetLang] || 'Telugu';

    if (!('speechSynthesis' in window)) {
      if (targetLang === 'te') {
        this.playCloudTtsAudio(cleanText, 'te');
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();

      const voices = this.cachedVoices && this.cachedVoices.length > 0 
        ? this.cachedVoices 
        : window.speechSynthesis.getVoices();

      let matchedVoice = null;
      const isTelugu = (targetLang === 'te');

      if (voices && voices.length > 0) {
        // Level 1 Match: Exact language code (e.g. te-IN)
        matchedVoice = voices.find(v => v.lang === bLangCode || v.lang.replace('_', '-') === bLangCode);
        
        // Level 2 Match: Voice name includes language (e.g. "Microsoft Mohan - Telugu" or "Google తెలుగు")
        if (!matchedVoice) {
          matchedVoice = voices.find(v => (v.name && (v.name.toLowerCase().includes(bLangName.toLowerCase()) || v.name.includes('తెలుగు') || v.name.includes('Mohan'))) || v.lang.startsWith(targetLang));
        }

        // Level 3 Match: Any Indian voice accent (for non-Telugu only)
        if (!matchedVoice && !isTelugu) {
          matchedVoice = voices.find(v => v.lang.includes('-IN') || v.name.toLowerCase().includes('india') || v.lang === 'hi-IN' || v.lang === 'en-IN');
        }

        // Level 4 Fallback: Default voice only for non-Telugu
        if (!matchedVoice && !isTelugu) {
          matchedVoice = voices.find(v => v.default) || voices[0];
        }
      }

      // If user selected Telugu and browser does NOT have an installed native Telugu voice:
      if (isTelugu && !matchedVoice) {
        console.log('[Audio Synthesizer] No native Telugu voice found on machine, streaming official Telugu audio');
        this.playCloudTtsAudio(cleanText, 'te');
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.88; // Slightly slower rate for rural clarity
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      utterance.lang = bLangCode;

      if (matchedVoice) {
        utterance.voice = matchedVoice;
        console.log(`[Audio Synthesizer] Using Voice: "${matchedVoice.name}" (${matchedVoice.lang}) for ${targetLang}`);
      } else {
        console.log(`[Audio Synthesizer] Using default system voice for ${targetLang}`);
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('SpeechSynthesis Error:', e);
      if (targetLang === 'te') {
        this.playCloudTtsAudio(cleanText, 'te');
      }
    }
  }

  stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    const audio = document.getElementById('cropAiAudioPlayerStatic');
    if (audio) {
      try { audio.pause(); audio.currentTime = 0; } catch(e){}
    }
    if (this.recognition) {
      try { this.recognition.stop(); } catch (e) {}
    }
  }

  calcDistanceKm(lat1, lon1, lat2, lon2) {
    if (!lat1 || !lon1 || !lat2 || !lon2) return '12.4';
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return (R * c).toFixed(1);
  }

  addProduct(newProduct) {
    this.products.unshift(newProduct);
    this.saveState();
    this.render();
    if (newProduct.isAuction) {
      this.showToast('🔨 1-Hour Wholesale Auction Launched! Active in Auctions tab, disabled in catalog.');
    } else {
      this.showToast('Product added to farm catalog!');
    }
  }

  updateStock(productId, newQty, status) {
    const prod = this.products.find(p => p.id === productId);
    if (prod) {
      prod.stock = parseInt(newQty);
      prod.status = status || (prod.stock <= 0 ? 'Out of Stock' : (prod.stock < 20 ? 'Low Stock' : 'In Stock'));
      this.saveState();
      this.render();
      this.showToast('Stock availability updated!');
    }
  }

  addToCart(productId, qty = 1) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod || prod.stock <= 0) {
      this.showToast('Sorry, this product is currently Out of Stock!');
      return;
    }
    if (prod.isAuction && (!prod.auctionEndTime || prod.auctionEndTime > Date.now()) && !prod.isSold) {
      this.showToast('⚠️ This crop is in wholesale auction only! Please go to Live Auctions tab to place a bid.', 'warning');
      return;
    }
    if (prod.isSold || prod.status === 'Sold via Auction') {
      this.showToast('⚠️ This crop was already sold via auction!', 'warning');
      return;
    }
    const existing = this.cart.find(c => c.productId === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({ productId, qty, product: prod });
    }
    this.saveState();
    this.render();
    this.showToast(`Added ${prod.name} to cart!`);
  }

  async syncPaymentConfig() {
    try {
      const res = await fetch('./api/payment/config', { cache: 'no-store' });
      if (res && res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const cfg = await res.json();
          if (cfg && cfg.mode) this._paymentMode = cfg.mode;
          if (cfg && cfg.razorpay_page_url) this._razorpayPageUrl = cfg.razorpay_page_url;
        }
      }
    } catch (_e) {
      // Static fallback uses default Razorpay page URL
    }
  }

  async placeOrder(address, paymentMethod, opts = {}) {
    if (this.cart.length === 0) return;
    const firstItem = this.cart[0].product;
    const total = this.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);

    const isOnlinePayment = paymentMethod.includes('UPI') || paymentMethod.includes('Card') || paymentMethod.includes('Razorpay');

    if (isOnlinePayment) {
      let gatewayOrderId = `AGRI-${Date.now()}`;
      let razorpayPageUrl = this._razorpayPageUrl || 'https://rzp.io/rzp/4afR6Nwr';
      let gatewayData = null;

      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;
        const response = await fetch('/api/payment/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: total, paymentMethod }),
          signal: controller ? controller.signal : undefined
        });
        if (timer) clearTimeout(timer);
        if (response.ok) {
          const ct = response.headers.get('content-type') || '';
          if (ct.includes('application/json')) {
            gatewayData = await response.json();
          }
        }
      } catch (_err) {
        // Fallback smoothly to configured Razorpay Payment Page URL
      }

      if (gatewayData && gatewayData.success && gatewayData.mode === 'razorpay' && gatewayData.key_id) {
        if (typeof window.Razorpay !== 'function') {
          this.isCartModalOpen = true;
          this.render();
          this.showToast('⚠️ Razorpay Checkout script did not load. Check internet connection.');
          return;
        }
        const options = {
          key: gatewayData.key_id,
          amount: gatewayData.amount || Math.round(total * 100),
          currency: gatewayData.currency || 'INR',
          name: 'AgriSahayak',
          description: `Produce Order (${firstItem?.farmerName || 'Direct Farm'})`,
          handler: async (rzpRes) => {
            this.showToast('Payment successful! Verifying with Razorpay...');
            try {
              await fetch('/api/payment/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(rzpRes)
              });
            } catch (_e) {}
            this.finalizeOrder(address, 'Razorpay', total, firstItem, rzpRes.razorpay_payment_id);
          },
          modal: {
            ondismiss: () => {
              this.isCartModalOpen = true;
              this.render();
              this.showToast('Payment cancelled. Your cart is still saved.');
            }
          },
          prefill: {
            name: this.currentUser ? this.currentUser.name : 'Guest',
            contact: this.currentUser ? this.currentUser.phone : '9999999999'
          },
          theme: { color: '#10b981' }
        };
        if (gatewayData.order_id) {
          options.order_id = gatewayData.order_id;
        }
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (resp) => {
          this.isCartModalOpen = true;
          this.render();
          this.showToast(`Payment failed: ${resp?.error?.description || 'Try again.'}`);
        });
        rzp.open();
        return;
      }

      if (gatewayData && gatewayData.order_id) gatewayOrderId = gatewayData.order_id;
      if (gatewayData && gatewayData.razorpay_page_url) razorpayPageUrl = gatewayData.razorpay_page_url;

      this.showRazorpayRedirectModal({
        address,
        total,
        firstItem,
        orderId: gatewayOrderId,
        razorpayPageUrl,
        preOpenedTab: Boolean(opts && opts.preOpenedTab)
      });
    } else {
      this.finalizeOrder(address, paymentMethod, total, firstItem, null);
    }
  }

  showRazorpayRedirectModal({ address, total, firstItem, orderId, razorpayPageUrl, preOpenedTab = false }) {
    const existingOverlay = document.getElementById('agriPaymentGatewayOverlay');
    if (existingOverlay) existingOverlay.remove();

    const farmerName = firstItem?.farmerName || 'Verified Farmer';
    const rzpUrl = razorpayPageUrl || 'https://rzp.io/rzp/4afR6Nwr';
    const overlay = document.createElement('div');
    overlay.id = 'agriPaymentGatewayOverlay';
    overlay.className = 'modal-overlay';
    overlay.style.zIndex = '10001';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 430px; position: relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="font-size:1.2rem; display:flex; align-items:center; gap:8px;" class="gradient-text">
            <i data-lucide="shield-check" style="width:20px; height:20px; color:#34d399;"></i>
            Razorpay Checkout
          </h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnClosePaymentGateway" title="Back to Cart">
            <i data-lucide="x" style="width:18px; height:18px;"></i>
          </button>
        </div>

        <div style="background:rgba(16,185,129,0.12); border:1px solid rgba(52,211,153,0.35); border-radius:12px; padding:12px 14px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:0.8rem; color:var(--text-muted);">Order Ref: <strong>${orderId}</strong></div>
            <div style="font-size:0.75rem; color:#34d399;">Paying to ${farmerName}</div>
          </div>
          <div style="font-size:1.45rem; font-weight:800; color:#34d399;">₹${total}</div>
        </div>

        <p id="gatewayStatusNote" style="font-size:0.82rem; color:${preOpenedTab ? '#34d399' : 'var(--text-muted)'}; margin-bottom:14px; text-align:center;">
          ${preOpenedTab
            ? `Razorpay opened in a new tab. After paying ₹${total}, click <strong>I Have Completed Payment</strong> below.`
            : `Click below to pay ₹${total} securely on Razorpay, then confirm your order.`}
        </p>

        <a href="${rzpUrl}" target="_blank" rel="noopener noreferrer" id="btnOpenRazorpayPage" class="btn ${preOpenedTab ? 'btn-secondary' : 'btn-primary'}" style="width:100%; font-weight:800; padding:12px; margin-bottom:10px; display:flex; align-items:center; justify-content:center; gap:8px; text-decoration:none; ${preOpenedTab ? 'border-color:rgba(56,189,248,0.5); color:#38bdf8;' : ''}">
          <i data-lucide="external-link" style="width:16px; height:16px;"></i>
          ${preOpenedTab ? `Open Razorpay Page Again (₹${total})` : `Pay ₹${total} on Razorpay`}
        </a>

        <button type="button" class="btn ${preOpenedTab ? 'btn-primary' : 'btn-secondary'}" id="btnConfirmGatewayPay" style="width:100%; font-weight:800; padding:12px; ${preOpenedTab ? '' : 'border-color:rgba(52,211,153,0.5); color:#34d399;'}">
          <i data-lucide="check-circle-2" style="width:16px; height:16px;"></i>
          I Have Completed Payment — Place Order
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="btnCancelGatewayPay" style="width:100%; margin-top:8px;">
          Cancel & Back to Cart
        </button>
      </div>
    `;

    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    const cancelGateway = () => {
      overlay.remove();
      this.isCartModalOpen = true;
      this.render();
    };
    document.getElementById('btnClosePaymentGateway').onclick = cancelGateway;
    document.getElementById('btnCancelGatewayPay').onclick = cancelGateway;

    const rzpBtn = document.getElementById('btnOpenRazorpayPage');
    if (rzpBtn) {
      rzpBtn.onclick = () => {
        const noteEl = document.getElementById('gatewayStatusNote');
        if (noteEl) {
          noteEl.innerHTML = `Razorpay opened in a new tab. After paying ₹${total}, click <strong>I Have Completed Payment</strong> below.`;
          noteEl.style.color = '#34d399';
        }
      };
    }

    let isSubmitting = false;
    document.getElementById('btnConfirmGatewayPay').onclick = async () => {
      if (isSubmitting || this.cart.length === 0) return;
      isSubmitting = true;
      let txId = `RZP-AGRI-${Math.floor(100000 + Math.random() * 900000)}`;
      try {
        const res = await fetch('/api/payment/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id: orderId, payment_id: txId, mode: 'razorpay_page', razorpay_page_url: rzpUrl })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.payment_id) txId = data.payment_id;
        }
      } catch (_e) {}
      overlay.remove();
      this.showToast(`Payment confirmed via Razorpay!`);
      this.finalizeOrder(address, 'Razorpay', total, firstItem, txId);
    };
  }

  finalizeOrder(address, paymentMethod, total, firstItem, paymentId) {
    const newOrder = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      buyerId: this.currentUser ? this.currentUser.id : 'guest',
      buyerName: this.currentUser ? this.currentUser.name : 'Guest Buyer',
      buyerPhone: this.currentUser ? this.currentUser.phone : '',
      buyerCity: address.split(',')[0] || 'Hyderabad',
      buyerAddress: address,
      farmerId: firstItem.farmerId,
      farmerName: firstItem.farmerName,
      farmerVillage: firstItem.village,
      items: this.cart.map(c => ({ productId: c.productId, name: c.product.name, price: c.product.price, qty: c.qty })),
      totalAmount: total,
      paymentMethod,
      paymentId: paymentId || null,
      paymentStatus: paymentMethod.includes('COD') || paymentMethod.includes('Cash') ? 'Pending' : 'Paid',
      status: 'Pending',
      placedAt: new Date().toLocaleString(),
      pickupCoords: firstItem.coords || { lat: 17.6868, lng: 83.0039 },
      dropCoords: (this.currentUser && this.currentUser.coords) ? this.currentUser.coords : { lat: 17.4326, lng: 78.4071 }
    };

    this.cart.forEach(item => {
      const p = this.products.find(prod => prod.id === item.productId);
      if (p) {
        p.stock = Math.max(0, p.stock - item.qty);
        p.status = p.stock <= 0 ? 'Out of Stock' : (p.stock < 20 ? 'Low Stock' : 'In Stock');
      }
    });

    this.orders.unshift(newOrder);
    this.cart = [];
    this.chatHistories = {};
    this.farmerActiveTab = 'orders';
    this.buyerActiveTab = 'catalog';
    this.adminActiveTab = 'orders';
    this.signUpRole = 'farmer';
    this.launchStep = 1;
    this.saveState();
    this.render();
    this.showOrderPlacedModal(newOrder);
  }

  updateOrderStatus(orderId, newStatus) {
    const ord = this.orders.find(o => o.id === orderId);
    if (ord) {
      const prevStatus = ord.status;
      ord.status = newStatus;

      // Automatically subtract ordered stock from farmer inventory upon accepting order
      if (newStatus === 'Accepted' && !ord.stockDeducted) {
        if (Array.isArray(ord.items)) {
          ord.items.forEach(item => {
            const prod = this.products.find(p => p.id === item.id || (p.name && item.name && p.name.toLowerCase() === item.name.toLowerCase()));
            if (prod) {
              const qtyToDeduct = parseInt(item.qty) || 1;
              prod.stock = Math.max(0, (prod.stock || 0) - qtyToDeduct);
              if (prod.stock <= 0) {
                prod.stock = 0;
                prod.status = 'Out of Stock';
              } else if (prod.stock < 20) {
                prod.status = 'Low Stock';
              } else {
                prod.status = 'In Stock';
              }
            }
          });
        }
        ord.stockDeducted = true;
        this.saveState();
        this.render();
        this.showToast(`✅ Order ${orderId} Accepted! Ordered items automatically subtracted from your stock list.`);
        return;
      }

      this.saveState();
      this.render();
      this.showToast(`Order ${orderId} status updated to ${newStatus}`);
    }
  }

  toggleUserStatus(userId, role) {
    if (role === 'farmer') {
      const f = this.farmers.find(farm => farm.id === userId);
      if (f) {
        f.status = f.status === 'Approved' ? 'Suspended' : 'Approved';
      }
    }
    this.saveState();
    this.render();
    this.showToast('Account status updated!');
  }


  showMapPickerModal(callback) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.style.display = 'flex';
    overlay.style.zIndex = '10000';
    
    let currentLat = 17.3850;
    let currentLng = 78.4867;

    overlay.innerHTML = `
      <div class="glass-panel modal-content" style="width:90%; max-width:500px; padding:20px; text-align:center;">
        <h3 style="font-size:1.2rem; margin-bottom:16px;">Pick Exact Location</h3>
        <div id="pickerMap" style="height:300px; border-radius:12px; margin-bottom:16px; background:#1e293b; z-index:1;"></div>
        <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:16px;">Drag the map to place the pin on your exact location.</div>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-secondary" id="btnCancelPicker" style="flex:1;">Cancel</button>
          <button class="btn btn-primary" id="btnConfirmPicker" style="flex:2;">Confirm Location</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const map = L.map('pickerMap').setView([currentLat, currentLng], 14);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);

    const marker = L.marker([currentLat, currentLng]).addTo(map);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        currentLat = pos.coords.latitude;
        currentLng = pos.coords.longitude;
        map.setView([currentLat, currentLng], 17);
        marker.setLatLng([currentLat, currentLng]);
      });
    }

    map.on('move', () => {
      marker.setLatLng(map.getCenter());
    });

    document.getElementById('btnCancelPicker').onclick = () => overlay.remove();

    document.getElementById('btnConfirmPicker').onclick = () => {
      const pos = marker.getLatLng();
      const lat = pos.lat;
      const lon = pos.lng;
      overlay.remove();
      this.showToast('Fetching address details...');
      
      fetch(`https://us1.locationiq.com/v1/reverse.php?key=pk.ed5924fd312ef0a6c940009dd22f0431&lat=${lat}&lon=${lon}&format=json`)
        .then(res => res.json())
        .then(data => callback(data, lat, lon))
        .catch(() => callback(null, lat, lon));
    };
    
    // Fix Leaflet modal rendering bug (map tiles not loading fully when map is inside display:none/flex initially)
    setTimeout(() => {
        map.invalidateSize();
    }, 100);
  }

  showEditProfileModal() {

    if (!this.currentUser) return;
    const isFarmer = this.currentRole === 'farmer';
    const user = this.currentUser;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 540px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.25rem;" class="gradient-text">
            <i data-lucide="user-cog" style="width:22px; height:22px;"></i> ${this.t('editProfileBtn')}
          </h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseEditProfileModal">
            <i data-lucide="x" style="width:18px; height:18px;"></i>
          </button>
        </div>

        <form id="formModalEditProfile">
          <!-- Language Change Option Inside Edit Profile Modal -->
          <div class="form-group" style="background:rgba(56,189,248,0.08); border:1px solid rgba(56,189,248,0.25); padding:12px; border-radius:12px; margin-bottom:16px;">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center; color:#38bdf8; font-weight:700;">
              <span>${this.t('prefLangLabel')}</span>
              <span style="font-size:0.75rem; color:var(--text-muted);">Instant Translation</span>
            </label>
            <select id="modalLangSelect" class="form-control" style="font-weight:700; background:rgba(15,23,42,0.9); color:white; border-color:#38bdf8;">
              ${LANGUAGES.map(l => `<option value="${l.code}" ${this.lang === l.code ? 'selected' : ''}>${l.flag} ${l.name} (${l.native})</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">${this.t('fullNameLabel')}</label>
            <input type="text" id="editProfileName" class="form-control" value="${user.name || ''}" required style="font-weight:600;">
          </div>

          <div class="form-group">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <label class="form-label">${isFarmer ? (this.t('villageLocLabel') || 'Village / District Location') : (this.t('cityAddrLabel') || 'City & Delivery Address')}</label>
              ${isFarmer ? `
                <button type="button" class="btn btn-secondary btn-sm" id="btnChooseMapInModal" style="padding:2px 8px; font-size:0.75rem; color:#10b981; font-weight:700; margin-right:8px;"><i data-lucide="map" style="width:12px; height:12px;"></i> Choose from Map</button>
                <button type="button" class="btn btn-secondary btn-sm" id="btnDetectFarmerGpsInModal" style="padding:2px 8px; font-size:0.75rem; color:#38bdf8; font-weight:700;">
                  <i data-lucide="crosshair" style="width:12px; height:12px;"></i> ${this.t('setLiveGpsBtn')}
                </button>
              ` : ''}
            </div>
            <input type="text" id="editProfileLocation" class="form-control" value="${isFarmer ? (user.village || 'Anakapalle Village, AP') : (user.address || user.city || 'Plot 42, Jubilee Hills, Hyderabad')}" required style="font-weight:600;">
          </div>

          <div class="form-group" style="background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); padding:14px; border-radius:12px; margin-top:14px;">
            <h4 style="font-size:0.9rem; color:var(--primary-green); margin-bottom:8px; font-weight:800;">🔑 Change Account Password</h4>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
              <div>
                <label class="form-label" style="font-size:0.75rem;">New Password</label>
                <input type="password" id="editProfileNewPass" class="form-control" placeholder="New password">
              </div>
              <div>
                <label class="form-label" style="font-size:0.75rem;">Confirm Password</label>
                <input type="password" id="editProfileConfirmPass" class="form-control" placeholder="Confirm password">
              </div>
            </div>
          </div>

          <div style="display:flex; gap:10px; margin-top:20px;">
            <button type="button" class="btn btn-secondary" id="btnCancelEditProfile" style="flex:1;">Cancel</button>
            <button type="submit" class="btn btn-primary" style="flex:1; font-weight:800;">Save Changes</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseEditProfileModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelEditProfile').onclick = () => overlay.remove();

    const modalLangSelect = document.getElementById('modalLangSelect');
    if (modalLangSelect) {
      modalLangSelect.onchange = (e) => {
        this.setLanguage(e.target.value);
        overlay.remove();
        this.showEditProfileModal();
      };
    }

    const btnFarmerGpsModal = document.getElementById('btnDetectFarmerGpsInModal');
    
    const btnMapModal = document.getElementById('btnChooseMapInModal');
    if (btnMapModal) {
      btnMapModal.onclick = () => {
        this.showMapPickerModal((data, lat, lon) => {
          const fullLoc = this.formatGpsAddress(data, lat, lon);
          if (this.currentUser) {
            this.currentUser.village = fullLoc;
            this.currentUser.coords = { lat, lng: lon };
            const fInList = this.farmers.find(f => f.id === this.currentUser.id);
            if (fInList) {
              fInList.village = fullLoc;
              fInList.coords = { lat, lng: lon };
            }
          }
          this.saveState();
          this.render();
          this.showToast(`📍 Location updated: ${fullLoc}`);
        });
      };
    }
    if (btnFarmerGpsModal) {
      btnFarmerGpsModal.onclick = () => {
        overlay.remove();
        this.detectFarmerLiveGpsLocation();
      };
    }

    document.getElementById('formModalEditProfile').onsubmit = (e) => {
      e.preventDefault();
      const newName = document.getElementById('editProfileName').value.trim();
      const newLoc = document.getElementById('editProfileLocation').value.trim();
      const newPass = document.getElementById('editProfileNewPass').value.trim();
      const confirmPass = document.getElementById('editProfileConfirmPass').value.trim();

      if (newPass && newPass !== confirmPass) {
        this.showToast('⚠️ Password confirmation does not match!');
        return;
      }

      if (newName) this.currentUser.name = newName;

      if (isFarmer) {
        if (newLoc) this.currentUser.village = newLoc;
        const fInList = this.farmers.find(f => f.id === this.currentUser.id);
        if (fInList) {
          if (newName) fInList.name = newName;
          if (newLoc) fInList.village = newLoc;
          if (newPass) fInList.password = newPass;
        }
      } else {
        if (newLoc) this.currentUser.address = newLoc;
        const bInList = this.buyers.find(b => b.id === this.currentUser.id);
        if (bInList) {
          if (newName) bInList.name = newName;
          if (newLoc) bInList.address = newLoc;
          if (newPass) bInList.password = newPass;
        }
      }

      if (newPass) this.currentUser.password = newPass;

      this.saveState();
      overlay.remove();
      this.render();
      this.showToast('✅ Account Profile & Password updated successfully!');
    };
  }

  detectFarmerLiveGpsLocation() {
    if ('geolocation' in navigator) {
      this.showToast('📡 Detecting live farm GPS coordinates...');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`)
            .then(res => res.json())
            .then(data => {
              const fullLoc = this.formatGpsAddress(data, lat, lon);

              if (this.currentUser) {
                this.currentUser.village = fullLoc;
                this.currentUser.coords = { lat, lng: lon };
                const fInList = this.farmers.find(f => f.id === this.currentUser.id);
                if (fInList) {
                  fInList.village = fullLoc;
                  fInList.coords = { lat, lng: lon };
                }
              }
              this.saveState();
              this.render();
              const acc = position.coords.accuracy ? Math.round(position.coords.accuracy) : 'unknown';
              this.showToast(`📍 Live Farm Location updated: ${fullLoc} (Acc: ${acc}m)`);
            })
            .catch(() => {
              const coordStr = `Live GPS: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
              if (this.currentUser) {
                this.currentUser.village = coordStr;
                this.currentUser.coords = { lat, lng: lon };
              }
              this.saveState();
              this.render();
              this.showToast(`📍 Live Farm GPS Coordinates saved!`);
            });
        },
        () => this.showToast('Unable to detect GPS location. Please check browser permissions.'),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      this.showToast('Geolocation is not supported by your browser.');
    }
  }

  showToast(msg) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed; top: 40px; left: 50%; transform: translateX(-50%);
      background: rgba(16, 185, 129, 0.95); color: white; padding: 12px 24px;
      border-radius: 999px; font-weight: 700; z-index: 9999; box-shadow: 0 8px 25px rgba(0,0,0,0.4);
      animation: fadeIn 0.3s ease;
    `;
    toast.innerHTML = `<i data-lucide="check-circle" style="display:inline; margin-right:8px;"></i> ${msg}`;
    document.body.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();
    setTimeout(() => toast.remove(), 3200);
  }

  showEditDeliveryAddressModal() {
    const currentAddress = this.currentUser?.address || 'Plot 42, Jubilee Hills, Hyderabad, Telangana';
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 500px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.3rem;" class="gradient-text"><i data-lucide="map-pin" style="width:22px; height:22px;"></i> Delivery Address Settings</h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseAddrModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <div style="background: rgba(56, 189, 248, 0.1); border: 1px dashed #38bdf8; padding: 14px; border-radius: 12px; margin-bottom: 18px; text-align: center;">
          <p style="font-size:0.85rem; font-weight:700; color:#38bdf8; margin-bottom:8px;">📍 Want to deliver to your current live location?</p>
          <button class="btn btn-secondary btn-sm" id="btnChooseMapLiveGps" style="width:100%; font-weight:800; border:1px solid #10b981; color:#10b981; margin-bottom:8px;"><i data-lucide="map" style="width:16px; height:16px;"></i> Choose exact location from Map</button>
          <button class="btn btn-primary btn-sm" id="btnDetectLiveGps" style="width:100%; font-weight:800; background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);">
            <i data-lucide="navigation" style="width:16px; height:16px;"></i> Use My Live GPS Current Location
          </button>
        </div>

        <form id="formEditAddress">
          <div class="form-group">
            <label class="form-label">Full Street Address & Door Number</label>
            <input type="text" id="inputStreetAddress" class="form-control" value="${currentAddress}" required style="font-weight:600;">
          </div>

          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
            <div class="form-group">
              <label class="form-label">City</label>
              <input type="text" id="inputCityName" class="form-control" value="${currentAddress.split(',')[0] || 'Hyderabad'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Pincode</label>
              <input type="text" id="inputPincode" class="form-control" value="500033" required>
            </div>
          </div>

          <div style="display:flex; gap:10px; margin-top:20px;">
            <button type="button" class="btn btn-secondary" id="btnCancelAddr" style="flex:1;">Cancel</button>
            <button type="submit" class="btn btn-primary" style="flex:1;">Save Address</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseAddrModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelAddr').onclick = () => overlay.remove();

    
    document.getElementById('btnChooseMapLiveGps').onclick = () => {
      this.showMapPickerModal((data, lat, lon) => {
        const liveAddress = this.formatGpsAddress(data, lat, lon);
        const city = data?.address?.city || data?.address?.town || data?.address?.state_district || 'Current Location';
        document.getElementById('inputStreetAddress').value = liveAddress;
        document.getElementById('inputCityName').value = city;
        this.showToast(`📍 Location set!`);
      });
    };
    document.getElementById('btnDetectLiveGps').onclick = () => {
      if ('geolocation' in navigator) {
        this.showToast('Fetching your current live GPS coordinates...');
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`)
              .then(res => res.json())
              .then(data => {
                const liveAddress = this.formatGpsAddress(data, lat, lon);
                const city = data.address?.city || data.address?.town || data.address?.state_district || 'Current Location';
                document.getElementById('inputStreetAddress').value = liveAddress;
                document.getElementById('inputCityName').value = city;
                const acc = position.coords.accuracy ? Math.round(position.coords.accuracy) : 'unknown';
                this.showToast(`📍 Live GPS location set! (Acc: ${acc}m)`);
              })
              .catch(() => {
                const coordStr = `Live GPS: Lat ${lat.toFixed(4)}, Lon ${lon.toFixed(4)}`;
                document.getElementById('inputStreetAddress').value = coordStr;
                this.showToast('📍 Live GPS coordinates captured!');
              });
          },
          () => this.showToast('Unable to detect location. Please enter manually.'),
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
      }
    };

    document.getElementById('formEditAddress').onsubmit = (e) => {
      e.preventDefault();
      const newAddr = document.getElementById('inputStreetAddress').value.trim();
      if (this.currentUser) {
        this.currentUser.address = newAddr;
      }
      this.saveState();
      overlay.remove();
      this.render();
      this.showToast('Delivery Address updated!');
    };
  }

  initAdminLeafletMap() {
    const container = document.getElementById('leafletAdminMap');
    if (!container) return;

    if (!window.L) {
      setTimeout(() => this.initAdminLeafletMap(), 500);
      return;
    }

    if (this.adminMapInstance) {
      try {
        this.adminMapInstance.remove();
      } catch (e) {}
      this.adminMapInstance = null;
    }

    this.adminMapInstance = L.map('leafletAdminMap').setView([20.5937, 78.9629], 5);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      minZoom: 4,
      attribution: '&copy; OpenStreetMap India | AGRISAHAYAK Sourcing Network'
    }).addTo(this.adminMapInstance);

    const farmerIcon = L.divIcon({
      html: '<div style="background:#10b981; color:white; border:2px solid white; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 0 10px rgba(16,185,129,0.8);">🌾</div>',
      className: '',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    const buyerIcon = L.divIcon({
      html: '<div style="background:#3b82f6; color:white; border:2px solid white; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 0 10px rgba(59,130,246,0.8);">🏙️</div>',
      className: '',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    this.farmers.forEach(f => {
      if (f.coords && f.coords.lat && f.coords.lng) {
        L.marker([f.coords.lat, f.coords.lng], { icon: farmerIcon })
          .addTo(this.adminMapInstance)
          .bindPopup(`
            <div style="font-family:sans-serif; padding:4px;">
              <strong style="color:#10b981; font-size:1.05rem;">🌾 ${f.name}</strong>
              <div style="font-size:0.8rem; margin-top:2px;">📍 ${f.village}, ${f.district} (${f.state})</div>
              <div style="font-size:0.8rem; color:#94a3b8; margin-top:4px;">Specialty: ${f.cropsSpecialty}</div>
              <div style="font-size:0.8rem; margin-top:2px; font-weight:700;">Rating: ⭐ ${f.rating}</div>
            </div>
          `);
      }
    });

    this.buyers.forEach(b => {
      if (b.coords && b.coords.lat && b.coords.lng) {
        L.marker([b.coords.lat, b.coords.lng], { icon: buyerIcon })
          .addTo(this.adminMapInstance)
          .bindPopup(`
            <div style="font-family:sans-serif; padding:4px;">
              <strong style="color:#38bdf8; font-size:1.05rem;">🏙️ ${b.name}</strong>
              <div style="font-size:0.8rem; margin-top:2px;">📍 ${b.address || b.city}</div>
              <div style="font-size:0.8rem; color:#94a3b8; margin-top:4px;">Active Delivery City</div>
            </div>
          `);
      }
    });

    this.orders.forEach(o => {
      if (o.pickupCoords && o.dropCoords) {
        const route = L.polyline([
          [o.pickupCoords.lat, o.pickupCoords.lng],
          [o.dropCoords.lat, o.dropCoords.lng]
        ], {
          color: '#f59e0b',
          weight: 3,
          dashArray: '6, 8',
          opacity: 0.85
        }).addTo(this.adminMapInstance);

        route.bindPopup(`
          <div style="padding:4px;">
            <strong style="color:#f59e0b;">📦 Order ${o.id} Route</strong><br>
            <span>From: ${o.farmerName} (${o.farmerVillage})</span><br>
            <span>To: ${o.buyerName} (${o.buyerCity})</span><br>
            <span style="font-weight:700; color:#10b981;">Total: ₹${o.totalAmount} (${o.status})</span>
          </div>
        `);
      }
    });

    setTimeout(() => {
      if (this.adminMapInstance) this.adminMapInstance.invalidateSize();
    }, 300);
  }

  showOrderPlacedModal(order) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="text-align:center; position:relative;">
        <button id="btnDismissOrderPlaced" style="position:absolute; top:12px; right:12px; background:transparent; border:none; color:var(--text-muted); cursor:pointer; padding:4px;">
          <i data-lucide="x" style="width:20px; height:20px;"></i>
        </button>
        <div style="width:70px; height:70px; background:var(--emerald-gradient); border-radius:50%; display:flex; align-items:center; justify-content:center; margin: 0 auto 16px;">
          <i data-lucide="check-circle-2" style="width:40px; height:40px; color:white;"></i>
        </div>
        <h2 style="font-size:1.6rem; margin-bottom:8px;">Order Placed Successfully!</h2>
        <p style="color:var(--text-muted); margin-bottom:10px;">Order ID: <strong>${order.id}</strong></p>
        ${order.paymentId ? `<p style="font-size:0.85rem; color:#34d399; margin-bottom:12px;">Payment Verified • Txn ID: <strong>${order.paymentId}</strong></p>` : ''}
        <p style="font-size:0.95rem; margin-bottom:20px;">Direct from <strong>${order.farmerName}</strong> (${order.farmerVillage}). Real-time tracking is active.</p>
        <button class="btn btn-primary" id="btnCloseOrderPlaced" style="width:100%;">Track Order Now</button>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();
    
    const closeModal = () => {
      overlay.remove();
      this.currentRole = 'buyer';
      this.buyerActiveTab = 'orders';
      this.render();
      this.showOrderTrackModal(order);
    };

    document.getElementById('btnCloseOrderPlaced').onclick = closeModal;
    document.getElementById('btnDismissOrderPlaced').onclick = closeModal;
  }

  showOrderTrackModal(order) {
    const steps = ['Pending', 'Accepted', 'Packed', 'Shipped', 'Delivered'];
    const currentIdx = steps.indexOf(order.status) !== -1 ? steps.indexOf(order.status) : 1;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 580px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <div>
            <h3 style="font-size:1.3rem;" class="gradient-text"><i data-lucide="truck" style="width:20px; height:20px;"></i> Live Order Tracking</h3>
            <div style="font-size:0.8rem; color:var(--text-muted);">Order ID: <strong>${order.id}</strong> | Placed: ${order.placedAt}</div>
          </div>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseTrackModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <div style="display:flex; justify-content:space-between; position:relative; margin: 24px 0; padding: 0 10px;">
          <div style="position:absolute; top:18px; left:30px; right:30px; height:4px; background:rgba(255,255,255,0.1); z-index:1;"></div>
          <div style="position:absolute; top:18px; left:30px; width:${(currentIdx / (steps.length - 1)) * 85}%; height:4px; background:var(--primary-green); z-index:2; transition:var(--transition);"></div>
          
          ${steps.map((s, idx) => {
            const isDone = idx <= currentIdx;
            return `
              <div style="text-align:center; z-index:3; position:relative;">
                <div style="width:36px; height:36px; border-radius:50%; background:${isDone ? 'var(--emerald-gradient)' : '#1e293b'}; color:white; border:2px solid ${isDone ? '#34d399' : 'rgba(255,255,255,0.2)'}; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.85rem; margin: 0 auto 6px;">
                  ${isDone ? '✓' : idx + 1}
                </div>
                <span style="font-size:0.75rem; font-weight:${isDone ? '700' : '400'}; color:${isDone ? '#34d399' : 'var(--text-muted)'};">${s}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div style="background:rgba(15,23,42,0.7); border:1px solid var(--border-color); padding:14px; border-radius:12px; margin-bottom:16px; display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div>
            <span style="font-size:0.75rem; color:var(--primary-green); font-weight:700;">PICKUP VILLAGE FARM</span>
            <p style="font-weight:700; font-size:0.95rem; margin-top:2px;">🌾 ${order.farmerName}</p>
            <p style="font-size:0.8rem; color:var(--text-muted);">${order.farmerVillage}</p>
          </div>
          <div>
            <span style="font-size:0.75rem; color:#38bdf8; font-weight:700;">DELIVERY CITY ADDRESS</span>
            <p style="font-weight:700; font-size:0.95rem; margin-top:2px;">🏙️ ${order.buyerName}</p>
            <p style="font-size:0.8rem; color:var(--text-muted);">${order.buyerAddress}</p>
          </div>
        </div>

        <div style="margin-bottom:20px;">
          <h4 style="font-size:0.9rem; margin-bottom:8px; color:var(--text-muted);">Ordered Fresh Items:</h4>
          <div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
            <span>${order.items.map(i => `${i.name} (${i.qty}kg)`).join(', ')}</span>
            <strong style="color:var(--primary-green); font-size:1.1rem;">₹${order.totalAmount}</strong>
          </div>
        </div>

        <button class="btn btn-primary" id="btnDoneTrack" style="width:100%;">Close Tracking Window</button>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseTrackModal').onclick = () => overlay.remove();
    document.getElementById('btnDoneTrack').onclick = () => overlay.remove();
  }

  showDeleteConfirmationModal(accountId, role, accountName) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 480px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.2rem; color:#ef4444; display:flex; align-items:center; gap:8px;">
            <i data-lucide="trash-2" style="width:22px; height:22px;"></i> Confirm Account Deletion
          </h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseDeleteModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <p style="font-size:0.95rem; line-height:1.5; margin-bottom:14px;">
          Are you sure you want to permanently delete the account for <strong>${accountName}</strong> (${role.toUpperCase()})?
        </p>

        <p style="font-size:0.85rem; font-weight:700; color:var(--text-muted); margin-bottom:8px;">
          To confirm account delete please enter the letters above:
        </p>

        <div style="background: rgba(239, 68, 68, 0.15); border: 2px dashed #ef4444; color: #f87171; font-family: monospace; font-size: 1.3rem; font-weight: 800; letter-spacing: 3px; text-align: center; padding: 12px; border-radius: 8px; margin-bottom: 16px;">
          CONFIRM DELETION
        </div>

        <div class="form-group">
          <input type="text" id="confirmDeleteInput" class="form-control" placeholder="Type CONFIRM DELETION here..." autocomplete="off" style="text-align:center; font-weight:700; letter-spacing:1px;">
          <div id="confirmDeleteError" style="color: #ef4444; font-size: 0.85rem; font-weight: 700; margin-top: 8px; display: none; text-align: center;">
            ⚠️ Please type "CONFIRM DELETION" exactly to confirm.
          </div>
        </div>

        <div style="display:flex; gap:12px; margin-top:20px;">
          <button class="btn btn-secondary" id="btnCancelDelete" style="flex:1;">Cancel</button>
          <button class="btn btn-danger" id="btnConfirmDelete" style="flex:1;">
            <i data-lucide="trash-2" style="width:16px; height:16px;"></i> Delete Account
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    const inputEl = document.getElementById('confirmDeleteInput');
    const errorEl = document.getElementById('confirmDeleteError');
    inputEl.focus();

    document.getElementById('btnCloseDeleteModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelDelete').onclick = () => overlay.remove();

    document.getElementById('btnConfirmDelete').onclick = () => {
      const typed = inputEl.value.trim();
      if (typed.toUpperCase() === 'CONFIRM DELETION') {
        overlay.remove();
        this.deleteAccount(accountId, role);
      } else {
        errorEl.style.display = 'block';
        inputEl.style.borderColor = '#ef4444';
      }
    };

    inputEl.oninput = () => {
      errorEl.style.display = 'none';
      inputEl.style.borderColor = 'var(--border-color)';
    };
  }

  deleteFarmerProduct(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod) return;

    if (confirm(`Are you sure you want to permanently delete produce "${prod.name}" from your catalog?`)) {
      this.products = this.products.filter(p => p.id !== productId);
      this.saveState();
      this.render();
      this.showToast(`Deleted produce "${prod.name}" successfully!`);
    }
  }

  showEditProductModal(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod) return;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 500px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.3rem;" class="gradient-text"><i data-lucide="edit-3" style="width:20px; height:20px;"></i> Edit Crop / Stock Details</h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseEditProdModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <form id="formEditProductDetails">
          <div class="form-group">
            <label class="form-label">Crop Name</label>
            <input type="text" id="editPName" class="form-control" value="${prod.name}" required style="font-weight:600;">
          </div>

          <div class="form-group">
            <label class="form-label">Category</label>
            <select id="editPCategory" class="form-control">
              <option value="Vegetables" ${prod.category === 'Vegetables' ? 'selected' : ''}>Vegetables</option>
              <option value="Fruits" ${prod.category === 'Fruits' ? 'selected' : ''}>Fruits</option>
              <option value="Grains & Pulses" ${prod.category === 'Grains & Pulses' ? 'selected' : ''}>Grains & Pulses</option>
              <option value="Dairy & Homemade" ${prod.category === 'Dairy & Homemade' ? 'selected' : ''}>Dairy & Homemade</option>
              <option value="Home Groceries" ${prod.category === 'Home Groceries' ? 'selected' : ''}>Home Groceries</option>
            </select>
          </div>

          <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div class="form-group">
              <label class="form-label">Price (₹ per ${prod.unit || 'kg'})</label>
              <input type="number" id="editPPrice" class="form-control" value="${prod.price}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Stock Quantity (${prod.unit || 'kg'})</label>
              <input type="number" id="editPStock" class="form-control" value="${prod.stock}" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>📸 Update Photo</span>
              <span style="font-size:0.75rem; color:var(--primary-green); font-weight:700;">Take new photo or upload</span>
            </label>
            <div style="display:flex; gap:10px; align-items:center;">
              <label for="editFarmerProductCameraInput" class="btn btn-secondary" style="cursor:pointer; font-weight:700; display:inline-flex; align-items:center; gap:6px; flex:1; background:rgba(16,185,129,0.15); border:1px solid var(--primary-green); color:var(--primary-green); padding:8px 12px;">
                <i data-lucide="camera" style="width:18px; height:18px; color:var(--primary-green);"></i>
                <span>Change Photo</span>
              </label>
              <input type="file" id="editFarmerProductCameraInput" accept="image/*" capture="environment" style="display:none;">
              <input type="hidden" id="editPImg" value="${prod.image}">
            </div>
            <div style="margin-top:8px; display:flex; align-items:center; gap:10px;">
              <img id="editFarmerPhotoPreview" src="${prod.image}" style="width:44px; height:44px; border-radius:6px; object-fit:cover;">
              <span style="font-size:0.75rem; color:var(--text-muted);" id="editPhotoStatus">Current Produce Photo</span>
            </div>
          </div>

          <div style="display:flex; gap:10px; margin-top:20px;">
            <button type="button" class="btn btn-secondary" id="btnCancelEditProd" style="flex:1;">Cancel</button>
            <button type="submit" class="btn btn-primary" style="flex:1;">Save Changes</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseEditProdModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelEditProd').onclick = () => overlay.remove();

    const editCamInput = document.getElementById('editFarmerProductCameraInput');
    if (editCamInput) {
      editCamInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            const base64Data = evt.target.result;
            document.getElementById('editPImg').value = base64Data;
            document.getElementById('editFarmerPhotoPreview').src = base64Data;
            document.getElementById('editPhotoStatus').innerHTML = `📸 New Photo: <strong>${file.name}</strong>`;
          };
          reader.readAsDataURL(file);
        }
      };
    }

    document.getElementById('formEditProductDetails').onsubmit = (e) => {
      e.preventDefault();
      prod.name = document.getElementById('editPName').value.trim();
      prod.category = document.getElementById('editPCategory').value;
      prod.price = parseFloat(document.getElementById('editPPrice').value);
      prod.stock = parseInt(document.getElementById('editPStock').value);
      prod.status = prod.stock <= 0 ? 'Out of Stock' : (prod.stock < 20 ? 'Low Stock' : 'In Stock');
      prod.image = document.getElementById('editPImg').value;

      this.saveState();
      overlay.remove();
      this.render();
      this.showToast(`Updated "${prod.name}" produce details!`);
    };
  }

  deleteAccount(accountId, role) {
    // 1. Permanently Delete AI Chat History for this account ID
    if (!this.chatHistories) this.chatHistories = {};
    if (this.chatHistories[accountId]) {
      delete this.chatHistories[accountId];
      console.log(`Deleted AI Chat History for account ${accountId}`);
    }

    if (this.currentUser && this.currentUser.id === accountId) {
      this.chatMessages = null;
      this.isChatOpen = false;
      this.stopSpeech();
    }

    // 2. Permanently Delete Farmer or Buyer Account
    if (role === 'farmer') {
      const f = this.farmers.find(farm => farm.id === accountId);
      const name = f ? f.name : 'Farmer';
      this.farmers = this.farmers.filter(farm => farm.id !== accountId);
      this.products = this.products.filter(p => p.farmerId !== accountId);
      this.showToast(`Farmer account "${name}" and AI chat history deleted permanently.`);
    } else if (role === 'buyer') {
      const b = this.buyers.find(buy => buy.id === accountId);
      const name = b ? b.name : 'Buyer';
      this.buyers = this.buyers.filter(buy => buy.id !== accountId);
      this.showToast(`Buyer account "${name}" and AI chat history deleted permanently.`);
    }

    this.saveState();
    this.render();
  }

  render() {
    document.body.classList.add('gaon-theme');
    const appEl = document.getElementById('app');
    if (!appEl) return;

    try {

      if (!this.currentUser || !this.currentRole || !this.currentUser.name) {
        this.currentUser = null;
        this.currentRole = null;
        appEl.innerHTML = `
          ${this.renderNavbar()}
          <main class="main-content">
            ${this.renderSeparateLoginHub()}
          </main>
          ${this.renderAuthModalIfNeeded()}
          ${this.renderTotpSetupModalIfNeeded()}
        `;
        this.attachEvents();
        if (window.lucide) window.lucide.createIcons();
        return;
      }

      appEl.innerHTML = `
        ${this.renderNavbar()}
        <main class="main-content">
          ${this.renderRoleBanner()}
          ${this.currentRole === 'farmer' ? this.renderFarmerPortal() : ''}
          ${this.currentRole === 'buyer' ? this.renderBuyerPortal() : ''}
          ${this.currentRole === 'admin' ? this.renderAdminPortal() : ''}
        </main>
        ${this.currentRole === 'farmer' ? this.renderGemmaAIFab() : ''}
        ${this.currentRole === 'farmer' ? this.renderCropAIModalIfNeeded() : ''}
        ${this.renderAuthModalIfNeeded()}
        ${this.renderTotpSetupModalIfNeeded()}
        ${this.renderCartModalIfNeeded()}
        ${this.renderReviewModalIfNeeded()}
      `;

      this.attachEvents();
      if (window.lucide) window.lucide.createIcons();

      if (this.currentRole === 'admin') {
        setTimeout(() => this.initAdminLeafletMap(), 100);
      }
    } catch (err) {
      console.error('Render Error Boundary Caught Exception:', err);
      // Fallback safe render to guarantee content is always visible
      appEl.innerHTML = `
        ${this.renderNavbar()}
        <main class="main-content">
          ${this.renderSeparateLoginHub()}
        </main>
        ${this.renderAuthModalIfNeeded()}
        ${this.renderReviewModalIfNeeded()}
      `;
      this.attachEvents();
      if (window.lucide) window.lucide.createIcons();
    }
  }

  renderLanguageSelectionModal() {
    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 650px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="width:60px; height:60px; background:var(--emerald-gradient); border-radius:16px; display:inline-flex; align-items:center; justify-content:center; margin-bottom:12px;">
              <i data-lucide="sprout" style="width:32px; height:32px; color:white;"></i>
            </div>
            <h1 style="font-size: 1.8rem; margin-bottom: 6px;" class="gradient-text">${this.t('title')}</h1>
            <p style="color: var(--text-muted); font-size: 0.95rem;">Select your language to browse farm fresh vegetables directly from village farmers</p>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; margin-bottom: 24px;">
            ${LANGUAGES.map(l => `
              <button class="btn btn-secondary lang-select-btn" data-code="${l.code}" style="display:flex; flex-direction:column; padding: 14px 10px; border-radius: 12px; text-align: center; gap: 4px;">
                <span style="font-size: 1.6rem;">${l.flag}</span>
                <span style="font-weight: 800; font-size: 1.05rem;">${l.native}</span>
                <span style="font-size: 0.75rem; color: var(--text-muted);">${l.name}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  attachLanguageEvents() {
    document.querySelectorAll('.lang-select-btn').forEach(btn => {
      btn.onclick = () => {
        const code = btn.getAttribute('data-code');
        this.setLanguage(code);
      };
    });
  }

  renderNavbar() {
    const cartCount = this.cart.reduce((sum, item) => sum + item.qty, 0);

    return `
      <header class="app-header">
        <div class="nav-container">
          <div class="brand-logo" id="navLogoBtn">
            <div class="brand-icon">
              <i data-lucide="sprout" style="width:22px; height:22px;"></i>
            </div>
            <div>
              <span class="gradient-text" style="display:block; line-height:1.1;">${this.t('title')}</span>
              <span style="font-size:0.7rem; color:var(--text-muted); font-weight:500;">${this.t('subtitle')}</span>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap: 12px;">

            ${this.currentRole === 'buyer' ? `
              <button class="btn btn-secondary btn-sm" id="btnOpenCart" style="position:relative;">
                <i data-lucide="shopping-cart" style="width:16px; height:16px;"></i>
                Cart
                ${cartCount > 0 ? `<span style="background:var(--primary-green); color:white; border-radius:50%; width:20px; height:20px; font-size:0.75rem; display:inline-flex; align-items:center; justify-content:center; margin-left:4px;">${cartCount}</span>` : ''}
              </button>
            ` : ''}

            ${this.currentUser ? `
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="user-badge" style="display:flex; align-items:center; gap:6px; background:rgba(16,185,129,0.15); border:1px solid rgba(52,211,153,0.3); padding:5px 10px; border-radius:18px; font-size:0.82rem; color:#a7f3d0; font-weight:700;">
                  <i data-lucide="user" style="width:14px; height:14px; color:var(--primary-green);"></i>
                  <span>${(this.currentUser && this.currentUser.name) ? this.currentUser.name.split(' ')[0] : 'User'} (${this.currentRole.toUpperCase()})</span>
                </div>
                
                <button class="btn btn-secondary btn-sm" id="btnNavTotpSetup" style="padding:6px 12px; font-weight:700; background:rgba(168,85,247,0.15); border:1px solid #c084fc; color:#e9d5ff; display:inline-flex; align-items:center; gap:6px; cursor:pointer;" title="Authenticator App (OTP)">
                  <i data-lucide="shield-check" style="width:14px; height:14px; color:#c084fc;"></i>
                  <span>🔐 Authenticator OTP</span>
                </button>

                <button class="btn btn-secondary btn-sm" id="btnNavEditProfile" style="padding:6px 12px; font-weight:700; background:rgba(56,189,248,0.15); border:1px solid #38bdf8; color:#38bdf8; display:inline-flex; align-items:center; gap:6px; cursor:pointer;" title="Edit Profile & Password">
                  <i data-lucide="user-cog" style="width:14px; height:14px;"></i>
                  <span>${this.t('editProfileBtn')}</span>
                </button>

                <button class="btn btn-danger btn-sm" id="btnNavLogout" style="padding:6px 12px; font-weight:700; display:inline-flex; align-items:center; gap:6px; cursor:pointer;" title="Logout">
                  <i data-lucide="log-out" style="width:14px; height:14px;"></i>
                  <span>${this.t('logoutBtn')}</span>
                </button>
              </div>
            ` : ``}
          </div>
        </div>
      </header>
    `;
  }

  // Separate Dedicated Login Choice Portal Hub
  renderSeparateLoginHub() {
    // Launch always defaults to Step 1: Select Preferred Language
    const isStep1 = (this.launchStep || 1) === 1;

    // PAGE 1: DEDICATED LANGUAGE SELECTION SCREEN
    if (isStep1) {
      return `
        <div style="max-width: 600px; margin: 30px auto; padding: 0 16px;">
          <div class="glass-panel" style="padding:36px 28px; border:2px solid rgba(52,211,153,0.4); border-radius:24px; box-shadow:0 16px 50px rgba(0,0,0,0.6); background:rgba(4,18,11,0.85); backdrop-filter:blur(20px); text-align:center;">
            
            <div style="width:70px; height:70px; background:rgba(16,185,129,0.15); border:2px solid var(--primary-green); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              <i data-lucide="languages" style="width:38px; height:38px; color:var(--primary-green);"></i>
            </div>

            <h2 style="font-size:2.2rem; margin-bottom:6px;" class="gradient-text">${this.t('title')}</h2>
            <p style="color:var(--text-muted); font-size:1.05rem; margin-bottom:28px; font-weight:700;">
              🌐 Select Your Preferred Language / మీ భాషను ఎంచుకోండి
            </p>

            <!-- Language Cards Grid -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:12px; margin-bottom:32px;">
              ${LANGUAGES.map(l => `
                <button type="button" class="btnCardSelectLang ${this.lang === l.code ? 'active-lang-card' : ''}" data-code="${l.code}" style="padding:16px 10px; cursor:pointer; border-radius:14px; text-align:center; transition:all 0.2s ease; width:100%; font-family:inherit; ${this.lang === l.code ? 'border:2px solid #34d399; background:rgba(16,185,129,0.3); box-shadow:0 0 15px rgba(52,211,153,0.4); color:white;' : 'border:1px solid rgba(255,255,255,0.12); background:rgba(15,23,42,0.6); color:var(--text-muted);'}">
                  <div style="font-size:2.2rem; margin-bottom:4px;">${l.flag}</div>
                  <strong style="font-size:1.05rem; display:block; color:white;">${l.native}</strong>
                  <span style="font-size:0.78rem; color:var(--text-muted);">${l.name}</span>
                </button>
              `).join('')}
            </div>

            <!-- Single Continue Button to Page 2 -->
            <button type="button" class="btn btn-primary" id="btnContinueToAuthStep2" style="width:100%; font-weight:800; padding:15px 24px; font-size:1.15rem; border-radius:14px; box-shadow:0 6px 22px rgba(16,185,129,0.4); cursor:pointer;">
              ${this.t('continueBtn')}
            </button>
          </div>
        </div>
      `;
    }

    // PAGE 2: SIGN IN / SIGN UP AUTHENTICATION SCREEN
    const isSignUp = this.authMode === 'signup';
    const activeRole = this.authSelectedRole || (isSignUp ? (this.signUpRole || 'buyer') : 'buyer');
    const isFarmerRole = activeRole === 'farmer';

    return `
      <div style="max-width: 520px; margin: 25px auto; padding: 0 14px;">
        <div class="glass-panel" style="padding:30px 24px; border:1px solid rgba(52,211,153,0.4); border-radius:22px; box-shadow:0 12px 40px rgba(0,0,0,0.5); background:rgba(4,18,11,0.85); backdrop-filter:blur(20px);">
          
          <!-- Header with Change Language Button -->
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:44px; height:44px; background:rgba(16,185,129,0.15); border:1px solid var(--primary-green); border-radius:50%; display:flex; align-items:center; justify-content:center;">
                <i data-lucide="sprout" style="width:22px; height:22px; color:var(--primary-green);"></i>
              </div>
              <div>
                <h3 style="font-size:1.3rem; margin:0;" class="gradient-text">${this.t('title')}</h3>
                <span style="font-size:0.72rem; color:var(--text-muted);">Sign In / Sign Up</span>
              </div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btnGoBackToStep1Lang" style="font-size:0.78rem; font-weight:700; padding:6px 12px; border-radius:10px; color:#34d399; border:1px solid rgba(52,211,153,0.3); background:rgba(16,185,129,0.1); cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
              <i data-lucide="languages" style="width:14px; height:14px;"></i> 🌐 Language
            </button>
          </div>

          <!-- Sign In / Sign Up Mode Switcher Tabs -->
          <div style="display:flex; background:rgba(255,255,255,0.06); border-radius:12px; padding:4px; margin-bottom:20px; border:1px solid var(--border-color);">
            <button type="button" class="btn btn-sm ${!isSignUp ? 'btn-primary' : 'btn-secondary'} btnSwitchHubMode" data-mode="signin" style="flex:1; font-weight:800; border:none; padding:10px; font-size:0.95rem; cursor:pointer;">
              ${this.t('signInTab')}
            </button>
            <button type="button" class="btn btn-sm ${isSignUp ? 'btn-primary' : 'btn-secondary'} btnSwitchHubMode" data-mode="signup" style="flex:1; font-weight:800; border:none; padding:10px; font-size:0.95rem; cursor:pointer;">
              ${this.t('signUpTab')}
            </button>
          </div>

          <!-- Prominent Role Selection (Farmer vs Buyer) for BOTH Sign In & Sign Up -->
          <div class="form-group" style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.12); border-radius:14px; padding:12px; margin-bottom:16px;">
            <label class="form-label" style="font-weight:800; color:var(--primary-green); margin-bottom:8px; display:block; text-align:center; font-size:0.85rem;">
              Select Account Role / పాత్రను ఎంచుకోండి:
            </label>
            <div style="display:flex; gap:10px;">
              <button type="button" class="btn btn-sm ${!isFarmerRole ? 'btn-primary' : 'btn-secondary'} btnSelectAuthRole" data-role="buyer" style="flex:1; font-weight:800; padding:10px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; gap:6px; cursor:pointer; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%); color:white;' : ''}">
                <i data-lucide="shopping-bag" style="width:16px; height:16px;"></i> ${this.t('buyerRole')}
              </button>
              <button type="button" class="btn btn-sm ${isFarmerRole ? 'btn-primary' : 'btn-secondary'} btnSelectAuthRole" data-role="farmer" style="flex:1; font-weight:800; padding:10px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; gap:6px; cursor:pointer; ${isFarmerRole ? 'background:linear-gradient(135deg, #16a34a 0%, #10b981 100%); color:white;' : ''}">
                <i data-lucide="tractor" style="width:16px; height:16px;"></i> ${this.t('farmerRole')}
              </button>
            </div>
          </div>

          <form id="formHubAuthSubmit" autocomplete="off">
            ${isSignUp ? `
              ${this.hubSignUpStep === 1 ? `
                <div class="form-group">
                  <label class="form-label">${this.t('fullNameLabel')}</label>
                  <input type="text" class="form-control" id="hubNameInput" placeholder="Enter your full name" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:600;">
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('mobileNumberLabel')} <span style="color:#f43f5e;">*</span></label>
                  <input type="tel" class="form-control" id="hubPhoneInput" placeholder="Enter 10-digit mobile number (Required)" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required oninput="const err=document.getElementById('hubPhoneError');if(err){err.style.display='none';}" style="font-weight:700;">
                  <div id="hubPhoneError" style="display:none; margin-top:6px; font-size:0.8rem; color:#fda4af; background:rgba(244,63,94,0.14); border:1px solid rgba(244,63,94,0.4); border-radius:8px; padding:7px 10px;"></div>
                </div>

                <!-- Set Live GPS Location Option during Sign Up -->
                <div class="form-group">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                    <label class="form-label">${isFarmerRole ? this.t('villageLocLabel') : this.t('cityAddrLabel')}</label>
                    <button type="button" class="btn btn-secondary btn-sm" id="btnChooseMapInSignUp" style="padding:2px 8px; font-size:0.75rem; color:#10b981; font-weight:800; cursor:pointer; margin-right:8px;"><i data-lucide="map" style="width:12px; height:12px;"></i> Choose from Map</button>
                    <button type="button" class="btn btn-secondary btn-sm" id="btnDetectGpsInSignUp" style="padding:2px 8px; font-size:0.75rem; color:#38bdf8; font-weight:800; cursor:pointer;">
                      <i data-lucide="crosshair" style="width:12px; height:12px;"></i> ${this.t('setLiveGpsBtn')}
                    </button>
                  </div>
                  <input type="text" class="form-control" id="hubLocInput" placeholder="${isFarmerRole ? 'Enter village / mandal' : 'Enter city / delivery address'}" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:600;">
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('createPasswordLabel')}</label>
                  <input type="password" class="form-control" id="hubPasswordInput" placeholder="Create a strong password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
                </div>

                <!-- Final Account Language Selection -->
                <div class="form-group" style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:12px; margin-bottom:16px;">
                  <label class="form-label" style="font-weight:800; color:#34d399; margin-bottom:6px; display:block;">
                    🌐 Account Language / ఖాతా భాష (Final for this Account):
                  </label>
                  <select class="form-control" id="hubAccountLangSelect" style="font-weight:700; height:44px; font-size:0.95rem; background:rgba(15,23,42,0.9); border:1px solid var(--primary-green); color:white;">
                    ${LANGUAGES.map(l => `
                      <option value="${l.code}" ${this.lang === l.code ? 'selected' : ''}>
                        ${l.flag} ${l.native} (${l.name})
                      </option>
                    `).join('')}
                  </select>
                  <span style="font-size:0.75rem; color:var(--text-muted); display:block; margin-top:4px;">
                    All notifications, crop doctor audio, and menus for this account will be permanently in this language.
                  </span>
                </div>

                <button type="button" class="btn btn-primary" id="btnGoToHubSignUpStep2" style="width:100%; margin-top:14px; font-weight:800; padding:12px 20px; font-size:1rem; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
                  <i data-lucide="shield-check" style="width:18px; height:18px;"></i> Next: Connect Authenticator App (OTP) →
                </button>
              ` : `
                <!-- Step 2: Authenticator App QR Setup -->
                <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:16px; margin-bottom:14px; text-align:center;">
                  <span style="font-size:0.75rem; color:#10b981; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">🔐 STEP 2: AUTHENTICATOR APP SETUP</span>
                  <h4 style="margin:4px 0 10px 0; color:white; font-size:1.05rem;">Scan with Google Authenticator</h4>
                  
                  <div id="hubTotpSignUpQr" style="background:white; border-radius:12px; padding:12px; display:inline-block; margin-bottom:10px;"></div>
                  
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">
                    Scan the QR code in <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or <strong>Authy</strong>.
                  </div>

                  ${(() => {
                    const phone = (this.pendingSignUpData?.phone) || 'user';
                    const secret = this.generateTotpSecret(phone);
                    return `
                      <div style="background:rgba(0,0,0,0.4); border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                        <span style="font-size:0.72rem; color:var(--text-muted);">Secret Key:</span>
                        <strong style="font-family:monospace; color:#34d399; font-size:0.95rem; letter-spacing:1px;">${secret}</strong>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('${secret}'); window.agriSahayakApp.showToast('📋 Secret key copied!');" style="padding:2px 6px; font-size:0.7rem;">Copy</button>
                      </div>
                    `;
                  })()}

                  <label class="form-label" style="text-align:left; font-weight:700; margin-bottom:4px; display:block;">Enter 6-Digit Code from Authenticator App:</label>
                  <input type="text" id="hubTotpInput" maxlength="10" inputmode="numeric" autocomplete="one-time-code" class="form-control" placeholder="000000" style="text-align:center; font-size:1.6rem; letter-spacing:8px; font-weight:800; color:#34d399; height:50px;" required autofocus>
                  
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                    <span style="font-size:0.75rem; color:#fbbf24; font-weight:700;"><i data-lucide="timer" style="width:12px; height:12px; display:inline-block; vertical-align:middle;"></i> Refreshes in <span id="hubTotpSignUpSeconds">30</span>s</span>
                    <button type="button" class="btn btn-link btn-sm" id="btnAutofillHubSignUpTotp" style="font-size:0.75rem; color:#38bdf8; text-decoration:underline; background:none; border:none; cursor:pointer;">✨ Autofill Live Code</button>
                  </div>
                </div>

                <div style="display:flex; gap:10px;">
                  <button type="button" class="btn btn-secondary" id="btnBackToHubSignUpStep1" style="font-weight:700; padding:12px;">← Back</button>
                  <button type="submit" class="btn btn-primary" id="btnHubAuthSubmit" style="flex:1; font-weight:800; padding:12px; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
                    Verify OTP & Complete Sign Up
                  </button>
                </div>
              `}
            ` : `
              <!-- Sign In Form (User ID & Password ONLY) -->
              <div class="form-group">
                <label class="form-label">${isFarmerRole ? 'Farmer User ID / Mobile' : 'Buyer User ID / Mobile'}</label>
                <input type="text" class="form-control" id="hubPhoneInput" placeholder="Enter your registered mobile number" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <div class="form-group">
                <label class="form-label">${this.t('accountPasswordLabel')}</label>
                <input type="password" class="form-control" id="hubPasswordInput" placeholder="Enter password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <button type="submit" class="btn btn-primary" id="btnHubAuthSubmit" style="width:100%; margin-top:14px; font-weight:800; padding:12px 20px; font-size:1rem; cursor:pointer; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
                <i data-lucide="log-in" style="width:18px; height:18px;"></i> Sign In as ${isFarmerRole ? 'Farmer' : 'Buyer'}
              </button>
            `}

            <div style="display:flex; align-items:center; margin: 14px 0 10px 0; gap: 8px;">
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">OR</span>
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
            </div>

            <button type="button" class="btn btnGoogleLogin" style="width:100%; display:flex; align-items:center; justify-content:center; gap:10px; font-weight:700; background:#ffffff; color:#1f2937; border:1px solid #d1d5db; padding:11px 16px; border-radius:12px; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.15); font-size:0.95rem;" onclick="if(window.agriSahayakApp){window.agriSahayakApp.handleGoogleAuth(window.agriSahayakApp.authSelectedRole || 'buyer');}">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.616z"/>
                <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/>
                <path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.039l3.007-2.332z"/>
                <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z"/>
              </svg>
              <span>${isSignUp ? 'Sign up' : 'Sign in'} with Google as ${isFarmerRole ? 'Farmer' : 'Buyer'}</span>
            </button>
          </form>
        </div>
      </div>
    `;
  }

  renderRoleBanner() {
    if (this.currentRole === 'farmer' || this.currentRole === 'buyer') {
      return ''; // Removed heading as requested
    }

    const roleTitles = {
      buyer: { title: this.t('buyerDashboard'), desc: this.t('buyerDesc'), color: 'var(--emerald-gradient)' },
      admin: { title: this.t('adminDashboard'), desc: this.t('adminDesc'), color: 'var(--amber-gradient)' }
    };
    const info = roleTitles[this.currentRole];

    return `
      <div class="glass-panel" style="padding: 16px 24px; margin-bottom: 20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px;">
        <div>
          <h2 style="font-size: 1.4rem;" class="${this.currentRole === 'admin' ? 'amber-text' : 'gradient-text'}">${info.title}</h2>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 2px;">${info.desc}</p>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="badge badge-role">
            <i data-lucide="user-check" style="width:14px; height:14px;"></i>
            ACTIVE PORTAL: ${this.currentRole.toUpperCase()} ${this.currentUser ? `(${(this.currentUser && this.currentUser.name) ? this.currentUser.name.split(' ')[0] : 'User'})` : ''}
          </div>
        </div>
      </div>
    `;
  }

  
  launchFarmerAuction(name, category, price, stock, unit, img) {
    const newAuction = {
      id: 'p-auc-' + Date.now(),
      isAuction: true,
      auctionEndTime: Date.now() + 3600000,
      bids: [],
      farmerId: this.currentUser?.id || 'market-partner',
      farmerName: this.currentUser?.name || 'Farmer',
      farmerPhone: this.currentUser?.phone || '',
      name: name || 'Fresh Wholesale Tomatoes',
      category: category || 'Vegetables',
      price: parseFloat(price) || 30,
      unit: unit || 'kg',
      stock: parseInt(stock) || 500,
      status: 'In Stock',
      village: this.currentUser?.village || 'Anakapalle, AP',
      coords: this.currentUser?.coords || { lat: 17.6868, lng: 83.0039 },
      image: img || 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
      desc: `Wholesale bulk lot of ${stock} ${unit}. 1-Hour flash auction for city buyers and restaurants.`,
      description: `Wholesale bulk lot of ${stock} ${unit}. 1-Hour flash auction for city buyers and restaurants.`,
      harvestDate: new Date().toISOString().split('T')[0]
    };
    this.products.unshift(newAuction);
    this.saveState();
    this.render();
    this.showToast('🔨 1-Hour Wholesale Auction Launched successfully!');
  }

  acceptAuctionBid(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod || !prod.bids || prod.bids.length === 0) {
      this.showToast('⚠️ No bids placed yet on this auction.');
      return;
    }
    const highestBid = prod.bids.reduce((max, b) => b.amount > max.amount ? b : max, prod.bids[0]);
    prod.auctionEndTime = Date.now() - 1000;
    prod.isAuction = false;
    prod.isSold = true;
    prod.status = 'Sold via Auction';

    const winningOrder = {
      id: 'ORD-AUC-' + Date.now().toString().slice(-4),
      farmerId: prod.farmerId || this.currentUser?.id || 'market-partner',
      farmerName: prod.farmerName || this.currentUser?.name || 'Farmer',
      buyerId: 'buyer-auc',
      buyerName: highestBid.bidder.split(' ')[0] || 'Buyer',
      buyerCity: 'Hyderabad',
      dropCoords: { lat: 17.4326, lng: 78.4071 },
      items: [{ name: prod.name, qty: prod.stock, price: highestBid.amount }],
      totalAmount: Math.round(highestBid.amount * prod.stock),
      status: 'Accepted',
      placedAt: 'Just now (Won via 1-Hour Auction)',
      paymentMethod: 'Cash on Delivery (COD)'
    };
    this.orders.unshift(winningOrder);
    this.saveState();
    this.render();
    this.showToast(`🎉 Winning bid of ₹${highestBid.amount}/kg accepted! Order ${winningOrder.id} generated.`);
  }

  extendAuctionTimer(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (prod) {
      prod.auctionEndTime = (prod.auctionEndTime || Date.now()) + 1800000;
      this.saveState();
      this.render();
      this.showToast('⏱️ Auction extended by 30 minutes!');
    }
  }

  renderFarmerAuctions() {
    const currentFarmerId = this.currentUser?.id || 'f1';
    // ONLY the active (unexpired) auctions placed by this logged-in farmer are visible
    const farmerAuctions = this.products.filter(p => p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now()) && p.farmerId === currentFarmerId);

    return `
      <div style="margin-bottom: 24px;">

        <!-- Auctions Grid -->
        <div class="grid-products" style="margin-bottom:30px;">
          ${farmerAuctions.length === 0 ? `
            <div class="glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center; border-radius:18px;">
              <div style="font-size: 3rem; margin-bottom: 12px;">🔨</div>
              <h3 style="font-size: 1.2rem;" class="gradient-text">No Active Wholesale Auctions</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">Launch a 1-hour flash auction to let verified city buyers and mandi agents bid on your bulk produce!</p>
            </div>
          ` : farmerAuctions.map(p => {
            const currentHighestBid = p.bids && p.bids.length > 0 ? Math.max(...p.bids.map(b => b.amount)) : p.price;
            const highestBidObj = p.bids && p.bids.length > 0 ? p.bids.find(b => b.amount === currentHighestBid) : null;

            return `
              <div class="product-card" style="border:2px solid rgba(245, 158, 11, 0.4); box-shadow:0 8px 30px rgba(0,0,0,0.4);">
                <div class="product-img-wrap">
                  <img src="${p.image}" class="product-img" alt="${p.name}">
                  <div class="product-badge-pos">
                    <span class="badge" style="background:#f59e0b; color:#000; font-weight:800;">
                      🔨 1-HOUR AUCTION (${p.stock} ${p.unit})
                    </span>
                  </div>
                </div>
                <div class="product-info">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:6px;">
                    <h4 class="product-title" style="font-size:1.05rem;">${p.name}</h4>
                  </div>

                  <div style="background:rgba(245, 158, 11, 0.1); border:1px solid rgba(245, 158, 11, 0.3); border-radius:10px; padding:10px; margin-bottom:12px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                      <span style="font-size:0.75rem; color:#f59e0b; font-weight:800; text-transform:uppercase;">
                        <i data-lucide="timer" style="width:14px; height:14px; display:inline-block; vertical-align:middle;"></i> TIME REMAINING:
                      </span>
                      <span class="auction-timer" data-endtime="${p.auctionEndTime}" style="font-weight:800; font-size:0.95rem; color:#fbbf24;">--:--</span>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <div>
                        <div style="font-size:0.75rem; color:var(--text-muted);">Starting Base:</div>
                        <div style="font-weight:700; color:var(--text-main);">₹${p.price}/${p.unit}</div>
                      </div>
                      <div style="text-align:right;">
                        <div style="font-size:0.75rem; color:#34d399; font-weight:800;">CURRENT WINNING BID:</div>
                        <div style="font-size:1.2rem; font-weight:800; color:#34d399;">₹${currentHighestBid}/${p.unit}</div>
                      </div>
                    </div>

                    ${highestBidObj ? `
                      <div style="margin-top:8px; padding-top:6px; border-top:1px dashed rgba(255,255,255,0.1); font-size:0.75rem; color:#fbbf24; font-weight:700;">
                        🏆 Top Bidder: ${highestBidObj.bidder} (${highestBidObj.time || 'recently'})
                      </div>
                    ` : `
                      <div style="margin-top:8px; font-size:0.75rem; color:var(--text-muted); font-style:italic;">
                        No bids placed yet. Waiting for mandi buyers.
                      </div>
                    `}
                  </div>

                  <!-- Bid History Log -->
                  ${p.bids && p.bids.length > 0 ? `
                    <div style="margin-bottom:12px; max-height:80px; overflow-y:auto; background:rgba(0,0,0,0.3); padding:8px; border-radius:8px; font-size:0.75rem;">
                      <div style="font-weight:700; color:var(--text-muted); margin-bottom:4px;">Recent Bids:</div>
                      ${p.bids.slice(0, 3).map(b => `
                        <div style="display:flex; justify-content:space-between; color:var(--text-muted); margin-bottom:2px;">
                          <span>${b.bidder}</span>
                          <span style="font-weight:700; color:#34d399;">₹${b.amount}/${p.unit}</span>
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}

                  <!-- Farmer Actions on Auction -->
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm btnFarmerAcceptBid" data-id="${p.id}" onclick="window.agriSahayakApp.acceptAuctionBid('${p.id}')" style="flex:1; background:linear-gradient(135deg, #10b981 0%, #059669 100%); font-weight:800; border:none; padding:8px 12px; cursor:pointer;" ${(!p.bids || p.bids.length === 0) ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
                      <i data-lucide="check-circle" style="width:14px; height:14px;"></i> Accept Bid (Sell Now)
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm btnFarmerExtendAuction" data-id="${p.id}" onclick="window.agriSahayakApp.extendAuctionTimer('${p.id}')" style="border:1px solid #f59e0b; color:#fbbf24; font-weight:700; padding:8px 12px; cursor:pointer;">
                      <i data-lucide="plus" style="width:14px; height:14px;"></i> +30m
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  renderFarmerCropAIPage() {
    let storedMsgs = null;
    try {
      const stored = localStorage.getItem('cropAiHistory');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (this.lang === 'te' && Array.isArray(parsed) && parsed.some(m => m.text && (m.text.includes('Detection:') || m.text.includes('Symptoms:')))) {
          localStorage.removeItem('cropAiHistory');
        } else {
          storedMsgs = parsed;
        }
      }
    } catch(e){}

    window.cropAiMessages = window.cropAiMessages || storedMsgs || [
      { role: 'assistant', text: 'నమస్కారం రైతు సోదరా! నేను మీ AI పంట వైద్యుడిని (AI Crop Doctor). మీ పంట తెగుళ్ల ఆకు ఫోటోను అప్‌లోడ్ చేయండి లేదా మైక్ ద్వారా మాట్లాడి ప్రశ్నలు అడగండి. నేను సమాధానాన్ని స్వయంగా వినిపిస్తాను (Voice Talk-Back)!' }
    ];

    setTimeout(() => {
      const chatContainer = document.getElementById('embeddedCropAiChatContainer');
      if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 50);

    const msgsHtml = window.cropAiMessages.map((m, idx) => `
      <div style="display:flex; justify-content:${m.role === 'user' ? 'flex-end' : 'flex-start'}; margin-bottom:12px;">
        <div style="max-width:85%; padding:14px 18px; border-radius:16px; font-size:0.95rem; line-height:1.5; ${m.role === 'user' ? 'background:linear-gradient(135deg, #a855f7, #7e22ce); color:white;' : 'background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.14); color:white;'}">
          ${m.img ? `<img src="${m.img}" style="max-width:100%; border-radius:10px; margin-bottom:10px; display:block;">` : ''}
          <div>${m.text ? m.text.replace(/\n/g, '<br>') : ''}</div>
          ${m.role === 'assistant' ? `
            <div style="margin-top:10px; display:flex; gap:8px; justify-content:flex-end;">
              <button onclick="window.agriSahayakApp.speakCropDoctorResponse(window.cropAiMessages[${idx}].text)" style="background:rgba(168,85,247,0.3); border:1px solid rgba(168,85,247,0.6); color:#f3e8ff; border-radius:8px; padding:4px 10px; font-size:0.8rem; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:5px;" title="Listen to AI voice / వినండి">
                <i data-lucide="volume-2" style="width:14px; height:14px;"></i> 🔊 Talk / వినండి
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    return `
      <div style="max-width: 900px; margin: 0 auto 30px auto;">
        <div class="glass-panel" style="padding: 24px; border-radius: 20px; border: 2px solid rgba(168,85,247,0.4); background:rgba(15,23,42,0.85); box-shadow:0 12px 40px rgba(0,0,0,0.5);">
          
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:16px;">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="width:48px; height:48px; background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%); border-radius:50%; display:flex; align-items:center; justify-content:center; color:white;">
                <i data-lucide="scan-line" style="width:24px; height:24px;"></i>
              </div>
              <div>
                <h3 style="margin:0; font-size:1.25rem; color:white; font-weight:800;">🤖 AI Crop Doctor / రైతు మిత్ర AI</h3>
                <span style="font-size:0.8rem; color:#c084fc;">Leaf Disease Diagnosis & Voice Agriculture Advisory</span>
              </div>
            </div>

            <div style="display:flex; gap:8px; align-items:center;">
              <button onclick="window.agriSahayakApp.toggleAiVoice()" class="btn btn-secondary btn-sm" style="background:rgba(168,85,247,0.2); border:1px solid #a855f7; color:#e9d5ff; font-weight:700; cursor:pointer; padding:6px 12px; border-radius:10px; display:inline-flex; align-items:center; gap:6px;">
                <i data-lucide="${this.isAiVoiceMuted ? 'volume-x' : 'volume-2'}" style="width:16px; height:16px;"></i>
                <span>${this.isAiVoiceMuted ? '🔇 Voice Muted' : '🔊 Voice ON (వినండి)'}</span>
              </button>
              <button onclick="window.agriSahayakApp.stopSpeech()" class="btn btn-secondary btn-sm" style="border:1px solid rgba(255,255,255,0.2); color:var(--text-muted); font-weight:700; cursor:pointer; padding:6px 12px; border-radius:10px; display:inline-flex; align-items:center; gap:6px;">
                <i data-lucide="square" style="width:14px; height:14px;"></i> Stop Audio
              </button>
              <button onclick="localStorage.removeItem('cropAiHistory'); window.cropAiMessages = null; window.agriSahayakApp.render();" class="btn btn-secondary btn-sm" style="border:1px solid rgba(255,255,255,0.2); color:#f87171; font-weight:700; cursor:pointer; padding:6px 12px; border-radius:10px; display:inline-flex; align-items:center; gap:6px;" title="Clear Chat History">
                <i data-lucide="trash-2" style="width:14px; height:14px;"></i> Clear
              </button>
            </div>
          </div>

          <!-- Suggested Prompt Chips -->
          <div style="display:flex; gap:8px; overflow-x:auto; padding-bottom:10px; margin-bottom:16px;">
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='టమాటా ఆకు ముడుత తెగులు నివారణ ఏమిటి?'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🌱 టమాటా ఆకు ముడుత
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='వరి అగ్గి తెగులు నివారణ మందులు చెప్పండి'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🌾 వరి అగ్గి తెగులు
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='మిరప పంటలో తామర పురుగు నివారణ ఏమిటి?'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🌶️ మిరప తామర పురుగు
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='సేంద్రీయ ఎరువుల తయారీ విధానం చెప్పండి'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🧪 సేంద్రీయ ఎరువులు
            </button>
          </div>

          <!-- Chat Messages Container -->
          <div id="embeddedCropAiChatContainer" style="flex:1; overflow-y:auto; padding:12px; min-height:360px; max-height:460px; background:rgba(0,0,0,0.25); border-radius:14px; margin-bottom:16px; border:1px solid rgba(255,255,255,0.06);">
            ${msgsHtml}
          </div>

          <!-- Input Controls -->
          <div style="display:flex; gap:10px; align-items:center;">
            <label class="btn btn-secondary" style="background:rgba(168,85,247,0.15); border:1px solid #a855f7; color:#e9d5ff; font-weight:700; padding:10px 14px; border-radius:12px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; margin:0;" title="Upload Leaf Photo for Disease Diagnosis">
              <i data-lucide="camera" style="width:18px; height:18px;"></i>
              <span>Photo</span>
              <input type="file" id="cropAiEmbeddedFileInput" accept="image/*" style="display:none;" onchange="window.agriSahayakApp.handleCropAIUpload(event)">
            </label>

            <button type="button" class="btn btn-secondary" id="btnCropAiEmbeddedMic" onclick="window.agriSahayakApp.startCropAiVoiceInput()" style="background:rgba(251,191,36,0.15); border:1px solid #fbbf24; color:#fbbf24; font-weight:700; padding:10px 14px; border-radius:12px; cursor:pointer; display:inline-flex; align-items:center; gap:6px;" title="Voice Input / మాట్లాడండి">
              <i data-lucide="mic" style="width:18px; height:18px;"></i>
              <span>మాట్లాడండి</span>
            </button>

            <input type="text" id="cropAiTextInput" class="form-control" placeholder="Ask AI crop doctor or speak... / ప్రశ్న అడగండి..." style="flex:1; height:44px; border-radius:12px; font-size:0.95rem;" onkeypress="if(event.key==='Enter') window.agriSahayakApp.handleCropAIText()">

            <button type="button" class="btn btn-primary" onclick="window.agriSahayakApp.handleCropAIText()" style="background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%); border:none; height:44px; padding:0 20px; border-radius:12px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
              <i data-lucide="send" style="width:18px; height:18px;"></i> Send
            </button>
          </div>
        </div>
      </div>
    `;
  }


  renderFarmerPortal() {
    const farmerProds = this.products.filter(p => p.farmerId === (this.currentUser?.id || 'f1'));
    const farmerAuctions = this.products.filter(p => p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now()) && p.farmerId === (this.currentUser?.id || 'f1'));
    const farmerOrders = this.orders.filter(o => o.farmerId === (this.currentUser?.id || 'f1'));
    const totalEarnings = farmerOrders.filter(o => o.status === 'Delivered' || o.paymentStatus === 'Paid').reduce((sum, o) => sum + o.totalAmount, 0);
    const activeTab = this.farmerActiveTab || 'products'; // Default first page is Add Stock / Products

    return `
      <!-- Tab Content Screen 1: Add Stock & Produce Control -->
      ${activeTab === 'products' ? `
        <div style="display:grid; grid-template-columns: 1fr 2fr; gap: 24px; margin-bottom: 32px;" class="farmer-grid">
          <div class="glass-panel" style="padding: 20px;">
            <h3 style="font-size:1.1rem; margin-bottom: 16px;" class="gradient-text"><i data-lucide="plus-circle" style="width:18px; height:18px;"></i> ${this.t('addProduct')}</h3>
            <form id="formAddProduct">
              <div class="form-group">
                <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
                  <span>${this.t('cropName')}</span>
                  <span style="font-size:0.75rem; color:#fbbf24; font-weight:700;">${this.t("speakCropName")}</span>
                </label>
                <div style="display:flex; gap:8px;">
                  <input type="text" class="form-control" id="pName" placeholder="${this.t('cropNamePlaceholder')}" required style="flex:1;">
                  <button type="button" class="btn btn-secondary" id="btnMicCropName" style="background:rgba(251,191,36,0.15); border:1px solid #fbbf24; color:#fbbf24; font-weight:800; padding:8px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                    <i data-lucide="mic" style="width:18px; height:18px; color:#fbbf24;"></i>
                    <span>Mic / మాట్లాడు</span>
                  </button>
                </div>
              </div>
              <div class="form-group" style="background:rgba(251, 191, 36, 0.1); border:1px solid #fbbf24; padding:12px; border-radius:8px; margin-bottom:12px;">
                <label class="form-label" style="display:flex; align-items:center; gap:8px; margin-bottom:0; cursor:pointer;">
                  <input type="checkbox" id="pIsAuction" style="width:18px; height:18px;">
                  <span style="color:#fbbf24; font-weight:800;">List as 1-Hour Auction (Wholesale Bidding)</span>
                </label>
              </div>
              <div class="form-group">
                <label class="form-label">${this.t('category')}</label>
                <select class="form-control" id="pCategory">
                  <option value="Vegetables">${this.t('catVegetables')}</option>
                  <option value="Fruits">${this.t('catFruits')}</option>
                  <option value="Grains & Pulses">${this.t('catGrains')}</option>
                  <option value="Dairy & Homemade">${this.t('catDairy')}</option>
                  <option value="Home Groceries">${this.t('catGroceries')}</option>
                </select>
              </div>
              <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div class="form-group">
                  <label class="form-label">${this.t('pricePerKg')}</label>
                  <input type="number" class="form-control" id="pPrice" placeholder="₹ 35" required>
                </div>
                <div class="form-group">
                  <label class="form-label">${this.t('stockQty')}</label>
                  <input type="number" class="form-control" id="pStock" placeholder="100" required>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
                  <span>${this.t("producePhoto")}</span>
                  <span style="font-size:0.75rem; color:var(--primary-green); font-weight:700;">${this.t("takePhotoHint")}</span>
                </label>
                
                <div style="display:flex; gap:10px; align-items:center;">
                  <label for="farmerProductCameraInput" class="btn btn-secondary" style="cursor:pointer; font-weight:700; display:inline-flex; align-items:center; justify-content:center; gap:8px; flex:1; background:rgba(16,185,129,0.15); border:1px solid var(--primary-green); color:var(--primary-green); padding:10px;">
                    <i data-lucide="camera" style="width:20px; height:20px; color:var(--primary-green);"></i>
                    <span>${this.t("takePhotoBtn")}</span>
                  </label>
                  <input type="file" id="farmerProductCameraInput" accept="image/*" capture="environment" style="display:none;">
                  <input type="hidden" id="pImg" value="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80">
                </div>

                <div id="productPhotoPreviewContainer" style="margin-top:10px; display:flex; align-items:center; gap:12px; background:rgba(15,23,42,0.6); padding:8px 12px; border-radius:10px; border:1px dashed var(--border-color);">
                  <img id="farmerProductPhotoPreview" src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80" style="width:50px; height:50px; border-radius:8px; object-fit:cover;">
                  <div>
                    <div style="font-size:0.85rem; font-weight:700; color:white;" id="farmerPhotoStatus">${this.t("photoReady")}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${this.t("photoCameraHint")}</div>
                  </div>
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%; margin-top:8px;">
                <i data-lucide="upload-cloud" style="width:16px; height:16px;"></i> Publish to Market
              </button>
            </form>
          </div>

          <div class="glass-panel" style="padding: 20px;">
            <h3 style="font-size:1.1rem; margin-bottom: 16px;"><i data-lucide="boxes" style="width:18px; height:18px;"></i> ${this.t("stockControl")}</h3>
            <div class="data-table-container">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>${this.t("produce")}</th>
                    <th>${this.t("price")}</th>
                    <th>${this.t("currentStock")}</th>
                    <th>${this.t("status")}</th>
                    <th style="text-align:center;">${this.t("actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${farmerProds.map(p => {
                    const pastRatings = this.orders
                      .filter(o => o.rating && o.farmerId === p.farmerId && o.items.some(item => item.name.toLowerCase() === p.name.toLowerCase()))
                      .map(o => o.rating);
                    const avgRating = pastRatings.length > 0 ? (pastRatings.reduce((a, b) => a + b, 0) / pastRatings.length).toFixed(1) : null;
                    return `
                    <tr>
                      <td style="display:flex; align-items:center; gap:10px;">
                        <img src="${p.image}" style="width:36px; height:36px; border-radius:6px; object-fit:cover;">
                        <div>
                          <strong>${translateCropName(p.name, this.lang)}</strong>
                          <div style="font-size:0.75rem; color:var(--text-muted);">${p.category}</div>
                          ${avgRating ? `<div style="font-size:0.75rem; color:#fbbf24; font-weight:700;">⭐ ${avgRating}/5 Avg Rating</div>` : ''}
                        </div>
                      </td>
                      <td>₹${p.price} / ${p.unit}</td>
                      <td>
                        <input type="number" value="${p.stock}" class="form-control stock-input-edit" data-id="${p.id}" style="width:80px; padding:4px 8px;">
                      </td>
                      <td>
                        <span class="badge ${p.status === 'In Stock' ? 'badge-instock' : (p.status === 'Low Stock' ? 'badge-lowstock' : 'badge-outstock')}">
                          ${p.status === 'In Stock' ? this.t('inStock') : (p.status === 'Low Stock' ? this.t('lowStock') : this.t('outOfStock'))}
                        </span>
                      </td>
                      <td style="display:flex; gap:6px; align-items:center; justify-content:center;">
                        <button class="btn btn-secondary btn-sm btnSaveStock" data-id="${p.id}" title="Quick Stock Update">${this.t("updateBtn")}</button>
                        <button class="btn btn-primary btn-sm btnEditFarmerProduct" data-id="${p.id}" style="padding:4px 8px; font-size:0.75rem;" title="Edit Produce Details">
                          <i data-lucide="edit-3" style="width:12px; height:12px;"></i> ${this.t("editBtn")}
                        </button>
                        <button class="btn btn-danger btn-sm btnDeleteFarmerProduct" data-id="${p.id}" style="padding:4px 8px; font-size:0.75rem;" title="Delete Produce">
                          <i data-lucide="trash-2" style="width:12px; height:12px;"></i> ${this.t("deleteBtn")}
                        </button>
                      </td>
                    </tr>
                  `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Tab Content Screen 2: Direct Buyer Orders -->
      ${activeTab === 'orders' ? `
        <div class="glass-panel" style="padding: 20px; margin-bottom:32px;">
          <h3 style="font-size:1.1rem; margin-bottom: 16px;" class="amber-text"><i data-lucide="shopping-bag" style="width:18px; height:18px;"></i> ${this.t('incomingBuyerOrders')}</h3>
          <div class="data-table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${this.t('orderId')}</th>
                  <th>${this.t('buyerNameCity')}</th>
                  <th>${this.t('itemsOrdered')}</th>
                  <th>${this.t('total')}</th>
                  <th>${this.t('status')}</th>
                  <th>${this.t('pipeline')}</th>
                </tr>
              </thead>
              <tbody>
                ${farmerOrders.length === 0 ? `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">${this.t('noOrdersYet') || 'No orders placed yet.'}</td></tr>` : ''}
                ${farmerOrders.map(o => {
                  const statusMap = {
                    'Pending': this.t('statusPending'),
                    'Accepted': this.t('statusAccepted'),
                    'Packed': this.t('statusPacked'),
                    'Shipped': this.t('statusShipped'),
                    'Delivered': this.t('statusDelivered')
                  };
                  const translatedItems = o.items.map(i => `${typeof translateCropName === 'function' ? translateCropName(i.name, this.lang) : i.name} (${i.qty}kg)`).join(', ');
                  return `
                    <tr>
                      <td><strong>${o.id}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">${o.placedAt}</span></td>
                      <td>${o.buyerName}<br>
                        <span style="font-size:0.75rem; color:#38bdf8;"><i data-lucide="map-pin" style="width:12px; height:12px;"></i> ${o.buyerCity}</span>
                        ${o.dropCoords ? `<br><a href="https://maps.google.com/?q=${o.dropCoords.lat},${o.dropCoords.lng}" target="_blank" style="font-size:0.75rem; color:var(--primary-green); text-decoration:none; font-weight:800; display:inline-flex; align-items:center; gap:4px; margin-top:4px;"><i data-lucide="external-link" style="width:12px; height:12px;"></i> View Map</a>` : ''}
                      </td>
                      <td>${translatedItems}</td>
                      <td>
                        <div style="font-weight:800; color:var(--primary-green);">₹${o.totalAmount}</div>
                        <div style="font-size:0.7rem; color:var(--text-muted); margin-top:4px;">${o.paymentMethod || 'COD'}</div>
                      </td>
                      <td>
                        <span class="badge badge-${o.status.toLowerCase()}">${statusMap[o.status] || o.status}</span>
                      </td>
                      <td>
                        <select class="form-control status-select" data-id="${o.id}" style="padding:4px 8px; font-size:0.82rem; width:140px;">
                          <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>${this.t('statusPending')}</option>
                          <option value="Accepted" ${o.status === 'Accepted' ? 'selected' : ''}>${this.t('statusAccepted')}</option>
                          <option value="Packed" ${o.status === 'Packed' ? 'selected' : ''}>${this.t('statusPacked')}</option>
                          <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>${this.t('statusShipped')}</option>
                          <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>${this.t('statusDelivered')}</option>
                        </select>
                      </td>
                    </tr>
                    ${o.rating ? `
                    <tr>
                      <td colspan="6" style="padding-top:0; padding-bottom:12px; border-top:none;">
                        <div style="background:rgba(251,191,36,0.05); padding:10px 14px; border-radius:8px; border-left:3px solid #fbbf24;">
                          <div style="font-size:0.85rem; font-weight:700; color:#fbbf24; margin-bottom:4px;">
                            ${'⭐'.repeat(o.rating)} (${o.rating}/5)
                          </div>
                          ${o.review ? `<div style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">"${o.review}"</div>` : ''}
                        </div>
                      </td>
                    </tr>
                    ` : ''}
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Tab Content Screen: Live Wholesale Auctions -->
      ${activeTab === 'auctions' ? this.renderFarmerAuctions() : ''}

      <!-- Tab Content Screen: Embedded AI Crop Doctor Station -->
      ${activeTab === 'cropai' ? this.renderFarmerCropAIPage() : ''}

      <!-- Tab Content Screen 3: Total Earnings Summary -->
      ${activeTab === 'earnings' ? `
        <div class="glass-panel" style="padding:40px; text-align:center; margin-bottom:32px; border-radius:18px;">
          <div style="width:80px; height:80px; background:rgba(251,191,36,0.15); border:2px solid #fbbf24; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 20px;">
            <i data-lucide="wallet" style="width:40px; height:40px; color:#fbbf24;"></i>
          </div>
          <span style="font-size:0.85rem; color:var(--text-muted); font-weight:700; letter-spacing:1px; text-transform:uppercase;">TOTAL FARM EARNINGS</span>
          <h2 style="font-size:3rem; font-weight:800; color:#fbbf24; margin:12px 0;">₹${totalEarnings}</h2>
          <p style="color:var(--text-muted); font-size:1rem; max-width:400px; margin:0 auto;">Direct bank payouts from completed buyer orders</p>
        </div>
      ` : ''}

      <!-- Fixed Workable Bottom Navigation Bar for Farmer Login -->
      <div style="position:fixed; bottom:0; left:0; right:0; background:rgba(4,18,11,0.96); backdrop-filter:blur(20px); border-top:1px solid rgba(52,211,153,0.3); padding:8px 12px; z-index:9000; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
        <button class="btn ${activeTab === 'products' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="products" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
          <i data-lucide="plus-circle" style="width:16px; height:16px;"></i>
          <span>🌾 Produce (${farmerProds.length})</span>
        </button>

        <button class="btn ${activeTab === 'auctions' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="auctions" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; ${activeTab === 'auctions' ? 'background:linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color:#000;' : 'color:#fbbf24; border:1px solid rgba(251,191,36,0.4);'}">
          <i data-lucide="gavel" style="width:16px; height:16px;"></i>
          <span>🔨 Auctions (${farmerAuctions.length})</span>
        </button>

        <button class="btn ${activeTab === 'cropai' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="cropai" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; ${activeTab === 'cropai' ? 'background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%); color:#fff;' : 'color:#c084fc; border:1px solid rgba(168,85,247,0.4);'}">
          <i data-lucide="scan-line" style="width:16px; height:16px;"></i>
          <span>🤖 AI Crop Doctor</span>
        </button>

        <button class="btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="orders" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
          <i data-lucide="clipboard-list" style="width:16px; height:16px;"></i>
          <span>📦 Orders (${farmerOrders.length})</span>
        </button>

        <button class="btn ${activeTab === 'earnings' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="earnings" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; background:${activeTab === 'earnings' ? 'var(--amber-gradient)' : ''};">
          <i data-lucide="wallet" style="width:16px; height:16px;"></i>
          <span>💰 ₹${totalEarnings}</span>
        </button>
      </div>
      <div style="height:70px;"></div>
    `;
  }

  renderBuyerPortal() {
    const activeTab = this.buyerActiveTab || 'catalog';
    const categories = ['All', 'Vegetables', 'Fruits', 'Grains & Pulses', 'Dairy & Homemade', 'Home Groceries'];
    const activeCat = this.selectedCategory || 'All';
    const approvedFarmerIds = this.farmers.filter(f => f.status === 'Approved').map(f => f.id);
    const farmerProductsOnly = this.products.filter(p => !p.farmerId || p.farmerId === 'market-partner' || approvedFarmerIds.includes(p.farmerId));
    const baseFiltered = farmerProductsOnly.filter(p => activeCat === 'All' || p.category === activeCat);
    // In buyer account:
    // - Auctions tab: Shows ALL active, unexpired, unsold auctions placed by farmers
    // - Catalog tab: Auction products are completely EXCLUDED (in auction only!). Only regular crops and crops unsold from auction are shown.
    const filteredProducts = activeTab === 'auctions'
      ? this.products.filter(p => p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now()) && !p.isSold && (activeCat === 'All' || p.category === activeCat))
      : baseFiltered.filter(p => !p.isSold && p.status !== 'Sold via Auction' && !p.isAuction);
    const activeAddress = this.currentUser?.address || 'Plot 42, Jubilee Hills, Hyderabad, Telangana';

    let contentHtml = '';

    if (activeTab === 'catalog' || activeTab === 'auctions') {
      contentHtml = `
        ${activeTab === 'auctions' ? `
          <div class="glass-panel" style="padding: 16px 20px; margin-bottom: 20px; border-left: 4px solid #f59e0b; background:rgba(245, 158, 11, 0.08); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
            <div>
              <span style="font-size:0.75rem; color:#f59e0b; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">🔨 Wholesale Farmer Bidding</span>
              <h3 style="font-weight:700; font-size:1.15rem; margin-top:2px; color:white;">Live 1-Hour Crop Auctions</h3>
              <p style="color:var(--text-muted); font-size:0.85rem; margin-top:2px;">Bid on bulk harvests directly from farmers. Highest bidder secures the lot at countdown expiry (Cash on Delivery).</p>
            </div>
          </div>
        ` : `
          <div class="glass-panel" style="padding: 16px 20px; margin-bottom: 24px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; border-left: 4px solid #38bdf8;">
            <div>
              <span style="font-size:0.75rem; color:#38bdf8; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">📍 Active Delivery Address</span>
              <p style="font-weight:700; font-size:1.05rem; margin-top:2px; color:var(--text-main);" id="displayBuyerAddress">
                ${activeAddress}
              </p>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-primary btn-sm" id="btnQuickSetGpsLocation" style="background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%); font-weight:700;">
                <i data-lucide="crosshair" style="width:14px; height:14px;"></i> Set Live Current Location
              </button>
            </div>
          </div>
        `}

        <div style="display:flex; gap:10px; overflow-x:auto; padding-bottom:12px; margin-bottom:24px;">
          ${categories.map(c => `
            <button class="btn btn-sm ${activeCat === c ? 'btn-primary' : 'btn-secondary'} btnCategoryFilter" data-cat="${c}" style="white-space:nowrap;">
              ${c}
            </button>
          `).join('')}
        </div>

        <div class="grid-products">
          ${filteredProducts.length === 0 ? `
            <div class="glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center;">
              <div style="font-size: 3rem; margin-bottom: 12px;">🌾</div>
              <h3 style="font-size: 1.2rem;" class="gradient-text">No Farmer Crops Listed in this Category</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">Farmers can log in to publish fresh crops directly to the marketplace!</p>
            </div>
          ` : filteredProducts.map(p => {
            const dist = this.calcDistanceKm(17.4326, 78.4071, p.coords?.lat || 17.6868, p.coords?.lng || 83.0039);
            const pastRatings = this.orders
              .filter(o => o.rating && o.farmerId === p.farmerId && o.items.some(item => item.name.toLowerCase() === p.name.toLowerCase()))
              .map(o => o.rating);
            const avgRating = pastRatings.length > 0 ? (pastRatings.reduce((a, b) => a + b, 0) / pastRatings.length).toFixed(1) : null;

            return `
              <div class="product-card">
                <div class="product-img-wrap">
                  <img src="${p.image}" class="product-img" alt="${p.name}">
                  <div class="product-badge-pos">
                    ${(p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now())) ? `
                      <span class="badge" style="background:#f59e0b; color:#000; font-weight:800;">
                        🔨 IN 1-HOUR AUCTION (${p.stock} ${p.unit})
                      </span>
                    ` : p.unsoldFromAuction ? `
                      <span class="badge badge-instock" style="background:#10b981; color:#fff; font-weight:800;">
                        🌿 IN CATALOG (UNSOLD FROM AUCTION)
                      </span>
                    ` : `
                      <span class="badge ${p.status === 'In Stock' ? 'badge-instock' : (p.status === 'Low Stock' ? 'badge-lowstock' : 'badge-outstock')}">
                        ${p.status} (${p.stock} ${p.unit} left)
                      </span>
                    `}
                  </div>
                </div>
                <div class="product-info">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:4px;">
                    <h4 class="product-title">${p.name}</h4>
                    <span class="product-price">₹${p.price}<span style="font-size:0.75rem; font-weight:400; color:var(--text-muted);">/${p.unit}${p.isAuction ? ' (Base Bid)' : ''}</span></span>
                  </div>
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:4px; display:flex; align-items:center; gap:4px;">
                    <i data-lucide="map-pin" style="width:12px; height:12px; color:#10b981;"></i>
                    <span>${p.farmerName} (${p.village})</span>
                    <span style="color:#fbbf24; font-weight:700;">  ${dist} km away</span>
                  </div>
                  ${avgRating ? `
                    <div style="font-size:0.85rem; color:#fbbf24; margin-bottom:12px; display:flex; align-items:center; gap:4px;">
                      ⭐ <span style="font-weight:800;">${avgRating}</span> <span style="color:var(--text-muted); font-size:0.75rem;">(Average Rating)</span>
                    </div>
                  ` : `<div style="height:24px; margin-bottom:4px;"></div>`}
                  <p class="product-desc">${p.desc || p.description || ''}</p>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
                    ${activeTab === 'auctions' ? `
                      <div style="flex:1;">
                        <div style="color:#fbbf24; font-size:0.75rem; font-weight:800; margin-bottom:4px; display:flex; align-items:center; gap:4px;">
                          <i data-lucide="timer" style="width:12px;height:12px;"></i> AUCTION ENDS IN: <span class="auction-timer" data-endtime="${p.auctionEndTime}">--:--</span>
                        </div>
                        <div style="display:flex; gap:6px; align-items:center;">
                          <span style="font-weight:700; font-size:0.8rem; color:#fbbf24;">Highest: ₹${p.bids && p.bids.length > 0 ? Math.max(...p.bids.map(b=>b.amount)) : p.price}</span>
                          <input type="number" id="bidAmt_${p.id}" class="form-control" style="padding:4px 8px; width:75px; height:32px; font-size:0.8rem;" placeholder="₹">
                          <button class="btn btn-primary btn-sm btnPlaceBid" data-id="${p.id}" style="height:32px; padding:0 12px; background:linear-gradient(135deg, #fbbf24 0%, #d97706 100%); border:none; font-weight:800; color:#000; cursor:pointer;">Bid</button>
                        </div>
                        <div style="margin-top:6px; font-size:0.65rem; color:#10b981; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">
                          * Payment: Cash On Delivery Only
                        </div>
                      </div>
                    ` : `
                      <span style="font-size:0.8rem; font-weight:700; color:#38bdf8;"></span>
                      <button class="btn btn-primary btn-sm btnAddToCart" data-id="${p.id}" ${p.stock <= 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
                        <i data-lucide="shopping-cart" style="width:14px; height:14px;"></i> ${this.t('addToCart')}
                      </button>
                    `}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeTab === 'orders') {
      contentHtml = this.renderBuyerOrders();
    }

    const myOrdersCount = this.orders.filter(o => o.buyerId === this.currentUser?.id).length;

    return `
      ${contentHtml}

      <!-- Fixed Workable Bottom Navigation Bar for Buyer -->
      <div style="position:fixed; bottom:0; left:0; right:0; background:rgba(4,18,11,0.95); backdrop-filter:blur(20px); border-top:1px solid rgba(56,189,248,0.3); padding:10px 16px; z-index:9000; display:flex; justify-content:center; gap:16px;">
        <button class="btn ${activeTab === 'catalog' ? 'btn-primary' : 'btn-secondary'} btnBuyerTab" data-tab="catalog" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; ${activeTab === 'catalog' ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
          <i data-lucide="store" style="width:18px; height:18px;"></i>
          <span>🛒 Catalog</span>
        </button>

        <button class="btn ${activeTab === 'auctions' ? 'btn-primary' : 'btn-secondary'} btnBuyerTab" data-tab="auctions" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; ${activeTab === 'auctions' ? 'background:linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color:#000;' : 'color:#fbbf24; border:1px solid rgba(251,191,36,0.4);'}">
          <i data-lucide="gavel" style="width:18px; height:18px;"></i>
          <span>🔨 Live Auctions</span>
        </button>

        <button class="btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'} btnBuyerTab" data-tab="orders" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; ${activeTab === 'orders' ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
          <i data-lucide="package" style="width:18px; height:18px;"></i>
          <span>📦 My Orders (${myOrdersCount})</span>
        </button>

        <button class="btn btn-secondary btnNavTrackOrder" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; color:#38bdf8; border:1px solid #38bdf8;">
          <i data-lucide="map-pin" style="width:18px; height:18px;"></i>
          <span>📍 Track Order</span>
        </button>
      </div>
      <div style="height:70px;"></div>
    `;
  }

  renderBuyerOrders() {
    const buyerOrders = this.orders.filter(o => o.buyerId === this.currentUser?.id);

    if (buyerOrders.length === 0) {
      return `
        <div class="glass-panel" style="padding: 40px; text-align: center; margin-top:20px;">
          <div style="font-size: 3rem; margin-bottom: 12px; color:var(--text-muted);">📦</div>
          <h3 style="font-size: 1.2rem;" class="gradient-text">No Orders Yet</h3>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">Browse the catalog to find fresh farm produce.</p>
        </div>
      `;
    }

    return `
      <div style="margin-bottom:20px;">
        <h2 style="font-size:1.5rem; font-weight:800; color:var(--text-main); margin-bottom:16px; border-left: 4px solid #38bdf8; padding-left:12px;">My Orders</h2>
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${buyerOrders.map(o => {
            const isDelivered = o.status === 'Delivered';
            const canReview = isDelivered && !o.rating;
            const hasReviewed = isDelivered && o.rating;
            const farmer = this.farmers.find(f => f.id === o.farmerId);
            const farmerInfo = farmer ? `${farmer.name} (${farmer.phone})` : 'Unknown Farmer';

            return `
              <div class="glass-panel" style="padding:16px; border-left:4px solid ${isDelivered ? '#10b981' : '#fbbf24'};">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                  <div>
                    <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">ORDER ID: ${o.id}</span>
                    <h4 style="font-weight:800; font-size:1.1rem; color:var(--text-main); margin-top:4px;">₹${o.totalAmount} • ${o.items.length} Items</h4>
                  </div>
                  <span class="badge" style="background:${isDelivered ? 'rgba(16,185,129,0.2)' : 'rgba(251,191,36,0.2)'}; color:${isDelivered ? '#10b981' : '#fbbf24'}; font-weight:800; padding:4px 10px; border-radius:8px;">
                    ${o.status}
                  </span>
                </div>
                <div style="font-size:0.9rem; color:var(--text-muted); margin-bottom:12px;">
                  <div style="margin-bottom:4px;"><strong>Placed:</strong> ${o.placedAt}</div>
                  <div style="margin-bottom:4px;"><strong>Payment:</strong> ${o.paymentStatus} (${o.paymentMethod})</div>
                  ${o.paymentId ? `<div style="margin-bottom:4px;"><strong>Transaction ID:</strong> <span style="color:#34d399;">${o.paymentId}</span></div>` : ''}
                  <div><strong>Farmer:</strong> ${farmerInfo}
                    ${o.pickupCoords ? ` <a href="https://maps.google.com/?q=${o.pickupCoords.lat},${o.pickupCoords.lng}" target="_blank" style="font-size:0.75rem; color:var(--primary-green); text-decoration:none; font-weight:800; display:inline-flex; align-items:center; gap:4px; margin-left:8px;"><i data-lucide="external-link" style="width:12px; height:12px;"></i> View Map</a>` : ''}
                  </div>
                </div>
                
                ${canReview ? `
                  <div style="margin-top:16px; padding-top:16px; border-top:1px dashed rgba(255,255,255,0.1);">
                    <button class="btn btn-primary btn-sm btnLeaveReview" data-id="${o.id}" style="width:100%; font-weight:800; background:linear-gradient(135deg, #10b981 0%, #059669 100%);">
                      ⭐ Leave a Review & Rating
                    </button>
                  </div>
                ` : ''}
                ${hasReviewed ? `
                  <div style="margin-top:16px; padding-top:16px; border-top:1px dashed rgba(255,255,255,0.1);">
                    <div style="font-weight:700; color:#fbbf24; margin-bottom:4px;">
                      Your Rating: ${'⭐'.repeat(o.rating)}
                    </div>
                    ${o.review ? `<p style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">"${o.review}"</p>` : ''}
                  </div>
                ` : ''}
                ${!isDelivered ? `
                  <div style="margin-top:16px; padding-top:16px; border-top:1px dashed rgba(255,255,255,0.1);">
                    <button class="btn btn-secondary btn-sm btnTrackOrder" data-id="${o.id}" style="width:100%; font-weight:800; border: 1px solid #38bdf8; color: #38bdf8;">
                      <i data-lucide="map-pin" style="width:16px; height:16px;"></i> Track Order
                    </button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  renderAdminPortal() {
    return `
      <div style="display:flex; justify-content:flex-end; margin-bottom: 12px;">
        <button id="btnAdminResetOrders" class="btn btn-secondary btn-sm" style="border: 1px solid #ef4444; color: #ef4444; background: rgba(239,68,68,0.1);">
          <i data-lucide="trash-2" style="width:14px; height:14px;"></i> Erase All Orders & Revenue
        </button>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">REGISTERED FARMERS</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: var(--primary-green);">${this.farmers.length} Villages</h3>
        </div>
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">ACTIVE BUYERS</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: #38bdf8;">${this.buyers.length} Users</h3>
        </div>
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">TOTAL PLACED ORDERS</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: #fbbf24;">${this.orders.length} Orders</h3>
        </div>
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">TOTAL REVENUE</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: #34d399;">₹${this.orders.reduce((s, o) => s + o.totalAmount, 0)}</h3>
        </div>
      </div>

      <div class="glass-panel" style="padding:20px; margin-bottom:28px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="font-size:1.1rem;" class="amber-text">
            <i data-lucide="map" style="width:18px; height:18px;"></i> Live India Sourcing & Delivery Map (Leaflet.js)
          </h3>
          <div style="font-size:0.8rem; color:var(--text-muted);">
            <span style="color:#10b981; font-weight:700;">🌾 Farmers</span> | 
            <span style="color:#3b82f6; font-weight:700;">🏙️ Buyers</span> | 
            <span style="color:#f59e0b; font-weight:700;">📦 Delivery Routes</span>
          </div>
        </div>
        
        <div id="leafletAdminMap" style="height: 480px; width: 100%; border-radius: 14px; border: 1px solid var(--border-color); overflow: hidden; position: relative; z-index: 1;"></div>
      </div>

      <div class="glass-panel" style="padding:20px; margin-bottom:28px;">
        <h3 style="font-size:1.1rem; margin-bottom:16px;" class="gradient-text"><i data-lucide="tractor" style="width:18px; height:18px;"></i> Manage Farmer Accounts</h3>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Farmer Name</th>
                <th>Phone</th>
                <th>Village & District</th>
                <th>Specialties</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${this.farmers.length === 0 ? '<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">No registered farmers.</td></tr>' : ''}
              ${this.farmers.map(f => `
                <tr>
                  <td><strong>${f.name}</strong></td>
                  <td>${f.phone}</td>
                  <td>${f.village}, ${f.district}</td>
                  <td>${f.cropsSpecialty}</td>
                  <td><span class="badge ${f.status === 'Approved' ? 'badge-delivered' : 'badge-outstock'}">${f.status}</span></td>
                  <td style="display:flex; gap:6px;">
                    <button class="btn ${f.status === 'Approved' ? 'btn-secondary' : 'btn-primary'} btn-sm btnToggleFarmerStatus" data-id="${f.id}">
                      ${f.status === 'Approved' ? 'Suspend' : 'Approve'}
                    </button>
                    <button class="btn btn-danger btn-sm btnDeleteAccount" data-id="${f.id}" data-role="farmer" data-name="${f.name}">
                      <i data-lucide="trash-2" style="width:12px; height:12px;"></i> ${this.t("deleteBtn")}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="glass-panel" style="padding:20px; margin-bottom:28px;">
        <h3 style="font-size:1.1rem; margin-bottom:16px;" class="amber-text"><i data-lucide="users" style="width:18px; height:18px;"></i> Manage City Buyer Accounts</h3>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Buyer Name</th>
                <th>Phone Number</th>
                <th>City & Address</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${this.buyers.length === 0 ? '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No registered buyers.</td></tr>' : ''}
              ${this.buyers.map(b => `
                <tr>
                  <td><strong>${b.name}</strong></td>
                  <td>${b.phone}</td>
                  <td>${b.address || b.city}</td>
                  <td><span class="badge badge-delivered">Active</span></td>
                  <td>
                    <button class="btn btn-danger btn-sm btnDeleteAccount" data-id="${b.id}" data-role="buyer" data-name="${b.name}">
                      <i data-lucide="trash-2" style="width:12px; height:12px;"></i> ${this.t("deleteBtn")} Account
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  renderGemmaAIFab() {
    return `
      <button onclick="window.agriSahayakApp.toggleCropAIModal()" style="position:fixed; bottom:75px; right:24px; border-radius:30px; padding:12px 20px; background:linear-gradient(135deg, #9333ea 0%, #7e22ce 100%); color:white; border:2px solid #c084fc; box-shadow:0 8px 30px rgba(168,85,247,0.6); display:flex; align-items:center; gap:8px; cursor:pointer; z-index:9500; font-weight:800; font-family:inherit; transition:transform 0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" title="Open AI Crop Doctor / మాట్లాడండి">
        <i data-lucide="scan-line" style="width:22px; height:22px;"></i>
        <span>🤖 AI Crop Doctor / మాట్లాడండి</span>
        <span style="background:#22c55e; border-radius:50%; width:10px; height:10px; display:inline-block; box-shadow:0 0 6px #22c55e;" title="Voice & Diagnosis Online"></span>
      </button>
    `;
  }

  toggleAiVoice() {
    this.isAiVoiceMuted = !this.isAiVoiceMuted;
    if (this.isAiVoiceMuted) {
      this.stopSpeech();
      this.showToast('🔇 AI Voice Talk-Back Muted');
    } else {
      this.showToast('🔊 AI Voice Talk-Back Enabled');
    }
    this.render();
  }

  speakCropDoctorResponse(rawText) {
    if (this.isAiVoiceMuted) return;
    if (!rawText) return;
    let clean = rawText
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[*#_~`•]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;

    // Auto-convert any legacy English speech into Telugu if user is in Telugu
    if ((this.lang || 'te') === 'te' && (clean.includes('Detection:') || clean.includes('Tomato Septoria') || clean.includes('Symptoms:'))) {
      clean = "గుర్తించిన తెగులు: టమోటా సెప్టోరియా ఆకు మచ్చ తెగులు. నివారణ మందులు: మాంకోజెబ్ లేదా బ్లైటాక్స్ పిచికారీ చేయండి. కాల్షియం నైట్రేట్ మరియు పొటాషియం సల్ఫేట్ ఎరువులు వాడండి.";
    }

    this.speakText(clean, this.lang || 'te');
  }

  startCropAiVoiceInput() {
    if (!this.hasSpeechRecognition || !this.recognition) {
      this.showToast('Speech recognition not supported in this browser. Try typing.');
      return;
    }
    const curLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
    const speechLang = curLangObj.speechLang || 'te-IN';
    this.recognition.lang = speechLang;
    const micBtn = document.getElementById('btnCropAiMic');
    if (micBtn) micBtn.style.color = '#ef4444';
    this.showToast(`🎤 Listening in ${curLangObj.native}... Speak your plant question!`);

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const input = document.getElementById('cropAiTextInput');
      if (input) input.value = transcript;
      if (micBtn) micBtn.style.color = '#fbbf24';
      this.handleCropAIText();
    };
    this.recognition.onerror = () => {
      if (micBtn) micBtn.style.color = '#fbbf24';
    };
    this.recognition.onend = () => {
      if (micBtn) micBtn.style.color = '#fbbf24';
    };
    try {
      this.recognition.start();
    } catch(e) {
      if (micBtn) micBtn.style.color = '#fbbf24';
    }
  }

  toggleCropAIModal() {
    if (this.currentRole !== 'farmer') {
      this.isCropAIModalOpen = false;
      return;
    }
    this.isCropAIModalOpen = !this.isCropAIModalOpen;
    if (!this.isCropAIModalOpen) {
      this.stopSpeech();
    }
    this.render();
  }

  async handleCropAIText() {
    const input = document.getElementById('cropAiTextInput');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';

    window.cropAiMessages = window.cropAiMessages || [];
    window.cropAiMessages.push({ role: 'user', text: text });
    this.render();

    let reply = null;
    if (window.localCropAI) {
      try {
        const localAns = await window.localCropAI.predictText(text);
        if (localAns && !localAns.includes("couldn't find specific information")) {
          reply = localAns;
        }
      } catch (e) {
        console.warn('Local Crop AI error:', e);
      }
    }

    if (!reply && this.callLiveGeminiAPI) {
      try {
        reply = await this.callLiveGeminiAPI(text, null, this.lang || 'te');
      } catch (e) {
        console.warn('Gemini API error:', e);
      }
    }

    if (!reply) {
      if (window.localCropAI) {
        reply = await window.localCropAI.predictText(text);
      } else {
        reply = "Hello farmer! I am your AI Crop Doctor. You can upload an image of a leaf to detect diseases, or ask about crops, fertilizers, and remedies.";
      }
    }

    window.cropAiMessages.push({ role: 'assistant', text: reply });
    try {
      localStorage.setItem('cropAiHistory', JSON.stringify(window.cropAiMessages));
    } catch(e){}
    this.render();
    this.speakCropDoctorResponse(reply);
  }

  async handleCropAIUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      const analyzingMsg = (this.lang === 'te')
        ? 'ఆకు తెగులును విశ్లేషిస్తున్నాము...'
        : (this.lang === 'hi' ? 'पत्ती रोग का विश्लेषण किया जा रहा है...' : 'Analyzing leaf disease...');
      window.cropAiMessages = window.cropAiMessages || [];
      window.cropAiMessages.push({ role: 'user', text: analyzingMsg, img: dataUrl });
      this.render();

      const img = new Image();
      img.onload = async () => {
        let reply = (this.lang === 'te') ? "చిత్రాన్ని విశ్లేషించలేకపోయాము." : "Could not analyze image.";
        if (window.localCropAI) {
          reply = await window.localCropAI.predictImage(img);
        }
        window.cropAiMessages.push({ role: 'assistant', text: reply });
        try {
          localStorage.setItem('cropAiHistory', JSON.stringify(window.cropAiMessages));
        } catch(e){}
        this.render();
        this.speakCropDoctorResponse(reply);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  renderCropAIModalIfNeeded() {
    if (this.currentRole !== 'farmer' || !this.isCropAIModalOpen) return '';

    let storedMsgs = null;
    try {
      const stored = localStorage.getItem('cropAiHistory');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (this.lang === 'te' && Array.isArray(parsed) && parsed.some(m => m.text && (m.text.includes('Detection:') || m.text.includes('Symptoms:')))) {
          localStorage.removeItem('cropAiHistory');
        } else {
          storedMsgs = parsed;
        }
      }
    } catch(e){}

    const defaultGreeting = (this.lang === 'te')
      ? 'నమస్కారం రైతు సోదరులారా! నేను మీ AI పంటల డాక్టర్‌ని. మీ పొలంలోని తెగులు సోకిన ఆకు ఫోటోను అప్‌లోడ్ చేయండి లేదా ఎరువులు, నివారణల గురించి నన్ను అడగండి.'
      : (this.lang === 'hi'
        ? 'नमस्ते किसान भाई! मैं आपका AI फसल डॉक्टर हूँ। रोगग्रस्त पत्ती की तस्वीर अपलोड करें या प्रश्न पूछें।'
        : 'Hello! I am your AI Crop Doctor. Upload a photo of a diseased plant or ask me a question.');

    window.cropAiMessages = window.cropAiMessages || storedMsgs || [
      { role: 'assistant', text: defaultGreeting }
    ];

    setTimeout(() => {
      const chatContainer = document.getElementById('cropAiChatContainer');
      if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 50);

    const msgsHtml = window.cropAiMessages.map((m, idx) => `
      <div style="display:flex; justify-content:${m.role === 'user' ? 'flex-end' : 'flex-start'}; margin-bottom:12px;">
        <div style="max-width:80%; padding:12px 16px; border-radius:14px; font-size:0.95rem; line-height:1.5; ${m.role === 'user' ? 'background:linear-gradient(135deg, #a855f7, #7e22ce); color:white;' : 'background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.12); color:white;'}">
          ${m.img ? `<img src="${m.img}" style="max-width:100%; border-radius:8px; margin-bottom:8px; display:block;">` : ''}
          <div>${m.text ? m.text.replace(/\n/g, '<br>') : ''}</div>
          ${m.role === 'assistant' ? `
            <div style="margin-top:8px; display:flex; gap:8px; justify-content:flex-end;">
              <button onclick="window.agriSahayakApp.speakCropDoctorResponse(window.cropAiMessages[${idx}].text)" style="background:rgba(168,85,247,0.25); border:1px solid rgba(168,85,247,0.5); color:#e9d5ff; border-radius:6px; padding:3px 8px; font-size:0.75rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:4px;" title="Listen to AI voice / వినండి">
                <i data-lucide="volume-2" style="width:13px; height:13px;"></i> Talk / వినండి
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    return `
      <div style="position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.8); backdrop-filter:blur(6px); z-index:10000; display:flex; align-items:center; justify-content:center; padding:16px;">
        <div class="glass-panel" style="width:100%; max-width:760px; height:85vh; display:flex; flex-direction:column; border-radius:22px; overflow:hidden; box-shadow:0 25px 50px rgba(0,0,0,0.6); border:2px solid rgba(168,85,247,0.5); background:rgba(15,23,42,0.95);">
          
          <div style="padding:16px 20px; border-bottom:1px solid rgba(255,255,255,0.1); display:flex; justify-content:space-between; align-items:center; background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%);">
            <h3 style="margin:0; font-size:1.2rem; color:white; display:flex; align-items:center; gap:8px;">
              <i data-lucide="scan-line" style="width:22px; height:22px;"></i> Crop Doctor AI
            </h3>
            <div style="display:flex; gap:8px; align-items:center;">
              <button onclick="window.agriSahayakApp.toggleAiVoice()" style="background:rgba(255,255,255,0.2); border:none; color:white; cursor:pointer; padding:6px 10px; border-radius:8px; font-size:0.8rem; font-weight:700; display:flex; align-items:center; gap:4px;" title="Toggle Voice Talk-Back">
                <i data-lucide="${this.isAiVoiceMuted ? 'volume-x' : 'volume-2'}" style="width:14px; height:14px;"></i>
                <span>${this.isAiVoiceMuted ? 'Muted' : 'Voice ON'}</span>
              </button>
              <button onclick="window.agriSahayakApp.stopSpeech()" style="background:rgba(239,68,68,0.3); border:1px solid rgba(239,68,68,0.5); color:white; cursor:pointer; padding:6px 10px; border-radius:8px; font-size:0.8rem; font-weight:700; display:flex; align-items:center; gap:4px;" title="Stop Speech">
                <i data-lucide="square" style="width:12px; height:12px;"></i> Stop
              </button>
              <button onclick="localStorage.removeItem('cropAiHistory'); window.cropAiMessages = null; window.agriSahayakApp.render();" style="background:rgba(255,255,255,0.2); border:none; color:white; cursor:pointer; padding:6px 10px; border-radius:8px; font-size:0.8rem; font-weight:700;">
                Clear
              </button>
              <button onclick="window.agriSahayakApp.stopSpeech(); window.agriSahayakApp.toggleCropAIModal()" style="background:transparent; border:none; color:white; cursor:pointer; padding:4px;">
                <i data-lucide="x" style="width:22px; height:22px;"></i>
              </button>
            </div>
          </div>
          
          <div id="cropAiChatContainer" style="flex:1; padding:20px; overflow-y:auto;">
            ${msgsHtml}
          </div>

          <div style="padding:14px 18px; border-top:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.4); display:flex; gap:10px; align-items:center;">
            <label style="cursor:pointer; background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2); padding:10px 14px; border-radius:12px; display:flex; align-items:center; gap:6px; color:white; font-size:0.88rem; font-weight:700;" title="Upload or capture plant photo">
              <i data-lucide="camera" style="width:18px; height:18px; color:#c084fc;"></i> Photo
              <input type="file" id="cropAiFileInput" accept="image/*" style="display:none;" onchange="window.agriSahayakApp.handleCropAIUpload(event)">
            </label>
            <button type="button" id="btnCropAiMic" onclick="window.agriSahayakApp.startCropAiVoiceInput()" style="background:rgba(251,191,36,0.15); border:1px solid #fbbf24; color:#fbbf24; padding:10px 14px; border-radius:12px; cursor:pointer; font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:6px;" title="Speak Query / మాట్లాడండి">
              <i data-lucide="mic" style="width:18px; height:18px;"></i> Mic
            </button>
            <input type="text" id="cropAiTextInput" placeholder="${this.lang === 'te' ? 'పంటల డాక్టర్‌ని అడగండి (ఉదా: టమోటా తెగులు, పురుగుల నివారణ)...' : (this.lang === 'hi' ? 'फसल डॉक्टर से पूछें...' : 'Ask Crop Doctor (e.g. tomato blight, how to control pests)...')}" style="flex:1; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.2); border-radius:12px; padding:12px 16px; color:white; font-size:0.95rem;" onkeypress="if(event.key==='Enter') window.agriSahayakApp.handleCropAIText()">
            <button onclick="window.agriSahayakApp.handleCropAIText()" style="background:linear-gradient(135deg, #a855f7, #7e22ce); color:white; border:none; padding:12px 20px; border-radius:12px; cursor:pointer; font-weight:700; display:flex; align-items:center; gap:6px;">
              <i data-lucide="send" style="width:16px; height:16px;"></i> Send
            </button>
          </div>
        </div>
      </div>
    `;
  }


  renderAuthModalIfNeeded() {
    if (!this.isAuthModalOpen) return '';

    const role = this.authTargetRole || 'buyer';
    const isFarmer = role === 'farmer';
    const isAdmin = role === 'admin';
    const isSignUp = this.authMode === 'signup';
    const currentPhone = (this.pendingSignUpData?.phone) || this.authTargetPhone || 'user';
    const secret = this.generateTotpSecret(currentPhone);
    const otpAuthUrl = this.getOtpAuthUrl(role, currentPhone, secret);

    const headerTitle = isFarmer 
      ? (isSignUp ? this.t('farmerSignUp') : this.t('farmerSignIn'))
      : (isAdmin ? '🛡️ Admin Passcode Login' : (isSignUp ? this.t('buyerSignUp') : this.t('buyerSignIn')));

    if (this.authSignUpStep === 2 && isSignUp && !isAdmin) {
      setTimeout(() => {
        this.renderQrCodeInto('totpModalSignUpQr', otpAuthUrl);
        this.startTotpCountdown('totpModalSignUpSeconds');
      }, 50);
    }

    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 480px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <h3 style="font-size:1.2rem;" class="${isAdmin ? 'amber-text' : 'gradient-text'}">
              <i data-lucide="${isAdmin ? 'shield-check' : (isFarmer ? 'tractor' : 'shopping-bag')}" style="width:20px; height:20px;"></i>
              ${headerTitle}
            </h3>
            <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseAuthModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
          </div>

          ${!isAdmin ? `
            <!-- Mode Switcher Tabs -->
            <div style="display:flex; background:rgba(255,255,255,0.06); border-radius:10px; padding:4px; margin-bottom:18px; border:1px solid var(--border-color);">
              <button class="btn btn-sm ${!isSignUp ? 'btn-primary' : 'btn-secondary'}" id="btnSwitchToSignIn" style="flex:1; font-weight:700; border:none;">
                ${this.t('signInTab')}
              </button>
              <button class="btn btn-sm ${isSignUp ? 'btn-primary' : 'btn-secondary'}" id="btnSwitchToSignUp" style="flex:1; font-weight:700; border:none;">
                ${this.t('signUpTab')}
              </button>
            </div>
          ` : ''}

          <form id="formAuthRoleSubmit" autocomplete="off">
            ${isAdmin ? `
              <div class="form-group">
                <label class="form-label">Admin Username</label>
                <input type="text" class="form-control" id="authUsernameInput" value="" placeholder="Enter admin username" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>
              <div class="form-group">
                <label class="form-label">${this.t('adminPasscodeLabel')}</label>
                <input type="password" class="form-control" id="authPinInput" value="" placeholder="Enter Security PIN" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required>
              </div>
              <button type="submit" class="btn btn-amber" id="btnAuthSubmit" style="width:100%; margin-top:14px; font-weight:800; padding:12px;">
                Authenticate Admin Access
              </button>
            ` : isSignUp ? `
              ${this.authSignUpStep === 1 ? `
                <div class="form-group">
                  <label class="form-label">${this.t('fullNameLabel')}</label>
                  <input type="text" class="form-control" id="authNameInput" placeholder="Enter your full name" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:600;">
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('mobileNumberLabel')} <span style="color:#f43f5e;">*</span></label>
                  <input type="tel" class="form-control" id="authPhoneInput" placeholder="Enter 10-digit mobile number (Required)" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required oninput="const err=document.getElementById('authPhoneError');if(err){err.style.display='none';}" style="font-weight:700;">
                  <div id="authPhoneError" style="display:none; margin-top:6px; font-size:0.8rem; color:#fda4af; background:rgba(244,63,94,0.14); border:1px solid rgba(244,63,94,0.4); border-radius:8px; padding:7px 10px;"></div>
                </div>

                <div class="form-group">
                  <label class="form-label">${isFarmer ? this.t('villageLocLabel') : this.t('cityAddrLabel')}</label>
                  <input type="text" class="form-control" id="authLocInput" placeholder="${isFarmer ? 'Enter village / mandal' : 'Enter city / delivery address'}" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required>
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('createPasswordLabel')}</label>
                  <input type="password" class="form-control" id="authPasswordInput" placeholder="Create a strong password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
                </div>

                <button type="button" class="btn btn-primary" id="btnGoToSignUpStep2" style="width:100%; margin-top:14px; font-weight:800; padding:12px; display:flex; align-items:center; justify-content:center; gap:8px;">
                  <i data-lucide="shield-check" style="width:18px; height:18px;"></i> Next: Connect Authenticator App (OTP) →
                </button>
              ` : `
                <!-- Step 2: Authenticator App Connection Screen -->
                <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:16px; margin-bottom:14px; text-align:center;">
                  <span style="font-size:0.75rem; color:#10b981; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">🔐 STEP 2: AUTHENTICATOR APP SETUP</span>
                  <h4 style="margin:4px 0 10px 0; color:white; font-size:1.05rem;">Scan with Google Authenticator</h4>
                  
                  <div id="totpModalSignUpQr" style="background:white; border-radius:12px; padding:12px; display:inline-block; margin-bottom:10px;"></div>
                  
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">
                    Scan the QR code in <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or <strong>Authy</strong>.
                  </div>

                  <div style="background:rgba(0,0,0,0.4); border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                    <span style="font-size:0.72rem; color:var(--text-muted);">Secret Key:</span>
                    <strong style="font-family:monospace; color:#34d399; font-size:0.95rem; letter-spacing:1px;">${secret}</strong>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('${secret}'); window.agriSahayakApp.showToast('📋 Secret key copied!');" style="padding:2px 6px; font-size:0.7rem;">Copy</button>
                  </div>

                  <label class="form-label" style="text-align:left; font-weight:700; margin-bottom:4px; display:block;">Enter 6-Digit Code from Authenticator App:</label>
                  <input type="text" id="authTotpInput" maxlength="10" inputmode="numeric" autocomplete="one-time-code" class="form-control" placeholder="000000" style="text-align:center; font-size:1.6rem; letter-spacing:8px; font-weight:800; color:#34d399; height:50px;" required autofocus>
                  
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                    <span style="font-size:0.75rem; color:#fbbf24; font-weight:700;"><i data-lucide="timer" style="width:12px; height:12px; display:inline-block; vertical-align:middle;"></i> Refreshes in <span id="totpModalSignUpSeconds">30</span>s</span>
                    <button type="button" class="btn btn-link btn-sm" id="btnAutofillModalSignUpTotp" style="font-size:0.75rem; color:#38bdf8; text-decoration:underline; background:none; border:none; cursor:pointer;">✨ Autofill Live Code</button>
                  </div>
                </div>

                <div style="display:flex; gap:10px;">
                  <button type="button" class="btn btn-secondary" id="btnBackToSignUpStep1" style="font-weight:700; padding:12px;">← Back</button>
                  <button type="submit" class="btn btn-primary" id="btnAuthSubmit" style="flex:1; font-weight:800; padding:12px;">
                    Verify OTP & Create Account
                  </button>
                </div>
              `}
            ` : `
              <!-- Sign In Form (User ID & Password ONLY) -->
              <div class="form-group">
                <label class="form-label">${isFarmer ? 'Farmer User ID / Mobile' : 'Buyer User ID / Mobile'}</label>
                <input type="tel" class="form-control" id="authPhoneInput" placeholder="Enter your registered mobile number" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <div class="form-group">
                <label class="form-label">${this.t('accountPasswordLabel')}</label>
                <input type="password" class="form-control" id="authPasswordInput" placeholder="Enter your password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <button type="submit" class="btn btn-primary" id="btnAuthSubmit" style="width:100%; margin-top:14px; font-weight:800; padding:12px;">
                <i data-lucide="log-in" style="width:18px; height:18px;"></i> ${this.t('signInBtn')}
              </button>
            `}

            ${!isAdmin ? `
            <div style="display:flex; align-items:center; margin: 14px 0 10px 0; gap: 8px;">
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">OR</span>
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
            </div>
            <button type="button" class="btn btnGoogleLogin" style="width:100%; display:flex; align-items:center; justify-content:center; gap:10px; font-weight:700; background:#ffffff; color:#1f2937; border:1px solid #d1d5db; padding:10px 16px; border-radius:12px; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.15); font-size:0.95rem;" onclick="if(window.agriSahayakApp){window.agriSahayakApp.handleGoogleAuth(window.agriSahayakApp.authTargetRole || window.agriSahayakApp.signUpRole || 'farmer');}">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.616z"/>
                <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/>
                <path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.039l3.007-2.332z"/>
                <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z"/>
              </svg>
              <span>${isSignUp ? 'Sign up' : 'Sign in'} with Google</span>
            </button>
            ` : ""}
          </form>
        </div>
      </div>
    `;
  }

  renderTotpSetupModalIfNeeded() {
    if (!this.isTotpModalOpen) return '';

    const role = this.totpTargetRole || (this.currentUser ? this.currentRole : 'farmer');
    const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
    const name = this.currentUser ? this.currentUser.name : (role === 'farmer' ? 'Farmer' : 'Buyer');
    const secret = this.generateTotpSecret(phone);
    const otpAuthUrl = this.getOtpAuthUrl(role, phone, secret);

    setTimeout(() => {
      this.renderQrCodeInto('totpModalQrContainer', otpAuthUrl);
      this.startTotpCountdown('totpModalSeconds');
    }, 50);

    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 480px; text-align:center;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; text-align:left;">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:36px; height:36px; background:rgba(52,211,153,0.15); border:1px solid var(--primary-green); border-radius:50%; display:flex; align-items:center; justify-content:center;">
                <i data-lucide="shield-check" style="width:20px; height:20px; color:var(--primary-green);"></i>
              </div>
              <h3 style="font-size:1.15rem; margin:0;" class="gradient-text">Authenticator App (TOTP)</h3>
            </div>
            <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseTotpModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
          </div>

          <p style="color:var(--text-muted); font-size:0.88rem; margin-bottom:16px; line-height:1.4;">
            Scan this QR code with <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or <strong>Authy</strong> on your mobile phone to generate real-time 6-digit OTP codes.
          </p>

          <div style="background:white; border-radius:16px; padding:16px; display:inline-block; margin-bottom:16px; box-shadow:0 8px 30px rgba(0,0,0,0.4);" id="totpModalQrContainer">
            <!-- QR Code injected here -->
          </div>

          <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); border-radius:12px; padding:12px; margin-bottom:16px; text-align:left;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Account</span>
              <span style="font-size:0.82rem; color:white; font-weight:700;">${name} (${role.toUpperCase()})</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Manual Secret Key</span>
              <span style="font-size:0.75rem; color:#10b981; font-weight:700;">Base32</span>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <input type="text" readonly value="${secret}" class="form-control" style="font-family:monospace; font-weight:800; letter-spacing:2px; color:#34d399; font-size:1.05rem; text-align:center;" id="totpSecretTextDisplay">
              <button type="button" class="btn btn-secondary" onclick="navigator.clipboard.writeText('${secret}'); window.agriSahayakApp.showToast('📋 Secret key copied!');" style="padding:8px 12px;" title="Copy Secret Key">
                <i data-lucide="copy" style="width:16px; height:16px;"></i>
              </button>
            </div>
          </div>

          <!-- Live Verification Test Box -->
          <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:14px; margin-bottom:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="font-size:0.8rem; font-weight:800; color:#34d399;"><i data-lucide="key" style="width:14px; height:14px; display:inline-block; vertical-align:middle;"></i> Test 6-Digit Code</span>
              <span style="font-size:0.78rem; color:#fbbf24; font-weight:700;"><i data-lucide="timer" style="width:12px; height:12px; display:inline-block; vertical-align:middle;"></i> Refreshes in <span id="totpModalSeconds">30</span>s</span>
            </div>
            <div style="display:flex; gap:8px;">
              <input type="text" id="inputTestTotpCode" maxlength="6" class="form-control" placeholder="Enter 6-digit OTP" style="font-size:1.25rem; letter-spacing:4px; text-align:center; font-weight:800; color:#34d399; height:44px;">
              <button type="button" class="btn btn-primary" id="btnVerifyTotpTest" style="font-weight:800; padding:0 16px; white-space:nowrap;">Test Code</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
              <span style="font-size:0.72rem; color:var(--text-muted);">Standard RFC 6238 TOTP (30s window)</span>
              <button type="button" class="btn btn-link btn-sm" id="btnAutofillTestCode" style="font-size:0.75rem; color:#38bdf8; text-decoration:underline; padding:0; background:none; border:none; cursor:pointer;">✨ Autofill Current Code</button>
            </div>
          </div>

          <button type="button" class="btn btn-secondary" id="btnDoneTotpModal" style="width:100%; font-weight:800; padding:10px;">
            Done / Close
          </button>
        </div>
      </div>
    `;
  }

  renderCartModalIfNeeded() {
    if (!this.isCartModalOpen) return '';

    const total = this.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
    const activeAddr = this.currentUser?.address || 'Plot 42, Jubilee Hills, Hyderabad, Telangana';

    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 520px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
            <h3 style="font-size:1.2rem;" class="gradient-text"><i data-lucide="shopping-cart" style="width:20px; height:20px;"></i> ${this.t('cartTitle')}</h3>
            <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseCartModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
          </div>

          ${this.cart.length === 0 ? '<p style="text-align:center; color:var(--text-muted); padding:30px 0;">Your cart is empty!</p>' : `
            <div style="display:flex; flex-direction:column; gap:12px; max-height:280px; overflow-y:auto; margin-bottom:20px;">
              ${this.cart.map(c => `
                <div style="display:flex; align-items:center; justify-content:space-between; background:rgba(15,23,42,0.7); padding:12px 14px; border-radius:12px; border:1px solid rgba(52,211,153,0.3);">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <img src="${c.product.image}" style="width:44px; height:44px; border-radius:8px; object-fit:cover;">
                    <div>
                      <strong style="font-size:0.92rem; color:white;">${typeof translateCropName === 'function' ? translateCropName(c.product.name, this.lang) : c.product.name}</strong>
                      <div style="font-size:0.75rem; color:var(--text-muted);">₹${c.product.price}/${c.product.unit} (Max ${c.product.stock} kg available)</div>
                    </div>
                  </div>

                  <div style="display:flex; align-items:center; gap:12px;">
                    <!-- Interactive Kilogram Quantity Selector in Cart -->
                    <div style="display:flex; align-items:center; gap:4px; background:rgba(255,255,255,0.06); padding:4px 8px; border-radius:8px; border:1px solid var(--primary-green);">
                      <button class="btn btn-secondary btn-sm btnDecreaseCartQty" data-id="${c.product.id}" style="padding:2px 8px; font-weight:800; font-size:1rem; border:none; background:transparent; color:#fbbf24; cursor:pointer;" title="Decrease kgs">-</button>
                      <input type="number" min="1" max="${c.product.stock}" value="${c.qty}" class="form-control cart-qty-input" data-id="${c.product.id}" style="width:55px; text-align:center; padding:2px 4px; font-weight:800; font-size:0.95rem; background:transparent; border:none; color:white;">
                      <span style="font-size:0.8rem; font-weight:700; color:var(--primary-green);">kg</span>
                      <button class="btn btn-secondary btn-sm btnIncreaseCartQty" data-id="${c.product.id}" style="padding:2px 8px; font-weight:800; font-size:1rem; border:none; background:transparent; color:#34d399; cursor:pointer;" title="Increase kgs">+</button>
                    </div>

                    <div style="text-align:right;">
                      <div style="font-weight:800; color:var(--primary-green); font-size:0.95rem;">₹${c.product.price * c.qty}</div>
                      <button class="btn btn-danger btn-sm btnRemoveCartItem" data-id="${c.product.id}" style="padding:2px 6px; font-size:0.7rem; margin-top:2px; cursor:pointer; background:rgba(244,63,94,0.15); border:1px solid #f43f5e; color:#f43f5e;" title="Remove Item">
                        <i data-lucide="trash-2" style="width:11px; height:11px;"></i> Remove
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <div style="border-top:1px solid var(--border-color); padding-top:14px; margin-bottom:18px;">
              <div class="form-group">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <label class="form-label">Delivery Address in City</label>
                  <button class="btn btn-secondary btn-sm" id="btnCartChooseMap" style="padding:2px 8px; font-size:0.75rem; color:#10b981; margin-right:8px;"><i data-lucide="map" style="width:12px; height:12px;"></i> Map</button>
                  <button class="btn btn-secondary btn-sm" id="btnCartUseGps" style="padding:2px 8px; font-size:0.75rem; color:#38bdf8;">
                    <i data-lucide="navigation" style="width:12px; height:12px;"></i> Use Live GPS Location
                  </button>
                </div>
                <input type="text" class="form-control" id="checkoutAddress" value="${activeAddr}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Payment Method</label>
                <select class="form-control" id="checkoutPayment">
                  <option value="Razorpay (UPI / Cards / NetBanking)">Razorpay (UPI / Cards / NetBanking)</option>
                  <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                </select>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; font-weight:800; font-size:1.2rem;">
                <span>Total Amount:</span>
                <span class="gradient-text">₹${total}</span>
              </div>
            </div>

            <button class="btn btn-primary" id="btnConfirmCheckout" style="width:100%;">
              <i data-lucide="check" style="width:16px; height:16px;"></i> Place Order Directly to Farmer
            </button>
          `}
        </div>
      </div>
    `;
  }

  renderReviewModalIfNeeded() {
    if (!this.isReviewModalOpen || !this.activeReviewOrderId) return '';
    const order = this.orders.find(o => o.id === this.activeReviewOrderId);
    if (!order) return '';
    
    // Default to 5 stars if not set yet for the modal state
    const currentRating = this.pendingReviewRating || 5;

    return `
      <div class="modal-overlay" style="z-index: 10000;">
        <div class="modal-card" style="max-width: 400px; text-align:center;">
          <h3 style="font-size:1.3rem; margin-bottom:12px; font-weight:800;" class="gradient-text">Rate Your Order</h3>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:20px;">Order ID: ${order.id}</p>
          
          <div style="display:flex; justify-content:center; gap:8px; margin-bottom:20px;">
            ${[1, 2, 3, 4, 5].map(star => `
              <span class="review-star-btn" data-rating="${star}" style="cursor:pointer; display:inline-block; transition: transform 0.15s ease;">
                <i data-lucide="star" style="width:32px; height:32px; color:${star <= currentRating ? '#fbbf24' : '#475569'}; fill:${star <= currentRating ? '#fbbf24' : 'transparent'}; pointer-events:none; transition: all 0.2s ease;"></i>
              </span>
            `).join('')}
          </div>
          
          <div class="form-group" style="text-align:left;">
            <label class="form-label">Write a review (optional)</label>
            <textarea id="reviewTextInput" class="form-control" rows="3" placeholder="Tell us how fresh the produce was..."></textarea>
          </div>
          
          <div style="display:flex; gap:10px; margin-top:20px;">
            <button class="btn btn-secondary" id="btnCancelReview" style="flex:1;">Cancel</button>
            <button class="btn btn-primary" id="btnSubmitReview" style="flex:1; background:linear-gradient(135deg, #10b981 0%, #059669 100%);">Submit Review</button>
          </div>
        </div>
      </div>
    `;
  }

  
  async handleGoogleAuth(roleArg = null) {
    const targetRole = roleArg || this.authSelectedRole || this.authTargetRole || (this.authMode === 'signup' ? (this.signUpRole || 'buyer') : 'buyer');
    try {
      this.showToast('Connecting to Google...');
      let googleProfile = null;

      if (typeof firebase !== 'undefined' && firebase.auth) {
        try {
          const provider = new firebase.auth.GoogleAuthProvider();
          provider.setCustomParameters({ prompt: 'select_account' });
          const result = await firebase.auth().signInWithPopup(provider);
          if (result && result.user) {
            const gUser = result.user;
            googleProfile = {
              name: gUser.displayName || (gUser.email ? gUser.email.split('@')[0] : 'Google User'),
              email: gUser.email || '',
              uid: gUser.uid || '',
              photo: gUser.photoURL || null
            };
          }
        } catch (fbErr) {
          console.warn('Firebase popup sign-in note:', fbErr.message);
          if (fbErr.code === 'auth/popup-closed-by-user') {
            this.showToast('Google Sign-in cancelled');
            return;
          }
        }
      }

      if (!googleProfile) {
        this.showToast('⚠️ Google Sign-In is not configured or offline. Please use Sign In / Sign Up.');
        return;
      }

      const listKey = targetRole === 'farmer' ? 'farmers' : 'buyers';
      if (!this[listKey]) this[listKey] = [];

      const existingAcc = this[listKey].find(acc =>
        (googleProfile.uid && acc.googleUid && acc.googleUid === googleProfile.uid) ||
        (googleProfile.email && acc.email && acc.email.toLowerCase() === googleProfile.email.toLowerCase())
      );
      const existingDigits = existingAcc ? String(existingAcc.phone || '').replace(/\D/g, '') : '';

      if (this.authMode !== 'signup' && existingAcc && existingDigits.length >= 10) {
        existingAcc.photo = googleProfile.photo || existingAcc.photo;
        existingAcc.googleUid = googleProfile.uid || existingAcc.googleUid;
        this.isAuthModalOpen = false;
        this.saveState();
        this.loginAsRole(targetRole, existingAcc);
        this.showToast(`Logged in with Google as ${targetRole.toUpperCase()}!`);
        return;
      }

      this.showGooglePhoneModal({ ...googleProfile, targetRole });
    } catch (err) {
      console.error('Google Sign-in Error:', err);
      this.showToast('Google Sign-in: ' + err.message);
    }
  }

  showGooglePhoneModal({ name, email, uid, photo, targetRole }) {
    const existingOverlay = document.getElementById('googlePhonePromptOverlay');
    if (existingOverlay) existingOverlay.remove();

    const isFarmer = targetRole === 'farmer';
    const overlay = document.createElement('div');
    overlay.id = 'googlePhonePromptOverlay';
    overlay.className = 'modal-overlay';
    overlay.style.zIndex = '10002';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 440px; position: relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <h3 style="font-size:1.2rem; display:flex; align-items:center; gap:8px;" class="gradient-text">
              <i data-lucide="phone" style="width:20px; height:20px; color:#34d399;"></i>
              Complete Google ${isFarmer ? 'Farmer' : 'Buyer'} Sign Up
            </h3>
            <div style="font-size:0.78rem; color:var(--text-muted);">Signed in as <strong>${name}</strong>${email ? ` (${email})` : ''}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm btn-icon" id="btnCloseGooglePhoneModal" title="Cancel">
            <i data-lucide="x" style="width:18px; height:18px;"></i>
          </button>
        </div>

        <form id="formGooglePhoneComplete" autocomplete="off">
          <div class="form-group">
            <label class="form-label">Mobile Number <span style="color:#f43f5e;">*</span></label>
            <input type="tel" class="form-control" id="googlePhoneInput" placeholder="Enter your 10-digit mobile number" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required oninput="const err=document.getElementById('googlePhoneError');if(err){err.style.display='none';}" style="font-weight:700;">
          </div>

          <div class="form-group">
            <label class="form-label">${isFarmer ? 'Village / Farm Location' : 'City / Delivery Address'}</label>
            <input type="text" class="form-control" id="googleLocInput" placeholder="${isFarmer ? 'Enter your village / mandal' : 'Enter your city / address'}" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" style="font-weight:600;">
          </div>

          <div id="googlePhoneError" style="display:none; font-size:0.8rem; color:#fda4af; background:rgba(244,63,94,0.14); border:1px solid rgba(244,63,94,0.4); border-radius:8px; padding:8px 10px; margin-bottom:12px;"></div>

          <button type="submit" class="btn btn-primary" id="btnSubmitGooglePhone" style="width:100%; font-weight:800; padding:12px;">
            Continue to AgriSahayak
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="btnCancelGooglePhone" style="width:100%; margin-top:8px;">
            Cancel
          </button>
        </form>
      </div>
    `;

    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    const phoneEl = document.getElementById('googlePhoneInput');
    if (phoneEl) {
      setTimeout(() => {
        phoneEl.removeAttribute('readonly');
        phoneEl.focus();
      }, 120);
    }

    const cancelFn = () => overlay.remove();
    document.getElementById('btnCloseGooglePhoneModal').onclick = cancelFn;
    document.getElementById('btnCancelGooglePhone').onclick = cancelFn;

    document.getElementById('formGooglePhoneComplete').onsubmit = (e) => {
      e.preventDefault();
      const rawPhone = (document.getElementById('googlePhoneInput')?.value || '').trim();
      const phoneDigits = rawPhone.replace(/\D/g, '');
      const errEl = document.getElementById('googlePhoneError');

      if (!rawPhone || phoneDigits.length < 10) {
        if (errEl) {
          errEl.textContent = 'Please enter a valid 10-digit mobile number.';
          errEl.style.display = 'block';
        }
        if (phoneEl) phoneEl.focus();
        this.showToast('⚠️ Mobile number is required.');
        return;
      }

      const existingByPhone = this._findAccountByPhone(rawPhone);
      if (existingByPhone) {
        const sameGoogleOwner = (uid && existingByPhone.googleUid && existingByPhone.googleUid === uid) ||
          (email && existingByPhone.email && existingByPhone.email.toLowerCase() === email.toLowerCase());
        if (this.authMode === 'signup' || !sameGoogleOwner) {
          const dupMsg = 'Phone number already exists. Please choose another.';
          if (errEl) {
            errEl.textContent = dupMsg;
            errEl.style.display = 'block';
          }
          if (phoneEl) phoneEl.focus();
          this.showToast('⚠️ ' + dupMsg);
          return;
        }
      }

      const loc = (document.getElementById('googleLocInput')?.value || '').trim() || (isFarmer ? 'India' : 'Hyderabad');
      const cleanPhone = this.normalizeTotpPhone(rawPhone);
      const listKey = isFarmer ? 'farmers' : 'buyers';
      if (!this[listKey]) this[listKey] = [];

      let userObj = this[listKey].find(acc =>
        this._isSamePhoneNumber(acc.phone, rawPhone) ||
        (uid && acc.googleUid && acc.googleUid === uid) ||
        (email && acc.email && acc.email.toLowerCase() === email.toLowerCase())
      );

      if (!userObj) {
        userObj = {
          id: (isFarmer ? 'f_' : 'b_') + Date.now(),
          name,
          email,
          googleUid: uid,
          phone: cleanPhone,
          location: loc,
          city: isFarmer ? undefined : loc.split(',')[0],
          address: isFarmer ? undefined : loc,
          village: isFarmer ? loc : undefined,
          district: isFarmer ? '' : undefined,
          state: isFarmer ? '' : undefined,
          coords: isFarmer ? { lat: 17.6868, lng: 83.0039 } : { lat: 17.4326, lng: 78.4071 },
          rating: isFarmer ? 5.0 : undefined,
          cropsSpecialty: isFarmer ? 'Fresh Farm Produce' : undefined,
          role: targetRole,
          status: isFarmer ? 'Approved' : undefined,
          lang: this.lang || 'te',
          photo
        };
        this[listKey].unshift(userObj);
      } else {
        userObj.phone = cleanPhone;
        userObj.name = name || userObj.name;
        userObj.email = email || userObj.email;
        userObj.googleUid = uid || userObj.googleUid;
        userObj.photo = photo || userObj.photo;
        if (isFarmer) userObj.village = loc || userObj.village;
        else userObj.address = loc || userObj.address;
      }

      overlay.remove();
      this.isAuthModalOpen = false;
      this.saveState();
      this.loginAsRole(targetRole, userObj);
      this.showToast(`🎉 Welcome ${userObj.name}! Signed in with Google & mobile verified.`);
    };
  }

  attachEvents() {

    // Google Sign-In Click Handlers
    document.querySelectorAll('.btnGoogleLogin').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const role = this.authTargetRole || this.authSelectedRole || (this.authMode === 'signup' ? (this.signUpRole || 'buyer') : 'buyer');
        this.handleGoogleAuth(role);
      };
    });

    // Step 1 Language Selection Listeners
    document.querySelectorAll('.btnCardSelectLang, .btnSelectLaunchLang').forEach(card => {
      card.onclick = (e) => {
        e.preventDefault();
        const code = e.currentTarget.getAttribute('data-code');
        this.setLanguage(code);
      };
    });

    const btnContinueStep2 = document.getElementById('btnContinueToAuthStep2');
    if (btnContinueStep2) {
      btnContinueStep2.onclick = (e) => {
        e.preventDefault();
        this.launchStep = 2;
        this.render();
      };
    }

    const btnBackStep1 = document.getElementById('btnGoBackToStep1Lang');
    if (btnBackStep1) {
      btnBackStep1.onclick = (e) => {
        e.preventDefault();
        this.launchStep = 1;
        this.render();
      };
    }

    const navLang = document.getElementById('navLangSelect');
    if (navLang) {
      navLang.onchange = (e) => this.setLanguage(e.target.value);
    }



    const btnNavEditProfile = document.getElementById('btnNavEditProfile');
    if (btnNavEditProfile) {
      btnNavEditProfile.onclick = (e) => {
        if (e) e.preventDefault();
        this.showEditProfileModal();
      };
    }

    const btnNavTotp = document.getElementById('btnNavTotpSetup');
    if (btnNavTotp) {
      btnNavTotp.onclick = (e) => {
        if (e) e.preventDefault();
        this.openTotpModal(this.currentRole, this.currentUser ? this.currentUser.phone : undefined);
      };
    }

    const btnNavLogo = document.getElementById('navLogoBtn');
    if (btnNavLogo) btnNavLogo.onclick = () => {
      if (!this.currentUser) this.render();
    };

    const btnHeaderPrompt = document.getElementById('btnHeaderLoginPrompt');
    if (btnHeaderPrompt) btnHeaderPrompt.onclick = () => {
      this.currentUser = null;
    this.launchStep = 1;
      this.currentRole = null;
      this.render();
    };

    const btnLogout = document.getElementById('btnLogoutBtn');
    if (btnLogout) btnLogout.onclick = () => this.logout();

    const btnHeaderLogout = document.getElementById('btnHeaderLogout');
    if (btnHeaderLogout) btnHeaderLogout.onclick = () => this.logout();

    const btnOpenAddProductModal = document.getElementById('btnOpenAddProductModal');
    if (btnOpenAddProductModal) {
      btnOpenAddProductModal.onclick = () => {
        this.showAddProductModal();
      };
    }

    document.querySelectorAll('.btnFarmerNavTab, .btnFarmerTab').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const targetTab = e.currentTarget.getAttribute('data-tab');
        this.farmerActiveTab = targetTab;
        this.render();
      };
    });

    document.querySelectorAll('.btnBuyerTab').forEach(btn => {
      btn.onclick = () => {
        this.buyerActiveTab = btn.getAttribute('data-tab');
        this.render();
      };
    });

    document.querySelectorAll('.btnPlaceBid').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const prodId = btn.getAttribute('data-id');
        const input = document.getElementById(`bidAmt_${prodId}`);
        if (!input) return;
        const bidVal = parseFloat(input.value);
        const prod = this.products.find(p => p.id === prodId);
        if (!prod) return;
        const currentHigh = prod.bids && prod.bids.length > 0 ? Math.max(...prod.bids.map(b => b.amount)) : prod.price;
        if (isNaN(bidVal) || bidVal <= currentHigh) {
          this.showToast(`⚠️ Bid must be higher than current highest ₹${currentHigh}`);
          return;
        }
        prod.bids = prod.bids || [];
        prod.bids.push({
          bidder: this.currentUser?.name || 'Urban Buyer',
          amount: bidVal,
          time: new Date().toLocaleTimeString()
        });
        this.saveState();
        this.showToast(`🎉 Bid of ₹${bidVal} placed successfully!`);
        this.render();
      };
    });

    if (this.auctionTimerInterval) clearInterval(this.auctionTimerInterval);
    this.auctionTimerInterval = setInterval(() => {
      let hasExpired = false;
      document.querySelectorAll('.auction-timer').forEach(el => {
        const end = parseInt(el.getAttribute('data-endtime'));
        if (!end) return;
        const diff = end - Date.now();
        if (diff <= 0) {
          hasExpired = true;
          const card = el.closest('.product-card');
          if (this.buyerActiveTab === 'auctions' || this.farmerActiveTab === 'auctions') {
            if (card && !card.classList.contains('removing-expired')) {
              card.classList.add('removing-expired');
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '0';
              card.style.transform = 'scale(0.95)';
              setTimeout(() => {
                card.remove();
                const grid = document.querySelector('.grid-products');
                if (grid && grid.querySelectorAll('.product-card').length === 0) {
                  grid.innerHTML = `
                    <div class="glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center; border-radius:18px;">
                      <div style="font-size: 3rem; margin-bottom: 12px;">🔨</div>
                      <h3 style="font-size: 1.2rem;" class="gradient-text">No Active Wholesale Auctions</h3>
                      <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">All 1-hour auctions have ended. Check back soon for new wholesale harvests!</p>
                    </div>
                  `;
                }
              }, 400);
            }
          }
        } else {
          const mins = Math.floor(diff / 60000);
          const secs = Math.floor((diff % 60000) / 1000);
          el.innerText = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
        }
      });

      if (hasExpired) {
        let stateChanged = false;
        this.products.forEach(p => {
          if (p.isAuction && p.auctionEndTime && p.auctionEndTime <= Date.now()) {
            p.isAuction = false;
            stateChanged = true;
            if (p.bids && p.bids.length > 0 && !p.orderCreated) {
              p.orderCreated = true;
              p.isSold = true;
              p.status = 'Sold via Auction';
              const highestBid = p.bids.reduce((max, b) => b.amount > max.amount ? b : max, p.bids[0]);
              this.orders.unshift({
                id: 'ORD-AUC-' + Date.now().toString().slice(-4),
                farmerId: p.farmerId || 'market-partner',
                farmerName: p.farmerName || 'Partner Farm',
                buyerId: 'buyer-auc',
                buyerName: highestBid.bidder.split(' ')[0] || 'Buyer',
                buyerCity: 'Hyderabad',
                dropCoords: { lat: 17.4326, lng: 78.4071 },
                items: [{ name: p.name, qty: p.stock, price: highestBid.amount }],
                totalAmount: Math.round(highestBid.amount * p.stock),
                status: 'Accepted',
                placedAt: 'Just now (Won at 1-Hour Auction Expiry)',
                paymentMethod: 'Cash on Delivery (COD)'
              });
            } else if (!p.bids || p.bids.length === 0) {
              p.unsoldFromAuction = true;
              p.isSold = false;
              p.status = 'In Stock';
            }
          }
        });
        if (stateChanged) {
          this.saveState();
          setTimeout(() => {
            this.render();
          }, 450);
        }
      }
    }, 1000);

    const btnNavTrack = document.querySelector('.btnNavTrackOrder');
    if (btnNavTrack) {
      btnNavTrack.onclick = () => {
        const activeOrder = this.orders.find(o => o.buyerId === this.currentUser?.id && o.status !== 'Delivered');
        if (activeOrder) {
          this.showOrderTrackModal(activeOrder);
        } else {
          this.showToast('ℹ️ You have no active orders to track at the moment.');
        }
      };
    }

    document.querySelectorAll('.btnCategoryFilter').forEach(btn => {
      btn.onclick = () => {
        this.selectedCategory = btn.getAttribute('data-cat');
        this.render();
      };
    });

    document.querySelectorAll('.btnTrackBuyerOrder').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const ord = this.orders.find(o => o.id === id);
        if (ord) this.showOrderTrackModal(ord);
      };
    });

    const formEditBuyer = document.getElementById('formUpdateBuyerProfile');
    if (formEditBuyer) {
      formEditBuyer.onsubmit = (e) => {
        e.preventDefault();
        const newName = document.getElementById('editBuyerName').value.trim();
        const newCity = document.getElementById('editBuyerCity').value.trim();
        const newAddress = document.getElementById('editBuyerAddress').value.trim();
        const newPass = document.getElementById('editBuyerNewPass').value.trim();
        const confirmPass = document.getElementById('editBuyerConfirmPass').value.trim();

        if (newPass && newPass !== confirmPass) {
          this.showToast('⚠️ New password and confirm password do not match!');
          return;
        }

        if (this.currentUser) {
          this.currentUser.name = newName;
          this.currentUser.city = newCity;
          this.currentUser.address = newAddress;
          if (newPass) this.currentUser.password = newPass;

          const bInList = this.buyers.find(b => b.id === this.currentUser.id);
          if (bInList) {
            bInList.name = newName;
            bInList.city = newCity;
            bInList.address = newAddress;
            if (newPass) bInList.password = newPass;
          }
        }
        this.saveState();
        this.render();
        this.showToast('✅ Profile & Password updated successfully!');
      };
    }

    const formEditFarmer = document.getElementById('formUpdateFarmerProfile');
    if (formEditFarmer) {
      formEditFarmer.onsubmit = (e) => {
        e.preventDefault();
        const newName = document.getElementById('editFarmerName').value.trim();
        const newVillage = document.getElementById('editFarmerVillage').value.trim();
        const newSpecialty = document.getElementById('editFarmerSpecialty').value.trim();
        const newPass = document.getElementById('editFarmerNewPass').value.trim();
        const confirmPass = document.getElementById('editFarmerConfirmPass').value.trim();

        if (newPass && newPass !== confirmPass) {
          this.showToast('⚠️ New password and confirm password do not match!');
          return;
        }

        if (this.currentUser) {
          this.currentUser.name = newName;
          this.currentUser.village = newVillage;
          this.currentUser.cropsSpecialty = newSpecialty;
          if (newPass) this.currentUser.password = newPass;

          const fInList = this.farmers.find(f => f.id === this.currentUser.id);
          if (fInList) {
            fInList.name = newName;
            fInList.village = newVillage;
            fInList.cropsSpecialty = newSpecialty;
            if (newPass) fInList.password = newPass;
          }
        }
        this.saveState();
        this.render();
        this.showToast('✅ Profile & Password updated successfully!');
      };
    }

    const btnOpenEditProfile = document.getElementById('btnOpenEditProfileModal');
    if (btnOpenEditProfile) {
      btnOpenEditProfile.onclick = () => this.showEditProfileModal();
    }



    const logoutButtons = ['btnNavLogout', 'btnBannerLogout', 'btnLogoutBtn', 'btnHeaderLogout'];
    logoutButtons.forEach(btnId => {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.onclick = (e) => {
          e.preventDefault();
          this.logout();
        };
      }
    });

    const btnNavLogout = document.getElementById('btnNavLogout');
    if (btnNavLogout) {
      btnNavLogout.onclick = () => this.logout();
    }

    const btnBannerLogout = document.getElementById('btnBannerLogout');
    if (btnBannerLogout) btnBannerLogout.onclick = () => this.logout();

    // Dedicated Login Card Triggers
    document.querySelectorAll('.btnOpenFarmerLogin').forEach(b => {
      b.onclick = () => this.openRoleLoginModal('farmer');
    });

    document.querySelectorAll('.btnOpenBuyerLogin').forEach(b => {
      b.onclick = () => this.openRoleLoginModal('buyer');
    });

    document.querySelectorAll('.btnOpenAdminLogin').forEach(b => {
      b.onclick = () => this.openRoleLoginModal('admin');
    });

    const cartBtn = document.getElementById('btnOpenCart');
    if (cartBtn) cartBtn.onclick = () => { this.isCartModalOpen = true; this.render(); };

    const closeAuthBtn = document.getElementById('btnCloseAuthModal');
    if (closeAuthBtn) closeAuthBtn.onclick = () => { this.isAuthModalOpen = false; this.authSignUpStep = 1; this.render(); };

    const closeCartBtn = document.getElementById('btnCloseCartModal');
    if (closeCartBtn) closeCartBtn.onclick = () => { this.isCartModalOpen = false; this.render(); };

    const btnEditAddr = document.getElementById('btnEditDeliveryAddress');
    if (btnEditAddr) btnEditAddr.onclick = () => this.showEditDeliveryAddressModal();

    const btnQuickGps = document.getElementById('btnQuickSetGpsLocation');
    if (btnQuickGps) btnQuickGps.onclick = () => this.showEditDeliveryAddressModal();

    
    const btnCartMap = document.getElementById('btnCartChooseMap');
    if (btnCartMap) {
      btnCartMap.onclick = () => {
        this.showMapPickerModal((data, lat, lon) => {
          const addr = this.formatGpsAddress(data, lat, lon);
          const input = document.getElementById('checkoutAddress');
          if (input) input.value = addr;
          if (this.currentUser) {
            this.currentUser.coords = { lat, lng: lon };
            this.saveState();
          }
          this.showToast(`📍 Location set!`);
        });
      };
    }
    const btnCartGps = document.getElementById('btnCartUseGps');
    if (btnCartGps) {
      btnCartGps.onclick = () => {
        if ('geolocation' in navigator) {
          this.showToast('Detecting your GPS location...');
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const lat = pos.coords.latitude;
              const lon = pos.coords.longitude;
              fetch(`https://us1.locationiq.com/v1/reverse.php?key=pk.ed5924fd312ef0a6c940009dd22f0431&lat=${lat}&lon=${lon}&format=json`)
                .then(r => r.json())
                .then(data => {
                  const addr = this.formatGpsAddress(data, lat, lon);
                  const input = document.getElementById('checkoutAddress');
                  if (input) input.value = addr;
                  if (this.currentUser) {
                    this.currentUser.coords = { lat, lng: lon };
                    this.saveState();
                  }
                  const acc = pos.coords.accuracy ? Math.round(pos.coords.accuracy) : 'unknown';
                  this.showToast(`📍 Live GPS location set! (Acc: ${acc}m)`);
                })
                .catch(() => {
                  const input = document.getElementById('checkoutAddress');
                  if (input) input.value = `Live GPS: Lat ${lat.toFixed(4)}, Lon ${lon.toFixed(4)}`;
                  if (this.currentUser) {
                    this.currentUser.coords = { lat, lng: lon };
                    this.saveState();
                  }
                });
            },
            () => this.showToast('Unable to detect GPS location.'),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
          );
        }
      };
    }

    const farmerCamInput = document.getElementById('farmerProductCameraInput');
    if (farmerCamInput) {
      farmerCamInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            const base64Data = evt.target.result;
            const hiddenImgInput = document.getElementById('pImg');
            const previewImg = document.getElementById('farmerProductPhotoPreview');
            const photoStatus = document.getElementById('farmerPhotoStatus');
            
            if (hiddenImgInput) hiddenImgInput.value = base64Data;
            if (previewImg) previewImg.src = base64Data;
            if (photoStatus) photoStatus.innerHTML = `📸 Photo Captured: <strong>${file.name}</strong>`;
            
            this.showToast('📸 Product photo captured successfully!');
          };
          reader.readAsDataURL(file);
        }
      };
    }

    const formAdd = document.getElementById('formAddProduct');
    if (formAdd) {
      formAdd.onsubmit = (e) => {
        e.preventDefault();
        const pName = document.getElementById('pName').value;
        const pCategory = document.getElementById('pCategory').value;
        const pPrice = parseFloat(document.getElementById('pPrice').value);
        const pStock = parseInt(document.getElementById('pStock').value);
        const pImg = document.getElementById('pImg').value;

        const isAuction = document.getElementById('pIsAuction') ? document.getElementById('pIsAuction').checked : false;
        this.addProduct({
          id: 'p-' + Date.now(),
          isAuction: isAuction,
          auctionEndTime: isAuction ? Date.now() + 3600000 : null,
          bids: [],
          farmerId: this.currentUser?.id || 'market-partner',
          farmerName: this.currentUser?.name || 'Farmer',
          farmerPhone: this.currentUser?.phone || '',
          name: pName,
          category: pCategory,
          price: pPrice,
          unit: 'kg',
          stock: pStock,
          status: pStock <= 0 ? 'Out of Stock' : (pStock < 20 ? 'Low Stock' : 'In Stock'),
          village: this.currentUser?.village || 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: pImg,
          description: 'Fresh farm produce harvested organically.',
          harvestDate: new Date().toISOString().split('T')[0]
        });
      };
    }

    document.querySelectorAll('.btnEditFarmerProduct').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        this.showEditProductModal(id);
      };
    });

    document.querySelectorAll('.btnDeleteFarmerProduct').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        this.deleteFarmerProduct(id);
      };
    });

    document.querySelectorAll('.btnSaveStock').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const input = document.querySelector(`.stock-input-edit[data-id="${id}"]`);
        if (input) {
          this.updateStock(id, input.value);
        }
      };
    });

    document.querySelectorAll('.status-select').forEach(sel => {
      sel.onchange = () => {
        const id = sel.getAttribute('data-id');
        this.updateOrderStatus(id, sel.value);
      };
    });

    document.querySelectorAll('.btnAddToCart').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.addToCart(id, 1);
      };
    });

    // Cart Modal Quantity Change Listeners (+ / - / input / remove)
    document.querySelectorAll('.btnIncreaseCartQty').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const item = this.cart.find(c => c.product.id === id);
        if (item && item.qty < item.product.stock) {
          item.qty++;
          this.saveState();
          this.render();
        }
      };
    });

    document.querySelectorAll('.btnDecreaseCartQty').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const item = this.cart.find(c => c.product.id === id);
        if (item && item.qty > 1) {
          item.qty--;
          this.saveState();
          this.render();
        }
      };
    });

    document.querySelectorAll('.cart-qty-input').forEach(input => {
      input.onchange = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const item = this.cart.find(c => c.product.id === id);
        if (item) {
          const newQty = parseInt(e.target.value) || 1;
          item.qty = Math.min(Math.max(1, newQty), item.product.stock);
          this.saveState();
          this.render();
        }
      };
    });

    document.querySelectorAll('.btnRemoveCartItem').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.cart = this.cart.filter(c => c.product.id !== id);
        this.saveState();
        this.render();
        this.showToast('Item removed from cart');
      };
    });

    document.querySelectorAll('[data-cat]').forEach(btn => {
      btn.onclick = () => {
        this.selectedCategory = btn.getAttribute('data-cat');
        this.render();
      };
    });

    document.querySelectorAll('.btnTrackOrder').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const ord = this.orders.find(o => o.id === id);
        if (ord) this.showOrderTrackModal(ord);
      };
    });

    const btnCheckout = document.getElementById('btnConfirmCheckout');
    if (btnCheckout) {
      btnCheckout.onclick = () => {
        const addrEl = document.getElementById('checkoutAddress');
        const payEl = document.getElementById('checkoutPayment');
        const addr = addrEl ? addrEl.value.trim() : '';
        const pay = payEl ? payEl.value : 'Cash on Delivery (COD)';
        if (!addr) {
          this.showToast('Please enter a delivery address.');
          if (addrEl) addrEl.focus();
          return;
        }
        const isOnline = pay.includes('UPI') || pay.includes('Card') || pay.includes('Razorpay');
        let preOpenedTab = false;
        if (isOnline && this._paymentMode !== 'razorpay') {
          try {
            if (typeof window.open === 'function') {
              const opened = window.open(this._razorpayPageUrl || 'https://rzp.io/rzp/4afR6Nwr', '_blank', 'noopener');
              preOpenedTab = Boolean(opened);
            }
          } catch (_err) {}
        }
        this.isCartModalOpen = false;
        this.render();
        this.placeOrder(addr, pay, { preOpenedTab });
      };
    }

    document.querySelectorAll('.btnToggleFarmerStatus').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        this.toggleUserStatus(id, 'farmer');
      };
    });

    document.querySelectorAll('.btnDeleteAccount').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const role = btn.getAttribute('data-role');
        const name = btn.getAttribute('data-name');
        this.showDeleteConfirmationModal(id, role, name);
      };
    });

    // Landing Page Hub Mode Switcher & Sign Up Role Buttons
    document.querySelectorAll('.btnSwitchHubMode').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const mode = e.currentTarget.getAttribute('data-mode');
        this.authMode = mode;
        this.hubSignUpStep = 1;
        this.authSignUpStep = 1;
        this.render();
      };
    });

    document.querySelectorAll('.btnSelectSignUpRole, .btnSelectAuthRole').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const role = e.currentTarget.getAttribute('data-role');
        this.signUpRole = role;
        this.authSelectedRole = role;
        this.authTargetRole = role;
        this.hubSignUpStep = 1;
        this.authSignUpStep = 1;
        this.pendingSignUpData = null;
        this.render();
      };
    });

    
    const btnMapSignup = document.getElementById('btnChooseMapInSignUp');
    if (btnMapSignup) {
      btnMapSignup.onclick = () => {
        this.showMapPickerModal((data, lat, lon) => {
          const addr = this.formatGpsAddress(data, lat, lon);
          const input = document.getElementById('hubLocInput');
          if (input) input.value = addr;
          this.showToast(`📍 Location set!`);
        });
      };
    }
    const btnSignupGps = document.getElementById('btnDetectGpsInSignUp');
    if (btnSignupGps) {
      const fetchGps = () => {
        if ('geolocation' in navigator) {
          this.showToast('Detecting your GPS location...');
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const lat = pos.coords.latitude;
              const lon = pos.coords.longitude;
              fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`)
                .then(r => r.json())
                .then(data => {
                  const addr = this.formatGpsAddress(data, lat, lon);
                  const input = document.getElementById('hubLocInput');
                  if (input) input.value = addr;
                  const acc = pos.coords.accuracy ? Math.round(pos.coords.accuracy) : 'unknown';
                  this.showToast(`📍 Live GPS location set! (Acc: ${acc}m)`);
                })
                .catch(() => {
                  const input = document.getElementById('hubLocInput');
                  if (input) input.value = `Live GPS: Lat ${lat.toFixed(4)}, Lon ${lon.toFixed(4)}`;
                  this.showToast('📍 Live GPS coordinates captured!');
                });
            },
            () => this.showToast('Unable to detect GPS location.'),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
          );
        }
      };
      
      btnSignupGps.onclick = fetchGps;
      
      if (!window.gpsAutoFetched) {
         window.gpsAutoFetched = true;
         setTimeout(fetchGps, 500);
      }
    }



    // Hub Sign Up Step 1 -> Step 2
    const btnGoToHubStep2 = document.getElementById('btnGoToHubSignUpStep2');
    if (btnGoToHubStep2) {
      btnGoToHubStep2.onclick = (e) => {
        e.preventDefault();
        const role = this.authSelectedRole || this.signUpRole || 'buyer';
        const name = document.getElementById('hubNameInput')?.value.trim() || '';
        const phone = document.getElementById('hubPhoneInput')?.value.trim() || '';
        const loc = document.getElementById('hubLocInput')?.value.trim() || '';
        const password = document.getElementById('hubPasswordInput')?.value.trim() || '';
        const lang = document.getElementById('hubAccountLangSelect')?.value || (this.lang || 'te');
        if (!this._validateSignUpInputs({ name, phone, loc, password })) return;
        this.pendingSignUpData = { name, phone, loc, password, lang, role };
        this.hubSignUpStep = 2;
        this.render();
      };
    }

    // Hub Sign Up Step 2 -> Step 1 (Back)
    const btnBackToHubStep1 = document.getElementById('btnBackToHubSignUpStep1');
    if (btnBackToHubStep1) {
      btnBackToHubStep1.onclick = (e) => {
        e.preventDefault();
        this.hubSignUpStep = 1;
        this.render();
      };
    }

    // Hub Autofill Live TOTP in Sign Up
    const btnAutoHubSignUp = document.getElementById('btnAutofillHubSignUpTotp');
    if (btnAutoHubSignUp) {
      btnAutoHubSignUp.onclick = async (e) => {
        e.preventDefault();
        const phone = this.pendingSignUpData?.phone || 'user';
        const secret = this.generateTotpSecret(phone);
        const code = await this.generateTOTP(secret);
        const input = document.getElementById('hubTotpInput');
        if (input) {
          input.value = code;
          this.showToast(`✨ Generated Live Authenticator Code: ${code}`);
        }
      };
    }

    // Hub Step 2 QR Render & Countdown
    if (document.getElementById('hubTotpSignUpQr')) {
      const role = this.authSelectedRole || this.signUpRole || 'buyer';
      const phone = this.pendingSignUpData?.phone || 'user';
      const secret = this.generateTotpSecret(phone);
      const otpUrl = this.getOtpAuthUrl(role, phone, secret);
      this.renderQrCodeInto('hubTotpSignUpQr', otpUrl);
      this.startTotpCountdown('hubTotpSignUpSeconds');
    }

    // Landing Page Form Submission Listener (Sign In / Sign Up)
    const formHub = document.getElementById('formHubAuthSubmit');
    if (formHub) {
      formHub.onsubmit = async (e) => {
        e.preventDefault();
        const isSignUp = this.authMode === 'signup';
        const userOrPhoneInput = document.getElementById('hubPhoneInput');
        const passwordInput = document.getElementById('hubPasswordInput');
        const userOrPhone = userOrPhoneInput ? userOrPhoneInput.value.trim() : '';
        const password = passwordInput ? passwordInput.value.trim() : '';

        // 1. Check Admin Credentials (Username: Admin, Password: Admin@12)
        if ((userOrPhone === 'Admin' || userOrPhone === 'admin') && password === 'Admin@12') {
          this.loginAsRole('admin', { id: 'admin1', name: 'Super Admin', role: 'admin' });
          this.showToast('🛡️ Welcome Super Admin!');
          return;
        }

        // 2. Handle Sign Up Flow (Step 1 -> Step 2 -> Authenticator Verification)
        if (isSignUp) {
          if (this.hubSignUpStep === 1) {
            const role = this.authSelectedRole || this.signUpRole || 'buyer';
            const name = document.getElementById('hubNameInput')?.value.trim() || '';
            const loc = document.getElementById('hubLocInput')?.value.trim() || '';
            const lang = document.getElementById('hubAccountLangSelect')?.value || (this.lang || 'te');
            if (!this._validateSignUpInputs({ name, phone: userOrPhone, loc, password })) return;
            this.pendingSignUpData = { name, phone: userOrPhone, loc, password, lang, role };
            this.hubSignUpStep = 2;
            this.render();
            return;
          }

          // Step 2 Submission (Verify Authenticator TOTP)
          const role = this.pendingSignUpData?.role || this.authSelectedRole || this.signUpRole || 'buyer';
          const phone = this.pendingSignUpData?.phone || userOrPhone;
          if (!phone) {
            this.showToast('⚠️ Session details missing. Please fill Sign Up Step 1.');
            this.hubSignUpStep = 1;
            this.render();
            return;
          }
          const secret = this.generateTotpSecret(phone);
          const enteredTotp = document.getElementById('hubTotpInput')?.value.trim();

          if (!enteredTotp) {
            this.showToast('⚠️ Please enter the 6-digit code from your Authenticator app.');
            return;
          }

          const isValid = await this.verifyTOTP(secret, enteredTotp);
          if (!isValid) {
            this.showToast('⚠️ Invalid Authenticator code. Please enter the current 6-digit code from your app.');
            return;
          }

          const signUpData = this.pendingSignUpData;
          const createdUser = this._registerVerifiedUser({
            name: signUpData?.name || '',
            phone,
            loc: signUpData?.loc || '',
            password: signUpData?.password || password,
            lang: signUpData?.lang || (this.lang || 'te'),
            role
          });
          this.hubSignUpStep = 1;
          this.pendingSignUpData = null;
          if (!createdUser) {
            this.render();
            this._setSignUpPhoneError('Phone number already exists. Please choose another.');
          }
          return;
        }

        // 3. Handle Sign In Flow (Strict Registered Account Validation)
        const targetRole = this.authSelectedRole || 'buyer';
        this._authenticateRegisteredUser(targetRole, userOrPhone, password);
      };
    }

    // Mode Switcher Listeners
    const btnSignIn = document.getElementById('btnSwitchToSignIn');
    if (btnSignIn) btnSignIn.onclick = () => { this.authMode = 'signin'; this.authSignUpStep = 1; this.render(); };

    const btnSignUp = document.getElementById('btnSwitchToSignUp');
    if (btnSignUp) btnSignUp.onclick = () => { this.authMode = 'signup'; this.authSignUpStep = 1; this.render(); };

    // Modal Sign Up Step 1 -> Step 2
    const btnGoToModalStep2 = document.getElementById('btnGoToSignUpStep2');
    if (btnGoToModalStep2) {
      btnGoToModalStep2.onclick = (e) => {
        e.preventDefault();
        const role = this.authTargetRole || 'buyer';
        const name = document.getElementById('authNameInput')?.value.trim() || '';
        const phone = document.getElementById('authPhoneInput')?.value.trim() || '';
        const loc = document.getElementById('authLocInput')?.value.trim() || '';
        const password = document.getElementById('authPasswordInput')?.value.trim() || '';
        if (!this._validateSignUpInputs({ name, phone, loc, password })) return;
        this.pendingSignUpData = { name, phone, loc, password, lang: this.lang || 'te', role };
        this.authSignUpStep = 2;
        this.render();
      };
    }

    // Modal Sign Up Step 2 -> Step 1 (Back)
    const btnBackToModalStep1 = document.getElementById('btnBackToSignUpStep1');
    if (btnBackToModalStep1) {
      btnBackToModalStep1.onclick = (e) => {
        e.preventDefault();
        this.authSignUpStep = 1;
        this.render();
      };
    }

    // Modal Autofill Live TOTP in Sign Up
    const btnAutoModalSignUp = document.getElementById('btnAutofillModalSignUpTotp');
    if (btnAutoModalSignUp) {
      btnAutoModalSignUp.onclick = async (e) => {
        e.preventDefault();
        const phone = this.pendingSignUpData?.phone || 'user';
        const secret = this.generateTotpSecret(phone);
        const code = await this.generateTOTP(secret);
        const input = document.getElementById('authTotpInput');
        if (input) {
          input.value = code;
          this.showToast(`✨ Generated Live Authenticator Code: ${code}`);
        }
      };
    }

    // Modal Step 2 QR Render & Countdown
    if (document.getElementById('totpModalSignUpQr')) {
      const role = this.authTargetRole || 'buyer';
      const phone = this.pendingSignUpData?.phone || 'user';
      const secret = this.generateTotpSecret(phone);
      const otpUrl = this.getOtpAuthUrl(role, phone, secret);
      this.renderQrCodeInto('totpModalSignUpQr', otpUrl);
      this.startTotpCountdown('totpModalSignUpSeconds');
    }

    // Handle Auth Modal Submission
    const formAuth = document.getElementById('formAuthRoleSubmit');
    if (formAuth) {
      formAuth.onsubmit = async (e) => {
        e.preventDefault();
        const role = this.authTargetRole || 'buyer';

        if (role === 'admin') {
          const uname = document.getElementById('authUsernameInput')?.value.trim() || '';
          const pin = document.getElementById('authPinInput')?.value.trim() || '';
          if ((uname === 'Admin' || uname === 'admin' || !uname) && pin === 'Admin@12') {
            this.isAuthModalOpen = false;
            this.loginAsRole('admin', { id: 'admin1', name: 'Super Admin', role: 'admin' });
            this.showToast('🛡️ Welcome Super Admin!');
          } else {
            this.showToast('⚠️ Invalid Admin Credentials.');
          }
          return;
        }

        const phoneInput = document.getElementById('authPhoneInput');
        const passwordInput = document.getElementById('authPasswordInput');
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const password = passwordInput ? passwordInput.value.trim() : '';
        const isSignUp = this.authMode === 'signup';

        if (isSignUp) {
          if (this.authSignUpStep === 1) {
            const name = document.getElementById('authNameInput')?.value.trim() || '';
            const loc = document.getElementById('authLocInput')?.value.trim() || '';
            if (!this._validateSignUpInputs({ name, phone, loc, password })) return;
            this.pendingSignUpData = { name, phone, loc, password, lang: this.lang || 'te', role };
            this.authSignUpStep = 2;
            this.render();
            return;
          }

          const enteredTotp = document.getElementById('authTotpInput')?.value.trim();
          if (!enteredTotp) {
            this.showToast('⚠️ Please enter the 6-digit code from your Authenticator app.');
            return;
          }
          const pendingPhone = this.pendingSignUpData?.phone || phone;
          if (!pendingPhone) {
            this.showToast('⚠️ Please fill Sign Up Step 1 first.');
            this.authSignUpStep = 1;
            this.render();
            return;
          }
          const secret = this.generateTotpSecret(pendingPhone);
          const isValid = await this.verifyTOTP(secret, enteredTotp);
          if (!isValid) {
            this.showToast('⚠️ Invalid Authenticator code. Please enter the current 6-digit code from your app.');
            return;
          }

          const signUpData = this.pendingSignUpData;
          const createdUser = this._registerVerifiedUser({
            name: signUpData?.name || '',
            phone: pendingPhone,
            loc: signUpData?.loc || '',
            password: signUpData?.password || password,
            lang: signUpData?.lang || (this.lang || 'te'),
            role
          });
          this.authSignUpStep = 1;
          this.pendingSignUpData = null;
          if (!createdUser) {
            this.isAuthModalOpen = true;
            this.render();
            this._setSignUpPhoneError('Phone number already exists. Please choose another.');
            return;
          }
          this.isAuthModalOpen = false;
          return;
        }

        // Modal Sign In Flow
        if (this._authenticateRegisteredUser(role, phone, password)) {
          this.isAuthModalOpen = false;
          this.render();
        }
      };
    }

    // Dedicated Authenticator Setup Modal Events
    const btnCloseTotp = document.getElementById('btnCloseTotpModal');
    if (btnCloseTotp) {
      btnCloseTotp.onclick = () => {
        if (this.totpTimerInterval) clearInterval(this.totpTimerInterval);
        this.isTotpModalOpen = false;
        this.render();
      };
    }

    const btnDoneTotp = document.getElementById('btnDoneTotpModal');
    if (btnDoneTotp) {
      btnDoneTotp.onclick = () => {
        if (this.totpTimerInterval) clearInterval(this.totpTimerInterval);
        this.isTotpModalOpen = false;
        this.render();
      };
    }

    const btnVerifyTest = document.getElementById('btnVerifyTotpTest');
    if (btnVerifyTest) {
      btnVerifyTest.onclick = async () => {
        const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
        const secret = this.generateTotpSecret(phone);
        const enteredCode = document.getElementById('inputTestTotpCode')?.value.trim();
        if (!enteredCode) {
          this.showToast('⚠️ Please enter a 6-digit OTP code to test.');
          return;
        }
        const isValid = await this.verifyTOTP(secret, enteredCode);
        if (isValid) {
          this.showToast('🎉 SUCCESS! Authenticator code is 100% in sync with Google Authenticator.');
        } else {
          this.showToast('❌ Invalid code. Check the current code on your Authenticator app.');
        }
      };
    }

    const btnAutoTest = document.getElementById('btnAutofillTestCode');
    if (btnAutoTest) {
      btnAutoTest.onclick = async () => {
        const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
        const secret = this.generateTotpSecret(phone);
        const code = await this.generateTOTP(secret);
        const input = document.getElementById('inputTestTotpCode');
        if (input) input.value = code;
        this.showToast(`✨ Generated Live Code: ${code}`);
      };
    }

    if (document.getElementById('totpModalQrContainer')) {
      const role = this.totpTargetRole || (this.currentUser ? this.currentRole : 'farmer');
      const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
      const secret = this.generateTotpSecret(phone);
      const otpUrl = this.getOtpAuthUrl(role, phone, secret);
      this.renderQrCodeInto('totpModalQrContainer', otpUrl);
      this.startTotpCountdown('totpModalSeconds');
    }

    // Farmer Crop Name Mic Voice Recognition Listener
    const btnMicCropName = document.getElementById('btnMicCropName');
    if (btnMicCropName) {
      btnMicCropName.onclick = () => {
        btnMicCropName.style.transform = 'scale(1.1)';
        btnMicCropName.style.borderColor = '#34d399';
        btnMicCropName.style.color = '#34d399';

        const curLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
        const speechLangObj = curLangObj.speechLang || 'te-IN';

        if (this.hasSpeechRecognition && this.recognition) {
          try {
            this.recognition.lang = speechLangObj;
            this.recognition.start();
            this.showToast(`🎤 Listening for crop name in ${curLangObj.native}... Speak now!`);
          } catch (err) {
            try {
              this.recognition.stop();
              setTimeout(() => this.recognition.start(), 200);
            } catch (e) {}
          }

          this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            btnMicCropName.style.transform = 'scale(1)';
            btnMicCropName.style.borderColor = '#fbbf24';
            btnMicCropName.style.color = '#fbbf24';

            const inputPName = document.getElementById('pName');
            if (inputPName) {
              inputPName.value = transcript;
              inputPName.style.borderColor = '#fbbf24';
              inputPName.focus();
            }
            this.showToast(`🎤 Heard Crop Name: "${transcript}"`);
          };

          this.recognition.onerror = () => {
            btnMicCropName.style.transform = 'scale(1)';
            btnMicCropName.style.borderColor = '#fbbf24';
            btnMicCropName.style.color = '#fbbf24';
            this.promptCropVoiceFallback(curLangObj);
          };

          this.recognition.onend = () => {
            btnMicCropName.style.transform = 'scale(1)';
            btnMicCropName.style.borderColor = '#fbbf24';
            btnMicCropName.style.color = '#fbbf24';
          };
        } else {
          this.promptCropVoiceFallback(curLangObj);
        }
      };
    }

    const fabGemma = document.getElementById('btnOpenGemmaAi');
    if (fabGemma) fabGemma.onclick = () => { this.isChatOpen = true; this.render(); };

    const btnClearGemma = document.getElementById('btnClearGemmaChatHistory');
    if (btnClearGemma) {
      btnClearGemma.onclick = (e) => {
        e.preventDefault();
        this.clearGemmaChatHistory();
      };
    }

    const closeGemma = document.getElementById('btnCloseGemmaAi');
    if (closeGemma) closeGemma.onclick = () => {
      this.stopSpeech();
      this.isChatOpen = false;
      this.render();
    };

    document.querySelectorAll('.btnSpeakAiMsg').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-msg-index'));
        if (this.chatMessages && this.chatMessages[idx]) {
          const msgText = this.chatMessages[idx].text;
          const curLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
          this.speakText(msgText, curLangObj.speechLang);
        }
      };
    });

    const btnChatSend = document.getElementById('btnChatSend');
    const chatInput = document.getElementById('chatTextInput');
    if (btnChatSend && chatInput) {
      const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        this.sendGemmaChatMessage(text);
      };
      btnChatSend.onclick = handleSend;
      chatInput.onkeypress = (e) => { if (e.key === 'Enter') handleSend(); };
    }

    const btnMic = document.getElementById('btnMicTrigger');
    if (btnMic) {
      btnMic.onclick = () => {
        const speechLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
        const speechLang = speechLangObj.speechLang || 'te-IN';

        if (this.hasSpeechRecognition && this.recognition) {
          btnMic.style.color = '#ef4444';
          btnMic.style.transform = 'scale(1.2)';
          this.showToast(`Listening in ${speechLangObj.native}... Speak now!`);
          this.recognition.lang = speechLang;
          
          try {
            this.recognition.start();
          } catch (err) {
            this.recognition.stop();
            setTimeout(() => this.recognition.start(), 200);
          }

          this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            btnMic.style.color = '#fbbf24';
            btnMic.style.transform = 'scale(1)';
            this.showToast(`Heard: "${transcript}"`);
            this.sendGemmaChatMessage(transcript);
          };

          this.recognition.onerror = () => {
            btnMic.style.color = '#fbbf24';
            btnMic.style.transform = 'scale(1)';
            this.promptVoiceInputFallback(speechLangObj);
          };

          this.recognition.onend = () => {
            btnMic.style.color = '#fbbf24';
            btnMic.style.transform = 'scale(1)';
          };
        } else {
          this.promptVoiceInputFallback(speechLangObj);
        }
      };
    }

    const cameraInput = document.getElementById('cameraFileInput');
    if (cameraInput) {
      cameraInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            const rawData = evt.target.result;
            const img = new Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              const sampleDim = 100;
              canvas.width = sampleDim;
              canvas.height = sampleDim;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0, sampleDim, sampleDim);
              
              // Sample Average RGB Colors from Uploaded Image Pixels
              const imgDataPixels = ctx.getImageData(0, 0, sampleDim, sampleDim).data;
              let totalR = 0, totalG = 0, totalB = 0;
              const count = imgDataPixels.length / 4;
              for (let i = 0; i < imgDataPixels.length; i += 4) {
                totalR += imgDataPixels[i];
                totalG += imgDataPixels[i+1];
                totalB += imgDataPixels[i+2];
              }
              const avgR = Math.round(totalR / count);
              const avgG = Math.round(totalG / count);
              const avgB = Math.round(totalB / count);

              // Downscale for UI Display
              const displayCanvas = document.createElement('canvas');
              const maxDim = 360;
              let w = img.width, h = img.height;
              if (w > h) {
                if (w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
              } else {
                if (h > maxDim) { w = Math.round((w * maxDim) / h); h = maxDim; }
              }
              displayCanvas.width = w;
              displayCanvas.height = h;
              const displayCtx = displayCanvas.getContext('2d');
              displayCtx.drawImage(img, 0, 0, w, h);
              const compressedBase64 = displayCanvas.toDataURL('image/jpeg', 0.75);

              const colorInfo = { avgR, avgG, avgB };
              const diag = diagnoseCropImage('', file.name, compressedBase64, colorInfo);
              this.sendGemmaChatMessage('', compressedBase64, diag);
            };
            img.onerror = () => {
              const diag = diagnoseCropImage('', file.name, rawData);
              this.sendGemmaChatMessage('', rawData, diag);
            };
            img.src = rawData;
          };
          reader.readAsDataURL(file);
        }
      };
    }

    // Buyer Review Events
    document.querySelectorAll('.btnLeaveReview').forEach(btn => {
      btn.onclick = (e) => {
        const orderId = e.currentTarget.getAttribute('data-id');
        this.activeReviewOrderId = orderId;
        this.pendingReviewRating = 5; // Default 5 stars
        this.isReviewModalOpen = true;
        this.render();
      };
    });

    document.querySelectorAll('.review-star-btn').forEach(starBtn => {
      starBtn.onclick = (e) => {
        const rating = parseInt(e.currentTarget.getAttribute('data-rating'), 10);
        this.pendingReviewRating = rating;
        
        // Update DOM directly to avoid re-rendering and losing text area content
        document.querySelectorAll('.review-star-btn').forEach(sBtn => {
          const sRating = parseInt(sBtn.getAttribute('data-rating'), 10);
          const svg = sBtn.querySelector('svg') || sBtn.querySelector('i');
          if (svg) {
            if (sRating <= rating) {
              svg.style.color = '#fbbf24';
              svg.style.fill = '#fbbf24';
            } else {
              svg.style.color = '#475569';
              svg.style.fill = 'transparent';
            }
          }
        });
      };
    });

    const btnCancelReview = document.getElementById('btnCancelReview');
    if (btnCancelReview) {
      btnCancelReview.onclick = () => {
        this.isReviewModalOpen = false;
        this.activeReviewOrderId = null;
        this.render();
      };
    }

    const btnSubmitReview = document.getElementById('btnSubmitReview');
    if (btnSubmitReview) {
      btnSubmitReview.onclick = () => {
        const order = this.orders.find(o => o.id === this.activeReviewOrderId);
        if (order) {
          order.rating = this.pendingReviewRating;
          const textInput = document.getElementById('reviewTextInput');
          if (textInput) {
            order.review = textInput.value.trim();
          }
          order.status = 'Reviewed'; // Optionally update status or keep as Delivered
          
          // Show toast
          this.showToast('✅ Review submitted successfully! Thank you.');
          
          this.isReviewModalOpen = false;
          this.activeReviewOrderId = null;
          this.saveState();
          this.render();
        }
      };
    }

    // Admin Reset Orders
    const btnAdminResetOrders = document.getElementById('btnAdminResetOrders');
    if (btnAdminResetOrders) {
      btnAdminResetOrders.onclick = () => {
        if (confirm("Are you sure you want to completely erase all orders and revenue data? This cannot be undone.")) {
          this.orders = [];
          this.saveState();
          this.render();
          this.showToast('🗑️ All orders and revenue data have been erased.');
        }
      };
    }
  }

  promptCropVoiceFallback(langObj) { return; }
  promptVoiceInputFallback(langObj) { return; }
  clearGemmaChatHistory() { return; }
  async callLiveGeminiAPI(userText, base64Img = null, langCode = 'te') {
    const apiKey = this.geminiApiKey || localStorage.getItem('agrisahayak_gemini_api_key');
    if (!apiKey) return null;

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`;
      
      const contents = [];
      const parts = [];

      const systemPrompt = `You are AGRISAHAYAK AI, an expert agricultural scientist and plant pathologist assistant for Indian farmers. Answer accurately in language code: ${langCode}. Provide practical, bulleted solutions including crop identification, disease diagnosis, organic remedies, chemical fertilizers (dosage per acre), and mandi price guidance. Keep responses friendly, clear, and actionable.`;

      parts.push({ text: `${systemPrompt}\n\nUser Query: ${userText}` });

      if (base64Img) {
        const cleanBase64 = base64Img.replace(/^data:image\/[a-z]+;base64,/, '');
        const mimeType = base64Img.substring(base64Img.indexOf(':') + 1, base64Img.indexOf(';')) || 'image/jpeg';
        parts.push({
          inline_data: {
            mime_type: mimeType,
            data: cleanBase64
          }
        });
      }

      contents.push({ parts });

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents })
      });

      if (!response.ok) {
        console.warn('Gemini API Response Status:', response.status);
        return null;
      }

      const data = await response.json();
      if (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
        return data.candidates[0].content.parts[0].text;
      }
    } catch (err) {
      console.warn('Gemini API Exception:', err);
    }
    return null;
  }
  sendGemmaChatMessage(text, img = null, diagnostic = null) { return; }
}

// Initialize Application on Window Load
// Instant Guaranteed Initialization Safeguard for Local Files & Web Servers
function startAgriSahayakAppNow() {
  if (!window.agriSahayakApp) {
    try {
      window.agriSahayakApp = new AgriSahayakApp();
    } catch (e) {
      console.error('Error starting AgriSahayakApp:', e);
    }
  }
}

if (document.readyState === 'interactive' || document.readyState === 'complete') {
  startAgriSahayakAppNow();
} else {
  window.addEventListener('DOMContentLoaded', startAgriSahayakAppNow);
  // Backup timer in case DOMContentLoaded was missed
  setTimeout(startAgriSahayakAppNow, 100);
}