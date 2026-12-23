import type { CompactLang, CompactSectionId } from './compactManifest';

export interface SectionCopy {
  title: string;
  row1Heading: string;
  row1Body: string;
  row2Heading: string;
  row2Body: string;
}

export interface CompactDictionary {
  langName: string;
  langShort: string;
  siteTitle: string;
  firstName: string;
  lastName: string;
  fullName: string;
  designation: string;
  heroCta: string;
  heroPhrases: readonly [readonly [string, string], readonly [string, string], readonly [string, string]];
  nav: {
    home: string;
    work: string;
    journey: string;
    photos: string;
    contact: string;
  };
  aria: {
    mainNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
    languageMenu: string;
    scrollDown: string;
    pauseMotion: string;
    resumeMotion: string;
    pauseSlideshow: string;
    resumeSlideshow: string;
    openPhoto: string;
    closeDialog: string;
    prevPhoto: string;
    nextPhoto: string;
    allSections: string;
    skipToContent: string;
  };
  drawer: {
    heading: string;
    sectionsHeading: string;
    draftRequest: string;
    readMessage: string;
    galleryCount: string;
    backToTop: string;
  };
  sections: Record<CompactSectionId, SectionCopy>;
  section02Strip: {
    label: string;
    achhole: string;
    flyovers: string;
    dp: string;
  };
  section04Strip: {
    label: string;
    meetings: string;
    workshops: string;
    press: string;
  };
  connect: {
    heading: string;
    search: string;
    follow: string;
    joinHeading: string;
    joinDescription: string;
    joinButton: string;
    feedbackButton: string;
    quickLinksHeading: string;
    feedbackHeading: string;
    feedbackSummary: string;
    contactHeading: string;
    readMessage: string;
    galleryCount: string;
    allSections: string;
    draftRequest: string;
    backToTop: string;
    privacyPolicy: string;
    verifiedPhoneLabel: string;
    officialChannelsOnly: string;
    footerCopyrightSuffix: string;
  };
  teamForm: {
    joinTitle: string;
    feedbackTitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    placeLabel: string;
    placePlaceholder: string;
    joinNoteLabel: string;
    joinNotePlaceholder: string;
    feedbackNoteLabel: string;
    feedbackNotePlaceholder: string;
    consentLabel: string;
    joinNotice: string;
    feedbackNotice: string;
    joinMessagePrefix: string;
    shareWhatsapp: string;
    saveDraft: string;
    preparingLabel: string;
    savedToast: string;
    whatsappReadyToast: string;
    emptyWarning: string;
    invalidNameWarning: string;
    invalidMobileWarning: string;
    invalidLocalityWarning: string;
    invalidMessageWarning: string;
    consentWarning: string;
    errorGeneric: string;
    close: string;
  };
  privacy: {
    title: string;
    updatedLabel: string;
    close: string;
    sections: readonly { heading: string; body: string }[];
  };
  viewer: {
    counterSeparator: string;
  };
  request: {
    title: string;
    locationLabel: string;
    locationPlaceholder: string;
    whenLabel: string;
    whenPlaceholder: string;
    issueLabel: string;
    issuePlaceholder: string;
    referenceLabel: string;
    referencePlaceholder: string;
    localNotice: string;
    saveButton: string;
    savedFeedback: string;
    fileHeader: string;
    fileLocation: string;
    fileWhen: string;
    fileIssue: string;
    fileReference: string;
    fileSavedOn: string;
    fileFooterNote: string;
    optionalTag: string;
    notProvided: string;
    emptyWarning: string;
  };
  infoModal: {
    close: string;
    statusLabel: string;
    localityLabel: string;
    agencyLabel: string;
    roleLabel: string;
    lastVerifiedLabel: string;
    noteLabel: string;
    sourceLink: string;
    verifiedNote: string;
    electionsHeading: string;
    votesLabel: string;
    marginLabel: string;
    constituencyLabel: string;
    officePhoneLabel: string;
    meetingsTitle: string;
    meetingsIntro: string;
    workshopsTitle: string;
    workshopsIntro: string;
    pressTitle: string;
    pressIntro: string;
    openSectionPhotos: string;
  };
  manogat: {
    dialogLabel: string;
    label: string;
    closeLabel: string;
    canvasAlt: string;
    fallbackText: string;
    openOriginal: string;
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
  };
  pwa: {
    bannerTitle: string;
    bannerSubtitle: string;
    installButton: string;
    dismiss: string;
    menuLabel: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    iosStep4: string;
    close: string;
    offlineNotice: string;
    offlineFormNote: string;
  };
}

/**
 * Regex matching words highlighted in burnt saffron (#A83E08) per Rajan_Naik_Navy.html.
 */
export const HIGHLIGHT_WORD_PATTERN =
  /(अखंड प्रयत्न|संकटाच्या त्याच क्षणी|खरी जनसेवा|विश्वासाची साक्ष|रक्तदात्यांचा|रक्षाबंधनाचा|उज्ज्वल भविष्यासाठी|लोकांच्या|विश्वास|नागरिकांना|राजन नाईक|Rajan Naik|residents|the bus stop|blood donors|स्थानीय लोगों|नागरिकों)/i;

