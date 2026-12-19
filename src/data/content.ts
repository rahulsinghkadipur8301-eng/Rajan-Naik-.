import type { LocalizedText } from './photos';

export interface JourneyMilestone {
  id: string;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  photoId: string;
  sourceNote: LocalizedText;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'grassroots',
    label: { en: 'Organisational Work', mr: 'संघटन कार्य', hi: 'संगठन कार्य' },
    title: {
      en: 'Engaging workers and community volunteers',
      mr: 'कार्यकर्ते व स्थानिक स्वयंसेवकांशी सतत संवाद',
      hi: 'कार्यकर्ताओं एवं स्थानीय स्वयंसेवकों से संवाद',
    },
    description: {
      en: 'Documentary archive record of organisational workshops and local party coordination sessions across Nalasopara.',
      mr: 'नालासोपारा परिसरातील संघटन कार्यशाळा व बैठकांचे छायाचित्र संग्रह.',
      hi: 'नालासोपारा क्षेत्र में संगठनात्मक कार्यशालाओं एवं समन्वय बैठकों का अभिलेख।',
    },
    photoId: '36',
    sourceNote: {
      en: 'Supplied archive · Photo 36',
      mr: 'संग्रह संदर्भ · छायाचित्र ३६',
      hi: 'संग्रह संदर्भ · छायाचित्र ३६',
    },
  },
  {
    id: 'party-coordination',
    label: { en: 'Public Dialogue', mr: 'लोकसंवाद', hi: 'जनसंवाद' },
    title: {
      en: 'Building local dialogue and booth outreach',
      mr: 'स्थानिक संवाद व संघटन बैठक',
      hi: 'स्थानीय संवाद एवं संगठन बैठक',
    },
    description: {
      en: 'Addressing colleagues and local representatives on civic priorities and citizen outreach.',
      mr: 'नागरी प्राधान्ये व जनसंपर्क उपक्रमांवर प्रतिनिधींशी संवाद.',
      hi: 'नागरिक प्राथमिकताओं एवं जनसंपर्क पर प्रतिनिधियों से चर्चा।',
    },
    photoId: '08',
    sourceNote: {
      en: 'Supplied archive · Photo 08',
      mr: 'संग्रह संदर्भ · छायाचित्र ०८',
      hi: 'संग्रह संदर्भ · छायाचित्र ०८',
    },
  },
  {
    id: 'state-coordination',
    label: { en: 'State Leadership', mr: 'राज्यस्तरीय समन्वय', hi: 'राज्यस्तरीय समन्वय' },
    title: {
      en: 'Coordinating constituency visits with state representatives',
      mr: 'वरिष्ठ नेतृत्वासह मतदारसंघ दौरा',
      hi: 'वरिष्ठ नेतृत्व के साथ क्षेत्र भ्रमण',
    },
    description: {
      en: 'Walking alongside senior state political leadership during an on-ground constituency visit. Verified milestone dates can be updated in the central timeline file.',
      mr: 'वरिष्ठ लोकप्रतिनिधींसोबत मतदारसंघातील पाहणी दौरा. अधिकृत तारखा केंद्रीय फाईलमधून अद्ययावत करता येतील.',
      hi: 'वरिष्ठ जनप्रतिनिधियों के साथ क्षेत्रीय दौरा। सत्यापित तिथियाँ केंद्रीय फ़ाइल में जोड़ी जा सकती हैं।',
    },
    photoId: '19',
    sourceNote: {
      en: 'Supplied archive · Photo 19',
      mr: 'संग्रह संदर्भ · छायाचित्र १९',
      hi: 'संग्रह संदर्भ · छायाचित्र १९',
    },
  },
];

export interface ConstituencyLayer {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  status: LocalizedText;
  photoId: string;
  x: number;
  y: number;
  accent: 'saffron' | 'gold' | 'emerald';
}

