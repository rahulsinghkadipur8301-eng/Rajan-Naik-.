import type { LocalizedText } from './photos';

export const RAJAN_NAIK_PROFILE = {
  fullName: {
    en: 'Rajan Balkrishna Naik',
    mr: 'राजन बाळकृष्ण नाईक',
    hi: 'राजन बालकृष्ण नाईक',
  } as LocalizedText,
  popularName: {
    en: 'Rajan Naik',
    mr: 'राजन नाईक',
    hi: 'राजन नाईक',
  } as LocalizedText,
  party: {
    en: 'Bharatiya Janata Party',
    mr: 'भारतीय जनता पक्ष',
    hi: 'भारतीय जनता पार्टी',
  } as LocalizedText,
  position: {
    en: 'Member of the Maharashtra Legislative Assembly',
    mr: 'महाराष्ट्र विधानसभा सदस्य',
    hi: 'महाराष्ट्र विधानसभा सदस्य',
  } as LocalizedText,
  constituencyName: {
    en: 'Nalasopara',
    mr: 'नालासोपारा',
    hi: 'नालासोपारा',
  } as LocalizedText,
  constituencyNumber: 132,
  district: {
    en: 'Palghar',
    mr: 'पालघर',
    hi: 'पालघर',
  } as LocalizedText,
  state: {
    en: 'Maharashtra',
    mr: 'महाराष्ट्र',
    hi: 'महाराष्ट्र',
  } as LocalizedText,
  region: {
    en: 'Vasai–Virar',
    mr: 'वसई–विरार',
    hi: 'वसई–विरार',
  } as LocalizedText,
  education: {
    en: 'Bachelor of Commerce (1985, Vasai)',
    mr: 'वाणिज्य शाखा पदवी (१९८५, वसई)',
    hi: 'वाणिज्य स्नातक (1985, वसई)',
  } as LocalizedText,
  profession: {
    en: 'Construction, land development and fuel retail',
    mr: 'बांधकाम, जमीन विकास आणि इंधन विक्री व्यवसाय',
    hi: 'निर्माण, भूमि विकास एवं ईंधन विक्रय व्यवसाय',
  } as LocalizedText,
  fatherName: {
    en: 'Balkrishna Ganpat Naik',
    mr: 'बाळकृष्ण गणपत नाईक',
    hi: 'बालकृष्ण गणपत नाईक',
  } as LocalizedText,
  reportedDobNote: {
    en: '11 December 1963 (pending confirmation from office)',
    mr: '११ डिसेंबर १९६३ (कार्यालयाकडून पुष्टी प्रलंबित)',
    hi: '11 दिसंबर 1963 (कार्यालय द्वारा पुष्टि प्रतीक्षित)',
  } as LocalizedText,
  publicPhone: '9225147335',
  publicPhoneSource: 'https://palghar.gov.in/en/peoples-representative/',
};

export interface HomeStatItem {
  index: string;
  value: number;
  display: string;
  isYear?: boolean;
  label: LocalizedText;
}

export const HOME_STATS: HomeStatItem[] = [
  {
    index: '01',
    value: 165113,
    display: '1,65,113',
    label: {
      en: 'Votes Secured in 2024',
      mr: '२०२४ मध्ये मिळालेली मते',
      hi: '2024 में प्राप्त मत',
    },
  },
  {
    index: '02',
    value: 36875,
    display: '36,875',
    label: {
      en: 'Winning Margin',
      mr: 'विजयाचे मताधिक्य',
      hi: 'जीत का अंतर',
    },
  },
  {
    index: '03',
    value: 132,
    display: '132',
    label: {
      en: 'Assembly Constituency Number',
      mr: 'विधानसभा मतदारसंघ क्रमांक',
      hi: 'विधानसभा क्षेत्र क्रमांक',
    },
  },
  {
    index: '04',
    value: 2024,
    display: '2024',
    isYear: true,
    label: {
      en: 'Elected to the Maharashtra Assembly',
      mr: 'महाराष्ट्र विधानसभेत निवड',
      hi: 'महाराष्ट्र विधानसभा में निर्वाचित',
    },
  },
];

