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
  footer: {
    draftRequest: string;
    galleryCount: string;
    readMessage: string;
    allSections: string;
    backToTop: string;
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
}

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
      draftRequest: 'निवेदन लिहा',
      readMessage: 'मनोगत वाचा',
      galleryCount: 'छायाचित्रे · 56',
      backToTop: 'सुरुवातीला जा',
    },
    sections: {
      neighbourhoods: {
        title: 'नागरिकांच्या भेटीगाठी',
        row1Heading: 'दारातला संवाद',
        row1Body:
          'गल्लीतली भेट, इमारतीसमोरच्या गप्पा आणि पावसातली पाहणी. अशा भेटींमध्ये नागरिकांना आपल्या रोजच्या अडचणी प्रत्यक्ष जागेवर सांगता येतात.',
        row2Heading: 'पावसानंतरचे रस्ते',
        row2Body:
          'रस्त्यावर पाणी साचले की कामावर किंवा शाळेत जाण्यासाठी वाट बदलावी लागते. पादचाऱ्यांसमोरील ही अडचण या छायाचित्रांत दिसते.',
      },
      planning: {
        title: 'रस्ते, वाहतूक आणि स्थानिक नियोजन',
        row1Heading: 'आराखड्यापासून रस्त्यापर्यंत',
        row1Body:
          'आराखड्यात रस्ता दिसतो, तर प्रत्यक्ष भेटीत त्याचा वापर कसा होतो ते समजते. येथे आराखड्यांवरील चर्चा, रस्त्याची पाहणी आणि बससेवेचा कार्यक्रम दिसतो.',
        row2Heading: 'स्थानिक कार्यक्रम आणि उद्योग',
        row2Body:
          'उद्घाटन, उद्योग क्षेत्रातील कार्यक्रम आणि दिनदर्शिकेचे प्रकाशन या प्रसंगी राजन नाईक सहभागी झाले. खाली स्थानिक प्रकल्पांचे विषय स्वतंत्रपणे दिले आहेत.',
      },
      meetings: {
        title: 'अधिकाऱ्यांशी संवाद',
        row1Heading: 'बैठकीतील चर्चा',
        row1Body:
          'एका टेबलावर अनेकांना आपले म्हणणे मांडता येते. सामूहिक चर्चा, पोलीस कार्यालयाला भेट आणि सार्वजनिक कार्यक्रमातील संवाद या छायाचित्रांत दिसतो.',
        row2Heading: 'लेखी निवेदन',
        row2Body:
          'एकाच निवेदनाचे हस्तांतरण दोन वेगवेगळ्या कोनांतून पाहता येते. लेखी निवेदनामुळे पुढे पाठपुरावा करताना मूळ मागणीचा संदर्भ देता येतो.',
      },
      journey: {
        title: 'सार्वजनिक जीवनातील वाटचाल',
        row1Heading: 'व्यासपीठावरून',
        row1Body:
          'व्यासपीठावरून पाहिल्यावर समोर जमलेले श्रोते दिसतात. पुढील छायाचित्रांत राजन नाईक सभेत आणि लहान बैठकींमध्ये बोलताना दिसतात.',
        row2Heading: 'कार्यशाळा आणि माध्यमे',
        row2Body:
          'कार्यशाळा आणि पत्रकार भेटीत वेगवेगळ्या गटांशी संवाद होतो. व्यासपीठावरून हात जोडून केलेल्या नमस्काराने या मालिकेची सांगता होते.',
      },
      'health-sport': {
        title: 'आरोग्य, क्रीडा आणि नागरिकांचा सहभाग',
        row1Heading: 'रक्तदाते आणि धावपटू',
        row1Body:
          'रक्तदात्यांचा सन्मान, मानसिक आरोग्यावरील फलकासमोर दीपप्रज्वलन आणि धावपटूंचे समूहचित्र. प्रत्येक उपक्रमात सहभागाची वेगळी संधी मिळते.',
        row2Heading: 'एकत्र चालताना',
        row2Body:
          'तिरंगा घेऊन नागरिक आणि गणवेशातील सहभागी एकत्र चालताना दिसतात. काही छायाचित्रांत संपूर्ण मिरवणूक, तर काहींत सहभागींचे चेहरे दिसतात.',
      },
      community: {
        title: 'आपुलकीची नाती',
        row1Heading: 'मनगटावरच्या राख्या',
        row1Body:
          'एका छायाचित्रात राखी बांधतानाचा क्षण दिसतो. दुसऱ्यात राजन नाईक यांच्या मनगटावर रंगीबेरंगी राख्यांची रांग दिसते. प्रत्येक राखी एका भेटीची आठवण आहे.',
        row2Heading: 'घराच्या उंबरठ्यावर',
        row2Body:
          'दारात दोन महिला एकमेकींना कुंकू लावताना दिसतात. दुसऱ्या छायाचित्रात संध्याकाळी रस्त्यावर लोक जमले आहेत. स्वागताचे हे वेगवेगळे क्षण एकत्र पाहता येतात.',
      },
      festivals: {
        title: 'श्रद्धा आणि उत्सव',
        row1Heading: 'भेटी आणि नैवेद्य',
        row1Body:
          'मंदिरातील भेट आणि कार्यक्रमातील स्वागतानंतर घरच्या गणपतीची झलक दिसते. मूर्तीसमोर फुले आणि नैवेद्याची मांडणी केली आहे.',
        row2Heading: 'घरातून मंडपापर्यंत',
        row2Body:
          'हात जोडून केलेली प्रार्थना, फुलांनी सजवलेले देवस्थान आणि दुर्गापूजेचा मंडप. प्रत्येक ठिकाणच्या माळा, प्रकाशयोजना आणि सजावटीत वेगळेपण दिसते.',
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
    footer: {
      draftRequest: 'निवेदन लिहा',
      galleryCount: 'छायाचित्रे · 56',
      readMessage: 'मनोगत वाचा',
      allSections: 'सर्व विभाग',
      backToTop: 'सुरुवातीला जा',
    },
    viewer: {
      counterSeparator: '/',
    },
    request: {
      title: 'निवेदन लिहा',
      locationLabel: 'ठिकाण किंवा जवळची खूण',
      locationPlaceholder: 'उदा. परिसर, रस्ता किंवा इमारतीचे नाव',
      whenLabel: 'समस्या कधी सुरू झाली',
      whenPlaceholder: 'उदा. दोन आठवड्यांपासून किंवा तारीख',
      issueLabel: 'समस्या आणि अपेक्षित मदत',
      issuePlaceholder: 'तुमची अडचण आणि आवश्यक मदत थोडक्यात लिहा',
      referenceLabel: 'आधीचा संदर्भ क्रमांक',
      referencePlaceholder: 'उपलब्ध असल्यास लिहा',
      localNotice: 'मसुदा फक्त तुमच्या उपकरणावर राहील. जतन केल्याने तक्रार नोंदवली जात नाही.',
      saveButton: 'मसुदा जतन करा',
      savedFeedback: 'मसुदा फाइल म्हणून तुमच्या उपकरणावर जतन झाला आहे.',
      fileHeader: 'निवेदन मसुदा — राजन नाईक, आमदार · नालासोपारा',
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
      draftRequest: 'अनुरोध लिखें',
      readMessage: 'संदेश पढ़ें',
      galleryCount: 'छायाचित्र · 56',
      backToTop: 'ऊपर जाएँ',
    },
    sections: {
      neighbourhoods: {
        title: 'मोहल्लों में मुलाकातें',
        row1Heading: 'दरवाज़े पर संवाद',
        row1Body:
          'सँकरी गली में अभिवादन, इमारत के बाहर बातचीत और बारिश में पैदल निरीक्षण। ऐसी मुलाकातों में निवासी अपनी रोज़मर्रा की समस्याएँ सीधे उसी स्थान पर बता पाते हैं।',
        row2Heading: 'बारिश के बाद की सड़कें',
        row2Body:
          'सड़क पर पानी भरने से काम या स्कूल जाने का रास्ता बदलना पड़ता है। ये चित्र दिखाते हैं कि पैदल चलने वालों को किस परेशानी से गुज़रना पड़ता है।',
      },
      planning: {
        title: 'सड़कें, परिवहन और स्थानीय योजनाएँ',
        row1Heading: 'नक़्शे से सड़क तक',
        row1Body:
          'नक़्शा सड़क की दिशा दिखाता है, जबकि मौके का निरीक्षण बताता है कि लोग उसका उपयोग कैसे करते हैं। यहाँ योजनाओं की समीक्षा, सड़क निरीक्षण और बस सेवा कार्यक्रम शामिल हैं।',
        row2Heading: 'स्थानीय कार्यक्रम और उद्योग',
        row2Body:
          'इन चित्रों में राजन नाईक एक उद्घाटन, उद्योग क्षेत्र के कार्यक्रम और कैलेंडर विमोचन में शामिल दिखते हैं। स्थानीय परियोजनाओं के विषय नीचे अलग से दिए गए हैं।',
      },
      meetings: {
        title: 'अधिकारियों से संवाद',
        row1Heading: 'मेज़ के उस पार',
        row1Body:
          'एक साझा मेज़ पर कई आवाज़ें एक साथ सुनी जाती हैं। ये चित्र समूह चर्चा से लेकर पुलिस कार्यालय के दौरे और सार्वजनिक कार्यक्रम में हुए संवाद को दिखाते हैं।',
        row2Heading: 'लिखित निवेदन',
        row2Body:
          'दो चित्र एक ही दस्तावेज़ सौंपने के क्षण को अलग कोणों से दिखाते हैं। लिखित निवेदन से आगे अनुवर्ती कार्रवाई करते समय मूल माँग का संदर्भ उपलब्ध रहता है।',
      },
      journey: {
        title: 'सार्वजनिक जीवन का सफ़र',
        row1Heading: 'मंच से एक दृश्य',
        row1Body:
          'माइक के पीछे से सामने बैठे श्रोता दिखते हैं। अगले चित्रों में राजन नाईक मंच पर और छोटी बैठकों में संबोधित करते हुए दिखाई देते हैं।',
        row2Heading: 'कार्यशालाएँ और मीडिया',
        row2Body:
          'एक कार्यशाला और प्रेस भेंट के माध्यम से अलग-अलग समूहों से संवाद होता है। मंच से हाथ जोड़कर किए गए अभिवादन पर यह श्रृंखला पूरी होती है।',
      },
      'health-sport': {
        title: 'स्वास्थ्य, खेल और नागरिक भागीदारी',
        row1Heading: 'रक्तदाता और धावक',
        row1Body:
          'रक्तदाताओं का सम्मान, मानसिक स्वास्थ्य संबंधी प्रदर्शनी के पास दीप प्रज्वलन और धावकों का समूह चित्र। हर आयोजन भागीदारी का अलग अवसर देता है।',
        row2Heading: 'साथ चलते कदम',
        row2Body:
          'तिरंगा लिए निवासी और वर्दीधारी प्रतिभागी साथ चलते दिखते हैं। बड़े दृश्य आयोजन का विस्तार दिखाते हैं, जबकि नज़दीकी चित्र लोगों के चेहरे उभारते हैं।',
      },
      community: {
        title: 'अपनापन और रिश्ते',
        row1Heading: 'कलाइयों पर राखियाँ',
        row1Body:
          'एक चित्र में राखी बाँधने का पल कैद है। दूसरे में राजन नाईक की कलाई पर रंग-बिरंगी राखियों की कतार है — हर राखी एक स्नेहपूर्ण भेंट की याद है।',
        row2Heading: 'घर की चौखट पर',
        row2Body:
          'दरवाज़े पर दो महिलाएँ एक-दूसरे को तिलक लगाती दिखती हैं। अगले चित्र में शाम के समय सड़क पर लोग जुटे हैं। स्वागत के ये सहज पल जनसमूह से जुड़ते हैं।',
      },
      festivals: {
        title: 'आस्था और उत्सव',
        row1Heading: 'दर्शन और अर्पण',
        row1Body:
          'मंदिर भेंट और कार्यक्रम में स्वागत के बाद घर के गणपति की झलक दिखती है, जहाँ मूर्ति के सामने फूल और नैवेद्य सजाए गए हैं।',
        row2Heading: 'घर से पंडाल तक',
        row2Body:
          'हाथ जोड़कर प्रार्थना से लेकर फूलों से सजे देवस्थान और दुर्गा पूजा पंडाल तक का विस्तार। हर स्थान की मालाओं, रोशनी और सजावट की बारीकियाँ अलग हैं।',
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
    footer: {
      draftRequest: 'अनुरोध लिखें',
      galleryCount: 'छायाचित्र · 56',
      readMessage: 'संदेश पढ़ें',
      allSections: 'सभी अनुभाग',
      backToTop: 'ऊपर जाएँ',
    },
    viewer: {
      counterSeparator: '/',
    },
    request: {
      title: 'अनुरोध लिखें',
      locationLabel: 'स्थान या नज़दीकी पहचान',
      locationPlaceholder: 'उदा. क्षेत्र, सड़क या इमारत का नाम',
      whenLabel: 'समस्या कब शुरू हुई',
      whenPlaceholder: 'उदा. दो सप्ताह पहले या तिथि',
      issueLabel: 'समस्या और अपेक्षित सहायता',
      issuePlaceholder: 'समस्या और आवश्यक सहायता संक्षेप में लिखें',
      referenceLabel: 'पिछला संदर्भ क्रमांक',
      referencePlaceholder: 'उपलब्ध हो तो लिखें',
      localNotice: 'मसौदा केवल आपके उपकरण पर रहेगा। सहेजने से शिकायत दर्ज नहीं होती।',
      saveButton: 'मसौदा सहेजें',
      savedFeedback: 'मसौदा फ़ाइल आपके उपकरण पर सहेजी गई है।',
      fileHeader: 'अनुरोध मसौदा — राजन नाईक, विधायक · नालासोपारा',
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
      draftRequest: 'Draft a Request',
      readMessage: 'Read My Message',
      galleryCount: 'Photo Gallery · 56',
      backToTop: 'Back to Top',
    },
    sections: {
      neighbourhoods: {
        title: 'In the Neighbourhoods',
        row1Heading: 'At the doorstep',
        row1Body:
          'A greeting in a narrow lane, a conversation outside a building, a walk in the rain. These visits give residents a chance to describe everyday problems where they happen.',
        row2Heading: 'After the rain',
        row2Body:
          'Water across a street can change the route to work or school. The street photographs show what pedestrians have to navigate when the usual way through is flooded.',
      },
      planning: {
        title: 'Roads, Transport and Local Plans',
        row1Heading: 'From plans to the roadside',
        row1Body:
          'A drawing shows where a road goes. A site visit shows how people use it. These photographs bring together a review of plans, a roadside inspection and a bus ceremony.',
        row2Heading: 'Local events and industry',
        row2Body:
          'The second group follows Rajan Naik to a ribbon cutting, an industry gathering and a calendar presentation. The project topics below are listed separately from these events.',
      },
      meetings: {
        title: 'Meetings with Officials',
        row1Heading: 'Across the table',
        row1Body:
          'A roundtable brings several voices into the same room. The photographs move from a group discussion to a visit at a police office and a conversation during a public event.',
        row2Heading: 'Putting a request in writing',
        row2Body:
          'Two photographs capture the same document handover from different angles. A written submission gives the people raising an issue a record they can refer to when following up.',
      },
      journey: {
        title: 'A Journey in Public Life',
        row1Heading: 'A view from the stage',
        row1Body:
          'From behind the microphone, the audience fills the frame. The next photographs turn the camera around to show Rajan Naik speaking at the podium and in smaller meetings.',
        row2Heading: 'Workshops and the press',
        row2Body:
          'A workshop and a press gathering bring the conversation to different audiences. The sequence closes with a folded-hands greeting from the stage.',
      },
      'health-sport': {
        title: 'Health, Sport and Civic Life',
        row1Heading: 'Donors and runners',
        row1Body:
          'Blood donors hold their certificates, a lamp is lit beside a display on mental wellbeing, and runners gather for a team photo. Each scene offers a different way to take part.',
        row2Heading: 'Walking together',
        row2Body:
          'Along the procession route, residents carry the tricolour alongside uniformed participants. The wider views show the scale of the gathering, while the portraits pick out individual walkers.',
      },
      community: {
        title: 'Community Bonds',
        row1Heading: 'A wrist full of rakhis',
        row1Body:
          'One photograph catches the moment a rakhi is tied. In another, a whole row of colourful threads circles Rajan Naik’s wrist, each one a reminder of a separate greeting.',
        row2Heading: 'A welcome close to home',
        row2Body:
          'Two women exchange a tilak at a doorway. Later, an evening crowd gathers in the street. These small gestures of welcome connect the quieter portraits with the larger gatherings.',
      },
      festivals: {
        title: 'Faith and Festivals',
        row1Heading: 'Visits and offerings',
        row1Body:
          'The first photographs follow greetings at a temple and a gathering. The view then comes closer to a household Ganpati shrine, with flowers and offerings arranged before the idol.',
        row2Heading: 'From home to the pandal',
        row2Body:
          'The scene widens from folded hands in prayer to a floral shrine and a Durga Puja pandal. Look closely at the garlands, lighting and handmade details in each setting.',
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
    footer: {
      draftRequest: 'Draft a Request',
      galleryCount: 'Photo Gallery · 56',
      readMessage: 'Read My Message',
      allSections: 'All Sections',
      backToTop: 'Back to Top',
    },
    viewer: {
      counterSeparator: '/',
    },
    request: {
      title: 'Draft a Request',
      locationLabel: 'Location or nearby landmark',
      locationPlaceholder: 'Area, road, or building name',
      whenLabel: 'When the issue began',
      whenPlaceholder: 'Example: two weeks ago or a date',
      issueLabel: 'Issue and help needed',
      issuePlaceholder: 'Describe the issue and assistance requested',
      referenceLabel: 'Previous reference number',
      referencePlaceholder: 'Add if available',
      localNotice: 'This draft stays on your device. Saving it does not submit a complaint.',
      saveButton: 'Save as a text file',
      savedFeedback: 'Your draft was saved as a UTF-8 text file on your device.',
      fileHeader: 'Request Draft — Rajan Naik, MLA · Nalasopara',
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
      workshopsIntro: 'Community workshops, health initiatives, and public discussions captured across the 56-photo archive.',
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
  },
};

export const LANGUAGE_OPTIONS: readonly { code: CompactLang; label: string; nativeLabel: string }[] = [
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'en', label: 'English', nativeLabel: 'English' },
] as const;
