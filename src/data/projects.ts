import type { LocalizedText } from './photos';

export type ProjectStatusKey =
  | 'proposed'
  | 'under-review'
  | 'representation-submitted'
  | 'admin-approval-reported'
  | 'land-transfer-approved'
  | 'planning-underway'
  | 'reported-progress'
  | 'relocation-reported'
  | 'public-intervention';

export type ProjectCategoryKey =
  | 'healthcare'
  | 'transport'
  | 'roads'
  | 'economic'
  | 'planning'
  | 'electricity'
  | 'housing'
  | 'road-safety';

export type EvidenceType =
  | 'government-decision'
  | 'legislative-intervention'
  | 'media-report'
  | 'public-statement'
  | 'proposal';

export interface ProjectMilestone {
  date: string;
  title: LocalizedText;
  description: LocalizedText;
  evidenceType: EvidenceType;
  sourceUrl: string | null;
}

export interface ProjectSource {
  title: LocalizedText;
  publisher: string;
  url: string | null;
  publicationDate: string;
}

export interface DevelopmentProject {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  category: ProjectCategoryKey;
  locality: LocalizedText;
  status: ProjectStatusKey;
  evidenceType: EvidenceType;
  trackType: 'physical' | 'planning-advocacy';
  mapX: number; // Illustrative schematic position (0-100)
  mapY: number;
  locationAccuracy: 'approximate';
  proposedDate: string | null;
  lastVerifiedDate: string;
  budget: null;
  completionPercentage: null;
  responsibleAgency: LocalizedText | null;
  representativeRole: LocalizedText;
  imageIds: string[];
  milestones: ProjectMilestone[];
  sources: ProjectSource[];
  featured: boolean;
}

export const STATUS_META: Record<
  ProjectStatusKey,
  { label: LocalizedText; toneClass: string }
> = {
  proposed: {
    label: { en: 'Proposed', mr: 'प्रस्तावित', hi: 'प्रस्तावित' },
    toneClass: 'border-[#9DA9B8]/45 text-[#4B5A6B] bg-[#9DA9B8]/10',
  },
  'under-review': {
    label: { en: 'Under Review', mr: 'विचाराधीन', hi: 'विचाराधीन' },
    toneClass: 'border-[#C9A568]/60 text-[#7A5C28] bg-[#C9A568]/10',
  },
  'representation-submitted': {
    label: {
      en: 'Representation Submitted',
      mr: 'निवेदन सादर',
      hi: 'ज्ञापन प्रस्तुत',
    },
    toneClass: 'border-[#C9A568]/60 text-[#7A5C28] bg-[#C9A568]/10',
  },
  'admin-approval-reported': {
    label: {
      en: 'Administrative Approval Reported',
      mr: 'प्रशासकीय मंजुरी मिळाल्याचे वृत्त',
      hi: 'प्रशासनिक स्वीकृति की सूचना',
    },
    toneClass: 'border-[#1E4B7A]/45 text-[#1E4B7A] bg-[#1E4B7A]/10',
  },
  'land-transfer-approved': {
    label: {
      en: 'Land Transfer Approved',
      mr: 'जमीन हस्तांतरणास मंजुरी',
      hi: 'भूमि हस्तांतरण को स्वीकृति',
    },
    toneClass: 'border-[#174936]/45 text-[#174936] bg-[#174936]/10',
  },
  'planning-underway': {
    label: {
      en: 'Planning Work Confirmed',
      mr: 'नियोजन सुरू',
      hi: 'नियोजन जारी',
    },
    toneClass: 'border-[#1E4B7A]/45 text-[#1E4B7A] bg-[#1E4B7A]/10',
  },
  'reported-progress': {
    label: {
      en: 'Advanced Stage Reported',
      mr: 'अंतिम टप्प्यात असल्याची नोंद',
      hi: 'अंतिम चरण की सूचना',
    },
    toneClass: 'border-[#B94F12]/45 text-[#B94F12] bg-[#E87924]/10',
  },
  'relocation-reported': {
    label: {
      en: 'Relocation Reported',
      mr: 'स्थलांतराचे वृत्त',
      hi: 'स्थानांतरण की सूचना',
    },
    toneClass: 'border-[#9DA9B8]/45 text-[#4B5A6B] bg-[#9DA9B8]/10',
  },
  'public-intervention': {
    label: {
      en: 'Public Intervention',
      mr: 'सार्वजनिक स्तरावर पाठपुरावा',
      hi: 'सार्वजनिक स्तर पर पहल',
    },
    toneClass: 'border-[#B94F12]/45 text-[#B94F12] bg-[#E87924]/10',
  },
};

