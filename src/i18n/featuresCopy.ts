import type { ClaimStage, Language } from '../types';
import type { CampusZoneId } from '../utils/campusLocations';

export interface FeatureCopy {
  navExplorer: string;
  navDetective: string;
  navTracker: string;
  explorer: {
    title: string;
    subtitle: string;
    hint: string;
    itemCount: (n: number) => string;
    selectedEmpty: string;
    openDetails: string;
    claim: string;
    zoneNames: Record<CampusZoneId, string>;
    zoneHints: Record<CampusZoneId, string>;
  };
  detective: {
    title: string;
    subtitle: string;
    stepOf: (step: number, total: number) => string;
    q1Title: string;
    q1Placeholder: string;
    q1Chips: string[];
    q2Title: string;
    q3Title: string;
    q3Any: string;
    q4Title: string;
    q4Options: {
      any: string;
      recent3: string;
      recent7: string;
      older: string;
    };
    back: string;
    next: string;
    seeMatches: string;
    skip: string;
    restart: string;
    resultsTitle: (count: number) => string;
    resultsHint: string;
    noExactTitle: string;
    noExactSubtitle: string;
    closestLabel: string;
    mascotGreeting: string;
    mascotFound: (count: number) => string;
    mascotEmpty: string;
  };
  timeline: {
    title: string;
    subtitle: string;
    demoBadge: string;
    demoNotice: string;
    emptyTitle: string;
    emptySubtitle: string;
    selectClaimLabel: string;
    refLabel: string;
    sampleEntryLabel: string;
    yourEntryLabel: string;
    advanceBtn: string;
    resetStageBtn: string;
    stageDoneLabel: string;
    stages: Record<ClaimStage, { title: string; desc: string }>;
  };
}