export const CONSTITUENCY_MARKERS: ConstituencyLayer[] = [
  {
    id: 'roads-infra',
    label: {
      en: 'Roads & Infrastructure',
      mr: 'रस्ते व पायाभूत सुविधा',
      hi: 'सड़कें एवं बुनियादी ढाँचा',
    },
    description: {
      en: 'Documented site visits and layout reviews conducted alongside engineers to monitor civic infrastructure works. Illustrative zone placement pending verified GIS boundaries.',
      mr: 'नागरी पायाभूत कामांच्या प्रत्यक्ष पाहणी व आराखडा बैठका. अधिकृत GIS नकाशा येईपर्यंत हे प्रातिनिधिक स्थान दर्शवले आहे.',
      hi: 'नागरिक बुनियादी ढाँचे के स्थल निरीक्षण एवं समीक्षा बैठकें। सत्यापित GIS मानचित्र आने तक यह सांकेतिक स्थिति है।',
    },
    status: { en: 'Field visit documented', mr: 'पाहणी नोंद उपलब्ध', hi: 'स्थल निरीक्षण अभिलेखित' },
    photoId: '09',
    x: 28,
    y: 36,
    accent: 'saffron',
  },
  {
    id: 'transit-corridor',
    label: {
      en: 'Public Transportation',
      mr: 'सार्वजनिक वाहतूक',
      hi: 'सार्वजनिक परिवहन',
    },
    description: {
      en: 'Documented public bus service ceremony and facility inauguration serving daily commuters.',
      mr: 'दररोजच्या प्रवाशांसाठी सार्वजनिक बस सेवा पूजन व उद्घाटन नोंद.',
      hi: 'दैनिक यात्रियों हेतु सार्वजनिक बस सेवा पूजन एवं उद्घाटन अभिलेख।',
    },
    status: { en: 'Event documented', mr: 'कार्यक्रम नोंद उपलब्ध', hi: 'कार्यक्रम अभिलेखित' },
    photoId: '18',
    x: 52,
    y: 50,
    accent: 'gold',
  },
  {
    id: 'citizen-outreach',
    label: {
      en: 'Neighbourhood Jansampark',
      mr: 'वस्तीनिहाय जनसंपर्क',
      hi: 'क्षेत्रीय जनसंपर्क',
    },
    description: {
      en: 'Direct lane-level interactions with residents to hear civic concerns and follow up on day-to-day issues.',
      mr: 'नागरी समस्या ऐकण्यासाठी वस्ती व गृहसंकुलांमध्ये प्रत्यक्ष जनसंपर्क.',
      hi: 'नागरिक समस्याओं को सुनने हेतु मोहल्लों में सीधा जनसंपर्क।',
    },
    status: { en: 'Ongoing outreach', mr: 'नियमित जनसंपर्क', hi: 'निरंतर जनसंपर्क' },
    photoId: '42',
    x: 68,
    y: 32,
    accent: 'saffron',
  },
  {
    id: 'health-awareness',
    label: {
      en: 'Health & Awareness',
      mr: 'आरोग्य व जनजागृती',
      hi: 'स्वास्थ्य एवं जागरूकता',
    },
    description: {
      en: 'Mental well-being awareness ceremonies and community blood donation camp recognitions.',
      mr: 'मानसिक आरोग्य जनजागृती व रक्तदान शिबिर प्रोत्साहन उपक्रम.',
      hi: 'मानसिक स्वास्थ्य जागरूकता एवं रक्तदान शिविर प्रोत्साहन।',
    },
    status: { en: 'Community programme', mr: 'सामाजिक उपक्रम', hi: 'सामुदायिक कार्यक्रम' },
    photoId: '40',
    x: 42,
    y: 68,
    accent: 'emerald',
  },
  {
    id: 'youth-fitness',
    label: {
      en: 'Youth & Sports',
      mr: 'युवा व क्रीडा',
      hi: 'युवा एवं खेल',
    },
    description: {
      en: 'Participation in Namo Yuva Run and Umralla Unity Run promoting civic fitness and youth engagement.',
      mr: 'नमो युवा रन आणि उम्राळा युनिटी रनमधील सहभाग.',
      hi: 'नमो युवा रन एवं उमराला यूनिटी रन में सहभागिता।',
    },
    status: { en: 'Event documented', mr: 'कार्यक्रम नोंद उपलब्ध', hi: 'कार्यक्रम अभिलेखित' },
    photoId: '47',
    x: 74,
    y: 64,
    accent: 'gold',
  },
];