export const CATEGORY_LABELS: Record<'all' | ProjectCategoryKey, LocalizedText> = {
  all: { en: 'All Projects', mr: 'सर्व प्रकल्प', hi: 'सभी परियोजनाएँ' },
  healthcare: { en: 'Healthcare', mr: 'आरोग्य', hi: 'स्वास्थ्य' },
  transport: { en: 'Transport & Flyovers', mr: 'वाहतूक व उड्डाणपूल', hi: 'परिवहन एवं फ्लाईओवर' },
  roads: { en: 'Road Infrastructure', mr: 'रस्ते पायाभूत सुविधा', hi: 'सड़क अवसंरचना' },
  economic: { en: 'Economic Development', mr: 'रोजगार व व्यवसाय', hi: 'आर्थिक विकास' },
  planning: { en: 'Urban Planning', mr: 'शहर नियोजन', hi: 'शहरी नियोजन' },
  electricity: { en: 'Electricity', mr: 'वीजपुरवठा', hi: 'बिजली' },
  housing: { en: 'Housing & Redevelopment', mr: 'पुनर्विकास', hi: 'आवास एवं पुनर्विकास' },
  'road-safety': { en: 'Road Safety', mr: 'रस्ता सुरक्षा', hi: 'सड़क सुरक्षा' },
};