export const FEATURE_COPY: Record<Language, FeatureCopy> = {
  en: {
    navExplorer: 'Campus Map',
    navDetective: 'Mini Detective',
    navTracker: 'Claim Tracker',
    explorer: {
      title: 'Explore Campus',
      subtitle: 'Select a building on the map to see belongings reported near that spot.',
      hint: 'Original 2D illustration — no external map APIs used.',
      itemCount: (n) => (n === 1 ? '1 item' : `${n} items`),
      selectedEmpty: 'No items reported near this location yet.',
      openDetails: 'View Details',
      claim: 'Claim',
      zoneNames: {
        library: 'Library',
        canteen: 'Canteen',
        labs: 'Computer Labs',
        engineering: 'Engineering Block',
        parking: 'Parking',
        auditorium: 'Auditorium',
      },
      zoneHints: {
        library: 'Reading wing, study carrels & main desk',
        canteen: 'Outdoor seating, benches & food court',
        labs: 'Workstations, lab corridors & rows',
        engineering: 'Classrooms, Block B & drafting workshop',
        parking: 'Main gate bus stop & parking bays',
        auditorium: 'Lecture Hall C, auditorium & sports pavilion',
      },
    },
    detective: {
      title: 'FindIt Mini Detective',
      subtitle: 'Answer four quick clues and narrow down items reported across campus.',
      stepOf: (step, total) => `Clue ${step} of ${total}`,
      q1Title: 'What type of item are you looking for?',
      q1Placeholder: 'e.g. calculator, bottle, wallet, notebook…',
      q1Chips: ['Calculator', 'Bottle', 'Backpack', 'Notebook', 'Earbuds', 'Wallet', 'Drawing Box'],
      q2Title: 'Which category does it belong to?',
      q3Title: 'Where might it have been found?',
      q3Any: 'Anywhere on campus',
      q4Title: 'When was it found or lost?',
      q4Options: {
        any: 'Any time',
        recent3: 'Most recent 3 days',
        recent7: 'Last 7 days',
        older: 'Earlier',
      },
      back: 'Back',
      next: 'Next',
      seeMatches: 'Find matches',
      skip: 'Skip',
      restart: 'Restart search',
      resultsTitle: (count) =>
        count === 1 ? '1 matching item found' : `${count} matching items found`,
      resultsHint: 'Filtered directly against items currently stored in this browser.',
      noExactTitle: 'No exact match for all clues',
      noExactSubtitle:
        'Try restarting with fewer filters, or browse the closest available items below.',
      closestLabel: 'Closest items on the board',
      mascotGreeting: 'Let’s track it down step by step.',
      mascotFound: (count) =>
        count === 1 ? 'Found a strong lead!' : `Spotted ${count} likely leads!`,
      mascotEmpty: 'Hmm, no exact hit — try widening a clue.',
    },
    timeline: {
      title: 'Your Lost Item Journey',
      subtitle: 'Preview how a student claim moves from request to campus pickup.',
      demoBadge: 'Demo only — simulated locally',
      demoNotice:
        'This timeline is a demonstration using fictional statuses and browser localStorage, not a real tracking service.',
      emptyTitle: 'No claim requests yet',
      emptySubtitle: 'Submit a claim on any available item to see it appear here.',
      selectClaimLabel: 'Select claim entry',
      refLabel: 'Reference',
      sampleEntryLabel: 'Demo sample',
      yourEntryLabel: 'Submitted in this browser',
      advanceBtn: 'Advance demo stage',
      resetStageBtn: 'Reset to Submitted',
      stageDoneLabel: 'Ready for pickup (demo)',
      stages: {
        submitted: {
          title: 'Claim Submitted',
          desc: 'Request recorded locally with private verification details.',
        },
        review: {
          title: 'Under Review',
          desc: 'Campus desk compares your description with the found item.',
        },
        ready: {
          title: 'Collection Ready',
          desc: 'Ownership confirmed in this demo — ready for campus desk pickup.',
        },
      },
    },
  },
  hi: {
    navExplorer: 'कैंपस मैप',
    navDetective: 'मिनी डिटेक्टिव',
    navTracker: 'दावा ट्रैकर',
    explorer: {
      title: 'इंटरएक्टिव कैंपस एक्सप्लोरर',
      subtitle: 'उस स्थान के पास मिली वस्तुएँ देखने के लिए नक्शे पर किसी भवन को चुनें।',
      hint: 'मौलिक 2D चित्र — कोई बाहरी मैप API उपयोग नहीं किया गया।',
      itemCount: (n) => `${n} वस्तुएँ`,
      selectedEmpty: 'इस स्थान के पास अभी कोई वस्तु दर्ज नहीं है।',
      openDetails: 'विवरण देखें',
      claim: 'दावा करें',
      zoneNames: {
        library: 'लाइब्रेरी',
        canteen: 'कैंटीन',
        labs: 'कंप्यूटर लैब्स',
        engineering: 'इंजीनियरिंग ब्लॉक',
        parking: 'पार्किंग',
        auditorium: 'ऑडिटोरियम',
      },
      zoneHints: {
        library: 'रीडिंग विंग, स्टडी डेस्क और मुख्य काउंटर',
        canteen: 'बाहरी बेंच और कैंटीन बैठने की जगह',
        labs: 'वर्कस्टेशन और लैब कॉरिडोर',
        engineering: 'क्लासरूम, ब्लॉक B और ड्राफ्टिंग वर्कशॉप',
        parking: 'मुख्य गेट बस स्टॉप और पार्किंग क्षेत्र',
        auditorium: 'लेक्चर हॉल C, ऑडिटोरियम और स्पोर्ट्स पैविलियन',
      },
    },
    detective: {
      title: 'FindIt मिनी डिटेक्टिव',
      subtitle: 'चार आसान संकेतों का उत्तर दें और मिलती-जुलती वस्तुएँ खोजें।',
      stepOf: (step, total) => `संकेत ${step} / ${total}`,
      q1Title: 'आप किस प्रकार की वस्तु खोज रहे हैं?',
      q1Placeholder: 'जैसे कैलकुलेटर, बोतल, वॉलेट, नोटबुक…',
      q1Chips: ['Calculator', 'Bottle', 'Backpack', 'Notebook', 'Earbuds', 'Wallet', 'Drawing Box'],
      q2Title: 'यह किस श्रेणी में आती है?',
      q3Title: 'यह कहाँ मिली हो सकती है?',
      q3Any: 'कैंपस में कहीं भी',
      q4Title: 'यह कब खोई या मिली थी?',
      q4Options: {
        any: 'कभी भी',
        recent3: 'पिछले 3 दिन',
        recent7: 'पिछले 7 दिन',
        older: 'पहले की',
      },
      back: 'पीछे',
      next: 'आगे',
      seeMatches: 'परिणाम देखें',
      skip: 'छोड़ें',
      restart: 'फिर से शुरू करें',
      resultsTitle: (count) => `${count} मिलती-जुलती वस्तुएँ मिलीं`,
      resultsHint: 'इस ब्राउज़र में सहेजे गए डेटा से तुरंत फ़िल्टर किया गया।',
      noExactTitle: 'सभी संकेतों से सटीक मिलान नहीं मिला',
      noExactSubtitle: 'कम फ़िल्टर के साथ दोबारा खोजें या नीचे निकटतम वस्तुएँ देखें।',
      closestLabel: 'बोर्ड पर निकटतम वस्तुएँ',
      mascotGreeting: 'चलिए कदम-दर-कदम खोजते हैं।',
      mascotFound: (count) => `${count} अच्छे सुराग मिले!`,
      mascotEmpty: 'सटीक मिलान नहीं मिला — संकेत थोड़ा बदलकर देखें।',
    },
    timeline: {
      title: 'दावा यात्रा समयरेखा',
      subtitle: 'देखें कि एक छात्र का दावा सबमिट होने से पिकअप तक कैसे आगे बढ़ता है।',
      demoBadge: 'केवल डेमो — स्थानीय सिमुलेशन',
      demoNotice:
        'यह समयरेखा काल्पनिक स्थिति और ब्राउज़र localStorage का उपयोग करने वाला केवल एक डेमो है, वास्तविक ट्रैकिंग सेवा नहीं।',
      emptyTitle: 'अभी कोई दावा अनुरोध नहीं है',
      emptySubtitle: 'यहाँ देखने के लिए किसी उपलब्ध वस्तु पर दावा सबमिट करें।',
      selectClaimLabel: 'दावा चुनें',
      refLabel: 'संदर्भ',
      sampleEntryLabel: 'डेमो उदाहरण',
      yourEntryLabel: 'इस ब्राउज़र में सबमिट',
      advanceBtn: 'डेमो चरण आगे बढ़ाएँ',
      resetStageBtn: 'सबमिट चरण पर रीसेट करें',
      stageDoneLabel: 'पिकअप के लिए तैयार (डेमो)',
      stages: {
        submitted: {
          title: 'दावा सबमिट हुआ',
          desc: 'अनुरोध निजी सत्यापन विवरण के साथ स्थानीय रूप से दर्ज हुआ।',
        },
        review: {
          title: 'समीक्षा के अधीन',
          desc: 'कैंपस डेस्क आपके विवरण की मिली वस्तु से तुलना कर रहा है।',
        },
        ready: {
          title: 'संग्रह के लिए तैयार',
          desc: 'इस डेमो में स्वामित्व की पुष्टि हो गई है।',
        },
      },
    },
  },
  mr: {
    navExplorer: 'कॅम्पस नकाशा',
    navDetective: 'मिनी डिटेक्टिव्ह',
    navTracker: 'दावा ट्रॅकर',
    explorer: {
      title: 'इंटरअॅक्टिव्ह कॅम्पस एक्सप्लोरर',
      subtitle: 'त्या ठिकाणी सापडलेल्या वस्तू पाहण्यासाठी नकाशावरील इमारत निवडा.',
      hint: 'मूळ 2D चित्रण — कोणताही बाह्य मॅप API वापरलेला नाही.',
      itemCount: (n) => `${n} वस्तू`,
      selectedEmpty: 'या ठिकाणाजवळ अद्याप कोणतीही वस्तू नोंदवलेली नाही.',
      openDetails: 'तपशील पहा',
      claim: 'दावा करा',
      zoneNames: {
        library: 'ग्रंथालय',
        canteen: 'कॅन्टीन',
        labs: 'कॉम्प्युटर लॅब्स',
        engineering: 'इंजिनिअरिंग ब्लॉक',
        parking: 'पार्किंग',
        auditorium: 'ऑडिटोरियम',
      },
      zoneHints: {
        library: 'वाचन कक्ष, अभ्यास टेबल आणि मुख्य डेस्क',
        canteen: 'बाहेरील बाक आणि कॅन्टीन परिसर',
        labs: 'वर्कस्टेशन आणि लॅब कॉरिडॉर',
        engineering: 'वर्गखोल्या, ब्लॉक B आणि ड्राफ्टिंग वर्कशॉप',
        parking: 'मुख्य गेट बस स्टॉप आणि पार्किंग परिसर',
        auditorium: 'लेक्चर हॉल C, ऑडिटोरियम आणि स्पोर्ट्स पॅव्हेलियन',
      },
    },
    detective: {
      title: 'FindIt मिनी डिटेक्टिव्ह',
      subtitle: 'चार सोप्या प्रश्नांची उत्तरे द्या आणि जुळणाऱ्या वस्तू शोधा.',
      stepOf: (step, total) => `माहिती ${step} / ${total}`,
      q1Title: 'तुम्ही कोणत्या प्रकारची वस्तू शोधत आहात?',
      q1Placeholder: 'उदा. कॅल्क्युलेटर, बाटली, वॉलेट, वही…',
      q1Chips: ['Calculator', 'Bottle', 'Backpack', 'Notebook', 'Earbuds', 'Wallet', 'Drawing Box'],
      q2Title: 'ती कोणत्या वर्गवारीत येते?',
      q3Title: 'ती कुठे सापडली असावी?',
      q3Any: 'कॅम्पसमध्ये कुठेही',
      q4Title: 'ती कधी हरवली किंवा सापडली?',
      q4Options: {
        any: 'कधीही',
        recent3: 'मागील 3 दिवस',
        recent7: 'मागील 7 दिवस',
        older: 'यापूर्वीची',
      },
      back: 'मागे',
      next: 'पुढे',
      seeMatches: 'जुळणाऱ्या वस्तू पहा',
      skip: 'वगळा',
      restart: 'पुन्हा सुरू करा',
      resultsTitle: (count) => `${count} जुळणाऱ्या वस्तू सापडल्या`,
      resultsHint: 'या ब्राउझरमधील स्थानिक डेटामधून थेट फिल्टर केले.',
      noExactTitle: 'सर्व संकेतांशी अचूक जुळणारी वस्तू नाही',
      noExactSubtitle: 'कमी फिल्टरसह पुन्हा शोधा किंवा खालील जवळच्या वस्तू पहा.',
      closestLabel: 'बोर्डवरील जवळच्या वस्तू',
      mascotGreeting: 'चला टप्प्याटप्प्याने शोधूया.',
      mascotFound: (count) => `${count} चांगले दुवे मिळाले!`,
      mascotEmpty: 'अचूक जुळले नाही — संकेत थोडा बदलून पहा.',
    },
    timeline: {
      title: 'दावा प्रवास टाइमलाइन',
      subtitle: 'विद्यार्थ्याचा दावा सबमिट केल्यापासून पिकअपपर्यंत कसा जातो ते पहा.',
      demoBadge: 'फक्त डेमो — स्थानिक सिम्युलेशन',
      demoNotice:
        'ही टाइमलाइन काल्पनिक स्थिती आणि browser localStorage वापरणारा फक्त डेमो आहे, खरी ट्रॅकिंग सेवा नाही.',
      emptyTitle: 'अद्याप कोणतीही दावा विनंती नाही',
      emptySubtitle: 'येथे पाहण्यासाठी कोणत्याही उपलब्ध वस्तूवर दावा सबमिट करा.',
      selectClaimLabel: 'दावा निवडा',
      refLabel: 'संदर्भ',
      sampleEntryLabel: 'डेमो उदाहरण',
      yourEntryLabel: 'या ब्राउझरमध्ये नोंदवलेला',
      advanceBtn: 'डेमो टप्पा पुढे न्या',
      resetStageBtn: 'सबमिट टप्प्यावर आणा',
      stageDoneLabel: 'पिकअपसाठी तयार (डेमो)',
      stages: {
        submitted: {
          title: 'दावा सबमिट झाला',
          desc: 'खाजगी पडताळणी माहितीसह विनंती स्थानिकरित्या जतन झाली.',
        },
        review: {
          title: 'तपासणी सुरू',
          desc: 'कॅम्पस डेस्क तुमच्या वर्णनाची सापडलेल्या वस्तूशी तुलना करते.',
        },
        ready: {
          title: 'घेण्यासाठी तयार',
          desc: 'या डेमोमध्ये मालकीची खात्री झाली आहे.',
        },
      },
    },
  },
};