export interface ElectionCandidate {
  name: LocalizedText;
  party: string;
  votes: number;
  votesDisplay: string;
  isWinner?: boolean;
}

export interface ElectionRecord {
  year: 2014 | 2024;
  date: LocalizedText;
  summary: LocalizedText;
  totalVotesDisplay?: string;
  notaDisplay?: string;
  marginDisplay: string;
  sourceLabel: string;
  sourceUrl: string;
  candidates: ElectionCandidate[];
}

export const ELECTION_HISTORY: ElectionRecord[] = [
  {
    year: 2014,
    date: {
      en: 'Maharashtra Assembly Election · 2014',
      mr: 'महाराष्ट्र विधानसभा निवडणूक · २०१४',
      hi: 'महाराष्ट्र विधानसभा चुनाव · 2014',
    },
    summary: {
      en: 'First documented Assembly candidature in 132 — Nalasopara. Runner-up by 59,067 votes.',
      mr: '१३२ — नालासोपारा मतदारसंघातील पहिली नोंदलेली विधानसभा उमेदवारी. ५९,०६७ मतांनी उपविजेते.',
      hi: '132 — नालासोपारा से प्रथम अभिलेखित विधानसभा उम्मीदवारी। 59,067 मतों के अंतर से उपविजेता।',
    },
    marginDisplay: '59,067',
    sourceLabel: '2014 Election Affidavit (MyNeta)',
    sourceUrl: 'https://www.myneta.info/Maharashtra2014/candidate.php?candidate_id=940',
    candidates: [
      {
        name: { en: 'Kshitij Hitendra Thakur', mr: 'क्षितिज हितेंद्र ठाकूर', hi: 'क्षितिज हितेंद्र ठाकुर' },
        party: 'BVA',
        votes: 113566,
        votesDisplay: '1,13,566',
        isWinner: true,
      },
      {
        name: { en: 'Rajan Balkrishna Naik', mr: 'राजन बाळकृष्ण नाईक', hi: 'राजन बालकृष्ण नाईक' },
        party: 'BJP',
        votes: 54499,
        votesDisplay: '54,499',
      },
    ],
  },
  {
    year: 2024,
    date: {
      en: 'Result declared · 23 November 2024',
      mr: 'निकाल जाहीर · २३ नोव्हेंबर २०२४',
      hi: 'परिणाम घोषित · 23 नवंबर 2024',
    },
    summary: {
      en: 'Elected to the Maharashtra Legislative Assembly with 1,65,113 votes and a margin of 36,875 votes (Form 20).',
      mr: '१,६५,११३ मते मिळवून ३६,८७५ मतांच्या मताधिक्याने महाराष्ट्र विधानसभेवर निवड (फॉर्म २०).',
      hi: '1,65,113 मत प्राप्त कर 36,875 मतों के अंतर से महाराष्ट्र विधानसभा के लिए निर्वाचित (फ़ॉर्म 20)।',
    },
    totalVotesDisplay: '3,50,182',
    notaDisplay: '3,137',
    marginDisplay: '36,875',
    sourceLabel: 'Official Form 20 Result PDF',
    sourceUrl:
      'https://cdn.s3waas.gov.in/s3a9a1d5317a33ae8cef33961c34144f84/uploads/2024/12/2024121975.pdf',
    candidates: [
      {
        name: { en: 'Rajan Balkrishna Naik', mr: 'राजन बाळकृष्ण नाईक', hi: 'राजन बालकृष्ण नाईक' },
        party: 'BJP',
        votes: 165113,
        votesDisplay: '1,65,113',
        isWinner: true,
      },
      {
        name: { en: 'Kshitij Hitendra Thakur', mr: 'क्षितिज हितेंद्र ठाकूर', hi: 'क्षितिज हितेंद्र ठाकुर' },
        party: 'BVA',
        votes: 128238,
        votesDisplay: '1,28,238',
      },
      {
        name: { en: 'Vinod Shankar More', mr: 'विनोद शंकर मोरे', hi: 'विनोद शंकर मोरे' },
        party: 'MNS',
        votes: 16949,
        votesDisplay: '16,949',
      },
      {
        name: { en: 'Sandeep Amarnath Pandey', mr: 'संदीप अमरनाथ पांडे', hi: 'संदीप अमरनाथ पांडे' },
        party: 'INC',
        votes: 16355,
        votesDisplay: '16,355',
      },
    ],
  },
];

