import type { LocalizedText } from './photos';

export interface TimelineChapter {
  id: string;
  number: string;
  year: string;
  dateLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  photoId?: string;
  motif: 'school' | 'education' | 'degree' | 'business' | 'election' | 'org' | 'assembly' | 'infra' | 'health' | 'planning' | 'power' | 'housing';
  sourceLabel?: string;
  sourceUrl?: string;
  relatedProjectSlug?: string;
  isElection2014?: boolean;
  isElection2024?: boolean;
}

export const JOURNEY_CHAPTERS: TimelineChapter[] = [
  {
    id: 'chapter-01-1979',
    number: '01',
    year: '1979',
    dateLabel: { en: '1979', mr: '१९७९', hi: '1979' },
    title: {
      en: 'Educational Foundations',
      mr: 'शिक्षणाचा पाया',
      hi: 'शिक्षा की नींव',
    },
    description: {
      en: 'Completed secondary education at Bhaurav Vartak Vidyamandir, Nale, Vasai.',
      mr: 'भाऊराव वर्तक विद्यामंदिर, नाळे, वसई येथे माध्यमिक शिक्षण पूर्ण केले.',
      hi: 'भाऊराव वर्तक विद्यामंदिर, नाले, वसई से माध्यमिक शिक्षा पूर्ण की।',
    },
    motif: 'school',
    sourceLabel: 'Election Affidavit Records',
    sourceUrl: 'https://www.myneta.info/Maharashtra2014/candidate.php?candidate_id=940',
  },
  {
    id: 'chapter-02-1981',
    number: '02',
    year: '1981',
    dateLabel: { en: '1981', mr: '१९८१', hi: '1981' },
    title: {
      en: 'Higher Secondary Education',
      mr: 'उच्च माध्यमिक शिक्षण',
      hi: 'उच्च माध्यमिक शिक्षा',
    },
    description: {
      en: 'Completed higher secondary education in Vasai.',
      mr: 'वसई येथे उच्च माध्यमिक शिक्षण पूर्ण केले.',
      hi: 'वसई में उच्च माध्यमिक शिक्षा पूर्ण की।',
    },
    motif: 'education',
  },
  {
    id: 'chapter-03-1985',
    number: '03',
    year: '1985',
    dateLabel: { en: '1985', mr: '१९८५', hi: '1985' },
    title: {
      en: 'Graduation in Commerce',
      mr: 'वाणिज्य शाखेतील पदवी',
      hi: 'वाणिज्य में स्नातक',
    },
    description: {
      en: 'Completed a Bachelor of Commerce degree in Vasai. College abbreviation varies across historical affidavits and is intentionally kept unexpanded pending confirmation.',
      mr: 'वसई येथे वाणिज्य शाखेची पदवी पूर्ण केली. जुन्या प्रतिज्ञापत्रांतील महाविद्यालयाच्या संक्षिप्त नावांबाबत अधिकृत पुष्टी प्रलंबित आहे.',
      hi: 'वसई से वाणिज्य स्नातक की उपाधि प्राप्त की। ऐतिहासिक शपथपत्रों में महाविद्यालय नाम भिन्न होने के कारण पुष्टि प्रतीक्षित है।',
    },
    motif: 'degree',
    sourceLabel: '2024 Election Affidavit',
    sourceUrl: 'https://myneta.info/Maharashtra2024/candidate.php?candidate_id=1161',
  },
  {
    id: 'chapter-04-profession',
    number: '04',
    year: '—',
    dateLabel: {
      en: 'Professional Background',
      mr: 'व्यावसायिक पार्श्वभूमी',
      hi: 'व्यावसायिक पृष्ठभूमि',
    },
    title: {
      en: 'Professional Life',
      mr: 'व्यावसायिक वाटचाल',
      hi: 'व्यावसायिक जीवन',
    },
    description: {
      en: 'Documented career in construction, land development, and petrol pump operations in the Vasai–Virar region. No unverified starting year is assigned.',
      mr: 'वसई–विरार परिसरात बांधकाम, जमीन विकास आणि इंधन विक्री व्यवसायातील सहभाग.',
      hi: 'वसई–विरार क्षेत्र में निर्माण, भूमि विकास और पेट्रोल पंप व्यवसाय का अभिलेखित अनुभव।',
    },
    motif: 'business',
  },
  {
    id: 'chapter-05-2014',
    number: '05',
    year: '2014',
    dateLabel: { en: '2014', mr: '२०१४', hi: '2014' },
    title: {
      en: 'The First Documented Assembly Contest',
      mr: 'विधानसभा निवडणुकीतील उमेदवारी',
      hi: 'विधानसभा चुनाव में उम्मीदवारी',
    },
    description: {
      en: 'Contested the 132 — Nalasopara Assembly election as a Bharatiya Janata Party candidate. Secured 54,499 votes against Kshitij Hitendra Thakur (BVA, 1,13,566 votes); runner-up margin of 59,067 votes.',
      mr: 'भाजप उमेदवार म्हणून १३२ — नालासोपारा विधानसभा निवडणूक लढवली. ५४,४९९ मते मिळाली (क्षितिज हितेंद्र ठाकूर, बविआ: १,१३,५६६ मते; अंतर ५९,०६७).',
      hi: 'भाजपा प्रत्याशी के रूप में 132 — नालासोपारा विधानसभा चुनाव लड़ा। 54,499 मत प्राप्त हुए (क्षितिज हितेंद्र ठाकुर, बविआ: 1,13,566; अंतर 59,067)।',
    },
    motif: 'election',
    isElection2014: true,
    sourceLabel: '2014 Election Affidavit',
    sourceUrl: 'https://www.myneta.info/Maharashtra2014/candidate.php?candidate_id=940',
  },
  {
    id: 'chapter-06-2021',
    number: '06',
    year: '2021',
    dateLabel: { en: 'Documented 2021', mr: 'नोंद २०२१', hi: 'अभिलेख 2021' },
    title: {
      en: 'District Organisational Responsibilities',
      mr: 'जिल्हास्तरीय संघटनात्मक जबाबदारी',
      hi: 'जिला संगठन की जिम्मेदारी',
    },
    description: {
      en: 'By 2021, Rajan Naik was documented serving as BJP’s Vasai–Virar District President. Exact appointment date is not asserted.',
      mr: '२०२१ पर्यंत भाजप वसई–विरार जिल्हाध्यक्ष म्हणून कार्यरत असल्याची नोंद उपलब्ध आहे.',
      hi: '2021 तक भाजपा वसई–विरार जिलाध्यक्ष के रूप में कार्यरत होने का अभिलेख उपलब्ध है।',
    },
    photoId: '36',
    motif: 'org',
  },
  {
    id: 'chapter-07-july-2023',
    number: '07',
    year: '2023',
    dateLabel: { en: '19 July 2023', mr: '१९ जुलै २०२३', hi: '19 जुलाई 2023' },
    title: {
      en: 'District Leadership Transition',
      mr: 'जिल्हा नेतृत्वातील बदल',
      hi: 'जिला नेतृत्व में परिवर्तन',
    },
    description: {
      en: 'Mahendra Patil was appointed BJP Vasai–Virar District President, succeeding Rajan Naik. Naik continued active involvement in regional political and development matters.',
      mr: '१९ जुलै २०२३ रोजी महेंद्र पाटील यांची भाजप वसई–विरार जिल्हाध्यक्षपदी निवड झाली. त्यानंतरही राजन नाईक क्षेत्रीय विकास कामांमध्ये सक्रिय राहिले.',
      hi: '19 जुलाई 2023 को महेंद्र पाटिल भाजपा वसई–विरार जिलाध्यक्ष नियुक्त हुए। इसके बाद भी नाईक क्षेत्रीय विकास कार्यों में सक्रिय रहे।',
    },
    photoId: '08',
    motif: 'org',
    sourceLabel: 'Sakal (eSakal)',
    sourceUrl:
      'https://www.esakal.com/mumbai/todays-latest-marathi-news-mum23h35590-txt-palghar-today-20230719125728',
  },
  {
    id: 'chapter-08-2024-nom',
    number: '08',
    year: '2024',
    dateLabel: { en: '2024', mr: '२०२४', hi: '2024' },
    title: {
      en: 'Nalasopara Assembly Candidature',
      mr: 'नालासोपारा विधानसभा उमेदवारी',
      hi: 'नालासोपारा विधानसभा उम्मीदवारी',
    },
    description: {
      en: 'Served as BJP Nalasopara Assembly Constituency Chief and contested the 2024 Maharashtra Legislative Assembly election as the party nominee.',
      mr: 'भाजप नालासोपारा विधानसभा क्षेत्रप्रमुख म्हणून जबाबदारी सांभाळत २०२४ च्या विधानसभा निवडणुकीत अधिकृत उमेदवारी.',
      hi: 'भाजपा नालासोपारा विधानसभा क्षेत्र प्रमुख की जिम्मेदारी निभाते हुए 2024 विधानसभा चुनाव में नामांकन।',
    },
    photoId: '19',
    motif: 'org',
  },
  {
    id: 'chapter-09-nov-2024',
    number: '09',
    year: '2024',
    dateLabel: { en: '23 November 2024', mr: '२३ नोव्हेंबर २०२४', hi: '23 नवंबर 2024' },
    title: {
      en: 'Elected to the Maharashtra Legislative Assembly',
      mr: 'महाराष्ट्र विधानसभेवर निवड',
      hi: 'महाराष्ट्र विधानसभा के लिए निर्वाचित',
    },
    description: {
      en: 'Elected from 132 — Nalasopara with 1,65,113 votes and a winning margin of 36,875 votes (total votes recorded: 3,50,182; NOTA: 3,137).',
      mr: '१,६५,११३ मते मिळवून ३६,८७५ मतांच्या मताधिक्याने १३२ — नालासोपारा मतदारसंघातून विधानसभेवर निवड (एकूण मते: ३,५०,१८२; नोटा: ३,१३७).',
      hi: '1,65,113 मत प्राप्त कर 36,875 मतों के अंतर से 132 — नालासोपारा से महाराष्ट्र विधानसभा में निर्वाचित (कुल मत: 3,50,182; नोटा: 3,137)।',
    },
    photoId: '14',
    motif: 'election',
    isElection2024: true,
    sourceLabel: 'Official Form 20 Result PDF',
    sourceUrl:
      'https://cdn.s3waas.gov.in/s3a9a1d5317a33ae8cef33961c34144f84/uploads/2024/12/2024121975.pdf',
  },
  {
    id: 'chapter-10-dec-2024',
    number: '10',
    year: '2024',
    dateLabel: { en: 'December 2024', mr: 'डिसेंबर २०२४', hi: 'दिसंबर 2024' },
    title: {
      en: 'Raising Regional Connectivity Issues',
      mr: 'प्रादेशिक वाहतूक प्रश्नांची मांडणी',
      hi: 'क्षेत्रीय यातायात के मुद्दे',
    },
    description: {
      en: 'Placed a demand in the Maharashtra Legislative Assembly for four railway flyovers to improve east–west connectivity in Vasai–Virar.',
      mr: 'वसई–विरारमधील पूर्व-पश्चिम वाहतूक सुधारण्यासाठी चार रेल्वे उड्डाणपुलांची विधानसभेत मागणी केली.',
      hi: 'वसई–विरार में पूर्व-पश्चिम संपर्क सुधार हेतु विधानसभा में चार रेलवे ओवरब्रिज की माँग रखी।',
    },
    motif: 'assembly',
    relatedProjectSlug: 'virat-nagar-flyover',
    sourceLabel: 'Marathi Hindusthan Post',
    sourceUrl: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
  },
  {
    id: 'chapter-11-sep-2025',
    number: '11',
    year: '2025',
    dateLabel: { en: '23 September 2025', mr: '२३ सप्टेंबर २०२५', hi: '23 सितंबर 2025' },
    title: {
      en: 'Healthcare Infrastructure at Achhole',
      mr: 'आचोळे येथील आरोग्य सुविधा',
      hi: 'आचोले में स्वास्थ्य सुविधाएँ',
    },
    description: {
      en: 'Maharashtra Cabinet approved the land-transfer proposal for a proposed multispeciality hospital at Achhole. Current status: Land Transfer Approved.',
      mr: 'आचोळे येथे प्रस्तावित बहुविशेषोपचार रुग्णालयासाठी जमीन हस्तांतरण प्रस्तावास राज्य मंत्रिमंडळाने मंजुरी दिली.',
      hi: 'आचोले में प्रस्तावित मल्टीस्पेशलिटी अस्पताल हेतु भूमि हस्तांतरण प्रस्ताव को महाराष्ट्र कैबिनेट ने स्वीकृति दी।',
    },
    motif: 'health',
    relatedProjectSlug: 'achhole-multispeciality-hospital',
    sourceLabel: 'Times of India (23 Sep 2025 · link pending verification)',
  },
  {
    id: 'chapter-12-dec-2025',
    number: '12',
    year: '2025',
    dateLabel: { en: 'December 2025', mr: 'डिसेंबर २०२५', hi: 'दिसंबर 2025' },
    title: {
      en: 'Regional Infrastructure Review',
      mr: 'प्रादेशिक पायाभूत सुविधांचा आढावा',
      hi: 'क्षेत्रीय बुनियादी ढाँचे की समीक्षा',
    },
    description: {
      en: 'Participated in MMRDA infrastructure inspection covering key road concreting proposals and regional connectivity reviews.',
      mr: 'रस्ते काँक्रिटीकरण व प्रादेशिक दळणवळण प्रकल्पांच्या एमएमआरडीए पाहणीत सहभाग.',
      hi: 'प्रमुख सड़क व संपर्क परियोजनाओं के एमएमआरडीए निरीक्षण में सहभागिता।',
    },
    photoId: '09',
    motif: 'infra',
    relatedProjectSlug: 'pelhar-nalasopara-road',
    sourceLabel: 'Free Press Journal (15 Dec 2025 · link pending verification)',
  },
  {
    id: 'chapter-13-mar-2026',
    number: '13',
    year: '2026',
    dateLabel: { en: '18 March 2026', mr: '१८ मार्च २०२६', hi: '18 मार्च 2026' },
    title: {
      en: 'Planning for Vasai–Virar',
      mr: 'वसई–विरारचे शहर नियोजन',
      hi: 'वसई–विरार का शहरी नियोजन',
    },
    description: {
      en: 'Raised a calling-attention notice regarding the revised Vasai–Virar development plan. The government confirmed preliminary work was completed and a team was active.',
      mr: 'सुधारित विकास आराखड्याबाबत लक्षवेधी मांडली. प्राथमिक टप्पे पूर्ण झाले असून पथक कार्यरत असल्याचे शासनाने स्पष्ट केले.',
      hi: 'संशोधित विकास योजना पर ध्यानाकर्षण सूचना उठाई। सरकार ने पुष्टि की कि प्रारंभिक चरण पूर्ण हो चुके हैं।',
    },
    photoId: '13',
    motif: 'planning',
    relatedProjectSlug: 'vasai-virar-development-plan',
    sourceLabel: 'PTI / ThePrint (18 Mar 2026 · link pending verification)',
  },
  {
    id: 'chapter-14-aug-2026',
    number: '14',
    year: '2026',
    dateLabel: { en: 'August 2026', mr: 'ऑगस्ट २०२६', hi: 'अगस्त 2026' },
    title: {
      en: 'Roads and Electricity Infrastructure',
      mr: 'रस्ते आणि वीज पायाभूत सुविधा',
      hi: 'सड़क और बिजली अवसंरचना',
    },
    description: {
      en: 'Public intervention with Palghar MP Dr. Hemant Savara seeking urgent monsoon pothole repairs, alongside reported updates on Kaman and Chikhaldongri substations.',
      mr: 'खासदार डॉ. हेमंत सवरा यांच्यासमवेत पावसाळी खड्ड्यांच्या दुरुस्तीची मागणी तसेच कामण व चिखलडोंगरी वीज उपकेंद्रांबाबत माहिती.',
      hi: 'सांसद डॉ. हेमंत सवरा के साथ तत्काल मानसून सड़क मरम्मत की पहल तथा कमान व चिखलडोंगरी सबस्टेशन पर अद्यतन।',
    },
    photoId: '17',
    motif: 'power',
    relatedProjectSlug: 'kaman-ehv-substation',
    sourceLabel: 'Free Press Journal (Aug 2026 · link pending verification)',
  },
  {
    id: 'chapter-15-sep-2026',
    number: '15',
    year: '2026',
    dateLabel: { en: '15 September 2026', mr: '१५ सप्टेंबर २०२६', hi: '15 सितंबर 2026' },
    title: {
      en: 'Residential Redevelopment Concerns',
      mr: 'इमारतींच्या पुनर्विकासाचे प्रश्न',
      hi: 'भवन पुनर्विकास से जुड़े विषय',
    },
    description: {
      en: 'Submitted a representation to the Chief Minister regarding restrictions affecting more than 80 residential redevelopment projects.',
      mr: '८० हून अधिक निवासी पुनर्विकास प्रकल्पांवरील निर्बंधांबाबत मुख्यमंत्र्यांकडे निवेदन सादर केले.',
      hi: '80 से अधिक आवासीय पुनर्विकास परियोजनाओं को प्रभावित करने वाली पाबंदियों पर मुख्यमंत्री को ज्ञापन प्रस्तुत किया।',
    },
    photoId: '50',
    motif: 'housing',
    relatedProjectSlug: 'residential-redevelopment',
    sourceLabel: 'Loksatta (15 Sep 2026 · link pending verification)',
  },
];