export interface ArchiveStory {
  slug: string;
  category: LocalizedText;
  label: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
  photoId: string;
  relatedIds: string[];
}

export const ARCHIVE_STORIES: ArchiveStory[] = [
  {
    slug: 'site-review-infrastructure',
    category: { en: 'Infrastructure', mr: 'पायाभूत सुविधा', hi: 'बुनियादी ढाँचा' },
    label: { en: 'Archive Record · 09', mr: 'संग्रह नोंद · ०९', hi: 'अभिलेख · ०९' },
    title: {
      en: 'Field inspection of ongoing infrastructure works with engineers',
      mr: 'अभियंत्यांसमवेत पायाभूत प्रकल्पांची प्रत्यक्ष पाहणी',
      hi: 'अभियंताओं के साथ बुनियादी ढाँचा कार्यों का स्थल निरीक्षण',
    },
    summary: {
      en: 'Photographic record documenting on-site coordination and layout drawing reviews with project engineers.',
      mr: 'प्रकल्प अभियंत्यांसह प्रत्यक्ष पाहणी व आराखडा चर्चेचे दस्तऐवजीकरण.',
      hi: 'परियोजना अभियंताओं के साथ स्थल समन्वय एवं मानचित्र समीक्षा का अभिलेख।',
    },
    body: {
      en: 'This archive entry records Shri Rajan Naik visiting an active infrastructure site alongside engineering personnel and reviewing project plans outdoors. Exact project sanction dates, budgets, and completion milestones are intentionally withheld until verified from official department releases.',
      mr: 'हे छायाचित्र श्री राजन नाईक यांनी अभियंत्यांसह प्रत्यक्ष बांधकाम स्थळाला दिलेल्या भेटीची नोंद ठेवते. अधिकृत शासकीय आकडेवारी उपलब्ध होईपर्यंत निधी, तारखा किंवा पूर्णत्वाचे आकडे येथे दिलेले नाहीत.',
      hi: 'यह अभिलेख श्री राजन नाईक द्वारा अभियंताओं के साथ किए गए स्थल निरीक्षण को दर्शाता है। आधिकारिक विभागीय आँकड़े सत्यापित होने तक बजट व पूर्णता तिथियाँ प्रकाशित नहीं की गई हैं।',
    },
    photoId: '09',
    relatedIds: ['13', '18', '05'],
  },
  {
    slug: 'public-transport-ceremony',
    category: { en: 'Transportation', mr: 'वाहतूक', hi: 'परिवहन' },
    label: { en: 'Archive Record · 18', mr: 'संग्रह नोंद · १८', hi: 'अभिलेख · १८' },
    title: {
      en: 'Traditional ceremony marking a public bus service event',
      mr: 'सार्वजनिक बस सेवा निमित्त पारंपरिक पूजन',
      hi: 'सार्वजनिक बस सेवा अवसर पर पारंपरिक पूजन',
    },
    summary: {
      en: 'Documented ceremony photographed during wet-weather conditions alongside transport staff and citizens.',
      mr: 'वाहतूक कर्मचारी व नागरिकांच्या उपस्थितीत पार पडलेला बस पूजन कार्यक्रम.',
      hi: 'परिवहन कर्मियों एवं नागरिकों की उपस्थिति में संपन्न बस पूजन समारोह।',
    },
    body: {
      en: 'Public transport remains a daily lifeline for Nalasopara commuters. This documentary record preserves the authentic wet-weather ceremony alongside an accompanying inauguration ribbon-cutting event in the archive.',
      mr: 'नालासोपाऱ्यातील प्रवाशांसाठी सार्वजनिक वाहतूक अत्यंत महत्त्वाची आहे. पावसाळी वातावरणातील या पूजन सोहळ्याची मूळ नोंद या संग्रहात जतन केली आहे.',
      hi: 'नालासोपारा के यात्रियों के लिए सार्वजनिक परिवहन एक महत्वपूर्ण आधार है। यह अभिलेख उस पारंपरिक समारोह की प्रामाणिक तस्वीर सुरक्षित रखता है।',
    },
    photoId: '18',
    relatedIds: ['05', '17', '16'],
  },
  {
    slug: 'namo-yuva-run-community',
    category: { en: 'Youth & Sports', mr: 'युवा व क्रीडा', hi: 'युवा एवं खेल' },
    label: { en: 'Archive Record · 47', mr: 'संग्रह नोंद · ४७', hi: 'अभिलेख · ४७' },
    title: {
      en: 'Community fitness spirit at Namo Yuva Run and Umralla Unity Run',
      mr: 'नमो युवा रन आणि उम्राळा युनिटी रनमधील युवा सहभाग',
      hi: 'नमो युवा रन एवं उमराला यूनिटी रन में युवा सहभागिता',
    },
    summary: {
      en: 'Highlights from local running initiatives bringing together young participants and volunteers.',
      mr: 'युवा धावपटू व स्वयंसेवकांना एकत्र आणणाऱ्या स्थानिक दौड उपक्रमांची नोंद.',
      hi: 'युवा धावकों और स्वयंसेवकों को जोड़ने वाले स्थानीय दौड़ कार्यक्रमों का अभिलेख।',
    },
    body: {
      en: 'Across community fitness programmes, Shri Rajan Naik joined runners, organisers, and youth volunteers in celebrating unity and active living. Additional event dates and organiser credits can be appended once verified.',
      mr: 'सामुदायिक आरोग्य व क्रीडा उपक्रमांमध्ये श्री राजन नाईक यांनी धावपटू व स्वयंसेवकांचा उत्साह वाढवला. अधिकृत तारीख व आयोजक तपशील पडताळणीनंतर जोडले जातील.',
      hi: 'सामुदायिक स्वास्थ्य एवं खेल आयोजनों में श्री राजन नाईक ने धावकों और स्वयंसेवकों का उत्साहवर्धन किया। सत्यापित तिथियाँ एवं आयोजक विवरण जोड़े जा सकते हैं।',
    },
    photoId: '47',
    relatedIds: ['51', '35', '40'],
  },
  {
    slug: 'formal-representation-office',
    category: { en: 'Administration', mr: 'प्रशासन', hi: 'प्रशासन' },
    label: { en: 'Archive Record · 50', mr: 'संग्रह नोंद · ५०', hi: 'अभिलेख · ५०' },
    title: {
      en: 'Formal written representation and departmental dialogue',
      mr: 'औपचारिक निवेदन सादरीकरण व प्रशासकीय संवाद',
      hi: 'औपचारिक ज्ञापन प्रस्तुति एवं विभागीय संवाद',
    },
    summary: {
      en: 'Documented meetings with administrative and police officials recorded in two archive angles.',
      mr: 'प्रशासकीय व पोलीस अधिकाऱ्यांशी झालेल्या औपचारिक भेटींची छायाचित्र नोंद.',
      hi: 'प्रशासनिक एवं पुलिस अधिकारियों के साथ औपचारिक बैठकों का अभिलेख।',
    },
    body: {
      en: 'This entry pairs photographs 50 and 54 depicting a formal written representation handover. In accordance with publication integrity standards, this archive does not infer approval status or unverified subject matter beyond what is visually documented.',
      mr: 'या नोंदीत छायाचित्र ५० आणि ५४ एकत्रित ठेवले आहेत. अचूकतेच्या नियमानुसार, पुष्टी झालेल्या कागदपत्रांशिवाय कोणतेही निष्कर्ष किंवा मंजुरीचे दावे येथे केलेले नाहीत.',
      hi: 'इस प्रविष्टि में छायाचित्र ५० और ५४ को साथ रखा गया है। सत्यापित दस्तावेज़ के बिना किसी भी अनुमोदन या अप्रमाणित विषय का दावा नहीं किया गया है।',
    },
    photoId: '50',
    relatedIds: ['54', '45', '29'],
  },
];
