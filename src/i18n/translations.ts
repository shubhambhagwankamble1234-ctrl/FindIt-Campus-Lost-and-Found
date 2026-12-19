import type { CategoryFilter, ItemCategory, ItemStatus, Language } from '../types';

export interface Translations {
  langName: string;
  nav: {
    home: string;
    browse: string;
    howItWorks: string;
    about: string;
    feedback: string;
    reportItem: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    heading: string;
    subtitle: string;
    browseCta: string;
    reportCta: string;
    imageAlt: string;
    statsTotal: string;
    statsAvailable: string;
    statsClaimed: string;
    statsRequestedNote: string;
    demoNote: string;
  };
  board: {
    sectionTitle: string;
    sectionSubtitle: string;
    searchPlaceholder: string;
    searchLabel: string;
    clearSearch: string;
    sortLabel: string;
    sortNewest: string;
    sortOldest: string;
    sortAlpha: string;
    showingCount: (visible: number, total: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    viewDetails: string;
    claimItem: string;
    claimRequestedBtn: string;
    claimedBtn: string;
    foundLabel: string;
    userAddedTag: string;
    categories: Record<CategoryFilter, string>;
    statuses: Record<ItemStatus, string>;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    stepLabel: (num: string) => string;
  };
  feedback: {
    title: string;
    subtitle: string;
    demoLabel: string;
    testimonialsHeading: string;
    emptyHeading: string;
    emptySubtitle: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    ratingLabel: string;
    ratingHint: (stars: number) => string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    errorName: string;
    errorRating: string;
    errorMessage: string;
    successToast: string;
    privacyNote: string;
    starAria: (n: number) => string;
    yourSubmission: string;
  };
  about: {
    title: string;
    description: string;
    privacyTitle: string;
    privacyDesc: string;
    storageTitle: string;
    storageDesc: string;
    statsReported: string;
    statsClaims: string;
    statsFeedback: string;
    demoControlsTitle: string;
    demoControlsDesc: string;
    resetBtn: string;
    confirmTitle: string;
    confirmDesc: string;
    confirmYes: string;
    confirmCancel: string;
    resetSuccessToast: string;
  };
  reportModal: {
    title: string;
    subtitle: string;
    demoNotice: string;
    itemName: string;
    itemNamePlaceholder: string;
    category: string;
    location: string;
    locationPlaceholder: string;
    dateFound: string;
    description: string;
    descriptionPlaceholder: string;
    studentName: string;
    studentNamePlaceholder: string;
    studentId: string;
    studentIdPlaceholder: string;
    privateHint: string;
    submitBtn: string;
    cancelBtn: string;
    closeAria: string;
    errors: {
      itemName: string;
      location: string;
      dateFound: string;
      description: string;
      studentName: string;
      studentId: string;
    };
    successToast: string;
  };
  claimModal: {
    title: string;
    subtitle: string;
    demoNotice: string;
    itemSummaryLabel: string;
    studentName: string;
    studentNamePlaceholder: string;
    studentId: string;
    studentIdPlaceholder: string;
    email: string;
    emailPlaceholder: string;
    additionalInfo: string;
    additionalInfoPlaceholder: string;
    submitBtn: string;
    cancelBtn: string;
    doneBtn: string;
    closeAria: string;
    privacyNote: string;
    confirmTitle: string;
    confirmMessage: (itemName: string) => string;
    errors: {
      studentName: string;
      studentId: string;
      emailRequired: string;
      emailInvalid: string;
      additionalInfo: string;
    };
    successToast: string;
  };
  detailsModal: {
    title: string;
    category: string;
    location: string;
    dateFound: string;
    status: string;
    description: string;
    privacyNote: string;
    claimBtn: string;
    alreadyRequested: string;
    alreadyClaimed: string;
    closeBtn: string;
    closeAria: string;
  };
  footer: {
    tagline: string;
    demoDisclaimer: string;
    copyright: string;
    linksHeading: string;
    actionsHeading: string;
  };
  common: {
    dismissNotification: string;
    errorStorage: string;
  };
}

export const CATEGORIES: CategoryFilter[] = [
  'All',
  'Electronics',
  'ID & Books',
  'Personal',
  'Accessories',
  'Stationery',
];

export const ITEM_CATEGORIES: ItemCategory[] = [
  'Electronics',
  'ID & Books',
  'Personal',
  'Accessories',
  'Stationery',
];

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    langName: 'English',
    nav: {
      home: 'Home',
      browse: 'Browse Items',
      howItWorks: 'How It Works',
      about: 'About',
      feedback: 'Feedback',
      reportItem: 'Report Item',
      toggleThemeLight: 'Switch to light mode',
      toggleThemeDark: 'Switch to dark mode',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Campus Lost & Found',
      heading: 'Lost something on campus?',
      subtitle: 'FindIt helps students reconnect with belongings found around campus.',
      browseCta: 'Browse Items',
      reportCta: 'Report Item',
      imageAlt: 'Campus desk arranged with everyday student belongings including a backpack, water bottle, calculator, notebook, and earbuds case',
      statsTotal: 'Total Found',
      statsAvailable: 'Available',
      statsClaimed: 'Claimed',
      statsRequestedNote: 'requested',
      demoNote: 'Saved locally in your browser. No account or server required.',
    },
    board: {
      sectionTitle: 'Recently Found',
      sectionSubtitle:
        'Search by item name, description, or campus location. Filter by category and sort results instantly.',
      searchPlaceholder: 'Search by item name, description, or location…',
      searchLabel: 'Search found items',
      clearSearch: 'Clear search',
      sortLabel: 'Sort by',
      sortNewest: 'Recently Added',
      sortOldest: 'Oldest First',
      sortAlpha: 'Alphabetical',
      showingCount: (visible, total) =>
        `Showing ${visible} of ${total} ${total === 1 ? 'item' : 'items'}`,
      emptyTitle: 'No matching items found',
      emptySubtitle:
        'Try another keyword, switch the category filter, or report an item you discovered on campus.',
      resetFilters: 'Clear filters',
      viewDetails: 'View Details',
      claimItem: 'Claim Item',
      claimRequestedBtn: 'Claim Requested',
      claimedBtn: 'Claimed',
      foundLabel: 'Found',
      userAddedTag: 'Reported in this browser',
      categories: {
        All: 'All',
        Electronics: 'Electronics',
        'ID & Books': 'ID & Books',
        Personal: 'Personal',
        Accessories: 'Accessories',
        Stationery: 'Stationery',
      },
      statuses: {
        Available: 'Available',
        'Claim Requested': 'Claim Requested',
        Claimed: 'Claimed',
      },
    },
    howItWorks: {
      title: 'How FindIt Works',
      subtitle: 'Three straightforward steps to reunite students with misplaced campus belongings.',
      stepLabel: (num) => `Step ${num}`,
      step1Title: 'Browse Items',
      step1Desc:
        'Search through found belongings by name, description, category, or the building where they were picked up.',
      step2Title: 'Report an Item',
      step2Desc:
        'Submit details of something you discovered on campus. New listings appear immediately on the board.',
      step3Title: 'Claim Your Item',
      step3Desc:
        'Send a claim request with brief ownership details. Your contact information stays private and is never listed publicly.',
    },
    feedback: {
      title: 'Student Feedback',
      subtitle:
        'Share how FindIt feels to use. Sample testimonials below are fictional demo content stored in your browser.',
      demoLabel: 'Demo Content',
      testimonialsHeading: 'Recent student notes',
      emptyHeading: 'No feedback entries yet',
      emptySubtitle: 'Use the form beside this message to add your first feedback entry.',
      formTitle: 'Leave Feedback',
      formSubtitle: 'Ratings and comments are saved locally in your browser.',
      nameLabel: 'Student Name',
      namePlaceholder: 'e.g. Priya Sharma',
      ratingLabel: 'Rating',
      ratingHint: (stars) => (stars > 0 ? `${stars} out of 5 stars` : 'Select 1 to 5 stars'),
      messageLabel: 'Feedback Message',
      messagePlaceholder: 'Tell us what worked well or what could be clearer…',
      submitBtn: 'Submit Feedback',
      errorName: 'Please enter your name (at least 2 characters).',
      errorRating: 'Please select a star rating from 1 to 5.',
      errorMessage: 'Please enter a short message (at least 10 characters).',
      successToast: 'Thank you! Your feedback has been saved locally.',
      privacyNote: 'Demo interaction: feedback is stored only in your browser localStorage.',
      starAria: (n) => `Rate ${n} out of 5 stars`,
      yourSubmission: 'Submitted here',
    },
    about: {
      title: 'About FindIt',
      description:
        'FindIt is a clean, student-focused campus lost and found board built entirely in the browser. It avoids complex sign-up screens so anyone can quickly check if a lost notebook, calculator, or bottle has been turned in.',
      privacyTitle: 'Private by default',
      privacyDesc:
        'Finder names, student IDs, and claim emails submitted through forms are never printed on public item cards.',
      storageTitle: 'Browser-only demo data',
      storageDesc:
        'No external database, server, or account is used. Items, claims, feedback, theme, and language stay in localStorage on this device.',
      statsReported: 'Items Reported Here',
      statsClaims: 'Saved Claim Requests',
      statsFeedback: 'Feedback Entries',
      demoControlsTitle: 'Demo Data Controls',
      demoControlsDesc:
        'Want to start fresh? Resetting restores the original 8 sample items, clears saved claim requests, and restores demo testimonials.',
      resetBtn: 'Reset Demo Data',
      confirmTitle: 'Reset all demo data?',
      confirmDesc:
        'This will clear items you reported, saved claim requests, and submitted feedback from this browser, restoring the original sample board.',
      confirmYes: 'Yes, reset data',
      confirmCancel: 'Cancel',
      resetSuccessToast: 'Demo data has been restored to its original state.',
    },
    reportModal: {
      title: 'Report a Found Item',
      subtitle: 'Add a discovered belonging to the campus board immediately.',
      demoNotice: 'Frontend demo — submissions are saved locally in your browser (no server upload).',
      itemName: 'Item Name',
      itemNamePlaceholder: 'e.g. Blue Graphing Calculator',
      category: 'Category',
      location: 'Found Location',
      locationPlaceholder: 'e.g. Library 2nd Floor, Table 9',
      dateFound: 'Date Found',
      description: 'Description',
      descriptionPlaceholder: 'Describe distinguishing colors, stickers, or condition without sharing private IDs…',
      studentName: 'Student Name',
      studentNamePlaceholder: 'Your full name (kept private)',
      studentId: 'Student ID',
      studentIdPlaceholder: 'e.g. CS2026-041 (kept private)',
      privateHint: 'Finder name and Student ID are stored locally only and never displayed publicly on item cards.',
      submitBtn: 'Publish Found Item',
      cancelBtn: 'Cancel',
      closeAria: 'Close report item dialog',
      errors: {
        itemName: 'Please enter an item name (at least 2 characters).',
        location: 'Please enter where the item was found.',
        dateFound: 'Please select a valid date found.',
        description: 'Please provide a brief description (at least 10 characters).',
        studentName: 'Please enter your name.',
        studentId: 'Please enter your Student ID.',
      },
      successToast: 'Found item reported and added to the board.',
    },
    claimModal: {
      title: 'Request Item Claim',
      subtitle: 'Share brief verification details so the campus desk can confirm ownership.',
      demoNotice: 'Frontend demo interaction — no email is sent and claim data stays inside your browser.',
      itemSummaryLabel: 'Item selected',
      studentName: 'Student Name',
      studentNamePlaceholder: 'Your full name',
      studentId: 'Student ID',
      studentIdPlaceholder: 'e.g. ME2026-118',
      email: 'Email',
      emailPlaceholder: 'name@campus.edu',
      additionalInfo: 'Additional Information',
      additionalInfoPlaceholder: 'Describe a unique mark, wallpaper, pocket item, or when you lost it…',
      submitBtn: 'Submit Claim Request',
      cancelBtn: 'Cancel',
      doneBtn: 'Done',
      closeAria: 'Close claim item dialog',
      privacyNote: 'Your name, ID, and email are saved locally for demo verification and never shown publicly.',
      confirmTitle: 'Claim Request Recorded',
      confirmMessage: (itemName) =>
        `Your demo claim request for "${itemName}" has been saved in this browser. The item status is now updated to Claim Requested.`,
      errors: {
        studentName: 'Please enter your full name.',
        studentId: 'Please enter your Student ID.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        additionalInfo: 'Please add identifying details (at least 10 characters).',
      },
      successToast: 'Claim request saved. Status updated to Claim Requested.',
    },
    detailsModal: {
      title: 'Item Details',
      category: 'Category',
      location: 'Found Location',
      dateFound: 'Date Found',
      status: 'Status',
      description: 'Full Description',
      privacyNote: 'Finder contact information is hidden on public views for student privacy.',
      claimBtn: 'Claim Item',
      alreadyRequested: 'Claim Requested',
      alreadyClaimed: 'Item Claimed',
      closeBtn: 'Close',
      closeAria: 'Close item details dialog',
    },
    footer: {
      tagline: 'Helping campus communities return lost belongings without friction.',
      demoDisclaimer: 'Frontend-only demo · Powered by browser localStorage · No accounts or servers.',
      copyright: '© 2026 FindIt Campus Board',
      linksHeading: 'Explore',
      actionsHeading: 'Quick actions',
    },
    common: {
      dismissNotification: 'Dismiss notification',
      errorStorage: 'Could not save to browser storage. Please check storage permissions.',
    },
  },
  hi: {
    langName: 'हिन्दी',
    nav: {
      home: 'होम',
      browse: 'वस्तुएँ देखें',
      howItWorks: 'यह कैसे काम करता है',
      about: 'परिचय',
      feedback: 'सुझाव',
      reportItem: 'वस्तु रिपोर्ट करें',
      toggleThemeLight: 'लाइट मोड चालू करें',
      toggleThemeDark: 'डार्क मोड चालू करें',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
      languageLabel: 'भाषा',
    },
    hero: {
      kicker: 'कैंपस खोया-पाया',
      heading: 'कैंपस में कुछ खो गया?',
      subtitle: 'FindIt छात्रों को कैंपस में मिली वस्तुएँ वापस पाने में मदद करता है।',
      browseCta: 'वस्तुएँ देखें',
      reportCta: 'वस्तु रिपोर्ट करें',
      imageAlt: 'कैंपस डेस्क पर रखी रोज़मर्रा की छात्र वस्तुएँ — बैग, पानी की बोतल, कैलकुलेटर, नोटबुक और ईयरबड्स केस',
      statsTotal: 'कुल मिलीं',
      statsAvailable: 'उपलब्ध',
      statsClaimed: 'वापस हुईं',
      statsRequestedNote: 'अनुरोधित',
      demoNote: 'केवल आपके ब्राउज़र में सहेजा जाता है। किसी खाते या सर्वर की ज़रूरत नहीं।',
    },
    board: {
      sectionTitle: 'मिली हुई वस्तुओं का बोर्ड',
      sectionSubtitle:
        'वस्तु के नाम, विवरण या कैंपस स्थान से खोजें। श्रेणी चुनें और परिणाम तुरंत क्रमबद्ध करें।',
      searchPlaceholder: 'नाम, विवरण या स्थान से खोजें…',
      searchLabel: 'मिली वस्तुएँ खोजें',
      clearSearch: 'खोज साफ़ करें',
      sortLabel: 'क्रमबद्ध करें',
      sortNewest: 'सबसे नई पहले',
      sortOldest: 'सबसे पुरानी पहले',
      sortAlpha: 'वर्णानुक्रम (A–Z)',
      showingCount: (visible, total) => `${total} में से ${visible} वस्तुएँ दिख रही हैं`,
      emptyTitle: 'कोई मिलती-जुलती वस्तु नहीं मिली',
      emptySubtitle:
        'दूसरा शब्द आज़माएँ, श्रेणी फ़िल्टर बदलें, या कैंपस में मिली किसी वस्तु की रिपोर्ट करें।',
      resetFilters: 'फ़िल्टर साफ़ करें',
      viewDetails: 'विवरण देखें',
      claimItem: 'दावा करें',
      claimRequestedBtn: 'दावा अनुरोधित',
      claimedBtn: 'दावा पूर्ण',
      foundLabel: 'मिला',
      userAddedTag: 'इस ब्राउज़र में जोड़ा गया',
      categories: {
        All: 'सभी',
        Electronics: 'इलेक्ट्रॉनिक्स',
        'ID & Books': 'आईडी व किताबें',
        Personal: 'व्यक्तिगत',
        Accessories: 'एक्सेसरीज़',
        Stationery: 'स्टेशनरी',
      },
      statuses: {
        Available: 'उपलब्ध',
        'Claim Requested': 'दावा अनुरोधित',
        Claimed: 'दावा पूर्ण',
      },
    },
    howItWorks: {
      title: 'यह कैसे काम करता है',
      subtitle: 'कैंपस में खोई वस्तुओं को वापस पाने के तीन सरल चरण।',
      stepLabel: (num) => `चरण ${num}`,
      step1Title: 'वस्तुएँ देखें',
      step1Desc: 'नाम, विवरण, श्रेणी या इमारत के स्थान के आधार पर मिली हुई वस्तुएँ खोजें।',
      step2Title: 'वस्तु रिपोर्ट करें',
      step2Desc: 'आपको कैंपस में मिली किसी भी चीज़ का विवरण दर्ज करें। नई प्रविष्टि तुरंत बोर्ड पर दिखेगी।',
      step3Title: 'अपनी वस्तु का दावा करें',
      step3Desc: 'स्वामित्व की संक्षिप्त जानकारी के साथ दावा अनुरोध भेजें। आपका संपर्क विवरण सार्वजनिक नहीं होगा।',
    },
    feedback: {
      title: 'छात्र सुझाव',
      subtitle:
        'अपना अनुभव साझा करें। नीचे दिखाए गए उदाहरण सुझाव केवल डेमो सामग्री के रूप में ब्राउज़र में सहेजे गए हैं।',
      demoLabel: 'डेमो सामग्री',
      testimonialsHeading: 'हालिया छात्र टिप्पणियाँ',
      emptyHeading: 'अभी कोई सुझाव नहीं है',
      emptySubtitle: 'अपना पहला सुझाव जोड़ने के लिए पास दिए गए फ़ॉर्म का उपयोग करें।',
      formTitle: 'सुझाव दें',
      formSubtitle: 'रेटिंग और संदेश केवल आपके ब्राउज़र में सुरक्षित किए जाते हैं।',
      nameLabel: 'छात्र का नाम',
      namePlaceholder: 'जैसे प्रिया शर्मा',
      ratingLabel: 'रेटिंग',
      ratingHint: (stars) => (stars > 0 ? `5 में से ${stars} स्टार` : '1 से 5 स्टार चुनें'),
      messageLabel: 'आपका संदेश',
      messagePlaceholder: 'बताएँ कि क्या अच्छा लगा या क्या बेहतर हो सकता है…',
      submitBtn: 'सुझाव सबमिट करें',
      errorName: 'कृपया अपना नाम दर्ज करें (कम से कम 2 अक्षर)।',
      errorRating: 'कृपया 1 से 5 के बीच स्टार रेटिंग चुनें।',
      errorMessage: 'कृपया कम से कम 10 अक्षरों का संदेश लिखें।',
      successToast: 'धन्यवाद! आपका सुझाव ब्राउज़र में सहेज लिया गया है।',
      privacyNote: 'डेमो इंटरैक्शन: सुझाव केवल localStorage में सहेजा जाता है।',
      starAria: (n) => `5 में से ${n} स्टार रेट करें`,
      yourSubmission: 'यहाँ सबमिट किया गया',
    },
    about: {
      title: 'FindIt का परिचय',
      description:
        'FindIt छात्रों के लिए बनाया गया सरल खोया-पाया बोर्ड है जो पूरी तरह आपके ब्राउज़र में चलता है। बिना लॉगिन के कोई भी तुरंत मिली हुई वस्तुएँ देख या दर्ज कर सकता है।',
      privacyTitle: 'डिफ़ॉल्ट रूप से निजी',
      privacyDesc:
        'रिपोर्ट करने वाले छात्र का नाम, आईडी या दावा करने वाले का ईमेल कभी सार्वजनिक कार्ड पर नहीं दिखाया जाता।',
      storageTitle: 'केवल ब्राउज़र में डेमो डेटा',
      storageDesc:
        'किसी बाहरी सर्वर या डेटाबेस का उपयोग नहीं होता। वस्तुएँ, दावे, सुझाव, थीम और भाषा आपके डिवाइस के localStorage में रहती हैं।',
      statsReported: 'यहाँ रिपोर्ट की गई वस्तुएँ',
      statsClaims: 'सहेजे गए दावा अनुरोध',
      statsFeedback: 'कुल सुझाव',
      demoControlsTitle: 'डेमो डेटा नियंत्रण',
      demoControlsDesc:
        'नई शुरुआत करना चाहते हैं? रीसेट करने से मूल 8 उदाहरण वस्तुएँ वापस आ जाएँगी और सहेजे गए दावे हट जाएँगे।',
      resetBtn: 'डेमो डेटा रीसेट करें',
      confirmTitle: 'क्या सारा डेमो डेटा रीसेट करें?',
      confirmDesc:
        'इससे आपके द्वारा जोड़ी गई वस्तुएँ, दावा अनुरोध और सुझाव हट जाएँगे और मूल उदाहरण बोर्ड फिर से लोड हो जाएगा।',
      confirmYes: 'हाँ, रीसेट करें',
      confirmCancel: 'रद्द करें',
      resetSuccessToast: 'डेमो डेटा अपनी मूल स्थिति में रीसेट हो गया है।',
    },
    reportModal: {
      title: 'मिली हुई वस्तु रिपोर्ट करें',
      subtitle: 'कैंपस बोर्ड पर तुरंत नई मिली हुई वस्तु जोड़ें।',
      demoNotice: 'फ्रंटएंड डेमो — जानकारी केवल आपके ब्राउज़र में सहेजी जाएगी (कोई सर्वर अपलोड नहीं)।',
      itemName: 'वस्तु का नाम',
      itemNamePlaceholder: 'जैसे नीला ग्राफिंग कैलकुलेटर',
      category: 'श्रेणी',
      location: 'मिला स्थान',
      locationPlaceholder: 'जैसे लाइब्रेरी दूसरी मंज़िल, टेबल 9',
      dateFound: 'मिलने की तारीख',
      description: 'विवरण',
      descriptionPlaceholder: 'रंग, स्टिकर या स्थिति लिखें (निजी आईडी संख्या न लिखें)…',
      studentName: 'छात्र का नाम',
      studentNamePlaceholder: 'आपका पूरा नाम (निजी रखा जाएगा)',
      studentId: 'छात्र आईडी',
      studentIdPlaceholder: 'जैसे CS2026-041 (निजी रखी जाएगी)',
      privateHint: 'नाम और छात्र आईडी केवल स्थानीय रूप से सुरक्षित रहते हैं और कार्ड पर नहीं दिखते।',
      submitBtn: 'वस्तु प्रकाशित करें',
      cancelBtn: 'रद्द करें',
      closeAria: 'वस्तु रिपोर्ट संवाद बंद करें',
      errors: {
        itemName: 'कृपया वस्तु का नाम दर्ज करें (कम से कम 2 अक्षर)।',
        location: 'कृपया बताएँ कि वस्तु कहाँ मिली।',
        dateFound: 'कृपया मान्य तारीख चुनें।',
        description: 'कृपया कम से कम 10 अक्षरों का विवरण लिखें।',
        studentName: 'कृपया अपना नाम दर्ज करें।',
        studentId: 'कृपया अपनी छात्र आईडी दर्ज करें।',
      },
      successToast: 'मिली हुई वस्तु सफलतापूर्वक बोर्ड पर जोड़ दी गई है।',
    },
    claimModal: {
      title: 'वस्तु का दावा करें',
      subtitle: 'पहचान की पुष्टि के लिए संक्षिप्त जानकारी दर्ज करें।',
      demoNotice: 'फ्रंटएंड डेमो इंटरैक्शन — कोई ईमेल नहीं भेजा जाएगा; डेटा केवल आपके ब्राउज़र में रहता है।',
      itemSummaryLabel: 'चयनित वस्तु',
      studentName: 'छात्र का नाम',
      studentNamePlaceholder: 'आपका पूरा नाम',
      studentId: 'छात्र आईडी',
      studentIdPlaceholder: 'जैसे ME2026-118',
      email: 'ईमेल',
      emailPlaceholder: 'name@campus.edu',
      additionalInfo: 'अतिरिक्त जानकारी',
      additionalInfoPlaceholder: 'कोई खास निशान, रंग या खोने का समय बताएँ…',
      submitBtn: 'दावा अनुरोध भेजें',
      cancelBtn: 'रद्द करें',
      doneBtn: 'पूर्ण',
      closeAria: 'दावा संवाद बंद करें',
      privacyNote: 'आपका नाम, आईडी और ईमेल केवल डेमो सत्यापन के लिए सहेजे जाते हैं।',
      confirmTitle: 'दावा अनुरोध दर्ज हो गया',
      confirmMessage: (itemName) =>
        `"${itemName}" के लिए आपका डेमो दावा अनुरोध इस ब्राउज़र में सहेजा गया है। वस्तु की स्थिति अब "दावा अनुरोधित" है।`,
      errors: {
        studentName: 'कृपया अपना पूरा नाम दर्ज करें।',
        studentId: 'कृपया अपनी छात्र आईडी दर्ज करें।',
        emailRequired: 'कृपया अपना ईमेल पता दर्ज करें।',
        emailInvalid: 'कृपया मान्य ईमेल पता दर्ज करें।',
        additionalInfo: 'कृपया पहचान का विवरण लिखें (कम से कम 10 अक्षर)।',
      },
      successToast: 'दावा अनुरोध सहेजा गया। स्थिति "दावा अनुरोधित" हो गई।',
    },
    detailsModal: {
      title: 'वस्तु का विवरण',
      category: 'श्रेणी',
      location: 'मिला स्थान',
      dateFound: 'मिलने की तारीख',
      status: 'स्थिति',
      description: 'पूरा विवरण',
      privacyNote: 'छात्र गोपनीयता के लिए खोजकर्ता की संपर्क जानकारी छिपी रहती है।',
      claimBtn: 'दावा करें',
      alreadyRequested: 'दावा अनुरोधित',
      alreadyClaimed: 'दावा पूर्ण',
      closeBtn: 'बंद करें',
      closeAria: 'वस्तु विवरण बंद करें',
    },
    footer: {
      tagline: 'बिना किसी झंझट के छात्रों की खोई वस्तुएँ वापस दिलाने का सरल माध्यम।',
      demoDisclaimer: 'केवल फ्रंटएंड डेमो · localStorage आधारित · कोई खाता या सर्वर नहीं।',
      copyright: '© 2026 FindIt कैंपस बोर्ड',
      linksHeading: 'नेविगेशन',
      actionsHeading: 'त्वरित कार्य',
    },
    common: {
      dismissNotification: 'सूचना बंद करें',
      errorStorage: 'ब्राउज़र स्टोरेज में सहेजा नहीं जा सका। कृपया स्टोरेज अनुमति जाँचें।',
    },
  },
  mr: {
    langName: 'मराठी',
    nav: {
      home: 'मुख्यपृष्ठ',
      browse: 'वस्तू पहा',
      howItWorks: 'हे कसे चालते',
      about: 'माहिती',
      feedback: 'अभिप्राय',
      reportItem: 'वस्तू नोंदवा',
      toggleThemeLight: 'लाईट मोड सुरू करा',
      toggleThemeDark: 'डार्क मोड सुरू करा',
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
      languageLabel: 'भाषा',
    },
    hero: {
      kicker: 'कॅम्पस हरवले-सापडले',
      heading: 'कॅम्पसमध्ये काही हरवले का?',
      subtitle: 'FindIt विद्यार्थ्यांना कॅम्पसमध्ये सापडलेल्या वस्तू परत मिळवण्यात मदत करते.',
      browseCta: 'वस्तू पहा',
      reportCta: 'वस्तू नोंदवा',
      imageAlt: 'कॅम्पस डेस्कवरील विद्यार्थ्यांच्या रोजच्या वस्तू — बॅग, पाण्याची बाटली, कॅल्क्युलेटर, वही आणि इअरबड्स केस',
      statsTotal: 'एकूण सापडलेल्या',
      statsAvailable: 'उपलब्ध',
      statsClaimed: 'परत केलेल्या',
      statsRequestedNote: 'विनंती केली',
      demoNote: 'फक्त तुमच्या ब्राउझरमध्ये जतन होते. खाते किंवा सर्व्हर आवश्यक नाही.',
    },
    board: {
      sectionTitle: 'सापडलेल्या वस्तूंचा बोर्ड',
      sectionSubtitle:
        'वस्तूचे नाव, वर्णन किंवा कॅम्पस ठिकाणाने शोधा. वर्गवारी निवडा आणि त्वरित क्रमवारी लावा.',
      searchPlaceholder: 'नाव, वर्णन किंवा ठिकाणाने शोधा…',
      searchLabel: 'सापडलेल्या वस्तू शोधा',
      clearSearch: 'शोध साफ करा',
      sortLabel: 'क्रमवारी',
      sortNewest: 'नवीन प्रथम',
      sortOldest: 'जुने प्रथम',
      sortAlpha: 'अक्षरक्रमानुसार (A–Z)',
      showingCount: (visible, total) => `${total} पैकी ${visible} वस्तू दिसत आहेत`,
      emptyTitle: 'जुळणारी वस्तू सापडली नाही',
      emptySubtitle:
        'वेगळा शब्द वापरा, वर्गवारी बदला किंवा कॅम्पसमध्ये सापडलेली वस्तू नोंदवा.',
      resetFilters: 'फिल्टर साफ करा',
      viewDetails: 'तपशील पहा',
      claimItem: 'दावा करा',
      claimRequestedBtn: 'दावा विनंती केली',
      claimedBtn: 'दावा पूर्ण',
      foundLabel: 'सापडले',
      userAddedTag: 'या ब्राउझरमध्ये जोडले',
      categories: {
        All: 'सर्व',
        Electronics: 'इलेक्ट्रॉनिक्स',
        'ID & Books': 'ओळखपत्र व पुस्तके',
        Personal: 'वैयक्तिक',
        Accessories: 'अॅक्सेसरीज',
        Stationery: 'स्टेशनरी',
      },
      statuses: {
        Available: 'उपलब्ध',
        'Claim Requested': 'दावा विनंती केली',
        Claimed: 'दावा पूर्ण',
      },
    },
    howItWorks: {
      title: 'हे कसे चालते',
      subtitle: 'हरवलेल्या वस्तू परत मिळवण्यासाठी तीन सोपे टप्पे.',
      stepLabel: (num) => `टप्पा ${num}`,
      step1Title: 'वस्तू पहा',
      step1Desc: 'नाव, वर्णन, वर्गवारी किंवा सापडलेल्या इमारतीवरून वस्तू शोधा.',
      step2Title: 'वस्तू नोंदवा',
      step2Desc: 'कॅम्पसमध्ये सापडलेल्या वस्तूचा तपशील नोंदवा. नवीन नोंद लगेच बोर्डवर दिसेल.',
      step3Title: 'तुमच्या वस्तूवर दावा करा',
      step3Desc: 'मालकीच्या खात्रीसाठी थोडक्यात माहिती देऊन दावा पाठवा. तुमचा संपर्क तपशील खाजगी राहील.',
    },
    feedback: {
      title: 'विद्यार्थी अभिप्राय',
      subtitle:
        'FindIt बद्दल तुमचा अनुभव लिहा. खालील उदाहरणे डेमो मजकूर म्हणून दाखवली आहेत.',
      demoLabel: 'डेमो मजकूर',
      testimonialsHeading: 'अलीकडील विद्यार्थी अनुभव',
      emptyHeading: 'अद्याप कोणताही अभिप्राय नाही',
      emptySubtitle: 'पहिला अभिप्राय जोडण्यासाठी बाजूचा फॉर्म वापरा.',
      formTitle: 'अभिप्राय नोंदवा',
      formSubtitle: 'रेटिंग आणि संदेश तुमच्या ब्राउझरमध्ये जतन केले जातात.',
      nameLabel: 'विद्यार्थ्याचे नाव',
      namePlaceholder: 'उदा. प्रिया शर्मा',
      ratingLabel: 'रेटिंग',
      ratingHint: (stars) => (stars > 0 ? `5 पैकी ${stars} स्टार` : '1 ते 5 स्टार निवडा'),
      messageLabel: 'अभिप्राय संदेश',
      messagePlaceholder: 'काय आवडले किंवा काय सुधारता येईल ते लिहा…',
      submitBtn: 'अभिप्राय पाठवा',
      errorName: 'कृपया तुमचे नाव लिहा (किमान 2 अक्षरे).',
      errorRating: 'कृपया 1 ते 5 पैकी स्टार रेटिंग निवडा.',
      errorMessage: 'कृपया किमान 10 अक्षरांचा संदेश लिहा.',
      successToast: 'धन्यवाद! तुमचा अभिप्राय ब्राउझरमध्ये जतन झाला आहे.',
      privacyNote: 'डेमो संवाद: अभिप्राय फक्त localStorage मध्ये जतन होतो.',
      starAria: (n) => `5 पैकी ${n} स्टार द्या`,
      yourSubmission: 'येथे नोंदवलेले',
    },
    about: {
      title: 'FindIt बद्दल',
      description:
        'FindIt हा विद्यार्थ्यांसाठी बनवलेला सोपा कॅम्पस हरवले-सापडले बोर्ड आहे जो पूर्णपणे ब्राउझरमध्ये चालतो. लॉगिन न करता कोणीही वस्तू पाहू किंवा नोंदवू शकतो.',
      privacyTitle: 'मूळतः गोपनीय',
      privacyDesc:
        'वस्तू नोंदवणाऱ्याचे नाव, विद्यार्थी आयडी किंवा ईमेल कधीही सार्वजनिक कार्डवर दिसत नाही.',
      storageTitle: 'फक्त ब्राउझरमधील डेमो डेटा',
      storageDesc:
        'कोणताही सर्व्हर किंवा डेटाबेस वापरलेला नाही. वस्तू, दावे, अभिप्राय, थीम व भाषा localStorage मध्ये जतन राहतात.',
      statsReported: 'येथे नोंदवलेल्या वस्तू',
      statsClaims: 'जतन केलेल्या दावा विनंत्या',
      statsFeedback: 'एकूण अभिप्राय',
      demoControlsTitle: 'डेमो डेटा नियंत्रण',
      demoControlsDesc:
        'नव्याने सुरू करायचे आहे का? रीसेट केल्याने मूळ 8 वस्तू परत येतील आणि जतन केलेले दावे साफ होतील.',
      resetBtn: 'डेमो डेटा रीसेट करा',
      confirmTitle: 'सर्व डेमो डेटा रीसेट करायचा का?',
      confirmDesc:
        'तुम्ही जोडलेल्या वस्तू, दावा विनंत्या व अभिप्राय साफ होतील आणि मूळ उदाहरण बोर्ड पुन्हा दिसेल.',
      confirmYes: 'होय, रीसेट करा',
      confirmCancel: 'रद्द करा',
      resetSuccessToast: 'डेमो डेटा मूळ स्थितीत पूर्ववत झाला आहे.',
    },
    reportModal: {
      title: 'सापडलेली वस्तू नोंदवा',
      subtitle: 'कॅम्पस बोर्डवर नवीन वस्तू तात्काळ जोडा.',
      demoNotice: 'फ्रंटएंड डेमो — नोंदी फक्त तुमच्या ब्राउझरमध्ये जतन होतात (सर्व्हर अपलोड नाही).',
      itemName: 'वस्तूचे नाव',
      itemNamePlaceholder: 'उदा. निळा ग्राफिंग कॅल्क्युलेटर',
      category: 'वर्गवारी',
      location: 'सापडलेले ठिकाण',
      locationPlaceholder: 'उदा. ग्रंथालय दुसरा मजला, टेबल 9',
      dateFound: 'सापडल्याची तारीख',
      description: 'वर्णन',
      descriptionPlaceholder: 'रंग, स्टिकर किंवा स्थिती लिहा (वैयक्तिक आयडी लिहू नका)…',
      studentName: 'विद्यार्थ्याचे नाव',
      studentNamePlaceholder: 'तुमचे पूर्ण नाव (खाजगी राहील)',
      studentId: 'विद्यार्थी आयडी',
      studentIdPlaceholder: 'उदा. CS2026-041 (खाजगी राहील)',
      privateHint: 'नाव व विद्यार्थी आयडी फक्त स्थानिकरित्या जतन होतात व कार्डवर दिसत नाहीत.',
      submitBtn: 'वस्तू प्रकाशित करा',
      cancelBtn: 'रद्द करा',
      closeAria: 'वस्तू नोंदणी विंडो बंद करा',
      errors: {
        itemName: 'कृपया वस्तूचे नाव लिहा (किमान 2 अक्षरे).',
        location: 'कृपया वस्तू कुठे सापडली ते लिहा.',
        dateFound: 'कृपया योग्य तारीख निवडा.',
        description: 'कृपया किमान 10 अक्षरांचे वर्णन लिहा.',
        studentName: 'कृपया तुमचे नाव लिहा.',
        studentId: 'कृपया तुमचा विद्यार्थी आयडी लिहा.',
      },
      successToast: 'सापडलेली वस्तू बोर्डवर यशस्वीरीत्या जोडली गेली.',
    },
    claimModal: {
      title: 'वस्तूवर दावा करा',
      subtitle: 'ओळख पटवण्यासाठी थोडक्यात माहिती द्या.',
      demoNotice: 'फ्रंटएंड डेमो संवाद — कोणताही ईमेल पाठवला जात नाही; डेटा तुमच्या ब्राउझरमध्येच राहतो.',
      itemSummaryLabel: 'निवडलेली वस्तू',
      studentName: 'विद्यार्थ्याचे नाव',
      studentNamePlaceholder: 'तुमचे पूर्ण नाव',
      studentId: 'विद्यार्थी आयडी',
      studentIdPlaceholder: 'उदा. ME2026-118',
      email: 'ईमेल',
      emailPlaceholder: 'name@campus.edu',
      additionalInfo: 'अधिक माहिती',
      additionalInfoPlaceholder: 'खास खूण, रंग किंवा हरवल्याची वेळ लिहा…',
      submitBtn: 'दावा विनंती पाठवा',
      cancelBtn: 'रद्द करा',
      doneBtn: 'पूर्ण',
      closeAria: 'दावा विंडो बंद करा',
      privacyNote: 'तुमचे नाव, आयडी व ईमेल फक्त डेमो पडताळणीसाठी जतन होतात.',
      confirmTitle: 'दावा विनंती जतन झाली',
      confirmMessage: (itemName) =>
        `"${itemName}" साठी तुमची डेमो दावा विनंती या ब्राउझरमध्ये जतन झाली आहे. वस्तूची स्थिती आता "दावा विनंती केली" अशी आहे.`,
      errors: {
        studentName: 'कृपया तुमचे पूर्ण नाव लिहा.',
        studentId: 'कृपया तुमचा विद्यार्थी आयडी लिहा.',
        emailRequired: 'कृपया तुमचा ईमेल पत्ता लिहा.',
        emailInvalid: 'कृपया योग्य ईमेल पत्ता लिहा.',
        additionalInfo: 'कृपया ओळखीची माहिती लिहा (किमान 10 अक्षरे).',
      },
      successToast: 'दावा विनंती जतन झाली. स्थिती "दावा विनंती केली" अशी अद्ययावत झाली.',
    },
    detailsModal: {
      title: 'वस्तूचा तपशील',
      category: 'वर्गवारी',
      location: 'सापडलेले ठिकाण',
      dateFound: 'सापडल्याची तारीख',
      status: 'स्थिती',
      description: 'संपूर्ण वर्णन',
      privacyNote: 'विद्यार्थ्यांच्या गोपनीयतेसाठी शोधणाऱ्याची संपर्क माहिती लपवली जाते.',
      claimBtn: 'दावा करा',
      alreadyRequested: 'दावा विनंती केली',
      alreadyClaimed: 'दावा पूर्ण',
      closeBtn: 'बंद करा',
      closeAria: 'वस्तू तपशील बंद करा',
    },
    footer: {
      tagline: 'विद्यार्थ्यांच्या हरवलेल्या वस्तू सहजपणे परत मिळवण्याचा सोपा मार्ग.',
      demoDisclaimer: 'फक्त फ्रंटएंड डेमो · localStorage आधारित · कोणतेही खाते किंवा सर्व्हर नाही.',
      copyright: '© 2026 FindIt कॅम्पस बोर्ड',
      linksHeading: 'नेव्हिगेशन',
      actionsHeading: 'जलद कृती',
    },
    common: {
      dismissNotification: 'सूचना बंद करा',
      errorStorage: 'ब्राउझर स्टोरेजमध्ये जतन करता आले नाही. कृपया परवानगी तपासा.',
    },
  },
};

export function formatDateForLang(isoDate: string, lang: Language): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const locale = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-US';
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return isoDate;
  }
}