export interface PublicRecordItem {
  id: string;
  title: LocalizedText;
  year: string;
  details: LocalizedText;
  value?: string;
  sourceUrl: string;
  sourcePublisher: string;
}

export const PUBLIC_RECORDS: PublicRecordItem[] = [
  {
    id: 'affidavit-2014',
    title: {
      en: '2014 Election Affidavit Disclosures',
      mr: '२०१४ निवडणूक प्रतिज्ञापत्र विवरण',
      hi: '2014 चुनाव शपथपत्र विवरण',
    },
    year: '2014',
    details: {
      en: 'Declared assets: ₹23,34,79,825 · Declared liabilities: ₹3,55,42,043.',
      mr: 'घोषित मालमत्ता: ₹२३,३४,७९,८२५ · घोषित दायित्वे: ₹३,५५,४२,०४३.',
      hi: 'घोषित संपत्ति: ₹23,34,79,825 · घोषित देयताएँ: ₹3,55,42,043।',
    },
    value: '₹23,34,79,825',
    sourcePublisher: 'MyNeta / Election Commission Filing',
    sourceUrl: 'https://www.myneta.info/Maharashtra2014/candidate.php?candidate_id=940',
  },
  {
    id: 'affidavit-2024',
    title: {
      en: '2024 Election Affidavit Disclosures',
      mr: '२०२४ निवडणूक प्रतिज्ञापत्र विवरण',
      hi: '2024 चुनाव शपथपत्र विवरण',
    },
    year: '2024',
    details: {
      en: 'Declared assets: ₹45,19,37,369 · Declared liabilities: ₹17,62,47,684. Affidavit records 10 pending cases and 1 conviction; pending allegations do not establish guilt.',
      mr: 'घोषित मालमत्ता: ₹४५,१९,३७,३६९ · घोषित दायित्वे: ₹१७,६२,४७,६८४. प्रतिज्ञापत्रात १० प्रलंबित प्रकरणे व १ शिक्षा नोंदवलेली आहे; प्रलंबित आरोप दोषसिद्धी ठरवत नाहीत.',
      hi: 'घोषित संपत्ति: ₹45,19,37,369 · घोषित देयताएँ: ₹17,62,47,684। शपथपत्र में 10 लंबित मामले और 1 दोषसिद्धि दर्ज है; लंबित आरोप अपराध सिद्ध नहीं करते।',
    },
    value: '₹45,19,37,369',
    sourcePublisher: 'MyNeta / Election Commission Filing',
    sourceUrl: 'https://myneta.info/Maharashtra2024/candidate.php?candidate_id=1161',
  },
  {
    id: 'expenditure-2024',
    title: {
      en: '2024 Election Expenditure Filing',
      mr: '२०२४ निवडणूक खर्च विवरणपत्र',
      hi: '2024 चुनाव व्यय विवरण',
    },
    year: '2024',
    details: {
      en: 'Declared total election expenditure: ₹18,54,848.',
      mr: 'एकूण घोषित निवडणूक खर्च: ₹१८,५४,८४८.',
      hi: 'कुल घोषित चुनाव व्यय: ₹18,54,848।',
    },
    value: '₹18,54,848',
    sourcePublisher: 'MyNeta Expenditure Record',
    sourceUrl: 'https://myneta.info/Maharashtra2024/expense.php?candidate_id=1161',
  },
  {
    id: 'form-20-2024',
    title: {
      en: 'Official 2024 Election Result (Form 20)',
      mr: 'अधिकृत २०२४ निवडणूक निकाल (फॉर्म २०)',
      hi: 'आधिकारिक 2024 चुनाव परिणाम (फ़ॉर्म 20)',
    },
    year: '2024',
    details: {
      en: 'Official polling-station count sheet for 132 — Nalasopara confirming 1,65,113 votes (BJP), 1,28,238 (BVA), and 3,50,182 total votes recorded (NOTA: 3,137).',
      mr: '१३२ — नालासोपारा मतदारसंघाचा अधिकृत फॉर्म २० निकाल तक्ता.',
      hi: '132 — नालासोपारा निर्वाचन क्षेत्र का आधिकारिक फ़ॉर्म 20 परिणाम पत्रक।',
    },
    sourcePublisher: 'District Election Office / S3WaaS PDF',
    sourceUrl:
      'https://cdn.s3waas.gov.in/s3a9a1d5317a33ae8cef33961c34144f84/uploads/2024/12/2024121975.pdf',
  },
  {
    id: 'prs-profile',
    title: {
      en: 'Legislative Representative Profile',
      mr: 'विधानसभा प्रतिनिधी माहिती',
      hi: 'विधानसभा प्रतिनिधि विवरण',
    },
    year: '2024–Present',
    details: {
      en: 'Public MLA tracking profile compiled by PRS Legislative Research.',
      mr: 'पीआरएस लेजिस्लेटिव्ह रिसर्चवरील सार्वजनिक आमदार नोंद.',
      hi: 'पीआरएस लेजिस्लेटिव रिसर्च पर सार्वजनिक विधायक प्रोफ़ाइल।',
    },
    sourcePublisher: 'PRS Legislative Research',
    sourceUrl: 'https://prsindia.org/mlatrack/rajan-balkrishna-naik',
  },
  {
    id: 'palghar-gov',
    title: {
      en: 'Palghar District Public Representative Listing',
      mr: 'पालघर जिल्हा शासकीय लोकप्रतिनिधी यादी',
      hi: 'पालघर जिला जनप्रतिनिधि सूची',
    },
    year: 'Verified',
    details: {
      en: 'District government directory listing Nalasopara constituency contact: 9225147335.',
      mr: 'जिल्हा शासकीय संकेतस्थळावर नोंदलेला संपर्क क्रमांक: ९२२५१४७३३५.',
      hi: 'जिला सरकारी पोर्टल पर सूचीबद्ध संपर्क नंबर: 9225147335।',
    },
    sourcePublisher: 'Palghar District Administration',
    sourceUrl: 'https://palghar.gov.in/en/peoples-representative/',
  },
];