export const DEVELOPMENT_PROJECTS: DevelopmentProject[] = [
  {
    id: 'achhole-multispeciality-hospital',
    slug: 'achhole-multispeciality-hospital',
    title: {
      en: 'Proposed Achhole Multispeciality Hospital',
      mr: 'आचोळे प्रस्तावित बहुविशेषोपचार रुग्णालय',
      hi: 'आचोले प्रस्तावित मल्टीस्पेशलिटी अस्पताल',
    },
    description: {
      en: 'Rajan Naik requested that government land be made available to the municipal corporation for establishing a multispeciality hospital at Achhole. On 23 September 2025, the Maharashtra Cabinet approved the land-transfer proposal. Hospital construction status is not listed as operational or completed.',
      mr: 'आचोळे येथे बहुविशेषोपचार रुग्णालय उभारण्यासाठी शासकीय जमीन महापालिकेस देण्याची मागणी करण्यात आली होती. २३ सप्टेंबर २०२५ रोजी राज्य मंत्रिमंडळाने जमीन हस्तांतरणास मंजुरी दिली.',
      hi: 'आचोले में मल्टीस्पेशलिटी अस्पताल स्थापित करने हेतु सरकारी भूमि नगर निगम को उपलब्ध कराने का अनुरोध किया गया। 23 सितंबर 2025 को महाराष्ट्र कैबिनेट ने भूमि हस्तांतरण को स्वीकृति दी।',
    },
    category: 'healthcare',
    locality: { en: 'Achhole, Vasai–Virar', mr: 'आचोळे, वसई–विरार', hi: 'आचोले, वसई–विरार' },
    status: 'land-transfer-approved',
    evidenceType: 'government-decision',
    trackType: 'physical',
    mapX: 46,
    mapY: 44,
    locationAccuracy: 'approximate',
    proposedDate: '2025-09-23',
    lastVerifiedDate: '23 September 2025',
    budget: null,
    completionPercentage: null,
    responsibleAgency: {
      en: 'Government of Maharashtra & VVCMC',
      mr: 'महाराष्ट्र शासन व ववमंपा',
      hi: 'महाराष्ट्र सरकार एवं ववमंपा',
    },
    representativeRole: {
      en: 'Requested transfer of government land to the municipal corporation for a proposed multispeciality hospital.',
      mr: 'रुग्णालयासाठी शासकीय जमीन महापालिकेस हस्तांतरित करण्याची मागणी व पाठपुरावा.',
      hi: 'प्रस्तावित अस्पताल हेतु सरकारी भूमि हस्तांतरण का अनुरोध एवं समन्वय।',
    },
    imageIds: ['40', '34'],
    milestones: [
      {
        date: '23 September 2025',
        title: {
          en: 'Maharashtra Cabinet approves land transfer',
          mr: 'मंत्रिमंडळाकडून जमीन हस्तांतरणास मंजुरी',
          hi: 'कैबिनेट द्वारा भूमि हस्तांतरण की स्वीकृति',
        },
        description: {
          en: 'Cabinet nod reported for transfer of Vasai land to VVCMC for a proposed hospital at Achhole.',
          mr: 'ववमंपास जमीन हस्तांतरणास मंत्रिमंडळ मान्यता मिळाल्याचे वृत्त.',
          hi: 'अस्पताल हेतु भूमि हस्तांतरण को कैबिनेट की मंजूरी की सूचना।',
        },
        evidenceType: 'government-decision',
        sourceUrl: null,
      },
    ],
    sources: [
      {
        title: {
          en: 'Cabinet nod for transfer of Vasai land to VVCMC for hospital',
          mr: 'रुग्णालयासाठी जमीन हस्तांतरणास मंत्रिमंडळ मंजुरी',
          hi: 'अस्पताल हेतु भूमि हस्तांतरण को कैबिनेट मंजूरी',
        },
        publisher: 'Times of India',
        url: null,
        publicationDate: '23 September 2025',
      },
    ],
    featured: true,
  },
  {
    id: 'virat-nagar-flyover',
    slug: 'virat-nagar-flyover',
    title: {
      en: 'Virat Nagar Railway Flyover',
      mr: 'विराट नगर रेल्वे उड्डाणपूल',
      hi: 'विराट नगर रेलवे ओवरब्रिज',
    },
    description: {
      en: 'Proposed railway flyover raised in the Assembly in December 2024 as part of a wider demand for four flyovers improving east–west connectivity. Administrative approval was subsequently reported in December 2025.',
      mr: 'पूर्व-पश्चिम वाहतुकीसाठी डिसेंबर २०२४ मध्ये विधानसभेत मागणी करण्यात आली होती. डिसेंबर २०२५ मध्ये प्रशासकीय मंजुरीचे वृत्त प्रसिद्ध झाले.',
      hi: 'दिसंबर 2024 में विधानसभा में रखी गई चार फ्लाईओवर माँग का हिस्सा। दिसंबर 2025 में प्रशासनिक स्वीकृति की सूचना मिली।',
    },
    category: 'transport',
    locality: { en: 'Virat Nagar, Virar', mr: 'विराट नगर, विरार', hi: 'विराट नगर, विरार' },
    status: 'admin-approval-reported',
    evidenceType: 'media-report',
    trackType: 'physical',
    mapX: 54,
    mapY: 22,
    locationAccuracy: 'approximate',
    proposedDate: '2024-12',
    lastVerifiedDate: 'December 2025',
    budget: null,
    completionPercentage: null,
    responsibleAgency: { en: 'MMRDA / Municipal & Railway Coordination', mr: 'एमएमआरडीए / महापालिका व रेल्वे समन्वय', hi: 'एमएमआरडीए / पालिका व रेलवे समन्वय' },
    representativeRole: {
      en: 'Raised in the Assembly as part of four-flyover east–west connectivity demand.',
      mr: 'विधानसभेत चार उड्डाणपुलांच्या मागणीद्वारे प्रश्न मांडला.',
      hi: 'विधानसभा में चार फ्लाईओवर की माँग के अंतर्गत मुद्दा उठाया।',
    },
    imageIds: ['09', '13'],
    milestones: [
      {
        date: 'December 2024',
        title: { en: 'Raised in Legislative Assembly', mr: 'विधानसभेत मागणी मांडली', hi: 'विधानसभा में माँग रखी' },
        description: { en: 'Included in four proposed railway flyovers for Vasai–Virar.', mr: 'वसई–विरारच्या चार प्रस्तावित उड्डाणपुलांत समावेश.', hi: 'वसई–विरार के चार प्रस्तावित ओवरब्रिज में शामिल।' },
        evidenceType: 'legislative-intervention',
        sourceUrl: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
      },
      {
        date: 'December 2025',
        title: { en: 'Administrative approval reported', mr: 'प्रशासकीय मंजुरीचे वृत्त', hi: 'प्रशासनिक स्वीकृति की सूचना' },
        description: { en: 'Subsequent news report noted administrative approval progress.', mr: 'प्रशासकीय मंजुरीबाबत वृत्त प्रसिद्ध झाले.', hi: 'प्रशासनिक स्वीकृति की रिपोर्ट प्रकाशित।' },
        evidenceType: 'media-report',
        sourceUrl: null,
      },
    ],
    sources: [
      {
        title: { en: 'Demand for four railway flyovers', mr: 'चार रेल्वे उड्डाणपुलांची मागणी', hi: 'चार रेलवे फ्लाईओवर की माँग' },
        publisher: 'Marathi Hindusthan Post',
        url: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
        publicationDate: 'December 2024',
      },
    ],
    featured: true,
  },
  {
    id: 'oswal-nagari-flyover',
    slug: 'oswal-nagari-flyover',
    title: {
      en: 'Oswal Nagari Railway Flyover',
      mr: 'ओसवाल नगरी रेल्वे उड्डाणपूल',
      hi: 'ओसवाल नगरी रेलवे ओवरब्रिज',
    },
    description: {
      en: 'Proposed east–west railway crossing flyover in Nalasopara raised in December 2024. Administrative approval was reported in December 2025.',
      mr: 'नालासोपाऱ्यातील पूर्व-पश्चिम वाहतुकीसाठी प्रस्तावित उड्डाणपूल. डिसेंबर २०२५ मध्ये प्रशासकीय मंजुरीचे वृत्त.',
      hi: 'नालासोपारा में पूर्व-पश्चिम संपर्क हेतु प्रस्तावित फ्लाईओवर। दिसंबर 2025 में प्रशासनिक स्वीकृति की सूचना।',
    },
    category: 'transport',
    locality: { en: 'Oswal Nagari, Nalasopara', mr: 'ओसवाल नगरी, नालासोपारा', hi: 'ओसवाल नगरी, नालासोपारा' },
    status: 'admin-approval-reported',
    evidenceType: 'media-report',
    trackType: 'physical',
    mapX: 44,
    mapY: 49,
    locationAccuracy: 'approximate',
    proposedDate: '2024-12',
    lastVerifiedDate: 'December 2025',
    budget: null,
    completionPercentage: null,
    responsibleAgency: null,
    representativeRole: {
      en: 'Included in December 2024 Assembly demand for railway crossing flyovers.',
      mr: 'डिसेंबर २०२४ च्या विधानसभेतील चार उड्डाणपूल मागणीत समाविष्ट.',
      hi: 'दिसंबर 2024 की विधानसभा माँग में सम्मिलित।',
    },
    imageIds: ['09'],
    milestones: [
      {
        date: 'December 2025',
        title: { en: 'Administrative approval reported', mr: 'प्रशासकीय मंजुरीचे वृत्त', hi: 'प्रशासनिक स्वीकृति की सूचना' },
        description: { en: 'Latest supplied update reporting administrative approval status.', mr: 'प्रशासकीय मंजुरीचे उपलब्ध अद्यतन.', hi: 'प्रशासनिक स्वीकृति पर नवीनतम सूचना।' },
        evidenceType: 'media-report',
        sourceUrl: null,
      },
    ],
    sources: [
      {
        title: { en: 'MMRDA Inspection Report', mr: 'एमएमआरडीए पाहणी वृत्त', hi: 'एमएमआरडीए निरीक्षण रिपोर्ट' },
        publisher: 'Free Press Journal',
        url: null,
        publicationDate: '15 December 2025',
      },
    ],
    featured: true,
  },
  {
    id: 'alkapuri-flyover',
    slug: 'alkapuri-flyover',
    title: { en: 'Alkapuri Railway Flyover', mr: 'अलकापुरी रेल्वे उड्डाणपूल', hi: 'अलकापुरी रेलवे ओवरब्रिज' },
    description: {
      en: 'Part of the December 2024 Assembly demand for four railway flyovers in Vasai–Virar. Currently listed as proposed.',
      mr: 'डिसेंबर २०२४ मधील चार उड्डाणपूल मागणीचा भाग. सध्या प्रस्तावित स्थितीत.',
      hi: 'दिसंबर 2024 की चार फ्लाईओवर माँग में शामिल। वर्तमान में प्रस्तावित।',
    },
    category: 'transport',
    locality: { en: 'Alkapuri, Nalasopara', mr: 'अलकापुरी, नालासोपारा', hi: 'अलकापुरी, नालासोपारा' },
    status: 'proposed',
    evidenceType: 'legislative-intervention',
    trackType: 'physical',
    mapX: 39,
    mapY: 57,
    locationAccuracy: 'approximate',
    proposedDate: '2024-12',
    lastVerifiedDate: 'December 2024',
    budget: null,
    completionPercentage: null,
    responsibleAgency: null,
    representativeRole: {
      en: 'Proposed during December 2024 Assembly intervention.',
      mr: 'डिसेंबर २०२४ मध्ये विधानसभेत प्रस्तावित.',
      hi: 'दिसंबर 2024 में विधानसभा में प्रस्तावित।',
    },
    imageIds: ['13'],
    milestones: [
      {
        date: 'December 2024',
        title: { en: 'Proposed in Assembly', mr: 'विधानसभेत प्रस्ताव सादर', hi: 'विधानसभा में प्रस्ताव' },
        description: { en: 'Raised among four railway flyovers to ease east–west traffic.', mr: 'पूर्व-पश्चिम वाहतूक कोंडीसाठी प्रस्तावित.', hi: 'यातायात सुगमता हेतु प्रस्तावित।' },
        evidenceType: 'legislative-intervention',
        sourceUrl: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
      },
    ],
    sources: [
      {
        title: { en: 'Demand for four railway flyovers', mr: 'चार रेल्वे उड्डाणपुलांची मागणी', hi: 'चार रेलवे फ्लाईओवर की माँग' },
        publisher: 'Marathi Hindusthan Post',
        url: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
        publicationDate: 'December 2024',
      },
    ],
    featured: false,
  },
  {
    id: 'umelman-flyover',
    slug: 'umelman-flyover',
    title: { en: 'Umelman Railway Flyover', mr: 'उमेळमान रेल्वे उड्डाणपूल', hi: 'उमेलमान रेलवे ओवरब्रिज' },
    description: {
      en: 'Proposed railway flyover raised in December 2024 to strengthen connectivity across Vasai. Remains in proposed status.',
      mr: 'वसईतील दळणवळण सुधारण्यासाठी डिसेंबर २०२४ मध्ये प्रस्तावित उड्डाणपूल.',
      hi: 'वसई संपर्क सुधार हेतु दिसंबर 2024 में प्रस्तावित रेलवे ओवरब्रिज।',
    },
    category: 'transport',
    locality: { en: 'Umelman, Vasai', mr: 'उमेळमान, वसई', hi: 'उमेलमान, वसई' },
    status: 'proposed',
    evidenceType: 'legislative-intervention',
    trackType: 'physical',
    mapX: 35,
    mapY: 72,
    locationAccuracy: 'approximate',
    proposedDate: '2024-12',
    lastVerifiedDate: 'December 2024',
    budget: null,
    completionPercentage: null,
    responsibleAgency: null,
    representativeRole: {
      en: 'Raised in December 2024 Assembly connectivity demand.',
      mr: 'डिसेंबर २०२४ मध्ये विधानसभेत मागणी नोंदवली.',
      hi: 'दिसंबर 2024 की विधानसभा माँग में शामिल।',
    },
    imageIds: ['13'],
    milestones: [
      {
        date: 'December 2024',
        title: { en: 'Proposed in Assembly', mr: 'विधानसभेत प्रस्ताव', hi: 'विधानसभा में प्रस्ताव' },
        description: { en: 'Included in four-flyover demand.', mr: 'चार उड्डाणपूल मागणीत समाविष्ट.', hi: 'चार फ्लाईओवर माँग में शामिल।' },
        evidenceType: 'legislative-intervention',
        sourceUrl: 'https://www.marathi.hindusthanpost.com/politics/rajan-naik-news/',
      },
    ],
    sources: [],
    featured: false,
  },
  {
    id: 'pelhar-nalasopara-road',
    slug: 'pelhar-nalasopara-road',
    title: {
      en: 'Pelhar–Nalasopara Road Improvement',
      mr: 'पेल्हार–नालासोपारा रस्ता सुधारणा',
      hi: 'पेल्हार–नालासोपारा सड़क सुधार',
    },
    description: {
      en: 'Reported road concreting proposal and infrastructure inspection involving MMRDA and municipal officials in December 2025.',
      mr: 'डिसेंबर २०२५ मध्ये एमएमआरडीए व महापालिका अधिकाऱ्यांच्या पाहणीत समाविष्ट रस्ते काँक्रिटीकरण प्रस्ताव.',
      hi: 'दिसंबर 2025 में एमएमआरडीए और पालिका अधिकारियों के निरीक्षण में शामिल सड़क कंक्रीटीकरण प्रस्ताव।',
    },
    category: 'roads',
    locality: { en: 'Pelhar–Nalasopara', mr: 'पेल्हार–नालासोपारा', hi: 'पेल्हार–नालासोपारा' },
    status: 'admin-approval-reported',
    evidenceType: 'media-report',
    trackType: 'physical',
    mapX: 66,
    mapY: 51,
    locationAccuracy: 'approximate',
    proposedDate: '2025-12',
    lastVerifiedDate: '15 December 2025',
    budget: null,
    completionPercentage: null,
    responsibleAgency: { en: 'MMRDA & VVCMC', mr: 'एमएमआरडीए व ववमंपा', hi: 'एमएमआरडीए व ववमंपा' },
    representativeRole: {
      en: 'Participated in joint infrastructure review and inspection.',
      mr: 'संयुक्त पायाभूत सुविधा पाहणीत सहभाग.',
      hi: 'संयुक्त अवसंरचना समीक्षा एवं निरीक्षण में सहभागिता।',
    },
    imageIds: ['09', '05'],
    milestones: [
      {
        date: '15 December 2025',
        title: { en: 'MMRDA inspection & approval reported', mr: 'एमएमआरडीए पाहणी व मंजुरीचे वृत्त', hi: 'एमएमआरडीए निरीक्षण की सूचना' },
        description: { en: 'Reported road concreting proposal reviewed during inspection.', mr: 'पाहणीदरम्यान रस्ते काँक्रिटीकरण प्रस्तावाचा आढावा.', hi: 'निरीक्षण में सड़क कंक्रीटीकरण प्रस्ताव की समीक्षा।' },
        evidenceType: 'media-report',
        sourceUrl: null,
      },
    ],
    sources: [
      {
        title: { en: 'MMRDA Inspection Clears Key Projects', mr: 'एमएमआरडीए पाहणी वृत्त', hi: 'एमएमआरडीए निरीक्षण रिपोर्ट' },
        publisher: 'Free Press Journal',
        url: null,
        publicationDate: '15 December 2025',
      },
    ],
    featured: true,
  },
  {
    id: 'virar-phata-road',
    slug: 'virar-phata-road',
    title: { en: 'Virar Phata–Virar City Road', mr: 'विरार फाटा–विरार शहर रस्ता', hi: 'विरार फाटा–विरार शहर मार्ग' },
    description: {
      en: 'Documented as part of December 2025 MMRDA inspection and reported approval updates for regional road connectivity.',
      mr: 'डिसेंबर २०२५ मधील एमएमआरडीए पाहणीत समाविष्ट रस्ते सुधारणा प्रस्ताव.',
      hi: 'दिसंबर 2025 के एमएमआरडीए निरीक्षण में शामिल क्षेत्रीय सड़क सुधार प्रस्ताव।',
    },
    category: 'roads',
    locality: { en: 'Virar', mr: 'विरार', hi: 'विरार' },
    status: 'admin-approval-reported',
    evidenceType: 'media-report',
    trackType: 'physical',
    mapX: 70,
    mapY: 28,
    locationAccuracy: 'approximate',
    proposedDate: '2025-12',
    lastVerifiedDate: '15 December 2025',
    budget: null,
    completionPercentage: null,
    responsibleAgency: { en: 'MMRDA & VVCMC', mr: 'एमएमआरडीए व ववमंपा', hi: 'एमएमआरडीए व ववमंपा' },
    representativeRole: { en: 'Coordinated regional inspection follow-up.', mr: 'पाहणी पाठपुराव्यात सहभाग.', hi: 'क्षेत्रीय निरीक्षण समन्वय।' },
    imageIds: ['18'],
    milestones: [],
    sources: [],
    featured: false,
  },
  {
    id: 'achhole-diwanman-commercial-development',
    slug: 'achhole-diwanman-commercial-development',
    title: {
      en: 'Proposed Commercial & Employment Hub',
      mr: 'प्रस्तावित व्यावसायिक व रोजगार केंद्र',
      hi: 'प्रस्तावित वाणिज्यिक एवं रोजगार केंद्र',
    },
    description: {
      en: 'Advocacy proposal covering approximately 1,500 acres across Achhole and Diwanman inspired by BKC to support local employment. Clearly labelled as a concept proposal, not a sanctioned or completed district.',
      mr: 'स्थानिक रोजगार निर्मितीसाठी आचोळे व दिवाणमान परिसरात सुमारे १,५०० एकरवर बीकेसीच्या धर्तीवर व्यावसायिक विकासाचा प्रस्ताव. हा केवळ संकल्पनात्मक प्रस्ताव आहे.',
      hi: 'स्थानीय रोजगार हेतु आचोले व दिवानमान में लगभग 1,500 एकड़ पर बीकेसी की तर्ज पर वाणिज्यिक विकास का प्रस्ताव। यह स्वीकृत परियोजना नहीं है।',
    },
    category: 'economic',
    locality: { en: 'Achhole & Diwanman', mr: 'आचोळे व दिवाणमान', hi: 'आचोले व दिवानमान' },
    status: 'proposed',
    evidenceType: 'proposal',
    trackType: 'planning-advocacy',
    mapX: 50,
    mapY: 60,
    locationAccuracy: 'approximate',
    proposedDate: '2025-12',
    lastVerifiedDate: 'December 2025',
    budget: null,
    completionPercentage: null,
    responsibleAgency: null,
    representativeRole: {
      en: 'Advocated commercial planning for local employment growth.',
      mr: 'स्थानिक रोजगारासाठी व्यावसायिक नियोजनाची संकल्पना मांडली.',
      hi: 'स्थानीय रोजगार वृद्धि हेतु वाणिज्यिक नियोजन की पहल।',
    },
    imageIds: ['12'],
    milestones: [],
    sources: [],
    featured: false,
  },
  {
    id: 'vasai-virar-development-plan',
    slug: 'vasai-virar-development-plan',
    title: {
      en: 'Revised Vasai–Virar Development Plan',
      mr: 'वसई–विरार सुधारित विकास आराखडा',
      hi: 'संशोधित वसई–विरार विकास योजना',
    },
    description: {
      en: 'Following a calling-attention notice on 18 March 2026, the government confirmed preliminary stages of the revised development plan were completed and a designated team was active. The planning process predated the notice.',
      mr: '१८ मार्च २०२६ च्या लक्षवेधी सूचनेनंतर प्राथमिक टप्पे पूर्ण झाले असून स्वतंत्र पथक आराखड्यावर कार्यरत असल्याचे शासनाने स्पष्ट केले.',
      hi: '18 मार्च 2026 की ध्यानाकर्षण सूचना के बाद सरकार ने पुष्टि की कि प्रारंभिक चरण पूरे हो गए हैं और एक टीम कार्यरत है।',
    },
    category: 'planning',
    locality: { en: 'Vasai–Virar Region', mr: 'वसई–विरार परिसर', hi: 'वसई–विरार क्षेत्र' },
    status: 'planning-underway',
    evidenceType: 'legislative-intervention',
    trackType: 'planning-advocacy',
    mapX: 58,
    mapY: 38,
    locationAccuracy: 'approximate',
    proposedDate: '2026-03-18',
    lastVerifiedDate: '18 March 2026',
    budget: null,
    completionPercentage: null,
    responsibleAgency: { en: 'Urban Development Dept., Govt. of Maharashtra', mr: 'नगर विकास विभाग, महाराष्ट्र शासन', hi: 'नगर विकास विभाग, महाराष्ट्र सरकार' },
    representativeRole: {
      en: 'Raised calling-attention notice seeking clarity on planning timeline and team.',
      mr: 'आराखडा कालावधी व पथकाबाबत लक्षवेधी सूचना मांडली.',
      hi: 'नियोजन समयसीमा और टीम पर ध्यानाकर्षण सूचना उठाई।',
    },
    imageIds: ['13', '10'],
    milestones: [
      {
        date: '18 March 2026',
        title: { en: 'Calling-attention notice answered', mr: 'लक्षवेधी सूचनेवर शासनाचे उत्तर', hi: 'ध्यानाकर्षण सूचना पर उत्तर' },
        description: { en: 'Government confirmed preliminary planning work completed and active team in place.', mr: 'प्राथमिक काम पूर्ण होऊन पथक कार्यरत असल्याचे स्पष्ट.', hi: 'प्रारंभिक कार्य पूर्ण होने की पुष्टि।' },
        evidenceType: 'legislative-intervention',
        sourceUrl: null,
      },
    ],
    sources: [
      {
        title: { en: 'Work on for preparing revised development plan', mr: 'सुधारित विकास आराखड्याचे काम सुरू', hi: 'संशोधित विकास योजना पर कार्य जारी' },
        publisher: 'PTI / ThePrint',
        url: null,
        publicationDate: '18 March 2026',
      },
    ],
    featured: false,
  },
  {
    id: 'kaman-ehv-substation',
    slug: 'kaman-ehv-substation',
    title: {
      en: 'Kaman EHV Electricity Substation',
      mr: 'कामण उच्चदाब वीज उपकेंद्र',
      hi: 'कमान उच्च-वोल्टेज बिजली सबस्टेशन',
    },
    description: {
      en: 'During a public meeting in August 2026, Rajan Naik stated that substation work had reached its final phase. Listed as reported progress; not marked operational pending official confirmation.',
      mr: 'ऑगस्ट २०२६ मधील बैठकीत काम अंतिम टप्प्यात असल्याची माहिती देण्यात आली. अधिकृत पुष्टीशिवाय कार्यान्वित म्हणून नोंदवलेले नाही.',
      hi: 'अगस्त 2026 की सार्वजनिक बैठक में कार्य अंतिम चरण में होने की जानकारी दी गई। आधिकारिक पुष्टि तक संचालित नहीं दर्शाया गया है।',
    },
    category: 'electricity',
    locality: { en: 'Kaman', mr: 'कामण', hi: 'कमान' },
    status: 'reported-progress',
    evidenceType: 'public-statement',
    trackType: 'physical',
    mapX: 78,
    mapY: 66,
    locationAccuracy: 'approximate',
    proposedDate: '2026-08',
    lastVerifiedDate: 'August 2026',
    budget: null,
    completionPercentage: null,
    responsibleAgency: null,
    representativeRole: { en: 'Shared public progress update during August 2026 meeting.', mr: 'ऑगस्ट २०२६ च्या बैठकीत प्रगतीचा आढावा मांडला.', hi: 'अगस्त 2026 की बैठक में प्रगति साझा की।' },
    imageIds: ['09'],
    milestones: [],
    sources: [],
    featured: false,
  },
  {
    id: 'chikhaldongri-substation',
    slug: 'chikhaldongri-substation',
    title: {
      en: 'Chikhaldongri Electricity Substation',
      mr: 'चिखलडोंगरी वीज उपकेंद्र',
      hi: 'चिखलडोंगरी बिजली सबस्टेशन',
    },
    description: {
      en: 'A change in the proposed substation location was reported in August 2026 due to alignment requirements of the Coastal Road project.',
      mr: 'कोस्टल रोड प्रकल्पामुळे प्रस्तावित वीज उपकेंद्राच्या जागेत बदल झाल्याचे ऑगस्ट २०२६ मध्ये नोंदवले गेले.',
      hi: 'कोस्टल रोड परियोजना के कारण अगस्त 2026 में प्रस्तावित सबस्टेशन के स्थान परिवर्तन की सूचना मिली।',
    },
    category: 'electricity',
    locality: { en: 'Chikhaldongri', mr: 'चिखलडोंगरी', hi: 'चिखलडोंगरी' },
    status: 'relocation-reported',
    evidenceType: 'media-report',
    trackType: 'physical',
    mapX: 25,
    mapY: 31,
    locationAccuracy: 'approximate',
    proposedDate: '2026-08',
    lastVerifiedDate: 'August 2026',
    budget: null,
    completionPercentage: null,
    responsibleAgency: null,
    representativeRole: { en: 'Tracked and communicated relocation context during public meeting.', mr: 'जागा बदलाच्या संदर्भाची माहिती सार्वजनिक बैठकीत दिली.', hi: 'स्थानांतरण संदर्भ को सार्वजनिक बैठक में स्पष्ट किया।' },
    imageIds: ['44'],
    milestones: [],
    sources: [],
    featured: false,
  },
  {
    id: 'residential-redevelopment',
    slug: 'residential-redevelopment',
    title: {
      en: 'Residential Redevelopment Representation',
      mr: 'निवासी इमारत पुनर्विकास निवेदन',
      hi: 'आवासीय भवन पुनर्विकास ज्ञापन',
    },
    description: {
      en: 'On 15 September 2026, a formal representation was submitted to the Chief Minister regarding restrictions affecting more than 80 residential redevelopment projects. Status remains representation submitted.',
      mr: '८० हून अधिक निवासी पुनर्विकास प्रकल्पांवरील निर्बंधांबाबत १५ सप्टेंबर २०२६ रोजी मुख्यमंत्र्यांकडे निवेदन सादर.',
      hi: '80 से अधिक आवासीय पुनर्विकास परियोजनाओं की पाबंदियों पर 15 सितंबर 2026 को मुख्यमंत्री को ज्ञापन प्रस्तुत।',
    },
    category: 'housing',
    locality: { en: 'Vasai–Virar Region', mr: 'वसई–विरार परिसर', hi: 'वसई–विरार क्षेत्र' },
    status: 'representation-submitted',
    evidenceType: 'public-statement',
    trackType: 'planning-advocacy',
    mapX: 32,
    mapY: 46,
    locationAccuracy: 'approximate',
    proposedDate: '2026-09-15',
    lastVerifiedDate: '15 September 2026',
    budget: null,
    completionPercentage: null,
    responsibleAgency: { en: 'Chief Minister’s Office & Urban Development Dept.', mr: 'मुख्यमंत्री कार्यालय व नगर विकास विभाग', hi: 'मुख्यमंत्री कार्यालय एवं नगर विकास विभाग' },
    representativeRole: { en: 'Submitted formal representation on behalf of affected housing societies.', mr: 'प्रभावित गृहनिर्माण संस्थांसाठी औपचारिक निवेदन सादर.', hi: 'प्रभावित सोसाइटियों हेतु औपचारिक ज्ञापन प्रस्तुत।' },
    imageIds: ['50', '54'],
    milestones: [
      {
        date: '15 September 2026',
        title: { en: 'Representation submitted to CM', mr: 'मुख्यमंत्र्यांना निवेदन सादर', hi: 'मुख्यमंत्री को ज्ञापन प्रस्तुत' },
        description: { en: 'Sought resolution of restrictions affecting over 80 redevelopment projects.', mr: '८० हून अधिक प्रकल्पांवरील निर्बंध सोडवण्याची विनंती.', hi: '80 से अधिक परियोजनाओं की पाबंदियों के समाधान का अनुरोध।' },
        evidenceType: 'public-statement',
        sourceUrl: null,
      },
    ],
    sources: [
      {
        title: { en: 'Redevelopment restrictions report', mr: 'पुनर्विकास निर्बंध वृत्त', hi: 'पुनर्विकास पाबंदियाँ रिपोर्ट' },
        publisher: 'Loksatta',
        url: null,
        publicationDate: '15 September 2026',
      },
    ],
    featured: false,
  },
  {
    id: 'monsoon-road-repairs',
    slug: 'monsoon-road-repairs',
    title: {
      en: 'Monsoon Road Safety & Pothole Repairs',
      mr: 'पावसाळी रस्ता सुरक्षा व खड्डे दुरुस्ती',
      hi: 'मानसून सड़क सुरक्षा व गड्ढा मरम्मत',
    },
    description: {
      en: 'On 17 August 2026, Rajan Naik and Palghar MP Dr. Hemant Savara participated in a public intervention seeking urgent road repairs following heavy rainfall. Recorded as a public intervention, not completed repair work.',
      mr: '१७ ऑगस्ट २०२६ रोजी अतिवृष्टीनंतर तातडीच्या रस्ता दुरुस्तीसाठी खासदार डॉ. हेमंत सवरा यांच्यासमवेत सार्वजनिक पाठपुरावा.',
      hi: '17 अगस्त 2026 को भारी बारिश के बाद सांसद डॉ. हेमंत सवरा के साथ तत्काल सड़क मरम्मत हेतु सार्वजनिक पहल।',
    },
    category: 'road-safety',
    locality: { en: 'Vasai–Virar Region', mr: 'वसई–विरार परिसर', hi: 'वसई–विरार क्षेत्र' },
    status: 'public-intervention',
    evidenceType: 'media-report',
    trackType: 'planning-advocacy',
    mapX: 48,
    mapY: 74,
    locationAccuracy: 'approximate',
    proposedDate: '2026-08-17',
    lastVerifiedDate: '17 August 2026',
    budget: null,
    completionPercentage: null,
    responsibleAgency: null,
    representativeRole: { en: 'Public advocacy and on-ground attention seeking urgent repairs.', mr: 'तातडीच्या दुरुस्तीसाठी प्रत्यक्ष उपस्थिती व पाठपुरावा.', hi: 'तत्काल मरम्मत हेतु प्रत्यक्ष पहल एवं माँग।' },
    imageIds: ['16', '17', '55'],
    milestones: [
      {
        date: '17 August 2026',
        title: { en: 'Joint public intervention', mr: 'संयुक्त सार्वजनिक पाठपुरावा', hi: 'संयुक्त सार्वजनिक पहल' },
        description: { en: 'MP Dr. Hemant Savara and MLA Rajan Naik demanded immediate pothole repairs.', mr: 'खासदार व आमदारांकडून तातडीच्या दुरुस्तीची मागणी.', hi: 'सांसद व विधायक द्वारा तत्काल मरम्मत की माँग।' },
        evidenceType: 'media-report',
        sourceUrl: null,
      },
    ],
    sources: [
      {
        title: { en: 'Vasai-Virar Pothole Crisis', mr: 'रस्ता खड्डे दुरुस्ती मागणी', hi: 'सड़क गड्ढा मरम्मत रिपोर्ट' },
        publisher: 'Free Press Journal',
        url: null,
        publicationDate: '17 August 2026',
      },
    ],
    featured: false,
  },
];
