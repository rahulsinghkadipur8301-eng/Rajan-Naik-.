export type SiteLang = 'en' | 'mr' | 'hi';

export interface HomeStrings {
  name: string;
  designation: string;
  theme: string;
  primaryCta: string;
  secondaryCta: string;
  messageLink: string;
  workHeading: string;
  workIntro: string;
  workViewAll: string;
  workPhotoNote: string;
  communityHeading: string;
  communityIntro: string;
  communityViewAll: string;
  communityJourney: string;
  contactHeading: string;
  contactIntro: string;
  callOffice: string;
  contactPage: string;
  navHome: string;
  navJourney: string;
  navWork: string;
  navGallery: string;
  navContact: string;
  navMore: string;
  navBiography: string;
  navAssembly: string;
  navRecords: string;
  navNews: string;
  navCommunity: string;
  pauseMotion: string;
  resumeMotion: string;
  motionReducedNote: string;
  prevPhoto: string;
  nextPhoto: string;
  allCategories: string;
  chooseCategory: string;
  showingPhotos: string;
  demoDisclosure: string;
  followOnline: string;
  facebookLabel: string;
  instagramLabel: string;
  expandAllTranscript: string;
  collapseTranscript: string;
  backToTop: string;
  privacy: string;
  disclaimer: string;
  officialPhoneLabel: string;
  phoneSourceLabel: string;
  openLetterTooltip: string;
  officeLabel: string;
  addressPending: string;
  hoursPending: string;
}