export interface LegislativeIntervention {
  id: string;
  date: LocalizedText;
  year: string;
  category: 'connectivity' | 'planning';
  subject: LocalizedText;
  issue: LocalizedText;
  response: LocalizedText;
  status: LocalizedText;
  relatedProjectSlug: string;
  sourceLabel: string;
  sourceUrl: string | null;
}

export const LEGISLATIVE_INTERVENTIONS: LegislativeIntervention[] = [
  {
    id: 'railway-flyovers-dec-2024',
    date: { en: 'December 2024', mr: 'डिसेंबर २०२४', hi: 'दिसंबर 2024' },
    year: '2024',
    category: 'connectivity',
    subject: {
      en: 'Demand for four railway flyovers in Vasai–Virar',
      mr: 'वसई–विरारमधील चार रेल्वे उड्डाणपुलांची मागणी',
      hi: 'वसई–विरार में चार रेलवे ओवरब्रिज की माँग',
    },
    issue: {
      en: 'Raised east–west traffic congestion and railway crossing bottlenecks, requesting four railway flyovers across Virat Nagar, Oswal Nagari, Alkapuri, and Umelman.',
      mr: 'पूर्व-पश्चिम वाहतूक कोंडी सोडवण्यासाठी विराट नगर, ओसवाल नगरी, अलकापुरी व उमेळमान येथे चार रेल्वे उड्डाणपुलांची मागणी मांडली.',
      hi: 'पूर्व-पश्चिम यातायात जाम के समाधान हेतु विराट नगर, ओसवाल नगरी, अलकापुरी और उमेलमान में चार रेलवे ओवरब्रिज की माँग उठाई।',
    },
    response: {
      en: 'Subsequent reports in December 2025 noted administrative approval progress for Virat Nagar and Oswal Nagari; Alkapuri and Umelman remain listed as proposed.',
      mr: 'डिसेंबर २०२५ मधील वृत्तानुसार विराट नगर व ओसवाल नगरी उड्डाणपुलांना प्रशासकीय मंजुरीची माहिती; अलकापुरी व उमेळमान प्रस्तावित.',
      hi: 'दिसंबर 2025 की सूचना के अनुसार विराट नगर व ओसवाल नगरी हेतु प्रशासनिक स्वीकृति की खबर; अलकापुरी और उमेलमान प्रस्तावित हैं।',
    },
    status: {
      en: 'Follow-up documented',
      mr: 'पाठपुरावा नोंदवला',
      hi: 'अनुवर्ती कार्यवाही अभिलेखित',
    },
    relatedProjectSlug: 'virat-nagar-flyover',
    sourceLabel: 'Marathi Hindusthan Post',
    sourceUrl: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
  },
  {
    id: 'revised-dp-mar-2026',
    date: { en: '18 March 2026', mr: '१८ मार्च २०२६', hi: '18 मार्च 2026' },
    year: '2026',
    category: 'planning',
    subject: {
      en: 'Calling-attention notice: Revised Vasai–Virar Development Plan',
      mr: 'लक्षवेधी सूचना: वसई–विरार सुधारित विकास आराखडा',
      hi: 'ध्यानाकर्षण सूचना: संशोधित वसई–विरार विकास योजना',
    },
    issue: {
      en: 'Sought clarity on timeline and dedicated planning resources for preparing the revised development plan for the Vasai–Virar region.',
      mr: 'वसई–विरार सुधारित विकास आराखड्याच्या तयारीसाठी कालबद्ध नियोजन व तज्ज्ञ मनुष्यबळाबाबत लक्षवेधी मांडली.',
      hi: 'वसई–विरार की संशोधित विकास योजना के लिए समयसीमा और समर्पित नियोजन संसाधनों पर स्पष्टता माँगी।',
    },
    response: {
      en: 'The government confirmed preliminary stages were complete and a designated team was working on preparing the revised plan.',
      mr: 'प्राथमिक टप्पे पूर्ण झाले असून स्वतंत्र पथक सुधारित आराखड्यावर कार्यरत असल्याचे शासनाने स्पष्ट केले.',
      hi: 'सरकार ने पुष्टि की कि प्रारंभिक चरण पूरे हो चुके हैं और एक समर्पित टीम योजना पर कार्य कर रही है।',
    },
    status: {
      en: 'Planning Work Confirmed',
      mr: 'नियोजन सुरू असल्याचे स्पष्ट',
      hi: 'नियोजन कार्य की पुष्टि',
    },
    relatedProjectSlug: 'vasai-virar-development-plan',
    sourceLabel: 'PTI / ThePrint (URL pending verification)',
    sourceUrl: null,
  },
];