export const COMPACT_TRANSLATIONS: Record<CompactLang, CompactDictionary> = {
  mr: {
    langName: 'मराठी',
    langShort: 'मराठी',
    siteTitle: 'राजन नाईक — आमदार · नालासोपारा',
    firstName: 'राजन',
    lastName: 'नाईक',
    fullName: 'राजन नाईक',
    designation: 'आमदार · नालासोपारा',
    heroCta: 'मनोगत वाचा',
    heroPhrases: [
      ['सेवेचा वसा', 'विश्वासाचा श्वास'],
      ['लोकांच्या दारी', 'मदतीला सदैव सज्ज'],
      ['तुमच्या उद्यासाठी', 'अविरत ध्यास'],
    ],
    nav: {
      home: 'मुख्यपृष्ठ',
      work: 'कामे',
      journey: 'वाटचाल',
      photos: 'छायाचित्रे',
      contact: 'संपर्क',
    },
    aria: {
      mainNav: 'मुख्य नेव्हिगेशन',
      mobileNav: 'मोबाईल नेव्हिगेशन',
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
      languageMenu: 'भाषा निवडा',
      scrollDown: 'पुढील विभागाकडे जा',
      pauseMotion: 'पार्श्वभूमी छायाचित्रांची हालचाल थांबवा',
      resumeMotion: 'पार्श्वभूमी छायाचित्रांची हालचाल पुन्हा सुरू करा',
      pauseSlideshow: 'स्लाइड थांबवा',
      resumeSlideshow: 'स्लाइड सुरू करा',
      openPhoto: 'छायाचित्र मोठे करून पहा',
      closeDialog: 'बंद करा',
      prevPhoto: 'मागील छायाचित्र',
      nextPhoto: 'पुढील छायाचित्र',
      allSections: 'सर्व विभाग',
      skipToContent: 'मुख्य मजकुराकडे जा',
    },
    drawer: {
      heading: 'राजन नाईक',
      sectionsHeading: 'सर्व ७ विभाग',
      draftRequest: 'अभिप्राय नोंदवा',
      readMessage: 'मनोगत वाचा',
      galleryCount: 'छायाचित्रे · 55',
      backToTop: 'सुरुवातीला जा',
    },
    sections: {
      neighbourhoods: {
        title: 'जनतेच्या सुखदुःखातील सोबती',
        row1Heading: 'उंबरठ्यावरील आस्थेची भेट',
        row1Body:
          'प्रत्येक गल्लीत आणि प्रत्येक इमारतीच्या अंगणात थेट पाऊल ठेवून सामान्य माणसाचे शब्द ऐकणारे हे नेतृत्व आहे. पाणी कुठे साचते, शाळेच्या वाटेवर मुलांना कुठे अडचण येते किंवा ज्येष्ठांना कशाची गरज आहे — या साऱ्यांची जाणीव कागदावरून नव्हे, तर लोकांच्या डोळ्यांतून आणि प्रत्यक्ष पाहणीतून घेतली जाते.',
        row2Heading: 'संकटकाळात पाठीशी उभा आधार',
        row2Body:
          'धो-धो पावसाने रस्ते जलमय झाले की अनेकांची पावले थांबतात; पण संकटाच्या त्याच क्षणी मदतीचा हात घेऊन रस्त्यावर उतरणारा लोकप्रतिनिधीच लोकांचा खरा विश्वास जिंकतो. आपत्तीच्या प्रत्येक प्रसंगी पादचाऱ्यांची सुरक्षितता आणि त्वरित दिलासा यालाच पहिले स्थान दिले जाते.',
      },
      planning: {
        title: 'विकासाचा दृढ निर्धार',
        row1Heading: 'कागदावरील स्वप्नांना प्रत्यक्ष आकार',
        row1Body:
          'विकास म्हणजे केवळ आराखड्यावरील रेषा नव्हे, तर सामान्य कुटुंबाचा रोजचा प्रवास सुखाचा आणि सुरक्षित होणे होय. घरापासून बसथांब्यापर्यंतची पायवाट, सुरक्षित रस्ते आणि भक्कम नागरी सुविधा — उद्याच्या समृद्ध नालासोपाऱ्याचा पाया आजच्या प्रामाणिक मेहनतीतून रचला जातो.',
        row2Heading: 'परिसराच्या प्रगतीला नवी ऊर्जा',
        row2Body:
          'स्थानिक उद्योजक, कष्टकरी कामगार आणि छोटे व्यावसायिक हे आपल्या शहराचे खरे बळ आहेत. त्यांच्याशी थेट संवाद साधून आणि स्थानिक उपक्रमांना पाठबळ देऊन रोजगार, स्वावलंबन आणि आर्थिक प्रगतीचे नवे मार्ग खुले करण्याचा अखंड प्रयत्न सुरू आहे.',
      },
      meetings: {
        title: 'पाठपुराव्याची अचूक कार्यपद्धती',
        row1Heading: 'संवादातून ठोस उत्तरांची वाट',
        row1Body:
          'कोणताही प्रश्न फक्त ऐकून न ठेवता त्याला योग्य न्याय मिळवून देणे हीच खरी जनसेवा आहे. शासकीय यंत्रणा, पोलीस प्रशासन आणि नागरिक यांना एकाच व्यासपीठावर आणून प्रत्येक अडचणीवर नेमका आणि कायमस्वरूपी तोडगा काढला जातो.',
        row2Heading: 'कागदपत्रांची जबाबदार नोंद',
        row2Body:
          'लोकांच्या प्रत्येक विनंतीकडे केवळ एक अर्ज म्हणून नव्हे, तर एका कुटुंबाच्या आशेचा शब्द म्हणून पाहिले जाते. दिनांकासह लेखी निवेदन आणि अचूक पाठपुराव्याच्या बळावर प्रत्येक काम पूर्ण होईपर्यंत जबाबदारीची साथ कायम राहते.',
      },
      journey: {
        title: 'जनसेवेची अखंड वाटचाल',
        row1Heading: 'व्यासपीठावरून थेट मनापर्यंत',
        row1Body:
          'जाहीर सभेतील जनसागरापासून लहानशा मोहल्ला बैठकीपर्यंत — प्रत्येक शब्द हा जनतेच्या हितासाठी आणि उज्ज्वल भविष्यासाठी असतो. श्रोत्यांचे प्रेम, त्यांच्या सूचना आणि थेट संवाद यांमधूनच सेवाकार्याला नवी दिशा आणि बळ मिळते.',
        row2Heading: 'विचारांची देवाणघेवाण आणि लोकजागर',
        row2Body:
          'कार्यशाळा, प्रबोधन सत्रे आणि पत्रकारांशी होणारा खुला संवाद यामुळे स्थानिक प्रश्न अधिक प्रभावीपणे समाजापुढे येतात. प्रत्येक नागरिकाचा आवाज योग्य त्या व्यासपीठापर्यंत पोहोचावा, हाच या प्रामाणिक वाटचालीचा ध्यास आहे.',
      },
      'health-sport': {
        title: 'निरोगी समाज, सशक्त उद्या',
        row1Heading: 'माणुसकीचा यज्ञ आणि तरुणाईचा उत्साह',
        row1Body:
          'रक्तदात्यांचा यथोचित सन्मान, मानसिक आरोग्यासाठी जनजागृती आणि एकता धाव यांसारख्या उपक्रमांमधून समाजातील प्रत्येक घटक एकत्र येतो. सशक्त शरीर, प्रसन्न मन आणि दुसऱ्यासाठी जगण्याची भावना — हेच निरोगी समाजाचे खरे लक्षण आहे.',
        row2Heading: 'एकतेच्या वाटेवर सोबतीने',
        row2Body:
          'तिरंगा यात्रा आणि सामाजिक पदयात्रांमध्ये आबालवृद्ध खांद्याला खांदा लावून चालतात, तेव्हा केवळ पावलेच नव्हे तर मनेही जुळतात. आपुलकी, देशप्रेम आणि परस्पर सहकार्य यांची हीच वीण नालासोपाऱ्याला अधिक सुंदर बनवते.',
      },
      community: {
        title: 'माणुसकीची आणि आपुलकीची नाती',
        row1Heading: 'रक्षाबंधनाचा अतुट स्नेहबंध',
        row1Body:
          'मनगटावर बांधलेला प्रत्येक धागा हा केवळ सणाचा उपचार नसून, ‘भाऊ आपल्या पाठीशी आहे’ या अढळ विश्वासाची साक्ष आहे. औक्षणाच्या ताटातला स्नेह आणि कुटुंबांचे आशीर्वाद हीच जनसेवकाची खरी श्रीमंती आहे.',
        row2Heading: 'निर्व्याज हास्य आणि घरगुती जिव्हाळा',
        row2Body:
          'संध्याकाळच्या निवांत भेटी, ज्येष्ठांचा आशीर्वाद आणि लहानग्यांच्या चेहऱ्यावरील निरागस हास्य — या क्षणांमध्येच सार्वजनिक जीवनाचा खरा ओलावा दडलेला आहे. पदापलीकडे जाऊन प्रत्येक घरात हक्काचा माणूस होऊन जगणे हीच खरी ओळख आहे.',
      },
      festivals: {
        title: 'संस्कृती, श्रद्धा आणि उत्सव',
        row1Heading: 'श्रद्धेचा आदर आणि संस्कृतीचा सन्मान',
        row1Body:
          'मंदिरातील शांत दर्शन असो वा घरच्या बाप्पाची आरती — प्रत्येक पूजनातून महाराष्ट्राच्या समृद्ध सांस्कृतिक परंपरेचा आदर जपला जातो. भक्ती, सेवा आणि विनम्रता यांचा सुरेख संगम येथे अनुभवास येतो.',
        row2Heading: 'घराघरातील आनंदाचे सामायिक उत्सव',
        row2Body:
          'घरगुती पूजनापासून सार्वजनिक दुर्गापूजा मंडपांपर्यंत प्रत्येक उत्सव हा सर्वांना एकत्र आणणारा सेतू ठरतो. दिव्यांची रोषणाई, फुलांची सजावट आणि नागरिकांचा उत्साह आपल्या समृद्ध एकतेचे जिवंत दर्शन घडवतो.',
      },
    },
    section02Strip: {
      label: 'स्थानिक प्रकल्प',
      achhole: 'आचोळे रुग्णालयाची जागा',
      flyovers: 'रेल्वे उड्डाणपूल',
      dp: 'विकास आराखडा',
    },
    section04Strip: {
      label: 'सार्वजनिक जीवन',
      meetings: 'सभा',
      workshops: 'कार्यशाळा',
      press: 'पत्रकारांशी संवाद',
    },
    connect: {
      heading: 'राजन नाईक यांच्याशी जोडलेले राहा',
      search: 'शोधा',
      follow: 'फॉलो करा',
      joinHeading: '#Teamrajannaik मध्ये सहभागी व्हा',
      joinDescription:
        'नालासोपाऱ्याचा अभिमान आणि उज्ज्वल उद्याचे स्वप्न आपल्याला एकत्र बांधते. तुमच्या कल्पना, विश्वास आणि सहकार्यातून प्रत्येक प्रभागाचा कायापालट घडवण्यासाठी राजन नाईक यांच्यासोबत या सेवापर्वात सामील व्हा.',
      joinButton: 'आजच सहभागी व्हा',
      feedbackButton: 'अभिप्राय फॉर्म उघडा',
      quickLinksHeading: 'द्रुत दुवे',
      feedbackHeading: 'तुमचा अभिप्राय',
      feedbackSummary: 'समस्या कुठे आहे आणि नेमका काय बदल हवा आहे ते आम्हाला कळवा.',
      contactHeading: 'राजन नाईक यांच्याशी संपर्क',
      readMessage: 'मनोगत वाचा',
      galleryCount: 'छायाचित्रे · 55',
      allSections: 'द्रुत दुवे',
      draftRequest: 'अभिप्राय नोंदवा',
      backToTop: 'सुरुवातीला जा',
      privacyPolicy: 'गोपनीयता धोरण',
      verifiedPhoneLabel: 'सार्वजनिक संपर्क क्रमांक',
      officialChannelsOnly: 'केवळ अधिकृत सामाजिक माध्यमे',
      footerCopyrightSuffix: 'सर्व हक्क राखीव.',
    },
    teamForm: {
      joinTitle: '#Teamrajannaik मध्ये सहभागी व्हा',
      feedbackTitle: 'अभिप्राय नोंदवा',
      fullNameLabel: 'पूर्ण नाव',
      fullNamePlaceholder: 'तुमचे पूर्ण नाव लिहा',
      mobileLabel: 'मोबाइल क्रमांक',
      mobilePlaceholder: '१० अंकी मोबाइल क्रमांक',
      contactLabel: 'संपर्क क्रमांक किंवा ईमेल',
      contactPlaceholder: 'मोबाइल क्रमांक किंवा ईमेल (ऐच्छिक)',
      placeLabel: 'परिसर किंवा जवळची खूण',
      placePlaceholder: 'परिसर, रस्ता किंवा इमारतीचे नाव',
      joinNoteLabel: 'अभिप्राय किंवा सूचना (ऐच्छिक)',
      joinNotePlaceholder: 'तुमच्या सूचना येथे लिहा',
      feedbackNoteLabel: 'तुमचा संदेश',
      feedbackNotePlaceholder: 'समस्या कुठे आहे आणि काय बदल हवा आहे ते लिहा',
      consentLabel: 'मी समजतो की हा फॉर्म सध्या सर्व्हरवर स्वयंचलित नोंदणी करत नाही आणि फक्त WhatsApp मसुदा किंवा स्थानिक .txt फाइल तयार करतो.',
      joinNotice: 'सध्या कोणतीही स्वयंचलित ऑनलाइन नोंदणी उपलब्ध नाही. माहिती WhatsApp वरून पाठवा किंवा स्थानिक मसुदा जतन करा.',
      feedbackNotice: 'सध्या कोणतीही सर्व्हर नोंदणी उपलब्ध नाही. तुमचा अभिप्राय फक्त WhatsApp वर शेअर होतो किंवा तुमच्या उपकरणावर फाइल म्हणून जतन होतो.',
      joinMessagePrefix: 'मी #Teamrajannaik सोबत काम करू इच्छितो.',
      shareWhatsapp: 'WhatsApp वर पाठवा',
      saveDraft: 'मसुदा जतन करा',
      preparingLabel: 'तयार होत आहे...',
      savedToast: 'मसुदा फाइल म्हणून तुमच्या उपकरणावर जतन झाला आहे (ऑनलाइन सबमिट झालेले नाही).',
      whatsappReadyToast: 'WhatsApp संदेश तयार केला आहे — पाठवण्यासाठी संपर्क निवडा.',
      emptyWarning: 'कृपया आवश्यक माहिती भरा.',
      invalidNameWarning: 'कृपया तुमचे पूर्ण नाव लिहा (किमान २ अक्षरे).',
      invalidMobileWarning: 'कृपया वैध १० अंकी मोबाइल क्रमांक लिहा.',
      invalidLocalityWarning: 'कृपया तुमचा परिसर किंवा जवळची खूण लिहा.',
      invalidMessageWarning: 'कृपया तुमचा संदेश लिहा (किमान १० अक्षरे).',
      consentWarning: 'कृपया पुढे जाण्यापूर्वी संमती चौकटीवर खूण करा.',
      errorGeneric: 'मसुदा तयार करताना अडचण आली. कृपया पुन्हा प्रयत्न करा.',
      close: 'बंद करा',
    },
    privacy: {
      title: 'गोपनीयता धोरण',
      updatedLabel: 'अद्यतनित · नालासोपारा मतदारसंघ पोर्टल',
      close: 'बंद करा',
      sections: [
        {
          heading: 'माहिती संकलन व स्थानिक मसुदे',
          body: 'या संकेतस्थळावरील कोणताही फॉर्म सध्या बाह्य डेटाबेस किंवा सर्व्हरवर माहिती पाठवत नाही. तुम्ही तयार केलेले अभिप्राय किंवा सहभागी होण्याचे मसुदे केवळ तुमच्या उपकरणावर स्थानिक .txt फाइल म्हणून जतन होतात.',
        },
        {
          heading: 'भाषा पसंती व स्थानिक साठवणूक',
          body: 'तुमची निवडलेली भाषा (मराठी, हिन्दी किंवा English) आणि मनोगत पत्र पाहिल्याची नोंद फक्त तुमच्या ब्राउझरमध्ये जतन राहते. कोणतेही जाहिरात ट्रॅकर्स वापरले जात नाहीत.',
        },
        {
          heading: 'WhatsApp आणि बाह्य दुवे',
          body: 'WhatsApp, Instagram, Facebook किंवा X वरील दुवे निवडल्यास तुम्ही त्या बाह्य सेवांच्या गोपनीयता धोरणांच्या अधीन जाता.',
        },
        {
          heading: 'संपर्क',
          body: 'अधिकृत जनसंपर्कासाठी पालघर जिल्हा शासकीय निर्देशिकेतील सार्वजनिक संपर्क क्रमांक (9225147335) वापरता येतो.',
        },
      ],
    },
    viewer: {
      counterSeparator: '/',
    },
    request: {
      title: 'अभिप्राय नोंदवा',
      locationLabel: 'ठिकाण किंवा जवळची खूण',
      locationPlaceholder: 'उदा. परिसर, रस्ता किंवा इमारतीचे नाव',
      whenLabel: 'समस्या कधी सुरू झाली',
      whenPlaceholder: 'उदा. दोन आठवड्यांपासून किंवा तारीख',
      issueLabel: 'समस्या आणि अपेक्षित मदत',
      issuePlaceholder: 'तुमची अडचण आणि आवश्यक मदत थोडक्यात लिहा',
      referenceLabel: 'आधीचा संदर्भ क्रमांक',
      referencePlaceholder: 'उपलब्ध असल्यास लिहा',
      localNotice: 'हा मसुदा फक्त तुमच्या उपकरणावर राहील. जतन केल्याने ऑनलाइन तक्रार नोंदवली जात नाही.',
      saveButton: 'मसुदा जतन करा',
      savedFeedback: 'मसुदा फाइल म्हणून तुमच्या उपकरणावर जतन झाला आहे.',
      fileHeader: 'अभिप्राय मसुदा — राजन नाईक, आमदार · नालासोपारा',
      fileLocation: 'ठिकाण किंवा जवळची खूण',
      fileWhen: 'समस्या कधी सुरू झाली',
      fileIssue: 'समस्या आणि अपेक्षित मदत',
      fileReference: 'आधीचा संदर्भ क्रमांक',
      fileSavedOn: 'जतन केलेली वेळ',
      fileFooterNote: 'सूचना: हा मसुदा फक्त तुमच्या उपकरणावर तयार झाला आहे. यामुळे कोणतीही अधिकृत तक्रार ऑनलाइन नोंदवली गेलेली नाही.',
      optionalTag: '(ऐच्छिक)',
      notProvided: 'नमूद नाही',
      emptyWarning: 'कृपया मसुदा जतन करण्यापूर्वी किमान ठिकाण किंवा समस्येचे वर्णन लिहा.',
    },
    infoModal: {
      close: 'बंद करा',
      statusLabel: 'सद्यस्थिती',
      localityLabel: 'परिसर',
      agencyLabel: 'संबंधित यंत्रणा',
      roleLabel: 'प्रतिनिधीची भूमिका',
      lastVerifiedLabel: 'उपलब्ध नोंदीचा दिनांक',
      noteLabel: 'माहिती',
      sourceLink: 'संदर्भ पहा',
      verifiedNote: 'येथील माहिती केवळ उपलब्ध अधिकृत नोंदी व प्रसिद्ध वृत्तांवर आधारित आहे.',
      electionsHeading: 'निवडणूक नोंदी',
      votesLabel: '२०२४ मिळालेली मते',
      marginLabel: 'विजयाचे मताधिक्य',
      constituencyLabel: 'मतदारसंघ क्रमांक',
      officePhoneLabel: 'सार्वजनिक संपर्क क्रमांक',
      meetingsTitle: 'सभा आणि सार्वजनिक संवाद',
      meetingsIntro: 'नालासोपारा मतदारसंघातील विविध सभा, बैठका व सार्वजनिक निवडणूक वाटचालीच्या उपलब्ध नोंदी खालीलप्रमाणे आहेत.',
      workshopsTitle: 'कार्यशाळा आणि सामाजिक उपक्रम',
      workshopsIntro: 'आरोग्य, क्रीडा, नागरी प्रश्न व विकास आराखड्याशी संबंधित विविध कार्यशाळा आणि सार्वजनिक संवाद सत्रांची छायाचित्रे या संग्रहात समाविष्ट आहेत.',
      pressTitle: 'पत्रकारांशी संवाद',
      pressIntro: 'स्थानिक विकासकामे, वाहतूक प्रश्न व सार्वजनिक उपक्रमांबाबत माध्यमांशी झालेल्या संवादाचे संदर्भ.',
      openSectionPhotos: 'या विभागातील छायाचित्रे पहा',
    },
    manogat: {
      dialogLabel: 'राजन नाईक यांचे मनोगत',
      label: 'मनोगत',
      closeLabel: 'मनोगत बंद करा',
      canvasAlt: 'राजन नाईक यांचे मूळ मराठी मनोगत पत्र',
      fallbackText: 'मनोगत येथे दाखवता आले नाही. तुम्ही मूळ पीडीएफ उघडून वाचू शकता.',
      openOriginal: 'मूळ पीडीएफ उघडा',
      zoomIn: 'मोठे करा',
      zoomOut: 'लहान करा',
      resetZoom: 'मूळ आकार',
    },
    pwa: {
      bannerTitle: 'Rajan Naik',
      bannerSubtitle: 'नालासोपारा — विकास कामे आणि जनसंपर्क अ‍ॅप इंस्टॉल करा.',
      installButton: 'अ‍ॅप इंस्टॉल करा',
      dismiss: 'नंतर',
      menuLabel: 'अ‍ॅप इंस्टॉल करा',
      iosTitle: 'iPhone वर अ‍ॅप जोडा',
      iosStep1: 'हे संकेतस्थळ Safari मध्ये उघडा.',
      iosStep2: 'खालील Share आयकॉनवर टॅप करा.',
      iosStep3: 'Add to Home Screen निवडा.',
      iosStep4: 'वरच्या कोपऱ्यातील Add वर टॅप करा.',
      close: 'बंद करा',
      offlineNotice: 'ऑफलाइन मोड — जतन केलेली माहिती दिसत आहे.',
      offlineFormNote: 'तुम्ही सध्या ऑफलाइन आहात. कृपया स्थानिक मसुदा जतन करा आणि इंटरनेट आल्यावर WhatsApp वर पाठवा.',
    },
  },
  hi: {
    langName: 'हिन्दी',
    langShort: 'हिन्दी',
    siteTitle: 'राजन नाईक — विधायक · नालासोपारा',
    firstName: 'राजन',
    lastName: 'नाईक',
    fullName: 'राजन नाईक',
    designation: 'विधायक · नालासोपारा',
    heroCta: 'संदेश पढ़ें',
    heroPhrases: [
      ['सेवा का संकल्प', 'विश्वास की पहचान'],
      ['जनता के द्वार', 'सहायता के लिए सदैव तत्पर'],
      ['आपके उज्ज्वल कल हेतु', 'अविरत प्रयास'],
    ],
    nav: {
      home: 'मुख्य पृष्ठ',
      work: 'कार्य',
      journey: 'यात्रा',
      photos: 'छायाचित्र',
      contact: 'संपर्क',
    },
    aria: {
      mainNav: 'मुख्य नेविगेशन',
      mobileNav: 'मोबाइल नेविगेशन',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      languageMenu: 'भाषा चुनें',
      scrollDown: 'अगले अनुभाग पर जाएँ',
      pauseMotion: 'पृष्ठभूमि चित्रों की गति रोकें',
      resumeMotion: 'पृष्ठभूमि चित्रों की गति फिर शुरू करें',
      pauseSlideshow: 'स्लाइड रोकें',
      resumeSlideshow: 'स्लाइड शुरू करें',
      openPhoto: 'छायाचित्र बड़ा करके देखें',
      closeDialog: 'बंद करें',
      prevPhoto: 'पिछला छायाचित्र',
      nextPhoto: 'अगला छायाचित्र',
      allSections: 'सभी अनुभाग',
      skipToContent: 'मुख्य सामग्री पर जाएँ',
    },
    drawer: {
      heading: 'राजन नाईक',
      sectionsHeading: 'सभी ७ अनुभाग',
      draftRequest: 'फ़ीडबैक साझा करें',
      readMessage: 'संदेश पढ़ें',
      galleryCount: 'छायाचित्र · 55',
      backToTop: 'ऊपर जाएँ',
    },
    sections: {
      neighbourhoods: {
        title: 'मोहल्लों में मुलाकातें',
        row1Heading: 'घर के पास बातचीत',
        row1Body:
          'गली और इमारत के बाहर प्रत्यक्ष संवाद में नागरिक अपनी रोज़ की परेशानियाँ उसी स्थान पर साझा कर पाते हैं। पानी कहाँ भरता है या स्कूल के रास्ते में बच्चों को कहाँ असुविधा होती है, यह मौके पर स्पष्ट हो जाता है।',
        row2Heading: 'बारिश के बाद की सड़कें',
        row2Body:
          'सड़क पर पानी भरने से काम और स्कूल जाने का रास्ता बदल जाता है। मानसून निरीक्षण व आपातकालीन दौरों में स्टेशन जाने वाले पैदल यात्रियों की वास्तविक कठिनाइयाँ समझी जाती हैं।',
      },
      planning: {
        title: 'सड़कें, परिवहन और स्थानीय योजनाएँ',
        row1Heading: 'नक्शे से सड़क तक',
        row1Body:
          'नक्शे पर सड़क का मार्ग दिखता है, जबकि मौके पर उसके वास्तविक उपयोग का पता चलता है। घर से बस स्टॉप तक सुरक्षित पैदल मार्ग और स्थानीय सुविधाओं का विकास साथ में देखा जाता है।',
        row2Heading: 'स्थानीय कार्यक्रम और उद्योग',
        row2Body:
          'उद्योग क्षेत्र के कार्यक्रमों और सामुदायिक संवाद से क्षेत्र के रोजगार व आवश्यकताओं पर चर्चा होती है। इन्हीं सड़कों से सुबह कर्मचारी, ग्राहक और छोटे व्यवसायी पूरे दिन आवाजाही करते हैं।',
      },
      meetings: {
        title: 'अधिकारियों से संवाद',
        row1Heading: 'बैठक में बातचीत',
        row1Body:
          'एक मेज़ पर विभिन्न विभाग और नागरिक बैठते हैं तो समस्या का सही स्थान व समय स्पष्ट होता है। पुलिस कार्यालय और प्रशासनिक बैठकों से कार्रवाई की दिशा तय होती है।',
        row2Heading: 'लिखित निवेदन',
        row2Body:
          'लिखित निवेदन से मूल माँग का स्थायी रिकॉर्ड बनता है। दिनांक सहित प्रति और संदर्भ संख्या रखने से आगे की कार्यवाही में आसानी होती है।',
      },
      journey: {
        title: 'सार्वजनिक जीवन का सफ़र',
        row1Heading: 'मंच से नज़ारा',
        row1Body:
          'बड़ी जनसभाओं से लेकर छोटी बैठकों तक हर स्तर पर नागरिकों से सीधा संवाद होता है। श्रोताओं की भागीदारी और विचारों से क्षेत्र की प्राथमिकताएँ तय होती हैं।',
        row2Heading: 'कार्यशालाएँ और मीडिया',
        row2Body:
          'कार्यशालाओं और प्रेस संवाद के माध्यम से अलग-अलग विषयों पर चर्चा व्यापक होती है, जिससे स्थानीय मुद्दे सभागार के बाहर भी पहुँचते हैं।',
      },
      'health-sport': {
        title: 'स्वास्थ्य, खेल और नागरिक भागीदारी',
        row1Heading: 'रक्तदाता और धावक',
        row1Body:
          'रक्तदाताओं का सम्मान, मानसिक स्वास्थ्य जागरूकता और एकता दौड़ जैसे आयोजनों में सभी आयु वर्ग जुड़ते हैं। शारीरिक फिटनेस के साथ मानसिक संतुलन को भी महत्व दिया जाता है।',
        row2Heading: 'साथ चलते कदम',
        row2Body:
          'तिरंगा यात्रा और सामुदायिक पदयात्रा में नागरिक व वर्दीधारी प्रतिभागी साथ चलते हैं। यह एकजुटता क्षेत्र में आपसी भाईचारे को मज़बूत करती है।',
      },
      community: {
        title: 'अपनापन और रिश्ते',
        row1Heading: 'कलाइयों पर राखियाँ',
        row1Body:
          'रक्षाबंधन के अवसर पर परिवारों से स्नेहपूर्ण भेंट होती है। पूजा की थाली, तिलक और कलाइयों पर बँधी राखियाँ क्षेत्र के आत्मीय संबंधों को दर्शाती हैं।',
        row2Heading: 'शाम का स्वागत',
        row2Body:
          'शाम की मुलाकातों, परिवारों से बातचीत और बच्चों के साथ बिताए पलों में सार्वजनिक जीवन का मानवीय पक्ष झलकता है।',
      },
      festivals: {
        title: 'आस्था और उत्सव',
        row1Heading: 'दर्शन और अर्पण',
        row1Body:
          'मंदिर दर्शन और घर के गणपति पूजन में सांस्कृतिक परंपराओं के प्रति सम्मान दिखता है। फूलों की मालाएँ, नैवेद्य और आरती में परिवारों की श्रद्धा जुड़ती है।',
        row2Heading: 'घर से पंडाल तक',
        row2Body:
          'घरेलू पूजन से लेकर सार्वजनिक दुर्गा पूजा पंडाल तक प्रत्येक उत्सव में सजावट, प्रकाश व्यवस्था और सामुदायिक उत्साह नज़र आता है।',
      },
    },
    section02Strip: {
      label: 'स्थानीय परियोजनाएँ',
      achhole: 'आचोले अस्पताल भूमि',
      flyovers: 'रेलवे फ्लाईओवर',
      dp: 'विकास योजना',
    },
    section04Strip: {
      label: 'सार्वजनिक जीवन',
      meetings: 'सभाएँ',
      workshops: 'कार्यशालाएँ',
      press: 'प्रेस संवाद',
    },
    connect: {
      heading: 'राजन नाईक से जुड़े रहें',
      search: 'खोजें',
      follow: 'फ़ॉलो करें',
      joinHeading: '#Teamrajannaik से जुड़ें',
      joinDescription:
        'नालासोपारा की परंपराओं को साथ लेकर आने वाली पीढ़ी के लिए नए रास्ते बनाएँ। अपने मोहल्ले की ज़रूरतों और अपने विचारों के साथ राजन नाईक से जुड़ें।',
      joinButton: 'अभी जुड़ें',
      feedbackButton: 'फ़ीडबैक फ़ॉर्म खोलें',
      quickLinksHeading: 'ज़रूरी लिंक',
      feedbackHeading: 'आपकी राय',
      feedbackSummary: 'समस्या कहाँ है और क्या बदलाव चाहिए, हमें बताएं।',
      contactHeading: 'राजन नाईक से संपर्क',
      readMessage: 'संदेश पढ़ें',
      galleryCount: 'तस्वीरें · 55',
      allSections: 'ज़रूरी लिंक',
      draftRequest: 'फ़ीडबैक साझा करें',
      backToTop: 'ऊपर जाएँ',
      privacyPolicy: 'गोपनीयता नीति',
      verifiedPhoneLabel: 'सार्वजनिक संपर्क नंबर',
      officialChannelsOnly: 'केवल आधिकारिक सोशल मीडिया खाते',
      footerCopyrightSuffix: 'सर्वाधिकार सुरक्षित।',
    },
    teamForm: {
      joinTitle: '#Teamrajannaik से जुड़ें',
      feedbackTitle: 'फ़ीडबैक साझा करें',
      fullNameLabel: 'पूरा नाम',
      fullNamePlaceholder: 'अपना पूरा नाम लिखें',
      mobileLabel: 'मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर',
      contactLabel: 'संपर्क नंबर या ईमेल',
      contactPlaceholder: 'मोबाइल नंबर या ईमेल (वैकल्पिक)',
      placeLabel: 'इलाका या पास की पहचान',
      placePlaceholder: 'इलाका, सड़क या इमारत का नाम',
      joinNoteLabel: 'राय या सुझाव (वैकल्पिक)',
      joinNotePlaceholder: 'अपने सुझाव यहाँ लिखें',
      feedbackNoteLabel: 'आपका संदेश',
      feedbackNotePlaceholder: 'समस्या कहाँ है और क्या बदलाव चाहिए लिखें',
      consentLabel: 'मैं समझता हूँ कि यह फ़ॉर्म अभी सर्वर पर स्वचालित रूप से जमा नहीं होता और केवल WhatsApp संदेश या स्थानीय .txt ड्राफ़्ट बनाता है।',
      joinNotice: 'अभी स्वचालित ऑनलाइन पंजीकरण उपलब्ध नहीं है। विवरण WhatsApp से साझा करें या स्थानीय ड्राफ़्ट सेव करें।',
      feedbackNotice: 'अभी सर्वर संग्रहण उपलब्ध नहीं है। आपका फ़ीडबैक WhatsApp से साझा होगा या आपके डिवाइस पर सेव होगा।',
      joinMessagePrefix: 'मैं #Teamrajannaik के साथ काम करना चाहता हूँ।',
      shareWhatsapp: 'WhatsApp पर भेजें',
      saveDraft: 'ड्राफ़्ट सेव करें',
      preparingLabel: 'तैयार हो रहा है...',
      savedToast: 'मसौदा फ़ाइल आपके उपकरण पर सहेजी गई है (ऑनलाइन सबमिट नहीं हुआ है)।',
      whatsappReadyToast: 'WhatsApp संदेश तैयार है — भेजने के लिए संपर्क चुनें।',
      emptyWarning: 'कृपया आवश्यक जानकारी भरें।',
      invalidNameWarning: 'कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।',
      invalidMobileWarning: 'कृपया वैध 10 अंकों का मोबाइल नंबर दर्ज करें।',
      invalidLocalityWarning: 'कृपया अपना इलाका या पास की पहचान लिखें।',
      invalidMessageWarning: 'कृपया अपना संदेश लिखें (कम से कम 10 अक्षर)।',
      consentWarning: 'कृपया आगे बढ़ने से पहले सहमति बॉक्स चुनें।',
      errorGeneric: 'ड्राफ़्ट तैयार करने में समस्या आई। कृपया पुनः प्रयास करें।',
      close: 'बंद करें',
    },
    privacy: {
      title: 'गोपनीयता नीति',
      updatedLabel: 'अद्यतन · नालासोपारा निर्वाचन क्षेत्र पोर्टल',
      close: 'बंद करें',
      sections: [
        {
          heading: 'डेटा संग्रह और स्थानीय ड्राफ़्ट',
          body: 'इस वेबसाइट का कोई भी फ़ॉर्म वर्तमान में बाहरी डेटाबेस या सर्वर पर डेटा नहीं भेजता। आपके द्वारा बनाए गए फ़ीडबैक या पंजीकरण ड्राफ़्ट केवल आपके डिवाइस पर स्थानीय .txt फ़ाइल के रूप में सहेजे जाते हैं।',
        },
        {
          heading: 'भाषा वरीयता और लोकल स्टोरेज',
          body: 'आपकी चुनी हुई भाषा (मराठी, हिन्दी या English) केवल आपके ब्राउज़र में सहेजी जाती है। कोई विज्ञापन ट्रैकर उपयोग नहीं किया जाता।',
        },
        {
          heading: 'WhatsApp और बाहरी लिंक',
          body: 'WhatsApp, Instagram, Facebook या X लिंक चुनने पर आप संबंधित बाहरी सेवाओं की गोपनीयता नीति के अधीन होंगे।',
        },
        {
          heading: 'संपर्क',
          body: 'आधिकारिक जनसंपर्क के लिए पालघर जिला प्रशासन की सूची में दर्ज सार्वजनिक फोन नंबर (9225147335) उपलब्ध है।',
        },
      ],
    },
    viewer: {
      counterSeparator: '/',
    },
    request: {
      title: 'फ़ीडबैक साझा करें',
      locationLabel: 'स्थान या नज़दीकी पहचान',
      locationPlaceholder: 'उदा. क्षेत्र, सड़क या इमारत का नाम',
      whenLabel: 'समस्या कब शुरू हुई',
      whenPlaceholder: 'उदा. दो सप्ताह पहले या तिथि',
      issueLabel: 'समस्या और अपेक्षित सहायता',
      issuePlaceholder: 'समस्या और आवश्यक सहायता संक्षेप में लिखें',
      referenceLabel: 'पिछला संदर्भ क्रमांक',
      referencePlaceholder: 'उपलब्ध हो तो लिखें',
      localNotice: 'यह मसौदा केवल आपके उपकरण पर रहेगा। सहेजने से ऑनलाइन शिकायत दर्ज नहीं होती।',
      saveButton: 'मसौदा सहेजें',
      savedFeedback: 'मसौदा फ़ाइल आपके उपकरण पर सहेजी गई है।',
      fileHeader: 'फ़ीडबैक मसौदा — राजन नाईक, विधायक · नालासोपारा',
      fileLocation: 'स्थान या नज़दीकी पहचान',
      fileWhen: 'समस्या कब शुरू हुई',
      fileIssue: 'समस्या और अपेक्षित सहायता',
      fileReference: 'पिछला संदर्भ क्रमांक',
      fileSavedOn: 'सहेजने का समय',
      fileFooterNote: 'सूचना: यह मसौदा केवल आपके उपकरण पर तैयार किया गया है। इससे कोई आधिकारिक शिकायत ऑनलाइन दर्ज नहीं हुई है।',
      optionalTag: '(वैकल्पिक)',
      notProvided: 'उल्लेख नहीं',
      emptyWarning: 'कृपया मसौदा सहेजने से पहले कम से कम स्थान या समस्या का विवरण लिखें।',
    },
    infoModal: {
      close: 'बंद करें',
      statusLabel: 'वर्तमान स्थिति',
      localityLabel: 'क्षेत्र',
      agencyLabel: 'संबंधित एजेंसी',
      roleLabel: 'प्रतिनिधि की भूमिका',
      lastVerifiedLabel: 'उपलब्ध अभिलेख तिथि',
      noteLabel: 'विवरण',
      sourceLink: 'संदर्भ देखें',
      verifiedNote: 'यहाँ दी गई जानकारी केवल उपलब्ध आधिकारिक अभिलेखों और प्रकाशित समाचारों पर आधारित है।',
      electionsHeading: 'चुनावी अभिलेख',
      votesLabel: '2024 में प्राप्त मत',
      marginLabel: 'जीत का अंतर',
      constituencyLabel: 'विधानसभा क्षेत्र क्रमांक',
      officePhoneLabel: 'सार्वजनिक संपर्क नंबर',
      meetingsTitle: 'सभाएँ और जनसंवाद',
      meetingsIntro: 'नालासोपारा निर्वाचन क्षेत्र की सभाओं, बैठकों और सार्वजनिक चुनाव यात्रा के उपलब्ध अभिलेख नीचे दिए गए हैं।',
      workshopsTitle: 'कार्यशालाएँ और नागरिक उपक्रम',
      workshopsIntro: 'स्वास्थ्य, खेल, नागरिक विषयों और विकास योजना से जुड़ी कार्यशालाओं व सार्वजनिक चर्चाओं के चित्र इस संग्रह में शामिल हैं।',
      pressTitle: 'प्रेस संवाद',
      pressIntro: 'स्थानीय विकास कार्यों, यातायात और जनहित के विषयों पर मीडिया के साथ हुए संवाद का संदर्भ।',
      openSectionPhotos: 'इस अनुभाग के छायाचित्र देखें',
    },
    manogat: {
      dialogLabel: 'राजन नाईक का संदेश',
      label: 'संदेश',
      closeLabel: 'संदेश बंद करें',
      canvasAlt: 'राजन नाईक का मूल मराठी संदेश पत्र',
      fallbackText: 'यह पत्र यहाँ प्रदर्शित नहीं हो सका। आप मूल पीडीएफ खोलकर पढ़ सकते हैं।',
      openOriginal: 'मूल पीडीएफ खोलें',
      zoomIn: 'बड़ा करें',
      zoomOut: 'छोटा करें',
      resetZoom: 'मूल आकार',
    },
    pwa: {
      bannerTitle: 'Rajan Naik',
      bannerSubtitle: 'नालासोपारा — विकास कार्य और जनसंपर्क ऐप इंस्टॉल करें।',
      installButton: 'ऐप इंस्टॉल करें',
      dismiss: 'बाद में',
      menuLabel: 'ऐप इंस्टॉल करें',
      iosTitle: 'iPhone पर ऐप जोड़ें',
      iosStep1: 'यह वेबसाइट Safari में खोलें।',
      iosStep2: 'नीचे Share आइकन पर टैप करें।',
      iosStep3: 'Add to Home Screen चुनें।',
      iosStep4: 'ऊपर दाएँ Add पर टैप करें।',
      close: 'बंद करें',
      offlineNotice: 'ऑफ़लाइन मोड — सहेजी गई सामग्री दिखाई दे रही है।',
      offlineFormNote: 'आप अभी ऑफ़लाइन हैं। कृपया स्थानीय ड्राफ़्ट सेव करें और इंटरनेट होने पर WhatsApp से भेजें।',
    },
  },
  en: {
    langName: 'English',
    langShort: 'EN',
    siteTitle: 'Rajan Naik — MLA · Nalasopara',
    firstName: 'Rajan',
    lastName: 'Naik',
    fullName: 'Rajan Naik',
    designation: 'MLA · Nalasopara',
    heroCta: 'Read My Message',
    heroPhrases: [
      ['Vow of service', 'Bond of trust'],
      ['Always accessible', 'Ready to help'],
      ['For your tomorrow', 'Tireless dedication'],
    ],
    nav: {
      home: 'Home',
      work: 'Work',
      journey: 'Journey',
      photos: 'Photos',
      contact: 'Contact',
    },
    aria: {
      mainNav: 'Main navigation',
      mobileNav: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageMenu: 'Select language',
      scrollDown: 'Scroll to the next section',
      pauseMotion: 'Pause background photo wall motion',
      resumeMotion: 'Resume background photo wall motion',
      pauseSlideshow: 'Pause slideshow',
      resumeSlideshow: 'Resume slideshow',
      openPhoto: 'Open photograph viewer',
      closeDialog: 'Close',
      prevPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
      allSections: 'All sections',
      skipToContent: 'Skip to main content',
    },
    drawer: {
      heading: 'Rajan Naik',
      sectionsHeading: 'All 7 Sections',
      draftRequest: 'Share Feedback',
      readMessage: 'Read My Message',
      galleryCount: 'Photo Gallery · 55',
      backToTop: 'Back to Top',
    },
    sections: {
      neighbourhoods: {
        title: 'In the Neighbourhoods',
        row1Heading: 'At the doorstep',
        row1Body:
          'Lane visits and conversations outside residential buildings let residents raise everyday concerns where they happen — from stretches where rainwater gathers to the paths children take to school.',
        row2Heading: 'After the rain',
        row2Body:
          'Standing water alters the daily route to work, school, and the railway station. Monsoon inspections and emergency-response visits keep attention on pedestrian safety and drainage bottlenecks.',
      },
      planning: {
        title: 'Roads, Transport and Local Plans',
        row1Heading: 'From plans to the roadside',
        row1Body:
          'A drawing sets the route, while site visits reveal how commuters actually move along it. The walk to the bus stop, safe crossings, and everyday civic infrastructure all matter alongside major road works.',
        row2Heading: 'Local events and industry',
        row2Body:
          'Industry gatherings, leadership visits, and neighbourhood receptions connect local businesses with public planning. These same streets carry commuters, shoppers, and deliveries throughout the day.',
      },
      meetings: {
        title: 'Meetings with Officials',
        row1Heading: 'Across the table',
        row1Body:
          'Roundtable discussions and visits to police and municipal offices bring residents’ firsthand accounts into formal reviews. Clear locations and timings help focus follow-up work where it is needed most.',
        row2Heading: 'Putting a request in writing',
        row2Body:
          'Written submissions create a clear record of what was raised. Keeping a dated copy and reference number makes every subsequent follow-up with the concerned office more direct.',
      },
      journey: {
        title: 'A Journey in Public Life',
        row1Heading: 'A view from the stage',
        row1Body:
          'From wide public gatherings to smaller organisational meetings, direct dialogue shapes local priorities. Listening closely to raised concerns remains central to every stage address.',
        row2Heading: 'Workshops and the press',
        row2Body:
          'Workshops encourage shared discussion across groups, while press interactions carry civic issues beyond the meeting hall to the wider Nalasopara community.',
      },
      'health-sport': {
        title: 'Health, Sport and Civic Life',
        row1Heading: 'Donors and runners',
        row1Body:
          'Blood donation recognition, mental wellbeing awareness, and community runs bring residents together across generations — pairing physical fitness with care for mental health.',
        row2Heading: 'Walking together',
        row2Body:
          'Tricolour processions and civic marches unite residents and uniformed participants along the streets of Nalasopara, strengthening shared pride and community spirit.',
      },
      community: {
        title: 'Community Bonds',
        row1Heading: 'A wrist full of rakhis',
        row1Body:
          'Raksha Bandhan visits reflect lasting personal ties across neighbourhoods, marked by festive greetings, tilak, and colourful rakhis tied by families.',
        row2Heading: 'An evening welcome',
        row2Body:
          'Evening welcomes, family gatherings, and quiet moments alongside children capture the warmth and everyday closeness of local public life.',
      },
      festivals: {
        title: 'Faith and Festivals',
        row1Heading: 'Visits and offerings',
        row1Body:
          'Temple visits, community gatherings, and household Ganpati shrines honour shared cultural traditions, framed by floral garlands, lamps, and traditional offerings.',
        row2Heading: 'From home to the pandal',
        row2Body:
          'From intimate home prayers to larger Durga Puja pandals, seasonal celebrations bring together devotion, craftsmanship, and neighbourhood participation.',
      },
    },
    section02Strip: {
      label: 'Local projects',
      achhole: 'Achhole hospital site',
      flyovers: 'Railway flyovers',
      dp: 'Development plan',
    },
    section04Strip: {
      label: 'Public life',
      meetings: 'Meetings',
      workshops: 'Workshops',
      press: 'Press',
    },
    connect: {
      heading: 'Stay connected with Rajan Naik',
      search: 'Search',
      follow: 'Follow',
      joinHeading: 'Join #Teamrajannaik',
      joinDescription:
        'Nalasopara’s traditions bring us together. Your ideas can shape what comes next. Join Rajan Naik in building a better future, one neighbourhood at a time.',
      joinButton: 'Join Now',
      feedbackButton: 'Open Feedback Form',
      quickLinksHeading: 'Quick Links',
      feedbackHeading: 'Your Feedback',
      feedbackSummary: 'Tell us where an issue is and what change is needed.',
      contactHeading: 'Contact Rajan Naik',
      readMessage: 'Read my message',
      galleryCount: 'Photo gallery · 55',
      allSections: 'Quick Links',
      draftRequest: 'Share Feedback',
      backToTop: 'Back to top',
      privacyPolicy: 'Privacy Policy',
      verifiedPhoneLabel: 'Public contact',
      officialChannelsOnly: 'Verified public channels only',
      footerCopyrightSuffix: 'All rights reserved.',
    },
    teamForm: {
      joinTitle: 'Join #Teamrajannaik',
      feedbackTitle: 'Share Feedback',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Enter your full name',
      mobileLabel: 'Mobile number',
      mobilePlaceholder: '10-digit mobile number',
      contactLabel: 'Contact number or email',
      contactPlaceholder: 'Mobile number or email (optional)',
      placeLabel: 'Locality or nearby landmark',
      placePlaceholder: 'Area, road, or building name',
      joinNoteLabel: 'Feedback or suggestions (optional)',
      joinNotePlaceholder: 'Share any ideas or suggestions',
      feedbackNoteLabel: 'Your message',
      feedbackNotePlaceholder: 'Describe the issue and what change is needed',
      consentLabel: 'I understand this form does not currently submit to a server and only prepares a WhatsApp message or local .txt draft.',
      joinNotice: 'Automatic online registration is not configured yet. Share your details via WhatsApp or save a local draft.',
      feedbackNotice: 'Server-side storage is not configured yet. Your feedback stays local as a .txt draft or opens in WhatsApp.',
      joinMessagePrefix: 'I would like to join #Teamrajannaik.',
      shareWhatsapp: 'Send via WhatsApp',
      saveDraft: 'Save Draft',
      preparingLabel: 'Preparing...',
      savedToast: 'Your draft was saved locally on your device (not submitted to a server).',
      whatsappReadyToast: 'WhatsApp message prepared — select a recipient to send.',
      emptyWarning: 'Please complete the required fields.',
      invalidNameWarning: 'Please enter your full name (at least 2 characters).',
      invalidMobileWarning: 'Please enter a valid 10-digit mobile number.',
      invalidLocalityWarning: 'Please enter your locality or nearby landmark.',
      invalidMessageWarning: 'Please enter your message (at least 10 characters).',
      consentWarning: 'Please tick the consent box before continuing.',
      errorGeneric: 'Could not prepare the draft. Please try again.',
      close: 'Close',
    },
    privacy: {
      title: 'Privacy Policy',
      updatedLabel: 'Nalasopara Constituency Portal',
      close: 'Close',
      sections: [
        {
          heading: 'Form entries & local drafts',
          body: 'Forms on this site do not currently transmit or store personal information on an external server or database. Any feedback or volunteer draft is saved solely as a local UTF-8 .txt file on your device.',
        },
        {
          heading: 'Language preference & browser storage',
          body: 'Your selected language (Marathi, Hindi, or English) and whether you viewed the introductory letter are remembered locally in your browser. No advertising trackers are used.',
        },
        {
          heading: 'WhatsApp & external links',
          body: 'When you choose WhatsApp, Instagram, Facebook, or X, you leave this site and are covered by the privacy policies of those external platforms.',
        },
        {
          heading: 'Public contact',
          body: 'The constituency phone number displayed in the footer (9225147335) is sourced from the Palghar District public representative directory.',
        },
      ],
    },
    viewer: {
      counterSeparator: '/',
    },
    request: {
      title: 'Share Feedback',
      locationLabel: 'Location or nearby landmark',
      locationPlaceholder: 'Area, road, or building name',
      whenLabel: 'When the issue began',
      whenPlaceholder: 'Example: two weeks ago or a date',
      issueLabel: 'Issue and help needed',
      issuePlaceholder: 'Describe the issue and assistance requested',
      referenceLabel: 'Previous reference number',
      referencePlaceholder: 'Add if available',
      localNotice: 'This draft stays on your device. Saving it does not submit an online complaint.',
      saveButton: 'Save as a text file',
      savedFeedback: 'Your draft was saved as a UTF-8 text file on your device.',
      fileHeader: 'Feedback Draft — Rajan Naik, MLA · Nalasopara',
      fileLocation: 'Location or nearby landmark',
      fileWhen: 'When the issue began',
      fileIssue: 'Issue and help needed',
      fileReference: 'Previous reference number',
      fileSavedOn: 'Saved on',
      fileFooterNote: 'Note: This draft was created locally on your device. It does not register an official online complaint.',
      optionalTag: '(optional)',
      notProvided: 'Not provided',
      emptyWarning: 'Please enter at least a location or issue description before saving.',
    },
    infoModal: {
      close: 'Close',
      statusLabel: 'Status',
      localityLabel: 'Locality',
      agencyLabel: 'Agency',
      roleLabel: 'Role',
      lastVerifiedLabel: 'Record date',
      noteLabel: 'Details',
      sourceLink: 'View source',
      verifiedNote: 'Information shown here reflects available public records and reported coverage only.',
      electionsHeading: 'Election Records',
      votesLabel: 'Votes secured in 2024',
      marginLabel: 'Winning margin',
      constituencyLabel: 'Constituency number',
      officePhoneLabel: 'Public phone',
      meetingsTitle: 'Public Meetings & Journey',
      meetingsIntro: 'Available verified records of public life, meetings, and elections for Nalasopara constituency.',
      workshopsTitle: 'Workshops & Civic Participation',
      workshopsIntro: 'Community workshops, health initiatives, and public discussions captured across the 55-photo archive.',
      pressTitle: 'Press Interactions',
      pressIntro: 'Press gatherings and briefings documenting local infrastructure and civic issues.',
      openSectionPhotos: 'View photos in this section',
    },
    manogat: {
      dialogLabel: 'Message from Rajan Naik',
      label: 'Message',
      closeLabel: 'Close message',
      canvasAlt: 'Original Marathi letter from Rajan Naik',
      fallbackText: 'The message could not be displayed inline. You can open the original PDF.',
      openOriginal: 'Open original PDF',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetZoom: 'Reset zoom',
    },
    pwa: {
      bannerTitle: 'Rajan Naik',
      bannerSubtitle: 'MLA Nalasopara — Public Work, Development & Citizen Connect.',
      installButton: 'Install App',
      dismiss: 'Not now',
      menuLabel: 'Install App',
      iosTitle: 'Install on iPhone',
      iosStep1: 'Open this website in Safari.',
      iosStep2: 'Tap the Share icon.',
      iosStep3: 'Select Add to Home Screen.',
      iosStep4: 'Tap Add.',
      close: 'Close',
      offlineNotice: 'Offline mode — showing cached content.',
      offlineFormNote: 'You are currently offline. Please save a local draft and send it on WhatsApp once back online.',
    },
  },
};

export const LANGUAGE_OPTIONS: readonly { code: CompactLang; label: string; nativeLabel: string }[] = [
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'en', label: 'English', nativeLabel: 'English' },
] as const;