export const SITE_COPY: Record<SiteLang, HomeStrings> = {
  en: {
    name: 'Rajan Naik',
    designation: 'MLA, Nalasopara • Constituency 132',
    theme: 'Listening today. Working for Nalasopara’s future.',
    primaryCta: 'Explore local work',
    secondaryCta: 'Contact the office',
    messageLink: 'Message (Manogat)',
    workHeading: 'Work in Nalasopara',
    workIntro: 'Follow local projects from the first request to the latest update.',
    workViewAll: 'View all 13 records',
    workPhotoNote: 'Field visits across Nalasopara — illustrative of ongoing ground engagement.',
    communityHeading: 'With the community',
    communityIntro: 'Meetings, neighbourhood visits and celebrations across Vasai–Virar.',
    communityViewAll: 'View all 56 photos',
    communityJourney: 'Explore the journey',
    contactHeading: 'Reach the office',
    contactIntro: 'Have a concern about your neighbourhood? Get in touch.',
    callOffice: 'Call office',
    contactPage: 'Contact the office',
    navHome: 'Home',
    navJourney: 'Journey',
    navWork: 'Work',
    navGallery: 'Gallery',
    navContact: 'Contact',
    navMore: 'More',
    navBiography: 'Biography',
    navAssembly: 'Assembly',
    navRecords: 'Public Records',
    navNews: 'Newsroom',
    navCommunity: 'Community',
    pauseMotion: 'Pause motion',
    resumeMotion: 'Resume motion',
    motionReducedNote: 'Reduced motion active',
    prevPhoto: 'Previous photos',
    nextPhoto: 'Next photos',
    allCategories: 'All',
    chooseCategory: 'Category',
    showingPhotos: 'Showing',
    demoDisclosure: 'Preview build — supplied public records & photos; office verification pending.',
    followOnline: 'Follow',
    facebookLabel: 'Facebook',
    instagramLabel: 'Instagram',
    expandAllTranscript: 'Expand all 15 chapters',
    collapseTranscript: 'Collapse transcript',
    backToTop: 'Top',
    privacy: 'Privacy',
    disclaimer: 'Disclaimer',
    officialPhoneLabel: 'Palghar District Listing',
    phoneSourceLabel: 'palghar.gov.in',
    openLetterTooltip: 'Read the Marathi Manogat letter',
    officeLabel: 'Nalasopara Constituency Office',
    addressPending: 'Exact address pending official verification',
    hoursPending: 'Visiting hours pending confirmation',
  },
  mr: {
    name: 'राजन नाईक',
    designation: 'आमदार, नालासोपारा • मतदारसंघ क्र. १३२',
    theme: 'तुमचे प्रश्न ऐकूया. नालासोपाऱ्याचे भविष्य घडवूया.',
    primaryCta: 'विकासकामे पाहा',
    secondaryCta: 'कार्यालयाशी संपर्क साधा',
    messageLink: 'मनोगत पत्र',
    workHeading: 'नालासोपाऱ्यातील कामे',
    workIntro: 'पहिल्या मागणीपासून आजवरच्या प्रगतीपर्यंत स्थानिक कामांचा आढावा घ्या.',
    workViewAll: 'सर्व १३ नोंदी पाहा',
    workPhotoNote: 'नालासोपाऱ्यातील विविध परिसर व प्रकल्प स्थळ भेटींची छायाचित्रे.',
    communityHeading: 'जनतेसोबत',
    communityIntro: 'वसई-विरारमधील नागरिकांशी संवाद, परिसर भेटी आणि उत्सव.',
    communityViewAll: 'सर्व ५६ छायाचित्रे पाहा',
    communityJourney: 'राजकीय प्रवास पाहा',
    contactHeading: 'जनसंपर्क कार्यालय',
    contactIntro: 'तुमच्या परिसरातील प्रश्न मांडण्यासाठी आमच्याशी संपर्क साधा.',
    callOffice: 'फोन करा',
    contactPage: 'कार्यालयाशी संपर्क साधा',
    navHome: 'मुख्यपृष्ठ',
    navJourney: 'प्रवास',
    navWork: 'कामे',
    navGallery: 'छायाचित्रे',
    navContact: 'संपर्क',
    navMore: 'इतर',
    navBiography: 'परिचय',
    navAssembly: 'विधानसभा',
    navRecords: 'सार्वजनिक नोंदी',
    navNews: 'बातम्या',
    navCommunity: 'लोकसंपर्क',
    pauseMotion: 'गती थांबवा',
    resumeMotion: 'गती सुरू करा',
    motionReducedNote: 'कमी गती सुरू',
    prevPhoto: 'मागील छायाचित्रे',
    nextPhoto: 'पुढील छायाचित्रे',
    allCategories: 'सर्व',
    chooseCategory: 'श्रेणी निवडा',
    showingPhotos: 'दाखवत आहोत',
    demoDisclosure: 'पूर्वावलोकन आवृत्ती — कार्यालयीन पडताळणी प्रलंबित आहे.',
    followOnline: 'सोशल मीडिया',
    facebookLabel: 'फेसबुक',
    instagramLabel: 'इन्स्टाग्राम',
    expandAllTranscript: 'सर्व १५ टप्पे एकत्र वाचा',
    collapseTranscript: 'यादी बंद करा',
    backToTop: 'वर जा',
    privacy: 'गोपनीयता',
    disclaimer: 'अस्वीकरण',
    officialPhoneLabel: 'पालघर जिल्हा शासकीय यादी',
    phoneSourceLabel: 'palghar.gov.in',
    openLetterTooltip: 'मूळ मराठी मनोगत पत्र वाचा',
    officeLabel: 'नालासोपारा मतदारसंघ कार्यालय',
    addressPending: 'कार्यालयाचा अचूक पत्ता पडताळणी प्रलंबित',
    hoursPending: 'भेट देण्याच्या वेळा पडताळणी प्रलंबित',
  },
  hi: {
    name: 'राजन नाईक',
    designation: 'विधायक, नालासोपारा • विधानसभा क्षेत्र क्र. १३२',
    theme: 'आपकी आवाज़, नालासोपारा का बेहतर कल।',
    primaryCta: 'विकास कार्य देखें',
    secondaryCta: 'कार्यालय से संपर्क करें',
    messageLink: 'मनोगत पत्र',
    workHeading: 'नालासोपारा में विकास कार्य',
    workIntro: 'पहली माँग से लेकर ताज़ा प्रगति तक, स्थानीय कार्यों की जानकारी पाएँ।',
    workViewAll: 'सभी १३ रिकॉर्ड देखें',
    workPhotoNote: 'नालासोपारा में क्षेत्रीय दौरों और निरीक्षण की तस्वीरें।',
    communityHeading: 'जनता के बीच',
    communityIntro: 'वसई-विरार में नागरिकों से संवाद, मोहल्लों के दौरे और उत्सव।',
    communityViewAll: 'सभी ५६ तस्वीरें देखें',
    communityJourney: 'राजनीतिक यात्रा देखें',
    contactHeading: 'जनसंपर्क कार्यालय',
    contactIntro: 'अपने इलाके की समस्या साझा करने के लिए हमसे संपर्क करें।',
    callOffice: 'कॉल करें',
    contactPage: 'कार्यालय से संपर्क करें',
    navHome: 'होम',
    navJourney: 'यात्रा',
    navWork: 'विकास कार्य',
    navGallery: 'गैलरी',
    navContact: 'संपर्क',
    navMore: 'अधिक',
    navBiography: 'परिचय',
    navAssembly: 'विधानसभा',
    navRecords: 'सार्वजनिक रिकॉर्ड',
    navNews: 'समाचार',
    navCommunity: 'जनसंपर्क',
    pauseMotion: 'गति रोकें',
    resumeMotion: 'गति चालू करें',
    motionReducedNote: 'कम गति सक्रिय',
    prevPhoto: 'पिछली तस्वीरें',
    nextPhoto: 'अगली तस्वीरें',
    allCategories: 'सभी',
    chooseCategory: 'श्रेणी चुनें',
    showingPhotos: 'दिख रही हैं',
    demoDisclosure: 'पूर्वावलोकन संस्करण — आधिकारिक कार्यालय पुष्टि लंबित।',
    followOnline: 'जुड़ें',
    facebookLabel: 'फ़ेसबुक',
    instagramLabel: 'इंस्टाग्राम',
    expandAllTranscript: 'सभी १५ अध्याय एक साथ देखें',
    collapseTranscript: 'सूची बंद करें',
    backToTop: 'ऊपर',
    privacy: 'गोपनीयता',
    disclaimer: 'अस्वीकरण',
    officialPhoneLabel: 'पालघर ज़िला सरकारी सूची',
    phoneSourceLabel: 'palghar.gov.in',
    openLetterTooltip: 'मूल मराठी मनोगत पत्र पढ़ें',
    officeLabel: 'नालासोपारा विधानसभा कार्यालय',
    addressPending: 'कार्यालय का सटीक पता पुष्टि लंबित',
    hoursPending: 'मिलने का समय पुष्टि लंबित',
  },
};

export function getSiteLang(lng?: string): SiteLang {
  const code = lng?.slice(0, 2);
  if (code === 'mr' || code === 'hi') return code;
  return 'en';
}