export interface NewsReferenceItem {
  slug: string;
  publisher: string;
  date: string;
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  url: string | null;
  relatedProjectSlug?: string;
}

export const NEWS_REFERENCES: NewsReferenceItem[] = [
  {
    slug: 'achhole-hospital-cabinet-2025',
    publisher: 'Times of India',
    date: '23 September 2025',
    category: { en: 'Healthcare', mr: 'आरोग्य', hi: 'स्वास्थ्य' },
    title: {
      en: 'Cabinet nod for transfer of Vasai land to VVCMC for proposed hospital',
      mr: 'आचोळे रुग्णालयासाठी वसईतील जमीन हस्तांतरणास मंत्रिमंडळ मंजुरी',
      hi: 'प्रस्तावित अस्पताल हेतु ववमंपा को भूमि हस्तांतरण पर कैबिनेट की मंजूरी',
    },
    summary: {
      en: 'Summary of the state cabinet decision approving land transfer toward a proposed multispeciality hospital at Achhole.',
      mr: 'आचोळे येथील प्रस्तावित बहुविशेषोपचार रुग्णालयासाठी जमीन हस्तांतरण प्रस्तावास मंत्रिमंडळाने दिलेली मंजुरी.',
      hi: 'आचोले में प्रस्तावित मल्टीस्पेशलिटी अस्पताल हेतु भूमि हस्तांतरण को कैबिनेट की स्वीकृति।',
    },
    url: null,
    relatedProjectSlug: 'achhole-multispeciality-hospital',
  },
  {
    slug: 'mmrda-inspection-dec-2025',
    publisher: 'Free Press Journal',
    date: '15 December 2025',
    category: { en: 'Infrastructure', mr: 'पायाभूत सुविधा', hi: 'अवसंरचना' },
    title: {
      en: 'Vasai–Virar MMRDA inspection reviews key road and flyover proposals',
      mr: 'एमएमआरडीए पाहणीत वसई–विरारमधील प्रमुख रस्ते व पुलांचा आढावा',
      hi: 'एमएमआरडीए निरीक्षण में वसई–विरार की प्रमुख सड़क व फ्लाईओवर परियोजनाओं की समीक्षा',
    },
    summary: {
      en: 'Report noting MMRDA and municipal inspection covering road concreting and connectivity works across the region.',
      mr: 'रस्ते काँक्रिटीकरण व वाहतूक सुधारणांबाबत एमएमआरडीए व महापालिका अधिकाऱ्यांच्या पाहणीचे वृत्त.',
      hi: 'सड़क कंक्रीटीकरण और संपर्क परियोजनाओं पर एमएमआरडीए व पालिका अधिकारियों के निरीक्षण की रिपोर्ट।',
    },
    url: null,
    relatedProjectSlug: 'pelhar-nalasopara-road',
  },
  {
    slug: 'revised-dp-pti-mar-2026',
    publisher: 'PTI / ThePrint',
    date: '18 March 2026',
    category: { en: 'Urban Planning', mr: 'शहर नियोजन', hi: 'शहरी नियोजन' },
    title: {
      en: 'Work underway for preparing revised Vasai–Virar development plan',
      mr: 'वसई–विरार सुधारित विकास आराखड्याचे काम सुरू',
      hi: 'वसई–विरार की संशोधित विकास योजना पर कार्य जारी',
    },
    summary: {
      en: 'Assembly response confirming a designated team is preparing the revised regional development plan.',
      mr: 'विधानसभेतील उत्तरानुसार सुधारित विकास आराखड्याचे काम प्रगतीपथावर असल्याची पुष्टी.',
      hi: 'विधानसभा उत्तर के अनुसार संशोधित विकास योजना तैयार करने का कार्य जारी।',
    },
    url: null,
    relatedProjectSlug: 'vasai-virar-development-plan',
  },
  {
    slug: 'janata-darbar-aug-2026',
    publisher: 'Free Press Journal',
    date: '15 August 2026',
    category: { en: 'Public Office', mr: 'लोकसंवाद', hi: 'जनसुनवाई' },
    title: {
      en: 'Janata Darbar addresses water tariffs, electricity supply and civic issues',
      mr: 'जनता दरबारात पाणीपट्टी, वीजपुरवठा व नागरी प्रश्नांवर चर्चा',
      hi: 'जनता दरबार में जल शुल्क, बिजली आपूर्ति और नागरिक मुद्दों पर चर्चा',
    },
    summary: {
      en: 'Reported public meeting reviewing power substation progress at Kaman and relocation context for Chikhaldongri.',
      mr: 'कामण वीज उपकेंद्राची प्रगती व चिखलडोंगरी उपकेंद्र स्थलांतराबाबत नागरिकांना दिलेली माहिती.',
      hi: 'कमान सबस्टेशन की प्रगति और चिखलडोंगरी उपकेंद्र के स्थानांतरण पर दी गई जानकारी।',
    },
    url: null,
    relatedProjectSlug: 'kaman-ehv-substation',
  },
  {
    slug: 'pothole-intervention-aug-2026',
    publisher: 'Free Press Journal',
    date: '17 August 2026',
    category: { en: 'Road Safety', mr: 'रस्ता सुरक्षा', hi: 'सड़क सुरक्षा' },
    title: {
      en: 'MP Hemant Savara and MLA Rajan Naik seek urgent monsoon road repairs',
      mr: 'पावसाळी खड्ड्यांच्या तातडीच्या दुरुस्तीसाठी खासदार व आमदारांचा पाठपुरावा',
      hi: 'सांसद हेमंत सवरा व विधायक राजन नाईक ने की तत्काल सड़क मरम्मत की माँग',
    },
    summary: {
      en: 'Public intervention urging immediate road safety and pothole remediation following heavy rainfall.',
      mr: 'अतिवृष्टीनंतर रस्त्यांवरील खड्डे तातडीने बुजवण्यासाठी केलेली सार्वजनिक मागणी.',
      hi: 'भारी बारिश के बाद तत्काल सड़क सुरक्षा व गड्ढा मरम्मत की सार्वजनिक पहल।',
    },
    url: null,
    relatedProjectSlug: 'monsoon-road-repairs',
  },
  {
    slug: 'redevelopment-loksatta-sep-2026',
    publisher: 'Loksatta',
    date: '15 September 2026',
    category: { en: 'Redevelopment', mr: 'पुनर्विकास', hi: 'पुनर्विकास' },
    title: {
      en: 'Representation submitted over restrictions affecting over 80 redevelopment projects',
      mr: '८० हून अधिक पुनर्विकास प्रकल्पांवरील निर्बंधांबाबत मुख्यमंत्र्यांकडे निवेदन',
      hi: '80 से अधिक पुनर्विकास परियोजनाओं की पाबंदियों पर मुख्यमंत्री को ज्ञापन',
    },
    summary: {
      en: 'Documented representation seeking resolution of restrictions delaying residential redevelopment across Vasai–Virar.',
      mr: 'वसई–विरारमधील रखडलेल्या निवासी पुनर्विकास प्रकल्पांसाठी शासनाकडे केलेला पाठपुरावा.',
      hi: 'वसई–विरार में प्रभावित आवासीय पुनर्विकास परियोजनाओं के संबंध में प्रस्तुत ज्ञापन।',
    },
    url: null,
    relatedProjectSlug: 'residential-redevelopment',
  },
  {
    slug: 'district-transition-esakal-2023',
    publisher: 'Sakal (eSakal)',
    date: '19 July 2023',
    category: { en: 'Organisation', mr: 'संघटन', hi: 'संगठन' },
    title: {
      en: 'Mahendra Patil appointed BJP Vasai–Virar District President, succeeding Rajan Naik',
      mr: 'भाजप वसई–विरार जिल्हाध्यक्षपदी महेंद्र पाटील यांची निवड',
      hi: 'महेंद्र पाटिल भाजपा वसई–विरार जिलाध्यक्ष नियुक्त',
    },
    summary: {
      en: 'Verified report documenting the organisational leadership transition from Rajan Naik in July 2023.',
      mr: 'जुलै २०२३ मधील भाजप जिल्हा नेतृत्वातील बदलाची नोंद.',
      hi: 'जुलाई 2023 में संगठनात्मक नेतृत्व परिवर्तन का अभिलेख।',
    },
    url: 'https://www.esakal.com/mumbai/todays-latest-marathi-news-mum23h35590-txt-palghar-today-20230719125728',
  },
  {
    slug: 'railway-flyovers-post-2024',
    publisher: 'Marathi Hindusthan Post',
    date: 'December 2024',
    category: { en: 'Connectivity', mr: 'दळणवळण', hi: 'संपर्क' },
    title: {
      en: 'Demand placed in the Assembly for four railway flyovers',
      mr: 'चार रेल्वे उड्डाणपुलांची विधानसभेत मागणी',
      hi: 'विधानसभा में चार रेलवे ओवरब्रिज की माँग',
    },
    summary: {
      en: 'Early Assembly term intervention highlighting east–west railway crossing connectivity in Vasai–Virar.',
      mr: 'पूर्व-पश्चिम रेल्वे क्रॉसिंगवरील वाहतूक सुधारण्यासाठी केलेली विधानसभेतील मागणी.',
      hi: 'पूर्व-पश्चिम रेलवे क्रॉसिंग संपर्क सुधार हेतु विधानसभा में रखी गई माँग।',
    },
    url: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
    relatedProjectSlug: 'virat-nagar-flyover',
  },
];
