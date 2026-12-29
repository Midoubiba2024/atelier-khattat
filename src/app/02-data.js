  // ------------------------------------------------------------------ bibliothèque de textes
  // [texte arabe, sens ou transcription en français, texte vocalisé (tashkīl) s'il n'est pas déjà dans le texte]
  const LIBRARY = [
    { id: 'formules', fr: 'Formules', items: [
      ['بسم الله الرحمن الرحيم', 'Au nom de Dieu, le Tout Miséricordieux, le Très Miséricordieux', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'],
      ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'La basmala, entièrement vocalisée'],
      ['الحمد لله', 'Louange à Dieu', 'الْحَمْدُ لِلَّهِ'], ['سبحان الله', 'Gloire à Dieu', 'سُبْحَانَ اللَّهِ'], ['الله أكبر', 'Dieu est le plus grand', 'اللَّهُ أَكْبَرُ'],
      ['لا إله إلا الله', 'Il n’y a de dieu que Dieu', 'لَا إِلَٰهَ إِلَّا اللَّهُ'], ['ما شاء الله', 'Ce que Dieu a voulu', 'مَا شَاءَ اللَّهُ'], ['إن شاء الله', 'Si Dieu le veut', 'إِنْ شَاءَ اللَّهُ'],
      ['بارك الله فيك', 'Que Dieu te bénisse', 'بَارَكَ اللَّهُ فِيكَ'], ['جزاك الله خيرا', 'Que Dieu te récompense par le bien', 'جَزَاكَ اللَّهُ خَيْرًا'], ['توكلت على الله', 'Je m’en remets à Dieu', 'تَوَكَّلْتُ عَلَى اللَّهِ'],
      ['أستغفر الله', 'Je demande pardon à Dieu', 'أَسْتَغْفِرُ اللَّهَ'], ['لا حول ولا قوة إلا بالله', 'Il n’y a de force ni de puissance qu’en Dieu', 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'],
      ['سبحان الله وبحمده', 'Gloire et louange à Dieu', 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ'], ['السلام عليكم ورحمة الله وبركاته', 'Que la paix, la miséricorde de Dieu et Ses bénédictions soient sur vous', 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ'],
      ['الله', 'Allah', 'اللَّه'], ['محمد رسول الله', 'Muhammad est le messager de Dieu', 'مُحَمَّدٌ رَسُولُ اللَّهِ']
    ] },
    { id: 'versets', fr: 'Versets courts', items: [
      ['إِنَّ مَعَ الْعُسْرِ يُسْرًا', 'Avec la difficulté vient la facilité (Coran 94:6)'],
      ['وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ', 'Ma réussite ne dépend que de Dieu (Coran 11:88)'],
      ['رَبِّ زِدْنِي عِلْمًا', 'Seigneur, accrois ma science (Coran 20:114)'],
      ['حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', 'Dieu nous suffit, Il est notre meilleur garant (Coran 3:173)'],
      ['أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', 'C’est par l’évocation de Dieu que les cœurs s’apaisent (Coran 13:28)'],
      ['وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ', 'Il est avec vous où que vous soyez (Coran 57:4)'],
      ['فَاذْكُرُونِي أَذْكُرْكُمْ', 'Souvenez-vous de Moi, Je Me souviendrai de vous (Coran 2:152)'],
      ['إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', 'Dieu est avec les patients (Coran 2:153)'],
      ['وَاللَّهُ خَيْرُ الرَّازِقِينَ', 'Dieu est le meilleur des pourvoyeurs (Coran 62:11)'],
      ['اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ', 'Dieu est la lumière des cieux et de la terre (Coran 24:35)'],
      ['قُلْ هُوَ اللَّهُ أَحَدٌ', 'Dis : Il est Dieu, Unique (Coran 112:1)'],
      ['وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ', 'Ton Seigneur t’accordera Ses faveurs, et tu seras satisfait (Coran 93:5)'],
      ['وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ', 'De l’eau Nous avons fait toute chose vivante (Coran 21:30)'],
      ['هَٰذَا مِن فَضْلِ رَبِّي', 'Ceci est une grâce de mon Seigneur (Coran 27:40)'],
      ['وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', 'Seigneur, fais-leur miséricorde comme ils m’ont élevé tout petit (Coran 17:24)'],
      ['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً', 'Seigneur, accorde-nous une belle part ici-bas et dans l’au-delà (Coran 2:201)'],
      ['رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ', 'Seigneur, fais de nos épouses et de nos enfants la joie de nos yeux (Coran 25:74)']
    ] },
    { id: 'voeux', fr: 'Vœux et fêtes', items: [
      ['عيد مبارك', 'Bonne fête de l’Aïd', 'عِيدٌ مُبَارَكٌ'], ['عيد سعيد', 'Joyeuse fête', 'عِيدٌ سَعِيدٌ'], ['عيد أضحى مبارك', 'Bonne fête de l’Aïd al-Adha', 'عِيدُ أَضْحًى مُبَارَكٌ'],
      ['رمضان كريم', 'Ramadan généreux', 'رَمَضَانُ كَرِيمٌ'], ['رمضان مبارك', 'Ramadan béni', 'رَمَضَانُ مُبَارَكٌ'], ['كل عام وأنتم بخير', 'Bonne année à vous, vœu de toutes les fêtes', 'كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ'],
      ['تقبل الله منا ومنكم', 'Que Dieu accepte nos œuvres et les vôtres', 'تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ'], ['مبروك', 'Félicitations', 'مَبْرُوك'], ['ألف مبروك', 'Mille félicitations', 'أَلْفُ مَبْرُوكٍ'],
      ['عيد ميلاد سعيد', 'Joyeux anniversaire', 'عِيدُ مِيلَادٍ سَعِيدٌ'], ['سنة سعيدة', 'Bonne année', 'سَنَةٌ سَعِيدَةٌ'], ['حج مبرور', 'Pèlerinage agréé', 'حَجٌّ مَبْرُورٌ'],
      ['بالرفاء والبنين', 'Vœu de mariage : entente et descendance', 'بِالرِّفَاءِ وَالْبَنِينَ'], ['بارك الله لكما وبارك عليكما', 'Que Dieu vous bénisse tous les deux (vœu aux mariés)', 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا'],
      ['أهلاً وسهلاً', 'Bienvenue', 'أَهْلًا وَسَهْلًا'], ['مرحباً', 'Bonjour, bienvenue', 'مَرْحَبًا'], ['شكراً', 'Merci', 'شُكْرًا'], ['الحمد لله على السلامة', 'Heureux de vous voir sain et sauf', 'الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ']
    ] },
    { id: 'mots', fr: 'Mots et valeurs', items: [
      ['حب', 'Amour', 'حُبّ'], ['سلام', 'Paix', 'سَلَام'], ['أمل', 'Espoir', 'أَمَل'], ['صبر', 'Patience', 'صَبْر'], ['نور', 'Lumière', 'نُور'], ['حرية', 'Liberté', 'حُرِّيَّة'],
      ['سعادة', 'Bonheur', 'سَعَادَة'], ['إيمان', 'Foi', 'إِيمَان'], ['رحمة', 'Miséricorde', 'رَحْمَة'], ['حكمة', 'Sagesse', 'حِكْمَة'], ['علم', 'Savoir', 'عِلْم'], ['كرم', 'Générosité', 'كَرَم'],
      ['وفاء', 'Fidélité', 'وَفَاء'], ['جمال', 'Beauté', 'جَمَال'], ['قوة', 'Force', 'قُوَّة'], ['تواضع', 'Humilité', 'تَوَاضُع'], ['سكينة', 'Sérénité', 'سَكِينَة'], ['بركة', 'Bénédiction', 'بَرَكَة'],
      ['الخط العربي', 'La calligraphie arabe', 'الْخَطُّ الْعَرَبِيُّ'], ['فن', 'Art', 'فَنّ'], ['وطن', 'Patrie', 'وَطَن'], ['أم', 'Mère', 'أُمّ'], ['أب', 'Père', 'أَب'], ['عائلة', 'Famille', 'عَائِلَة']
    ] },
    { id: 'garcons', fr: 'Prénoms de garçons', items: [
      ['محمد', 'Mohammed', 'مُحَمَّد'], ['أحمد', 'Ahmed', 'أَحْمَد'], ['علي', 'Ali', 'عَلِيّ'], ['يوسف', 'Youssef', 'يُوسُف'], ['عمر', 'Omar', 'عُمَر'], ['آدم', 'Adam', 'آدَم'],
      ['إبراهيم', 'Ibrahim', 'إِبْرَاهِيم'], ['ياسين', 'Yassine', 'يَاسِين'], ['حمزة', 'Hamza', 'حَمْزَة'], ['إلياس', 'Ilyès', 'إِلْيَاس'], ['كريم', 'Karim', 'كَرِيم'], ['سليمان', 'Soulaymane', 'سُلَيْمَان'],
      ['ريان', 'Rayane', 'رَيَّان'], ['أمين', 'Amine', 'أَمِين'], ['زكرياء', 'Zakaria', 'زَكَرِيَّاء'], ['عثمان', 'Othmane', 'عُثْمَان'], ['بلال', 'Bilal', 'بِلَال'], ['مصطفى', 'Moustafa', 'مُصْطَفَى'],
      ['خالد', 'Khaled', 'خَالِد'], ['حمادي', 'Hamadi'], ['سامي', 'Sami', 'سَامِي'], ['نور الدين', 'Noureddine', 'نُورُ الدِّين'], ['عبد الله', 'Abdallah', 'عَبْدُ اللَّه'], ['إسماعيل', 'Ismaïl', 'إِسْمَاعِيل'], ['أنس', 'Anas', 'أَنَس']
    ] },
    { id: 'filles', fr: 'Prénoms de filles', items: [
      ['مريم', 'Maryam', 'مَرْيَم'], ['فاطمة', 'Fatima', 'فَاطِمَة'], ['عائشة', 'Aïcha', 'عَائِشَة'], ['خديجة', 'Khadija', 'خَدِيجَة'], ['ليلى', 'Leïla', 'لَيْلَى'], ['سارة', 'Sarah', 'سَارَة'],
      ['نور', 'Nour', 'نُور'], ['ياسمين', 'Yasmine', 'يَاسَمِين'], ['إيناس', 'Inès', 'إِينَاس'], ['هند', 'Hind', 'هِنْد'], ['سلمى', 'Salma', 'سَلْمَى'], ['لينا', 'Lina', 'لِينَا'],
      ['آية', 'Aya', 'آيَة'], ['زينب', 'Zineb', 'زَيْنَب'], ['سعاد', 'Souad', 'سُعَاد'], ['أمينة', 'Amina', 'أَمِينَة'], ['رانيا', 'Rania', 'رَانِيَا'], ['صفية', 'Safia', 'صَفِيَّة'],
      ['هاجر', 'Hajar', 'هَاجَر'], ['نادية', 'Nadia', 'نَادِيَة'], ['سلوى', 'Salwa', 'سَلْوَى'], ['جميلة', 'Jamila', 'جَمِيلَة'], ['لمياء', 'Lamia', 'لَمْيَاء'], ['دنيا', 'Donia', 'دُنْيَا'], ['مليكة', 'Malika', 'مَلِيكَة']
    ] },
    { id: 'maison', fr: 'Maison et famille', items: [
      ['بيتي جنتي', 'Ma maison est mon paradis', 'بَيْتِي جَنَّتِي'], ['أهلاً بكم في بيتنا', 'Bienvenue chez nous', 'أَهْلًا بِكُمْ فِي بَيْتِنَا'], ['اللهم بارك في هذا البيت', 'Seigneur, bénis cette maison', 'اللَّهُمَّ بَارِكْ فِي هَٰذَا الْبَيْتِ'],
      ['الجنة تحت أقدام الأمهات', 'Le paradis est sous les pieds des mères', 'الْجَنَّةُ تَحْتَ أَقْدَامِ الْأُمَّهَاتِ'], ['العائلة نعمة', 'La famille est une grâce', 'الْعَائِلَةُ نِعْمَةٌ'], ['البيت السعيد', 'La maison heureuse', 'الْبَيْتُ السَّعِيدُ']
    ] },
    { id: 'proverbes', fr: 'Proverbes et poésie', items: [
      ['العلم نور', 'Le savoir est lumière', 'الْعِلْمُ نُورٌ'], ['الصبر مفتاح الفرج', 'La patience est la clé du soulagement', 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ'], ['من جد وجد', 'Qui s’applique réussit', 'مَنْ جَدَّ وَجَدَ'],
      ['الوقت كالسيف', 'Le temps est comme un sabre', 'الْوَقْتُ كَالسَّيْفِ'], ['خير الكلام ما قل ودل', 'La meilleure parole est brève et juste', 'خَيْرُ الْكَلَامِ مَا قَلَّ وَدَلَّ'], ['القناعة كنز لا يفنى', 'La sobriété est un trésor inépuisable', 'الْقَنَاعَةُ كَنْزٌ لَا يَفْنَى'],
      ['لكل مجتهد نصيب', 'Tout effort a sa récompense', 'لِكُلِّ مُجْتَهِدٍ نَصِيبٌ'], ['الصديق وقت الضيق', 'L’ami se révèle dans l’épreuve', 'الصَّدِيقُ وَقْتَ الضِّيقِ'], ['يد واحدة لا تصفق', 'Une seule main ne peut applaudir', 'يَدٌ وَاحِدَةٌ لَا تُصَفِّقُ'],
      ['اطلبوا العلم من المهد إلى اللحد', 'Cherchez le savoir du berceau à la tombe', 'اطْلُبُوا الْعِلْمَ مِنَ الْمَهْدِ إِلَى اللَّحْدِ'],
      ['الخيل والليل والبيداء تعرفني\nوالسيف والرمح والقرطاس والقلم', 'Al-Mutanabbi (Xe siècle) : « Les chevaux, la nuit et le désert me connaissent, et le sabre, la lance, le papier et la plume »', 'الْخَيْلُ وَاللَّيْلُ وَالْبَيْدَاءُ تَعْرِفُنِي\nوَالسَّيْفُ وَالرُّمْحُ وَالْقِرْطَاسُ وَالْقَلَمُ'],
      ['دع الأيام تفعل ما تشاء\nوطب نفسا إذا حكم القضاء', 'Al-Shāfiʿī (IXe siècle) : « Laisse les jours faire ce qu’ils veulent, et garde l’âme sereine quand le destin décide »', 'دَعِ الْأَيَّامَ تَفْعَلُ مَا تَشَاءُ\nوَطِبْ نَفْسًا إِذَا حَكَمَ الْقَضَاءُ']
    ] }
  ];
  // tashkīl des textes d'exemple absents de la bibliothèque (modèles, exemples rapides) : « Ajouter le tashkīl » les reconnaît
  const TK_EXTRA = [
    'السَّلَامُ عَلَيْكُمْ',
    'الْمُلْكُ لِلَّهِ',
    'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ',
    'لَا غَالِبَ إِلَّا اللَّهُ',
    'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ الرَّحْمَٰنِ الرَّحِيمِ مَالِكِ يَوْمِ الدِّينِ',
    'اللَّهُ\nالرَّحْمَٰنُ الرَّحِيمُ الْمَلِكُ الْقُدُّوسُ السَّلَامُ\nالْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ\nالْغَفَّارُ الْقَهَّارُ الْوَهَّابُ الرَّزَّاقُ الْفَتَّاحُ الْعَلِيمُ الْقَابِضُ الْبَاسِطُ الْخَافِضُ الرَّافِعُ',
    'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ\nالْحَيُّ الْقَيُّومُ\nلَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ\nمَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ\nوَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    'مَكَارِمُ الْأَخْلَاقِ فِي الْقُرْآنِ\nوَقُولُوا لِلنَّاسِ حُسْنًا\nوَلَا تَجَسَّسُوا\nوَأَوْفُوا الْكَيْلَ\nادْفَعْ بِالَّتِي هِيَ أَحْسَنُ\nوَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا\nوَاخْفِضْ جَنَاحَكَ لِلْمُؤْمِنِينَ\nوَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ\nاعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ\nوَقُولُوا قَوْلًا سَدِيدًا\nخُذِ الْعَفْوَ',
    'اللَّهُ\nالرَّحْمَٰنُ\nالرَّحِيمُ\nالْمَلِكُ\nالْقُدُّوسُ\nالسَّلَامُ\nالْمُؤْمِنُ\nالْمُهَيْمِنُ\nالْعَزِيزُ\nالْجَبَّارُ\nالْمُتَكَبِّرُ\nالْخَالِقُ\nالْبَارِئُ\nالْمُصَوِّرُ\nالْغَفَّارُ\nالْقَهَّارُ\nالْوَهَّابُ\nالرَّزَّاقُ\nالْفَتَّاحُ\nالْعَلِيمُ\nالْقَابِضُ\nالْبَاسِطُ\nالْخَافِضُ\nالرَّافِعُ\nالْمُعِزُّ',
    'الْحَمْدُ لِلَّهِ الَّذِي لَهُ مَا فِي السَّمَاوَاتِ\nوَمَا فِي الْأَرْضِ وَلَهُ الْحَمْدُ فِي الْآخِرَةِ\nوَهُوَ الْحَكِيمُ الْخَبِيرُ\n\nيَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا\nوَمَا يَنْزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا\nوَهُوَ الرَّحِيمُ الْغَفُورُ',
    'يَا اللَّهُ',
    'هُوَ',
    'عَبْدُ اللَّهِ\nالْمُظَفَّرُ دَائِمًا',
    'رَوَائِع',
    'أَحْمَدُ وَمَرْيَمُ',
    'الْعَائِلَة',
    'بِسْمِ اللَّهِ',
    'رِسَالَةٌ إِلَى صَدِيقٍ',
    'الْبَحْرُ الْأَزْرَقُ',
    'انْظُرْ إِلَى الْجَمَالِ',
    'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    'مَطْعَمُ الْأَنْدَلُسِ',
    'مَكْتَبَة',
    'الْحَمْدُ\nلِلَّهِ رَبِّ\nالْعَالَمِينَ',
    'اللَّهُ\nالرَّحْمَٰنُ الرَّحِيمُ الْمَلِكُ الْقُدُّوسُ السَّلَامُ\nالْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ',
    'اللَّهُ\nسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ\nاللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',
    'اللَّهُ\nالرَّحْمَٰنُ\nالرَّحِيمُ\nالْمَلِكُ\nالْقُدُّوسُ\nالسَّلَامُ\nالْمُؤْمِنُ\nالْمُهَيْمِنُ\nالْعَزِيزُ',
    'الْحِكْمَةُ'
  ];

  // ------------------------------------------------------------------ modèles de tableaux (compositions originales)
  const MTHEMES = [
    ['all', 'Tous', 'Toutes les compositions : chaque aperçu est dessiné par l’atelier avec votre phrase ou avec l’exemple du modèle.'],
    ['classique', 'Tableaux classiques', 'Les grands genres de la calligraphie : shamsa, levha, musanna, mihrab, qitʿa, page enluminée.'],
    ['medaillon', 'Médaillons et sceaux', 'Compositions circulaires et fermées : médaillons, sceaux, rosaces, étoiles, couronnes.'],
    ['compositions', 'Compositions', 'La phrase organise tout le tableau : pyramide, œuf, goutte, médaillons en anneaux, mosaïques de tuiles, rosaces en miroir, tughra, hilye.'],
    ['figures', 'Figures', 'La phrase dessine une figure : barque, poisson, oiseau, papillon, mosquée, lampe, lanterne, vase, croissant, étoile, arbre, tulipe, grenade. Écrivez votre texte : la silhouette se remplit, la bordure et les détails la dessinent.'],
    ['versets', 'Versets et invocations', 'Pour une invocation ou un verset court, avec des compositions sobres et lisibles.'],
    ['prenoms', 'Prénoms', 'Pour un prénom : cœur, relief, néon, miroir, autocollant, pastel.'],
    ['fetes', 'Fêtes et vœux', 'Cartes de vœux : Aïd, Ramadan, anniversaire, nouvel an, félicitations.'],
    ['mariage', 'Mariage et famille', 'Vœux aux mariés, prénoms du couple, bénédiction de la maison.'],
    ['geometrique', 'Géométrique', 'Zellige, mosaïque, arabesque : la phrase au cœur d’un décor géométrique.'],
    ['moderne', 'Moderne', 'Affiche, néon, pixel, relief, minimal : des compositions contemporaines.'],
    ['decoupe', 'Découpe et gravure', 'Pensés pour la découpe laser, le vinyle, la gravure et les enseignes (fichiers SVG découpe et DXF).'],
    ['mine', 'Mes modèles', 'Vos modèles : vos réglages enregistrés et les styles imités d’après vos images.']
  ];
  const MODELS = [];
  function M(theme, id, name, note, ex, look) { MODELS.push({ theme, id, name, note, ex, look }); }
  const SHADOW = (o, d, b) => ({ on: true, color: '#000000', opacity: o, dist: d, blur: b });
  const ROSE_GOLD = ['#F7D1C4', '#D48C7B', '#8E5244', '#EAB5A6'];
  const SILVER = ['#FFFFFF', '#D0D4DC', '#737985', '#E8EBF0'];
  const COPPER = ['#F5C092', '#B8733A', '#6E3814', '#DF9B62'];
  // Tableaux classiques
  M('classique', 'shamsa', 'Shamsa dorée', 'Le « petit soleil » des frontispices : la phrase tourne en cercle d’or sur fond noir, bordée d’un double filet.', 'بسم الله الرحمن الرحيم',
    { font: 'layla-thuluth', shape: { type: 'circle', cover: 96, ring: 'double', ringW: 6 }, fill: LIN(GOLD2), bg: RAD(['#262626', '#000000']), shadow: SHADOW(0.5, 3, 6), format: 'square' });
  M('classique', 'levha', 'Levha ottomane', 'Panneau horizontal des mosquées ottomanes : une ligne de thuluth en or sur vert profond, dans un double filet.', 'الحمد لله',
    { font: 'layla-thuluth', fill: LIN(GOLD), bg: SOL('#0B3B2E'), fx: { weight: 0.8 }, frame: { type: 'rect', width: 1.4, double: true, pad: 20, fit: 'page' }, format: 'banner' });
  M('classique', 'musanna', 'Musanna (miroir)', 'La phrase se reflète sur elle-même autour d’un axe : une symétrie très prisée des calligraphes ottomans, ici dans un médaillon.', 'ما شاء\nالله',
    { font: 'aref-ruqaa-bold', align: 'left', shape: { repeat: 'mirror', mgap: 2 }, fill: SOL('#1B1712'), bg: LIN(PARCH), frame: { type: 'circle', width: 1.4, double: true, pad: 14 }, format: 'square' });
  M('classique', 'mihrab', 'Mihrab', 'La niche de prière : l’arc brisé encadre la phrase, sur un fond lapis semé d’étoiles.', 'الله نور\nالسماوات\nوالأرض',
    { font: 'amiri-bold', fill: LIN(GOLD2), bg: SOL('#0E1A3A'), frame: { type: 'arch', width: 1.8, double: true, pad: 18 }, pattern: { type: 'stars8', color: '#c9a227', opacity: 0.12, scale: 10 }, format: 'portrait' });
  M('classique', 'qita', 'Qitʿa à deux lignes', 'Petit panneau de deux lignes sur papier crème, voyelles à l’encre rouge comme dans les cahiers des maîtres.', 'اَلْعِلْمُ نُورٌ\nوَالْجَهْلُ ظَلَامٌ',
    { font: 'kitab-bold', fill: SOL('#1B1712'), bg: SOL('#F4EAD5'), fx: { marks: { on: true, color: '#b3261e' } }, frame: { type: 'rect', width: 1, pad: 20 }, lineHeight: 1.45, harakat: true, format: 'portrait' });
  M('classique', 'enluminure', 'Page enluminée', 'Or en dégradé, points et voyelles à l’encre rouge, cartouche à double filet : l’esprit des manuscrits enluminés.', 'وَقُلْ رَبِّ زِدْنِي عِلْمًا',
    { font: 'amiri-bold', fill: LIN(GOLD2), bg: LIN(PARCH), fx: { marks: { on: true, color: '#b3261e' }, dots: { on: true, color: '#b3261e' } }, frame: { type: 'cartouche', width: 1.6, double: true, pad: 18 }, harakat: true, format: 'landscape' });
  M('classique', 'kufi-ancien', 'Inscription koufique', 'Les lettres anguleuses des premières inscriptions, terre cuite sur pierre de sable.', 'الملك لله',
    { font: 'qahiri', fill: SOL('#8C3B1F'), bg: SOL('#E8D5B0'), frame: { type: 'rect', width: 2, pad: 14 }, pattern: { type: 'hex', color: '#8c3b1f', opacity: 0.08, scale: 8 }, format: 'landscape' });
  M('classique', 'maghribi', 'Maghribi andalou', 'L’écriture d’Afrique du Nord et d’Andalousie, encre brune sur papier ancien, points rouges.', 'بسم الله الرحمن الرحيم',
    { font: 'bouazzi-maghribi', fill: SOL('#2B2118'), bg: LIN(['#F4E8CF', '#E3CFA2']), fx: { dots: { on: true, color: '#a8321e' } }, frame: { type: 'round', width: 1.2, pad: 16 }, format: 'landscape' });
  M('classique', 'diwani', 'Diwani impérial', 'L’écriture des firmans ottomans, enlacée et légèrement cintrée, en or sur bordeaux, dans un cartouche à double filet.', 'توكلت على الله',
    { font: 'layla-diwani', fx: { weight: 1.5 }, shape: { type: 'bridge', height: 30 }, fill: LIN(GOLD2), bg: RAD(['#6B1A2C', '#2A0810']), frame: { type: 'cartouche', width: 1.6, double: true, pad: 16 }, format: 'landscape' });
  M('classique', 'nastaliq', 'Nastaʿlīq persan', 'L’écriture suspendue des poètes persans, sur papier crème moucheté d’or.', 'الصبر مفتاح الفرج',
    { font: 'gulzar', fill: SOL('#22303C'), bg: RAD(['#FBF6EC', '#EFE2C8']), pattern: { type: 'dots', color: '#b08a52', opacity: 0.18, scale: 5 }, frame: { type: 'round', width: 1, pad: 18 }, format: 'landscape' });
  M('classique', 'nastaliq-iran', 'Nastaʿlīq d’Iran', 'IranNastaliq en or sur bleu nuit, dans un cartouche à double filet.', 'الصبر مفتاح الفرج',
    { font: 'iran-nastaliq', fill: LIN(GOLD2), bg: RAD(['#1B2A5C', '#070B1A']), frame: { type: 'cartouche', width: 1.5, double: true, pad: 18 }, format: 'landscape' });
  M('classique', 'maghribi-assile', 'Maghribi Assile', 'Écriture marocaine contemporaine aux courbes amples, or sur vert profond.', 'الحمد لله',
    { font: 'maghribi-assile-bold', fill: LIN(GOLD2), bg: SOL('#0B3B2E'), frame: { type: 'round', width: 1.4, double: true, pad: 18 }, format: 'landscape' });
  M('classique', 'tahriri-poeme', 'Manuscrit tahrīrī', 'Écriture cursive au calame sur parchemin, encre sépia et double filet fin.', 'العلم نور',
    { font: 'ir-dastnevis', fill: SOL('#3B2616'), bg: LIN(PARCH), frame: { type: 'rect', width: 1, double: true, pad: 20 }, format: 'landscape' });
  M('classique', 'kiswa', 'Kiswa impériale', 'Or brillant sur velours noir semé d’étoiles d’or, double cadre monumental en thuluth.', 'بسم الله الرحمن الرحيم',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), pattern: { type: 'stars8', color: '#d4a537', opacity: 0.09, scale: 9 }, frame: { type: 'rect', width: 1.8, double: true, pad: 22 }, shadow: SHADOW(0.55, 4, 8), format: 'landscape' });
  M('classique', 'frontispice-mamelouk', 'Frontispice mamelouk', 'Or en dégradé et voyelles rubis sur lapis profond, cartouche double sur panneau enluminé.', 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ',
    { font: 'amiri-bold', fill: LIN(GOLD2), bg: RAD(['#162A5A', '#081024']), fx: { marks: { on: true, color: '#d63b3b' } }, pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.14, scale: 8 }, frame: { type: 'cartouche', width: 1.8, double: true, pad: 18, ink: false, color: '#D4A537', panelOn: true, panel: '#0d1b3d' }, harakat: true, format: 'landscape' });
  M('classique', 'coupole-ispahan', 'Coupole d’Ispahan', 'Or lumineux sur turquoise de faïence persane, octogone à double filet et étoiles d’or.', 'سبحان الله وبحمده',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.13, scale: 9 }, frame: { type: 'octagon', width: 1.8, double: true, pad: 18, panelOn: true, panel: '#0a3a45' }, shadow: SHADOW(0.45, 3, 7), format: 'square' });
  M('classique', 'ceramique-iznik', 'Céramique d’Iznik', 'Bleu cobalt et points carmin sur faïence ivoire, cadre festonné turquoise.', 'الحمد لله',
    { font: 'aref-ruqaa-bold', fill: SOL('#103778'), bg: SOL('#FFFDF7'), fx: { dots: { on: true, color: '#C62828' } }, pattern: { type: 'stars8', color: '#1BA3A3', opacity: 0.14, scale: 8 }, frame: { type: 'scallop', width: 1.6, double: true, pad: 18, ink: false, color: '#1BA3A3', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('classique', 'enluminure-safavide', 'Enluminure safavide', 'IranNastaliq doré sur grenat royal, semis de points d’or et cartouche à double filet.', 'الصبر مفتاح الفرج',
    { font: 'iran-nastaliq', fill: LIN(GOLD2), bg: RAD(['#5C1628', '#22060D']), pattern: { type: 'dots', color: '#e3c06a', opacity: 0.2, scale: 5 }, frame: { type: 'cartouche', width: 1.5, double: true, pad: 18 }, shadow: SHADOW(0.45, 3, 6), format: 'landscape' });
  M('classique', 'alhambra-grenade', 'Alhambra de Grenade', 'Maghribi Assile terre cuite sous une arche double dorée, pierre de sable et trame hexagonale.', 'لا غالب إلا الله',
    { font: 'maghribi-assile-bold', fill: SOL('#7A2E1A'), bg: LIN(['#F5E6C8', '#E2C693']), pattern: { type: 'hex', color: '#8c3b1f', opacity: 0.1, scale: 8 }, frame: { type: 'arch', width: 1.8, double: true, pad: 18, ink: false, color: '#9A7420', panelOn: true, panel: '#fbf4e2' }, format: 'portrait' });
  M('classique', 'kairouan-dore', 'Kairouan doré', 'Maghribi d’Afrique du Nord en or sur vert profond, semé d’étoiles à huit branches.', 'ما شاء الله',
    { font: 'bouazzi-maghribi', fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.11, scale: 9 }, frame: { type: 'round', width: 1.5, double: true, pad: 18 }, shadow: SHADOW(0.4, 3, 6), format: 'landscape' });
  M('classique', 'damas-cuivre', 'Damas cuivre et nuit', 'Cuivre ciselé sur nuit profonde, cartouche à double filet en thuluth.', 'توكلت على الله',
    { font: 'layla-thuluth', fill: LIN(COPPER), bg: RAD(['#1B2438', '#080B14']), frame: { type: 'cartouche', width: 1.6, double: true, pad: 18 }, shadow: SHADOW(0.5, 4, 8), format: 'landscape' });
  M('classique', 'samarcande-turquoise', 'Samarcande turquoise', 'Kufi mamelouk doré sur turquoise céleste, nid d’abeille d’or et double filet.', 'الملك لله',
    { font: 'qahiri', fill: LIN(GOLD2), bg: RAD(['#156B73', '#09343E']), pattern: { type: 'hex', color: '#e3c06a', opacity: 0.13, scale: 8 }, frame: { type: 'rect', width: 1.8, double: true, pad: 18 }, format: 'landscape' });
  M('classique', 'mushaf-medine', 'Mushaf de Médine', 'Calligraphie coranique de Médine sur papier ivoire, voyelles carmin et double cadre.', 'رَبِّ زِدْنِي عِلْمًا',
    { font: 'old-madina', fill: SOL('#1B1712'), bg: LIN(PARCH), fx: { marks: { on: true, color: '#b3261e' } }, frame: { type: 'rect', width: 1.2, double: true, pad: 20 }, harakat: true, format: 'landscape' });
  M('classique', 'poeme-chiraz', 'Poème de Chiraz', 'Écriture poétique de Chiraz, encre nuit sur parchemin doré semé de points d’or.', 'من جد وجد',
    { font: 'ir-shiraz', fill: SOL('#1C2636'), bg: RAD(['#FCF7EC', '#EBDAB6']), pattern: { type: 'dots', color: '#b08a52', opacity: 0.22, scale: 5 }, frame: { type: 'round', width: 1.1, double: true, pad: 20 }, format: 'landscape' });
  M('classique', 'parchemin-or-rose', 'Velours et or rose', 'Calligraphie tahrīrī en or rose sur velours prune, cadre arrondi à double filet.', 'سلام',
    { font: 'ir-maryam', fill: LIN(ROSE_GOLD), bg: RAD(['#3B1528', '#14060E']), frame: { type: 'round', width: 1.3, double: true, pad: 22 }, shadow: SHADOW(0.45, 3, 7), format: 'square' });
  // Médaillons et sceaux
  M('medaillon', 'medaillon-or', 'Médaillon d’or', 'Un seul mot au centre d’un médaillon double, or sur noir : pour le nom de Dieu ou un prénom.', 'الله',
    { font: 'aref-ruqaa-bold', fill: LIN(GOLD2), bg: SOL('#0D0D0D'), frame: { type: 'circle', width: 2, double: true, pad: 30 }, shadow: SHADOW(0.6, 4, 8), format: 'square' });
  M('medaillon', 'sceau', 'Sceau à trois lignes', 'Le sceau classique : la première ligne suit le haut du cercle, la dernière le bas, celle du milieu au centre.', 'بسم الله\nالرحمن\nالرحيم',
    { font: 'reem-kufi-bold', shape: { type: 'seal', cover: 70, ring: 'double', ringW: 7, sep: 'star' }, fill: SOL('#B3261E'), bg: NONE, format: 'square' });
  M('medaillon', 'rosace', 'Rosace', 'La phrase répétée en couronne autour d’un centre, comme une fleur de céramique.', 'الله',
    { font: 'kufam-black', shape: { repeat: 'rosette', copies: 8, spread: 100 }, fill: LIN(['#1BA3A3', '#0F5E4A']), bg: SOL('#FFF8E7'), format: 'square' });
  M('medaillon', 'etoile', 'Étoile à huit branches', 'Le khatam des zelliges et des plafonds : la phrase au cœur d’une étoile à huit branches.', 'سلام',
    { font: 'amiri-bold', fill: LIN(GOLD), bg: SOL('#0B4F4A'), frame: { type: 'star8', width: 2, double: true, pad: 26 }, pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.1, scale: 10 }, format: 'square' });
  M('medaillon', 'couronne', 'Couronne de louanges', 'Une longue formule qui fait tout le tour du cercle, bordée d’un filet.', 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',
    { font: 'amiri', shape: { type: 'circle', cover: 100, ring: 'single', ringW: 5 }, fill: SOL('#1B1712'), bg: SOL('#FFFFFF'), format: 'square' });
  M('medaillon', 'alhambra', 'Hexagone de l’Alhambra', '« Il n’y a de vainqueur que Dieu », la devise des Nasrides gravée partout à l’Alhambra, en kufi sur un hexagone.', 'لا غالب إلا الله',
    { font: 'reem-kufi-bold', shape: { type: 'polygon', sides: 6, round: 25, cover: 85, ring: 'single', ringW: 6 }, fill: SOL('#1E3A8A'), bg: SOL('#F6F1E7'), format: 'square' });
  M('medaillon', 'ovale', 'Cartouche ovale', 'Une invocation qui fait le tour d’un ovale à double bordure, blanc sur lapis.', 'الحمد لله رب العالمين الرحمن الرحيم مالك يوم الدين',
    { font: 'aref-ruqaa', shape: { type: 'oval', cover: 90, ratio: 60, ring: 'double', ringW: 6 }, fill: SOL('#FFFFFF'), bg: SOL('#1E3A8A'), format: 'landscape' });
  M('medaillon', 'shamsa-saphir', 'Shamsa saphir', 'Couronne dorée sur bleu royal profond, double bordure et étoiles discrètes.', 'بسم الله الرحمن الرحيم',
    { font: 'layla-thuluth', shape: { type: 'circle', cover: 96, ring: 'double', ringW: 6 }, fill: LIN(GOLD2), bg: RAD(['#1B316B', '#070E24']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.09, scale: 9 }, shadow: SHADOW(0.5, 3, 7), format: 'square' });
  M('medaillon', 'shamsa-emeraude', 'Shamsa émeraude', 'Cercle d’or brillant sur vert impérial, double filet calligraphique.', 'لا إله إلا الله',
    { font: 'layla-thuluth', shape: { type: 'circle', cover: 95, ring: 'double', ringW: 6 }, fill: LIN(GOLD2), bg: RAD(['#12543E', '#041C14']), shadow: SHADOW(0.5, 3, 6), format: 'square' });
  M('medaillon', 'sceau-imperial', 'Sceau impérial', 'Sceau à trois lignes en or brillant sur grenat royal, double filet et étoiles.', 'بسم الله\nالرحمن\nالرحيم',
    { font: 'amiri-bold', shape: { type: 'seal', cover: 72, ring: 'double', ringW: 6, sep: 'star' }, fill: LIN(GOLD2), bg: RAD(['#6B1A2C', '#24070E']), shadow: SHADOW(0.45, 3, 6), format: 'square' });
  M('medaillon', 'sceau-cire', 'Sceau de cire royale', 'Sceau carmin sur parchemin ancien, séparateurs en losange.', 'الحمد\nلله رب\nالعالمين',
    { font: 'aref-ruqaa-bold', shape: { type: 'seal', cover: 70, ring: 'double', ringW: 7, sep: 'diamond' }, fill: SOL('#A61C1C'), bg: LIN(PARCH), format: 'square' });
  M('medaillon', 'rosace-iznik', 'Rosace d’Iznik', 'Huit pétales bleu cobalt et turquoise sur faïence ivoire.', 'نور',
    { font: 'firjar-bold', shape: { repeat: 'rosette', copies: 8, spread: 95 }, fill: LIN(['#103778', '#1BA3A3']), bg: SOL('#FFFDF7'), format: 'square' });
  M('medaillon', 'rosace-or-nuit', 'Rosace or et nuit', 'Fleur en miroir à huit pétales d’or sur velours noir.', 'سلام',
    { font: 'layla-thuluth', shape: { repeat: 'kaleido', copies: 8, spread: 80 }, fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), shadow: SHADOW(0.5, 3, 7), format: 'square' });
  M('medaillon', 'rosace-grenat', 'Rosace grenat', 'Couronne de dix pétales d’or sur fond bordeaux profond.', 'بركة',
    { font: 'reem-kufi-bold', shape: { repeat: 'rosette', copies: 10, spread: 95 }, fill: LIN(GOLD2), bg: RAD(['#5A1424', '#1F050B']), format: 'square' });
  M('medaillon', 'etoile-fes', 'Étoile de Fès', 'Maghribi Assile bleu de Fès dans une étoile à huit branches blanche sur zellige.', 'بركة',
    { font: 'maghribi-assile-bold', fill: SOL('#0F4C81'), bg: SOL('#F6F1E7'), pattern: { type: 'stars8', color: '#1b7f79', opacity: 0.16, scale: 9 }, frame: { type: 'star8', width: 2, double: true, pad: 24, ink: false, color: '#1b7f79', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('medaillon', 'etoile-or-nuit', 'Étoile royale', 'Un mot en or brillant au cœur d’une étoile à huit branches sur obsidienne.', 'نور',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#201E1B', '#050505']), frame: { type: 'star8', width: 2, double: true, pad: 26 }, shadow: SHADOW(0.55, 4, 8), format: 'square' });
  M('medaillon', 'couronne-argent', 'Couronne d’argent', 'Cercle d’argent métallique sur nuit profonde, double filet.', 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',
    { font: 'old-madina', shape: { type: 'circle', cover: 100, ring: 'double', ringW: 5 }, fill: LIN(SILVER), bg: RAD(['#162447', '#050812']), format: 'square' });
  M('medaillon', 'hexagone-samarcande', 'Hexagone de Samarcande', 'Koufi carré doré sur un hexagone turquoise, esprit céramique.', 'الملك لله',
    { font: 'satare-kufic-bold', shape: { type: 'polygon', sides: 6, round: 15, cover: 86, ring: 'double', ringW: 6 }, fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), format: 'square' });
  M('medaillon', 'medaillon-or-rose', 'Médaillon or rose', 'Un mot en or rose sur velours prune, dans un médaillon à double filet.', 'حب',
    { font: 'arabic-calligraphy', fill: LIN(ROSE_GOLD), bg: RAD(['#3B1528', '#14060E']), frame: { type: 'circle', width: 1.8, double: true, pad: 28 }, shadow: SHADOW(0.5, 4, 8), format: 'square' });
  M('medaillon', 'medaillon-cuivre', 'Médaillon de bronze', 'Cuivre ciselé sur velours sépia, double cercle classique.', 'وفاء',
    { font: 'aref-ruqaa-bold', fill: LIN(COPPER), bg: RAD(['#3D2514', '#160C06']), frame: { type: 'circle', width: 1.8, double: true, pad: 28 }, shadow: SHADOW(0.5, 4, 8), format: 'square' });
  M('medaillon', 'ovale-safavide', 'Ovale safavide', 'Nastaʿlīq iranien doré sur lapis profond, dans un ovale à double bordure.', 'السلام عليكم ورحمة الله وبركاته',
    { font: 'iran-nastaliq', shape: { type: 'oval', cover: 92, ratio: 62, ring: 'double', ringW: 6 }, fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070E24']), format: 'landscape' });
  // Compositions : la phrase organise tout le tableau
  M('compositions', 'pyramide', 'Pyramide', 'Les lignes s’empilent dans un triangle, de plus en plus larges vers la base : chacune prend toute la largeur disponible à sa hauteur.', 'وَمَا تَوْفِيقِي\nإِلَّا بِاللَّهِ\nعَلَيْهِ تَوَكَّلْتُ\nوَإِلَيْهِ أُنِيبُ',
    { font: 'layla-thuluth', shape: { type: 'fill', fillShape: 'tri', grow: 100, stretch: 25, lead: 12, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: SOL('#0B3B2E'), harakat: true, format: 'portrait' });
  M('compositions', 'oeuf', 'Œuf', '« Avec la difficulté vient la facilité », deux fois, dans un œuf à double bordure : la forme se remplit ligne par ligne.', 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا\nإِنَّ مَعَ الْعُسْرِ يُسْرًا',
    { font: 'aref-ruqaa-bold', shape: { type: 'fill', fillShape: 'egg', grow: 60, stretch: 10, lead: 18, ring: 'double', ringW: 5 }, fill: SOL('#1E3A8A'), bg: SOL('#FBF6EA'), harakat: true, format: 'portrait' });
  M('compositions', 'ovale-rempli', 'Ovale rempli', 'Trois lignes qui épousent un ovale : la ligne du milieu, la plus large, porte le cœur du verset.', 'كُلُّ مَنْ عَلَيْهَا فَانٍ\nوَيَبْقَىٰ وَجْهُ رَبِّكَ\nذُو الْجَلَالِ وَالْإِكْرَامِ',
    { font: 'amiri-bold', shape: { type: 'fill', fillShape: 'oval', grow: 50, stretch: 10, lead: 16, ring: 'double', ringW: 5 }, fill: LIN(GOLD2), bg: SOL('#14274E'), harakat: true, format: 'landscape' });
  M('compositions', 'goutte', 'Goutte', 'La forme en poire des compositions ottomanes : le texte se loge dans la partie ronde, la pointe s’élève au-dessus.', 'وَلَقَدْ كَرَّمْنَا\nبَنِي آدَمَ\nوَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ',
    { font: 'mirza-bold', shape: { type: 'fill', fillShape: 'drop', grow: 60, stretch: 10, ring: 'single', ringW: 6 }, fill: SOL('#5B3A1E'), bg: LIN(['#F6EBD3', '#E9D3A6']), harakat: true, format: 'portrait' });
  M('compositions', 'cercle-louanges', 'Cercle de louanges', 'Une longue formule répartie toute seule en lignes qui remplissent un cercle.', 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',
    { font: 'aref-ruqaa-bold', shape: { type: 'fill', fillShape: 'circle', wrap: 'auto', grow: 50, stretch: 10, lead: 14, ring: 'single', ringW: 5 }, fill: SOL('#7A1F3D'), bg: SOL('#FFF7EC'), format: 'square' });
  M('compositions', 'medaillon-noms', 'Médaillon des noms', 'Le nom de Dieu au centre, des noms divins en anneaux concentriques, séparés par des étoiles et des filets d’or.', 'الله\nالرحمن الرحيم الملك القدوس السلام\nالمؤمن المهيمن العزيز الجبار المتكبر الخالق البارئ المصور\nالغفار القهار الوهاب الرزاق الفتاح العليم القابض الباسط الخافض الرافع',
    { font: 'amiri-bold', shape: { type: 'rings', center: 1, rgap: 14, rlines: 'thin', sep: 'star', ring: 'double', ringW: 5 }, fill: LIN(GOLD2), bg: SOL('#0E1A3A'), format: 'square' });
  M('compositions', 'couronne-trone', 'Couronne du Trône', 'Le verset du Trône : son début au centre, la suite en trois anneaux qui l’entourent.', 'الله لا إله إلا هو\nالحي القيوم\nلا تأخذه سنة ولا نوم له ما في السماوات وما في الأرض\nمن ذا الذي يشفع عنده إلا بإذنه يعلم ما بين أيديهم وما خلفهم\nولا يحيطون بشيء من علمه إلا بما شاء وسع كرسيه السماوات والأرض ولا يئوده حفظهما وهو العلي العظيم',
    { font: 'amiri-bold', shape: { type: 'rings', center: 2, rgap: 12, rlines: 'thin', sep: 'dot', ring: 'single', ringW: 5 }, fill: SOL('#14341F'), bg: LIN(['#F6EEDB', '#E8D8B4']), format: 'square' });
  M('compositions', 'vertus', 'Mosaïque des vertus', 'Un titre, puis une phrase par tuile, aux couleurs pastel : ici, des préceptes du Coran sur le bon comportement.', 'مكارم الأخلاق في القرآن\nوقولوا للناس حسنا\nولا تجسسوا\nوأوفوا الكيل\nادفع بالتي هي أحسن\nولا تمش في الأرض مرحا\nواخفض جناحك للمؤمنين\nوتعاونوا على البر والتقوى\nاعدلوا هو أقرب للتقوى\nوقولوا قولا سديدا\nخذ العفو',
    { font: 'amiri-bold', shape: { type: 'tiles', tile: 'capsule', title: 'top', palette: 'pastel', tgap: 12, ring: 'single' }, fill: SOL('#3B2A20'), bg: SOL('#FFFDF7'), format: 'portrait' });
  M('compositions', 'beaux-noms', 'Les beaux noms', 'Des noms divins dans des arcs pastel, le nom de Dieu dans le grand arc du centre.', 'الله\nالرحمن\nالرحيم\nالملك\nالقدوس\nالسلام\nالمؤمن\nالمهيمن\nالعزيز\nالجبار\nالمتكبر\nالخالق\nالبارئ\nالمصور\nالغفار\nالقهار\nالوهاب\nالرزاق\nالفتاح\nالعليم\nالقابض\nالباسط\nالخافض\nالرافع\nالمعز',
    { font: 'aref-ruqaa-bold', shape: { type: 'tiles', tile: 'arch', title: 'center', palette: 'pastel', fratio: 70, tgap: 10, ring: 'single' }, fill: SOL('#2C2A4A'), bg: SOL('#FFFFFF'), format: 'square' });
  M('compositions', 'jumelles', 'Cartouches jumelles', 'Deux versets, chacun dans son cartouche : séparez les paragraphes par une ligne vide.', 'الحمد لله الذي له ما في السماوات\nوما في الأرض وله الحمد في الآخرة\nوهو الحكيم الخبير\n\nيعلم ما يلج في الأرض وما يخرج منها\nوما ينزل من السماء وما يعرج فيها\nوهو الرحيم الغفور',
    { font: 'layla-thuluth', shape: { type: 'tiles', tile: 'capsule', title: 'none', palette: 'none', cols: 1, tgap: 14, ring: 'single' }, fill: SOL('#111111'), bg: SOL('#FFFFFF'), format: 'landscape' });
  M('compositions', 'rosace-miroir', 'Rosace en miroir', 'La phrase rayonne depuis le centre, une copie sur deux en miroir : une fleur à huit pétales.', 'يا الله',
    { font: 'layla-thuluth', shape: { repeat: 'kaleido', copies: 8, spread: 75 }, fill: SOL('#FFFFFF'), bg: SOL('#8FA38A'), format: 'square' });
  M('compositions', 'contre-formes', 'Contre-formes', 'Un mot en grand, l’intérieur de ses boucles en blanc, sur un semis de points du calame en couleurs.', 'هو',
    { font: 'layla-diwani', fx: { counters: { on: true, color: '#FFFFFF' } }, fill: SOL('#111111'), bg: SOL('#E8D5B0'), pattern: { type: 'nuqat', color: '#111111', opacity: 0.85, scale: 9, colorful: true }, format: 'square' });
  M('compositions', 'tughra', 'Tughra', 'Le monogramme des sultans ottomans, réinventé pour un nom : les hampes s’élancent, deux boucles s’ouvrent à gauche, deux traits filent vers la droite. Écrivez votre nom sur la 1re ligne.', 'عبد الله\nالمظفر دائما',
    { font: 'layla-thuluth', shape: { type: 'tughra', height: 60 }, fill: LIN(GOLD2), bg: RAD(['#1B2A5C', '#070B1A']), format: 'landscape' });
  M('compositions', 'medaillon-ailes', 'Médaillon ailé', 'La basmala en trois parties : « Bismi-llāh » dans un médaillon, « ar-Raḥmān » et « ar-Raḥīm » en ailes turquoise, reliées par un long trait.', 'بسم الله\nالرحمن\nالرحيم',
    { font: 'layla-thuluth', shape: { type: 'wings', ring: 'single', ringW: 8, swash: 'on' }, fill: SOL('#7A3B1E'), lineInk: ['#7A3B1E', '#1F7A7A', '#1F7A7A'], bg: SOL('#FBF6EA'), format: 'banner' });
  M('compositions', 'lettres-semees', 'Lettres semées', 'Un mot en grand, et tout autour les lettres de l’alphabet semées en petit, à l’encre carmin.', 'روائع',
    { font: 'aref-ruqaa-bold', fx: { scatter: { on: true, color: '#9B2C4A', density: 60, size: 22, alpha: true } }, fill: SOL('#1B1712'), bg: SOL('#FFFFFF'), format: 'square' });
  M('compositions', 'hilye', 'Panneau hilye', 'D’après le plan des hilye ottomanes : bandeau, rond central dans son croissant, quatre médaillons d’angle, bandeau du verset, panneau du bas ; une ligne par compartiment.', 'بسم الله الرحمن الرحيم\nوَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ\nأبو بكر\nعمر\nعثمان\nعلي\nوَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ\nصلى الله عليه وسلم',
    { font: 'layla-thuluth', shape: { type: 'hilye', palette: 'gold' }, fill: SOL('#1B1712'), bg: SOL('#3B2A1A'), harakat: true, format: 'portrait' });
  M('compositions', 'pyramide-lapis', 'Pyramide saphir et or', 'Triangle doré sur nuit étoilée, calligraphie de Médine et double bordure.', 'وَمَا تَوْفِيقِي\nإِلَّا بِاللَّهِ\nعَلَيْهِ تَوَكَّلْتُ\nوَإِلَيْهِ أُنِيبُ',
    { font: 'old-madina', shape: { type: 'fill', fillShape: 'tri', grow: 100, stretch: 22, lead: 14, ring: 'double', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070D21']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.1, scale: 9 }, harakat: true, format: 'portrait' });
  M('compositions', 'pyramide-parchemin', 'Pyramide enluminée', 'Encre midad et voyelles carmin dans un triangle sur papier ahar.', 'إِنَّ مَعَ\nالْعُسْرِ يُسْرًا\nفَإِنَّ مَعَ\nالْعُسْرِ يُسْرًا',
    { font: 'aref-ruqaa-bold', shape: { type: 'fill', fillShape: 'tri', grow: 90, stretch: 18, lead: 16, ring: 'double', ringW: 5 }, fill: SOL('#1B1712'), bg: LIN(PARCH), fx: { marks: { on: true, color: '#b3261e' } }, harakat: true, format: 'portrait' });
  M('compositions', 'goutte-ispahan', 'Goutte d’Ispahan', 'Silhouette en goutte d’or brillant sur turquoise persan, double filet.', 'وَلَقَدْ كَرَّمْنَا\nبَنِي آدَمَ\nوَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ',
    { font: 'layla-thuluth', shape: { type: 'fill', fillShape: 'drop', grow: 60, stretch: 15, ring: 'double', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.1, scale: 9 }, harakat: true, format: 'portrait' });
  M('compositions', 'goutte-grenat', 'Goutte ottomane', 'Or lumineux sur bordeaux profond, forme en poire des panneaux d’Istanbul.', 'حَسْبُنَا اللَّهُ\nوَنِعْمَ الْوَكِيلُ',
    { font: 'mirza-bold', shape: { type: 'fill', fillShape: 'drop', grow: 65, stretch: 15, ring: 'double', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#5C1628', '#22060D']), harakat: true, format: 'portrait' });
  M('compositions', 'oeuf-emeraude', 'Œuf d’émeraude', 'Or sur vert impérial, double bordure en œuf, lignes équilibrées.', 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا\nإِنَّ مَعَ الْعُسْرِ يُسْرًا',
    { font: 'amiri-bold', shape: { type: 'fill', fillShape: 'egg', grow: 60, stretch: 12, lead: 18, ring: 'double', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#12543E', '#041C14']), harakat: true, format: 'portrait' });
  M('compositions', 'anneaux-emeraude', 'Anneaux d’émeraude', 'Médaillon concentrique d’or sur vert profond, étoiles et filets fins.', 'الله\nالرحمن الرحيم الملك القدوس السلام\nالمؤمن المهيمن العزيز الجبار المتكبر الخالق البارئ المصور',
    { font: 'old-madina', shape: { type: 'rings', center: 1, rgap: 14, rlines: 'thin', sep: 'star', ring: 'double', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), format: 'square' });
  M('compositions', 'anneaux-iznik', 'Anneaux d’Iznik', 'Anneaux concentriques bleu cobalt sur faïence ivoire, séparateurs en losange.', 'الله\nسبحان الله والحمد لله ولا إله إلا الله\nالله أكبر ولله الحمد',
    { font: 'amiri-bold', shape: { type: 'rings', center: 1, rgap: 14, rlines: 'thin', sep: 'diamond', ring: 'double', ringW: 5 }, fill: SOL('#103778'), bg: SOL('#FFFDF7'), format: 'square' });
  M('compositions', 'tughra-grenat', 'Tughra impériale grenat', 'Monogramme ottoman d’or brillant sur velours bordeaux, avec ombre portée.', 'عبد الله\nالمظفر دائما',
    { font: 'layla-thuluth', shape: { type: 'tughra', height: 65 }, fill: LIN(GOLD2), bg: RAD(['#6B1A2C', '#24070E']), shadow: SHADOW(0.5, 4, 8), format: 'landscape' });
  M('compositions', 'tughra-emeraude', 'Tughra émeraude', 'Monogramme d’or sur vert impérial, hampes élancées et boucles majestueuses.', 'عبد الله\nالمظفر دائما',
    { font: 'layla-thuluth', shape: { type: 'tughra', height: 60 }, fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), shadow: SHADOW(0.45, 3, 7), format: 'landscape' });
  M('compositions', 'ailes-nuit-or', 'Médaillon ailé nuit et or', 'Trois lignes en or et turquoise sur bleu nuit, reliées par un long trait.', 'بسم الله\nالرحمن\nالرحيم',
    { font: 'layla-thuluth', shape: { type: 'wings', ring: 'double', ringW: 7, swash: 'on' }, fill: LIN(GOLD2), lineInk: ['#F3D688', '#4FD1C5', '#4FD1C5'], bg: RAD(['#182B5E', '#070E24']), format: 'banner' });
  M('compositions', 'hilye-emeraude', 'Panneau hilye émeraude', 'Panneau hilye aux émaux d’émeraude et d’or, calligraphie de Médine.', 'بسم الله الرحمن الرحيم\nوَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ\nأبو بكر\nعمر\nعثمان\nعلي\nوَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ\nصلى الله عليه وسلم',
    { font: 'old-madina', shape: { type: 'hilye', palette: 'jewel' }, fill: SOL('#1B1712'), bg: SOL('#0B3B2E'), harakat: true, format: 'portrait' });
  M('compositions', 'mosaique-or', 'Mosaïque d’or', 'Arcs dorés et titre au centre, sur fond crème chaleureux.', 'الله\nالرحمن\nالرحيم\nالملك\nالقدوس\nالسلام\nالمؤمن\nالمهيمن\nالعزيز',
    { font: 'old-madina', shape: { type: 'tiles', tile: 'arch', title: 'center', palette: 'gold', fratio: 75, tgap: 10, ring: 'single' }, fill: SOL('#3B2616'), bg: SOL('#FBF5E6'), format: 'square' });
  // Figures : la phrase remplit une silhouette (calligraphie figurative) ; contours et détails dessinés par l’atelier
  M('figures', 'fig-barque', 'Barque de la bénédiction', '« Au nom de Dieu, sa course et son mouillage » (Coran 11:41), la formule des navires : la voile et la coque sont écrites, le mât et la vague dessinés.', 'بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا',
    { font: 'mirza-bold', shape: { type: 'fill', fillShape: 'boat', grow: 40, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#173A63', '#0A1A33']), harakat: true, format: 'square' });
  M('figures', 'fig-poisson', 'Poisson de Jonas', 'L’invocation de Jonas dans le ventre du poisson (Coran 21:87) remplit le corps ; la tête, la queue et les nageoires sont à l’encre.', 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    { font: 'aref-ruqaa-bold', shape: { type: 'fill', fillShape: 'fish', grow: 40, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: SOL('#0B4F6C'), bg: LIN(['#F1FAF8', '#D5EDEA']), harakat: true, format: 'landscape' });
  M('figures', 'fig-oiseau', 'Oiseau de la basmala', 'La basmala prend la forme d’un oiseau, un thème cher aux calligraphes ottomans et persans : le corps est écrit, la tête et la queue dessinées.', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    { font: 'amiri-bold', shape: { type: 'fill', fillShape: 'bird', grow: 45, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: SOL('#2B2118'), bg: LIN(PARCH), harakat: true, format: 'landscape' });
  M('figures', 'fig-oiseaux', 'Oiseaux affrontés', 'Deux oiseaux se font face : la phrase et son reflet, la symétrie musanna appliquée à une figure.', 'السَّلَامُ عَلَيْكُمْ',
    { font: 'bouazzi-maghribi', shape: { type: 'fill', fillShape: 'bird', face: 'left', repeat: 'mirror', mgap: 6, grow: 45, stretch: 30, lead: 10, ring: 'single', ringW: 6 }, fill: SOL('#7A1F3D'), bg: SOL('#FFF7EC'), harakat: true, format: 'landscape' });
  M('figures', 'fig-papillon', 'Papillon en miroir', 'Une aile porte la phrase, l’autre son reflet : un papillon musanna, aux ailes bordées d’un filet.', 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    { font: 'layla-diwani', shape: { type: 'fill', fillShape: 'butterfly', grow: 45, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: LIN(['#5B2A86', '#B5179E']), bg: SOL('#FFF8F2'), format: 'square' });
  M('figures', 'fig-mosquee', 'Mosquée', '« Les mosquées sont à Dieu » (Coran 72:18) : la coupole et la salle sont écrites, les minarets se dressent de chaque côté.', 'وَأَنَّ الْمَسَاجِدَ لِلَّهِ فَلَا تَدْعُوا مَعَ اللَّهِ أَحَدًا',
    { font: 'amiri-bold', shape: { type: 'fill', fillShape: 'mosque', grow: 40, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: SOL('#0B3B2E'), harakat: true, format: 'square' });
  M('figures', 'fig-lampe', 'Lampe de mosquée', 'Le verset de la Lumière (Coran 24:35), écrit dans une lampe suspendue, comme sur les lampes de verre émaillé des mosquées mameloukes.', 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ',
    { font: 'scheherazade-bold', shape: { type: 'fill', fillShape: 'lamp', grow: 40, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#1F3B57', '#0A1626']), harakat: true, format: 'portrait' });
  M('figures', 'fig-lanterne', 'Lanterne du Ramadan', 'Le fanous des soirées de Ramadan, avec son chapeau, son anneau et sa pointe.', 'رَمَضَانُ كَرِيمٌ',
    { font: 'el-messiri-bold', shape: { type: 'fill', fillShape: 'lantern', grow: 50, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(['#FFE08A', '#F59E0B']), bg: RAD(['#3B1D6B', '#160B2E']), format: 'portrait' });
  M('figures', 'fig-vase', 'Vase', 'Un vase de céramique : le col, l’épaule et la panse portent la phrase.', 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ',
    { font: 'kitab-bold', shape: { type: 'fill', fillShape: 'vase', grow: 45, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: SOL('#1E3A8A'), bg: SOL('#F6F1E7'), harakat: true, format: 'portrait' });
  M('figures', 'fig-croissant', 'Croissant de fête', 'Un croissant et son étoile à huit branches : « Que chaque année vous trouve en bonne santé », le vœu de toutes les fêtes.', 'كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ',
    { font: 'rakkas', shape: { type: 'fill', fillShape: 'crescent', grow: 50, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#14315C', '#081428']), harakat: true, format: 'square' });
  M('figures', 'fig-etoile', 'Étoile à huit branches', 'L’étoile des zelliges et des manuscrits, à double filet, autour d’une formule.', 'مَا شَاءَ اللَّهُ',
    { font: 'reem-kufi-bold', shape: { type: 'fill', fillShape: 'star8', grow: 50, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: SOL('#0F4C81'), bg: SOL('#FFFFFF'), pattern: { type: 'stars8', color: '#0f4c81', opacity: 0.06, scale: 10 }, format: 'square' });
  M('figures', 'fig-arbre', 'Arbre de la bonne parole', '« Une bonne parole est comme un bel arbre » (Coran 14:24) : le feuillage est fait du verset, le tronc le porte.', 'أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ',
    { font: 'aref-ruqaa-bold', shape: { type: 'fill', fillShape: 'tree', fratio: 115, grow: 40, stretch: 30, lead: 8, ring: 'single', ringW: 5 }, fill: SOL('#1F5F3A'), bg: LIN(['#FAF6E8', '#E9DFC2']), harakat: true, format: 'portrait' });
  M('figures', 'fig-tulipe', 'Tulipe ottomane', 'La tulipe, fleur emblème de l’art ottoman : la coupe porte un mot ou un prénom, les pétales et les feuilles l’entourent.', 'الْحَمْدُ لِلَّهِ',
    { font: 'gulzar', shape: { type: 'fill', fillShape: 'tulip', grow: 50, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: SOL('#B3261E'), bg: SOL('#FFF7EC'), format: 'portrait' });
  M('figures', 'fig-grenade', 'Grenade', '« Des fruits, des palmiers et des grenades » (Coran 55:68) : la grenade, fruit du paradis dans l’art islamique, avec sa couronne et sa feuille.', 'فِيهِمَا فَاكِهَةٌ وَنَخْلٌ وَرُمَّانٌ',
    { font: 'harmattan-bold', shape: { type: 'fill', fillShape: 'pomegranate', grow: 45, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: SOL('#8E1B2E'), bg: SOL('#FFF4EC'), harakat: true, format: 'square' });
  M('figures', 'fig-barque-nuit', 'Barque d’or sur nuit', 'La barque de la bénédiction en thuluth doré sur ciel étoilé.', 'بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا',
    { font: 'layla-thuluth', shape: { type: 'fill', fillShape: 'boat', grow: 42, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(GOLD2), bg: RAD(['#162447', '#050812']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.1, scale: 9 }, harakat: true, format: 'square' });
  M('figures', 'fig-poisson-iznik', 'Poisson d’Iznik', 'Silhouette de poisson en bleu cobalt et turquoise sur faïence ivoire.', 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    { font: 'old-madina', shape: { type: 'fill', fillShape: 'fish', grow: 40, stretch: 28, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(['#103778', '#1BA3A3']), bg: SOL('#FFFDF7'), harakat: true, format: 'landscape' });
  M('figures', 'fig-oiseau-paradis', 'Oiseau d’or', 'L’oiseau de la basmala en diwani doré sur vert émeraude profond.', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    { font: 'layla-diwani', shape: { type: 'fill', fillShape: 'bird', grow: 45, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#12543E', '#041C14']), harakat: true, format: 'landscape' });
  M('figures', 'fig-oiseaux-or', 'Oiseaux d’or affrontés', 'Deux oiseaux en miroir doré sur bleu nuit, en Maghribi Assile.', 'السَّلَامُ عَلَيْكُمْ',
    { font: 'maghribi-assile-bold', shape: { type: 'fill', fillShape: 'bird', face: 'left', repeat: 'mirror', mgap: 6, grow: 45, stretch: 30, lead: 10, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070E24']), harakat: true, format: 'landscape' });
  M('figures', 'fig-papillon-nuit', 'Papillon or et nuit', 'Papillon symétrique en or brillant sur obsidienne, ailes ciselées.', 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    { font: 'layla-diwani', shape: { type: 'fill', fillShape: 'butterfly', grow: 45, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), shadow: SHADOW(0.45, 3, 7), format: 'square' });
  M('figures', 'fig-mosquee-samarcande', 'Mosquée de Samarcande', 'Coupole et minarets en or brillant sur turquoise persan, calligraphie de Médine.', 'وَأَنَّ الْمَسَاجِدَ لِلَّهِ فَلَا تَدْعُوا مَعَ اللَّهِ أَحَدًا',
    { font: 'old-madina', shape: { type: 'fill', fillShape: 'mosque', grow: 40, stretch: 28, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.1, scale: 9 }, harakat: true, format: 'square' });
  M('figures', 'fig-lampe-emeraude', 'Lampe mamelouke émeraude', 'Le verset de la Lumière en or lumineux dans une lampe suspendue sur vert profond.', 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ',
    { font: 'amiri-bold', shape: { type: 'fill', fillShape: 'lamp', grow: 40, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), fx: { glow: { on: true, color: '#f3d688', size: 8, strength: 0.45 } }, harakat: true, format: 'portrait' });
  M('figures', 'fig-lanterne-or', 'Lanterne d’or', 'Fanous de Ramadan en or brillant sur nuit étoilée, titrage monumental.', 'رَمَضَانُ كَرِيمٌ',
    { font: 'ir-titr', shape: { type: 'fill', fillShape: 'lantern', grow: 50, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(GOLD2), bg: RAD(['#1B2A5C', '#060B1C']), pattern: { type: 'stars6', color: '#e3c06a', opacity: 0.12, scale: 8 }, format: 'portrait' });
  M('figures', 'fig-vase-fes', 'Vase bleu de Fès', 'Vase marocain en Maghribi Assile cobalt sur fond ivoire semé d’étoiles.', 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ',
    { font: 'maghribi-assile-bold', shape: { type: 'fill', fillShape: 'vase', grow: 45, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: SOL('#0F4C81'), bg: SOL('#F6F1E7'), pattern: { type: 'stars8', color: '#1b7f79', opacity: 0.1, scale: 9 }, harakat: true, format: 'portrait' });
  M('figures', 'fig-croissant-argent', 'Croissant d’argent', 'Croissant lunaire et étoile en argent métallique sur bleu nuit.', 'كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ',
    { font: 'arabic-calligraphy', shape: { type: 'fill', fillShape: 'crescent', grow: 50, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(SILVER), bg: RAD(['#162447', '#050812']), harakat: true, format: 'square' });
  M('figures', 'fig-etoile-alhambra', 'Étoile de l’Alhambra', 'Étoile à huit branches en koufi carré doré sur velours grenat.', 'مَا شَاءَ اللَّهُ',
    { font: 'satare-kufic-bold', shape: { type: 'fill', fillShape: 'star8', grow: 50, stretch: 25, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(GOLD2), bg: RAD(['#5A1424', '#1F050B']), format: 'square' });
  M('figures', 'fig-arbre-emeraude', 'Arbre d’or', 'L’arbre de la bonne parole en or brillant sur émeraude profond.', 'أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ',
    { font: 'old-madina', shape: { type: 'fill', fillShape: 'tree', fratio: 115, grow: 40, stretch: 28, lead: 8, ring: 'single', ringW: 5 }, fill: LIN(GOLD2), bg: RAD(['#12543E', '#041C14']), harakat: true, format: 'portrait' });
  M('figures', 'fig-tulipe-iznik', 'Tulipe d’Iznik', 'Tulipe carmin sur ivoire de faïence, écriture poétique de Chiraz.', 'الْحَمْدُ لِلَّهِ',
    { font: 'ir-shiraz', shape: { type: 'fill', fillShape: 'tulip', grow: 50, stretch: 30, lead: 10, ring: 'double', ringW: 4 }, fill: LIN(['#C62828', '#7B1E2B']), bg: SOL('#FFFDF7'), pattern: { type: 'dots', color: '#1ba3a3', opacity: 0.14, scale: 6 }, format: 'portrait' });
  // Versets : couleurs et fonds
  M('versets', 'iqra', 'Iqraʾ', '« Lis, au nom de ton Seigneur » : thuluth d’or aux voyelles turquoise, sur nuit.', 'اقْرَأْ\nبِاسْمِ رَبِّكَ',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#14234A', '#060B1C']), fx: { marks: { on: true, color: '#2BB3A8' } }, lineHeight: 1.1, harakat: true, shadow: SHADOW(0.45, 3, 6), format: 'portrait' });
  M('versets', 'savoir', 'Rabbi zidni ʿilma', '« Seigneur, accrois ma science » en dégradé de nuit étoilée, dans un cercle blanc au filet pointillé.', 'وَقُل\nرَّبِّ زِدْنِي عِلْمًا',
    { font: 'layla-thuluth', lineHeight: 0.95, fill: LIN(['#3B1E6E', '#6A3FB3', '#2E5FD0', '#22A6D8'], 0), bg: SOL('#F4ECD8'), frame: { type: 'circle', width: 2.6, pad: 10, ink: false, color: '#B9AE96', panelOn: true, panel: '#ffffff', dash: true }, harakat: true, format: 'square' });
  M('versets', 'fond-partage', 'Fond partagé', 'Diwani noir sur un fond coupé en deux, or et gris bleuté.', 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    { font: 'layla-diwani', fx: { weight: 0.8 }, fill: SOL('#111111'), bg: { type: 'linear', stops: [{ c: '#D9B65C', p: 0 }, { c: '#D9B65C', p: 0.5 }, { c: '#9AA7B6', p: 0.5 }, { c: '#9AA7B6', p: 1 }], angle: 120 }, harakat: true, format: 'landscape' });
  M('versets', 'nuit-et-or', 'Nuit et or', 'Thuluth blanc sur un fond noir et or, semé de points colorés.', 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ\nإِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    { font: 'layla-thuluth', fill: SOL('#FFFFFF'), bg: { type: 'linear', stops: [{ c: '#111111', p: 0 }, { c: '#111111', p: 0.62 }, { c: '#C9A227', p: 0.62 }, { c: '#E3C06A', p: 1 }], angle: 160 }, pattern: { type: 'nuqat', color: '#E3C06A', opacity: 0.9, scale: 8, colorful: true }, shadow: SHADOW(0.5, 3, 6), harakat: true, format: 'landscape' });
  M('versets', 'bandeau', 'Bandeau émeraude et or', '« Quiconque place sa confiance en Dieu, Il lui suffit » : or sur émeraude, cartouche doré sur nuit.', 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: SOL('#0E1A3A'), frame: { type: 'cartouche', width: 1.8, double: true, pad: 16, ink: false, color: '#D4A537', panelOn: true, panel: '#0B4F3C' }, pattern: { type: 'nuqat', color: '#D4A537', opacity: 0.35, scale: 7 }, harakat: true, format: 'banner' });
  M('versets', 'adam', 'Fond d’écriture', '« Nous avons honoré les fils d’Adam » sur un fond où le mot آدم se répète, à l’encre sépia.', 'وَلَقَدْ كَرَّمْنَا\nبَنِي آدَمَ',
    { font: 'layla-thuluth', fill: SOL('#2B1D12'), bg: LIN(['#F4E7CC', '#E7D0A3']), pattern: { type: 'words', text: 'آدم', color: '#9C6B2E', opacity: 0.3, scale: 9 }, harakat: true, format: 'portrait' });
  // Versets et invocations
  M('versets', 'basmala-arc', 'Basmala en arc', 'La basmala en arc doré sur noir, pour l’entrée d’une maison ou un frontispice.', 'بسم الله الرحمن الرحيم',
    { font: 'layla-thuluth', shape: { type: 'arc', bend: 80 }, fx: { weight: 0.6 }, fill: LIN(GOLD2), bg: SOL('#0A0A0A'), shadow: SHADOW(0.5, 3, 6), format: 'landscape' });
  M('versets', 'hasbuna', 'Hasbunallah', '« Dieu nous suffit », légèrement cintré dans un ovale à double filet, blanc sur nuit.', 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    { font: 'aref-ruqaa-bold', shape: { type: 'bridge', height: 20 }, fill: SOL('#F4F1EA'), bg: RAD(['#1B2A5C', '#070B1A']), frame: { type: 'oval', width: 1.4, double: true, pad: 12 }, harakat: true, format: 'landscape' });
  M('versets', 'yusra', 'Après la difficulté', '« Avec la difficulté vient la facilité », en nastaʿlīq, voyelles rouges, cartouche.', 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    { font: 'noto-nastaliq', fill: SOL('#1B1712'), bg: LIN(PARCH), fx: { marks: { on: true, color: '#b3261e' } }, frame: { type: 'cartouche', width: 1.2, pad: 16 }, harakat: true, format: 'landscape' });
  M('versets', 'nour', 'Verset de la lumière', '« Dieu est la lumière des cieux et de la terre » : or rayonnant sur nuit.', 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ',
    { font: 'amiri-bold', fill: RAD(['#FFFFFF', '#F3D688', '#9A7420']), bg: RAD(['#1B2A5C', '#05070F']), fx: { glow: { on: true, color: '#f3d688', size: 10, strength: 0.6 } }, harakat: true, format: 'landscape' });
  M('versets', 'dhikr', 'Dhikr en spirale', 'Une invocation qui s’enroule vers le centre, comme une méditation.', 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',
    { font: 'aref-ruqaa-bold', shape: { type: 'spiral', gap: 120 }, fill: LIN(['#0F5E4A', '#1BA3A3']), bg: SOL('#FFFFFF'), format: 'square' });
  M('versets', 'ikhlas', 'Sourate de l’unicité', '« Dis : Il est Dieu, Unique », en kufi géométrique encadré.', 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    { font: 'layla-koufi', fill: SOL('#1B1712'), bg: SOL('#F2E6C9'), frame: { type: 'rect', width: 2.5, double: true, pad: 14 }, harakat: true, format: 'landscape' });
  M('versets', 'verset-medine', 'Page de Médine', 'Verset en calligraphie de Médine sur papier ivoire, harakat rouges et cartouche double.', 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    { font: 'old-madina', fill: SOL('#1B1712'), bg: LIN(PARCH), fx: { marks: { on: true, color: '#b3261e' } }, frame: { type: 'cartouche', width: 1.5, double: true, pad: 18 }, harakat: true, format: 'landscape' });
  M('versets', 'verset-kiswa', 'Verset en Kiswa', 'Or brillant sur noir satiné, étoiles d’or et double filet monumental.', 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), pattern: { type: 'stars8', color: '#d4a537', opacity: 0.08, scale: 9 }, frame: { type: 'rect', width: 1.8, double: true, pad: 20 }, shadow: SHADOW(0.5, 4, 8), harakat: true, format: 'landscape' });
  M('versets', 'verset-emeraude', 'Sérénité émeraude', 'Or sur vert impérial sous une arche brisée à double filet.', 'فَاذْكُرُونِي أَذْكُرْكُمْ',
    { font: 'amiri-bold', fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), frame: { type: 'arch', width: 1.8, double: true, pad: 18 }, pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.1, scale: 10 }, harakat: true, format: 'portrait' });
  M('versets', 'verset-iznik', 'Verset d’Iznik', 'Bleu cobalt et voyelles carmin dans un cadre festonné turquoise.', 'وَاللَّهُ خَيْرُ الرَّازِقِينَ',
    { font: 'old-madina', fill: SOL('#103778'), bg: SOL('#FFFDF7'), fx: { marks: { on: true, color: '#C62828' } }, pattern: { type: 'stars8', color: '#1BA3A3', opacity: 0.12, scale: 9 }, frame: { type: 'scallop', width: 1.6, double: true, pad: 18, ink: false, color: '#1BA3A3', panelOn: true, panel: '#ffffff' }, harakat: true, format: 'square' });
  M('versets', 'verset-ispahan', 'Lumière d’Ispahan', 'Or rayonnant sur turquoise profond, halo lumineux et étoiles.', 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ',
    { font: 'old-madina', fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), fx: { glow: { on: true, color: '#f3d688', size: 10, strength: 0.5 } }, pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.12, scale: 9 }, harakat: true, format: 'landscape' });
  M('versets', 'verset-argent', 'Nuit d’argent', 'Argent métallique en arc doux sur bleu nuit.', 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    { font: 'aref-ruqaa-bold', shape: { type: 'bridge', height: 22 }, fill: LIN(SILVER), bg: RAD(['#162447', '#050812']), shadow: SHADOW(0.5, 4, 8), harakat: true, format: 'landscape' });
  M('versets', 'verset-maghribi', 'Verset andalou', 'Maghribi Assile brun sur parchemin, points rouges et arche double.', 'هَٰذَا مِن فَضْلِ رَبِّي',
    { font: 'maghribi-assile-bold', fill: SOL('#3B2616'), bg: LIN(PARCH), fx: { dots: { on: true, color: '#a8321e' } }, frame: { type: 'arch', width: 1.5, double: true, pad: 18 }, harakat: true, format: 'portrait' });
  M('versets', 'verset-nastaliq', 'Sagesse en Nastaʿlīq', 'Nastaʿlīq iranien en or sur lapis, dans un cartouche à double filet.', 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
    { font: 'iran-nastaliq', fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070E24']), frame: { type: 'cartouche', width: 1.5, double: true, pad: 18 }, harakat: true, format: 'landscape' });
  M('versets', 'verset-fond-emeraude', 'Fond partagé émeraude et or', 'Diwani ivoire sur un fond coupé en diagonale, vert profond et or.', 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ',
    { font: 'layla-diwani', fx: { weight: 0.8 }, fill: SOL('#FFF8E7'), bg: { type: 'linear', stops: [{ c: '#0B3B2E', p: 0 }, { c: '#0B3B2E', p: 0.56 }, { c: '#C9A227', p: 0.56 }, { c: '#E3C06A', p: 1 }], angle: 145 }, shadow: SHADOW(0.45, 3, 6), harakat: true, format: 'landscape' });
  M('versets', 'verset-bordeaux', 'Cartouche impérial', 'Or brillant sur bordeaux, cartouche doré sur fond nuit semé de points du calame.', 'رَبِّ زِدْنِي عِلْمًا',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: SOL('#0E1A3A'), frame: { type: 'cartouche', width: 1.8, double: true, pad: 18, ink: false, color: '#D4A537', panelOn: true, panel: '#5A1424' }, pattern: { type: 'nuqat', color: '#D4A537', opacity: 0.3, scale: 7 }, harakat: true, format: 'banner' });
  M('versets', 'verset-tahriri', 'Méditation tahrīrī', 'Écriture cursive sur parchemin, encre sépia et double filet sobre.', 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    { font: 'ir-dastnevis', fill: SOL('#3B2616'), bg: LIN(PARCH), frame: { type: 'round', width: 1.1, double: true, pad: 20 }, harakat: true, format: 'landscape' });
  M('versets', 'verset-koufi-carre', 'Verset en koufi carré', 'Koufi carré doré sur bleu nuit, double cadre carré.', 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    { font: 'satare-kufic-bold', fill: LIN(GOLD2), bg: RAD(['#162447', '#050812']), frame: { type: 'rect', width: 2, double: true, pad: 18 }, format: 'landscape' });
  // Prénoms
  M('prenoms', 'prenom-coeur', 'Prénom en cœur', 'Un prénom au creux d’un cœur, rose poudré : pour une naissance ou une chambre d’enfant.', 'مريم',
    { font: 'aref-ruqaa-bold', fill: LIN(['#E9A0B4', '#B5495B']), bg: SOL('#FDF0F2'), frame: { type: 'heart', width: 2, pad: 22 }, format: 'square' });
  M('prenoms', 'prenom-or', 'Prénom en relief doré', 'Lettres dorées en relief sur fond nuit.', 'آدم',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: LIN(['#1B2A5C', '#070B1A']), fx: { weight: 1, extrude: { on: true, angle: 45, depth: 6, color: '#6b4f1d', shade: true } }, shadow: SHADOW(0.45, 6, 10), format: 'square' });
  M('prenoms', 'prenom-neon', 'Prénom néon', 'Le prénom écrit à la main en tube néon rose.', 'يوسف',
    { font: 'marhey-bold', fill: SOL('#F2FFFC'), bg: RAD(['#1D1B3A', '#06050D']), fx: { glow: { on: true, color: '#f15bb5', size: 16, strength: 0.9 } }, format: 'landscape' });
  M('prenoms', 'prenom-miroir', 'Monogramme en miroir', 'Le prénom et son reflet, en kufi : un monogramme symétrique dans un cercle.', 'علي',
    { font: 'reem-kufi-bold', shape: { repeat: 'mirror', mgap: 4 }, fill: SOL('#111111'), bg: SOL('#FFFFFF'), frame: { type: 'circle', width: 2, pad: 18 }, format: 'square' });
  M('prenoms', 'prenom-sticker', 'Prénom autocollant', 'Lettres rondes à liseré blanc et ombre douce, comme un sticker.', 'سارة',
    { font: 'lalezar', fill: SOL('#E53935'), bg: NONE, fx: { outline: { on: true, color: '#ffffff', gap: 0, width: 7 } }, shadow: SHADOW(0.3, 3, 8) });
  M('prenoms', 'prenom-pastel', 'Prénom pastel', 'Tons d’aquarelle et filet fin, pour un faire-part ou un cadre de chambre.', 'ليلى',
    { font: 'aref-ruqaa', fill: SOL('#5B6B8C'), bg: RAD(['#FDF6EC', '#F3D7CA']), frame: { type: 'round', width: 1, double: true, pad: 24 }, format: 'portrait' });
  M('prenoms', 'prenom-arc', 'Prénom en arc', 'Le prénom courbé en arc, en couleurs vives.', 'إلياس',
    { font: 'baloo-extrabold', shape: { type: 'arc', bend: 80 }, fill: LIN(['#FB8C00', '#E53935', '#8E24AA'], 0), bg: SOL('#FFF8E7'), format: 'landscape' });
  M('prenoms', 'prenom-or-rose', 'Prénom or rose', 'Or rose sur velours prune, dans un cercle à double filet.', 'ياسمين',
    { font: 'aref-ruqaa-bold', fill: LIN(ROSE_GOLD), bg: RAD(['#3B1528', '#14060E']), frame: { type: 'circle', width: 1.6, double: true, pad: 26 }, shadow: SHADOW(0.5, 4, 8), format: 'square' });
  M('prenoms', 'prenom-platine', 'Prénom relief platine', 'Argent métallique en relief 3D sur bleu nuit profond.', 'كريم',
    { font: 'layla-thuluth', fill: LIN(SILVER), bg: RAD(['#162447', '#050812']), fx: { weight: 0.8, extrude: { on: true, angle: 45, depth: 7, color: '#394661', shade: true } }, shadow: SHADOW(0.55, 6, 10), format: 'square' });
  M('prenoms', 'prenom-neon-cyan', 'Prénom néon turquoise', 'Calligraphie en ruban illuminée d’un néon turquoise sur nuit.', 'أمين',
    { font: 'arabic-calligraphy', fill: SOL('#F2FFFC'), bg: RAD(['#16213E', '#05070E']), fx: { glow: { on: true, color: '#00f5d4', size: 15, strength: 0.9 } }, format: 'landscape' });
  M('prenoms', 'prenom-neon-or', 'Prénom néon doré', 'Écriture cursive auréolée d’un halo d’or sur noir profond.', 'نور',
    { font: 'ir-dastnevis', fill: SOL('#FFF8E1'), bg: RAD(['#1E1A14', '#050505']), fx: { glow: { on: true, color: '#f3d688', size: 14, strength: 0.85 } }, format: 'landscape' });
  M('prenoms', 'prenom-couronne', 'Prénom en couronne', 'Or brillant au cœur d’une étoile à huit branches sur émeraude.', 'سلمى',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#12543E', '#041C14']), frame: { type: 'star8', width: 1.8, double: true, pad: 26 }, shadow: SHADOW(0.45, 3, 7), format: 'square' });
  M('prenoms', 'prenom-fes', 'Prénom de Fès', 'Maghribi Assile bleu de Fès dans un octogone blanc sur zellige.', 'أحمد',
    { font: 'maghribi-assile-bold', fill: SOL('#0F4C81'), bg: SOL('#F6F1E7'), pattern: { type: 'stars8', color: '#1b7f79', opacity: 0.15, scale: 9 }, frame: { type: 'octagon', width: 1.6, pad: 20, ink: false, color: '#1b7f79', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('prenoms', 'prenom-koufi-luxe', 'Prénom koufi carré luxe', 'Koufi carré en or brillant sur obsidienne, double cadre carré.', 'عمر',
    { font: 'satare-kufic-bold', fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), frame: { type: 'rect', width: 2, double: true, pad: 22 }, shadow: SHADOW(0.5, 4, 8), format: 'square' });
  M('prenoms', 'prenom-sauge', 'Prénom sauge et ivoire', 'Vert sauge délicat sur ivoire crème, écriture poétique de Chiraz.', 'لينا',
    { font: 'ir-shiraz', fill: SOL('#3A5A40'), bg: SOL('#FAF6EE'), frame: { type: 'round', width: 1.2, double: true, pad: 24 }, format: 'portrait' });
  M('prenoms', 'prenom-pinceau', 'Prénom au pinceau doré', 'Titrage vif au pinceau doré sur bleu nuit.', 'ريان',
    { font: 'ir-elham', fill: LIN(GOLD2), bg: RAD(['#1B2A5C', '#070B1A']), shadow: SHADOW(0.5, 4, 8), format: 'landscape' });
  M('prenoms', 'prenom-miroir-or', 'Monogramme en miroir d’or', 'Le prénom et son reflet en or brillant, dans un cercle double sur noir.', 'علي',
    { font: 'firjar-bold', shape: { repeat: 'mirror', mgap: 4 }, fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), frame: { type: 'circle', width: 1.8, double: true, pad: 20 }, format: 'square' });
  M('prenoms', 'prenom-nastaliq', 'Prénom en Nastaʿlīq', 'Nastaʿlīq iranien en or sur grenat royal, ovale à double filet.', 'فاطمة',
    { font: 'iran-nastaliq', fill: LIN(GOLD2), bg: RAD(['#5C1628', '#22060D']), frame: { type: 'oval', width: 1.5, double: true, pad: 22 }, format: 'landscape' });
  M('prenoms', 'prenom-cuivre', 'Prénom cuivre antique', 'Cuivre ciselé sur brun profond, cartouche à double bordure.', 'يوسف',
    { font: 'aref-ruqaa-bold', fill: LIN(COPPER), bg: RAD(['#3D2514', '#160C06']), frame: { type: 'cartouche', width: 1.6, double: true, pad: 20 }, shadow: SHADOW(0.5, 4, 8), format: 'landscape' });
  M('prenoms', 'prenom-perle', 'Prénom perle et or', 'Encre brune et points dorés sur ivoire perle, cadre festonné.', 'أمينة',
    { font: 'ir-maryam', fill: SOL('#3B2616'), bg: RAD(['#FFFDF9', '#F3E8D2']), fx: { dots: { on: true, color: '#c9a227' } }, frame: { type: 'scallop', width: 1.3, pad: 22, ink: false, color: '#c9a227' }, format: 'square' });
  M('prenoms', 'prenom-aube', 'Prénom d’aube', 'Tons corail et ambre sur un ciel d’aube, au creux d’un cœur.', 'آية',
    { font: 'marhey-bold', fill: LIN(['#C62828', '#E07B00']), bg: LIN(['#FCE7D2', '#F4C6D0']), frame: { type: 'heart', width: 1.8, pad: 24 }, format: 'square' });
  // Fêtes et vœux
  M('fetes', 'aid', 'Aïd Moubarak', 'Or sur bleu nuit, étoiles discrètes : la carte de vœux de l’Aïd.', 'عيد مبارك',
    { font: 'aref-ruqaa-bold', fill: LIN(GOLD2), bg: LIN(['#1B2A5C', '#070B1A']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.12, scale: 9 }, shadow: SHADOW(0.45, 4, 6), format: 'square' });
  M('fetes', 'ramadan', 'Ramadan Karim', 'Sous un arc de lanterne, la formule du mois de Ramadan.', 'رمضان\nكريم',
    { font: 'katibeh', fill: LIN(GOLD), bg: RAD(['#22356F', '#0A1028']), frame: { type: 'arch', width: 1.6, pad: 16 }, lineHeight: 1.05, pattern: { type: 'stars6', color: '#e3c06a', opacity: 0.1, scale: 8 }, format: 'portrait' });
  M('fetes', 'adha', 'Aïd al-Adha', 'Émeraude et turquoise dans un cadre festonné.', 'عيد أضحى مبارك',
    { font: 'aref-ruqaa', fill: LIN(['#13563F', '#1BA3A3']), bg: SOL('#FFF8E7'), frame: { type: 'scallop', width: 1.5, pad: 16 }, format: 'square' });
  M('fetes', 'mabrouk', 'Mabrouk !', 'Félicitations en arc-en-ciel, écriture manuscrite joyeuse.', 'ألف مبروك',
    { font: 'marhey-bold', shape: { type: 'arc', bend: 60 }, fill: LIN(['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA'], 0), bg: SOL('#FFFFFF'), format: 'landscape' });
  M('fetes', 'anniversaire', 'Joyeux anniversaire', 'Lettres rondes bombées et confettis.', 'عيد ميلاد سعيد',
    { font: 'lemonada-bold', shape: { type: 'bulge', intensity: 40 }, fill: LIN(['#F15BB5', '#9B5DE5']), bg: SOL('#FFF7FB'), pattern: { type: 'dots', color: '#f15bb5', opacity: 0.25, scale: 7 }, format: 'landscape' });
  M('fetes', 'nouvel-an', 'Bonne année', 'Néon doré sur nuit, porté par une vague.', 'سنة سعيدة',
    { font: 'el-messiri-bold', shape: { type: 'wave', amp: 25, waves: 1 }, fill: SOL('#FFF4D6'), bg: RAD(['#1D1B3A', '#06050D']), fx: { glow: { on: true, color: '#f3d688', size: 12, strength: 0.8 } }, format: 'landscape' });
  M('fetes', 'hajj', 'Hajj mabrour', 'Or sur noir et double filet, dans l’esprit de la kiswa.', 'حج مبرور',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: SOL('#0A0A0A'), frame: { type: 'rect', width: 1.4, double: true, pad: 20 }, format: 'landscape' });
  M('fetes', 'kul-am', 'Vœu de toutes les fêtes', '« Bonne année à vous », la formule de toutes les fêtes, en couronne.', 'كل عام وأنتم بخير',
    { font: 'aref-ruqaa-bold', shape: { type: 'circle', cover: 85, ring: 'single' }, fill: LIN(GOLD), bg: SOL('#0E1A3A'), format: 'square' });
  M('fetes', 'aid-emeraude', 'Aïd émeraude et or', 'Thuluth d’or sur vert impérial, étoiles d’or et arche double.', 'عيد مبارك',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.13, scale: 9 }, frame: { type: 'arch', width: 1.8, double: true, pad: 18 }, shadow: SHADOW(0.45, 4, 7), format: 'portrait' });
  M('fetes', 'aid-or-rose', 'Aïd or rose', 'Or rose lumineux sur velours prune semé d’étoiles.', 'عيد سعيد',
    { font: 'aref-ruqaa-bold', fill: LIN(ROSE_GOLD), bg: RAD(['#3B1528', '#14060E']), pattern: { type: 'stars6', color: '#f7d1c4', opacity: 0.14, scale: 8 }, frame: { type: 'round', width: 1.4, double: true, pad: 20 }, shadow: SHADOW(0.45, 3, 7), format: 'square' });
  M('fetes', 'aid-iznik', 'Aïd en céramique d’Iznik', 'Maghribi Assile bleu cobalt et points carmin dans un cadre festonné turquoise.', 'عيد مبارك',
    { font: 'maghribi-assile-bold', fill: SOL('#103778'), bg: SOL('#FFFDF7'), fx: { dots: { on: true, color: '#C62828' } }, pattern: { type: 'stars8', color: '#1BA3A3', opacity: 0.14, scale: 8 }, frame: { type: 'scallop', width: 1.6, double: true, pad: 18, ink: false, color: '#1BA3A3', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('fetes', 'ramadan-ispahan', 'Ramadan d’Ispahan', 'Calligraphie de Médine dorée sur turquoise nuit, arche brisée et étoiles.', 'رمضان\nكريم',
    { font: 'old-madina', fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), frame: { type: 'arch', width: 1.8, double: true, pad: 18 }, pattern: { type: 'stars6', color: '#e3c06a', opacity: 0.13, scale: 8 }, lineHeight: 1.05, format: 'portrait' });
  M('fetes', 'ramadan-kiswa', 'Ramadan nuit et or', 'Or brillant auréolé d’une lueur douce sur obsidienne.', 'رمضان مبارك',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), fx: { glow: { on: true, color: '#f3d688', size: 10, strength: 0.45 } }, frame: { type: 'cartouche', width: 1.6, double: true, pad: 18 }, format: 'landscape' });
  M('fetes', 'adha-or-grenat', 'Aïd al-Adha royal', 'Or brillant sur bordeaux profond, cartouche double et étoiles.', 'عيد أضحى مبارك',
    { font: 'aref-ruqaa-bold', fill: LIN(GOLD2), bg: RAD(['#5C1628', '#22060D']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.1, scale: 9 }, frame: { type: 'cartouche', width: 1.6, double: true, pad: 18 }, format: 'landscape' });
  M('fetes', 'mabrouk-luxe', 'Mabrouk or et ivoire', 'Titrage monumental doré sur parchemin perle, double cadre élégant.', 'ألف مبروك',
    { font: 'ir-titr', fill: LIN(GOLD2), bg: RAD(['#FFFDF8', '#EFE2C6']), frame: { type: 'rect', width: 1.5, double: true, pad: 20, ink: false, color: '#C9A227' }, shadow: SHADOW(0.25, 2, 5), format: 'landscape' });
  M('fetes', 'mabrouk-kaleido', 'Mabrouk en rosace', 'Félicitations en kaléidoscope d’or sur nuit profonde.', 'مبروك',
    { font: 'firjar-bold', shape: { repeat: 'kaleido', copies: 8, spread: 85 }, fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070E24']), format: 'square' });
  M('fetes', 'anniv-or-rose', 'Anniversaire or rose', 'Calligraphie en ruban or rose courbée en arc sur rose poudré.', 'عيد ميلاد سعيد',
    { font: 'arabic-calligraphy', shape: { type: 'arc', bend: 50 }, fill: LIN(ROSE_GOLD), bg: LIN(['#FDF0F2', '#F4C6D0']), format: 'landscape' });
  M('fetes', 'nouvel-an-argent', 'Bonne année argent', 'Argent lumineux sur nuit étoilée, courbe festive.', 'سنة سعيدة',
    { font: 'ir-homa', shape: { type: 'bridge', height: 22 }, fill: LIN(SILVER), bg: RAD(['#162447', '#050812']), pattern: { type: 'stars6', color: '#e5e8ee', opacity: 0.14, scale: 8 }, shadow: SHADOW(0.5, 4, 8), format: 'landscape' });
  M('fetes', 'hajj-emeraude', 'Hajj émeraude et or', 'Or brillant sur vert impérial, double cadre carré, calligraphie de Médine.', 'حج مبرور',
    { font: 'old-madina', fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), frame: { type: 'rect', width: 1.6, double: true, pad: 20 }, shadow: SHADOW(0.45, 3, 7), format: 'landscape' });
  M('fetes', 'bienvenue-zellige', 'Bienvenue zellige royal', 'Or brillant sur bleu de Fès, octogone double et zellige.', 'أهلاً وسهلاً',
    { font: 'maghribi-assile-bold', fill: LIN(GOLD2), bg: SOL('#0F4C81'), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.12, scale: 9 }, frame: { type: 'octagon', width: 1.6, double: true, pad: 18 }, format: 'square' });
  // Mariage et famille
  M('mariage', 'mariage', 'Mariage béni', 'Le vœu traditionnel aux mariés, en diwani doré sur ivoire.', 'بارك الله لكما\nوبارك عليكما',
    { font: 'layla-diwani', fx: { weight: 1.2 }, fill: LIN(GOLD2), bg: RAD(['#FFFBF2', '#F1E4C8']), frame: { type: 'round', width: 1, double: true, pad: 24 }, format: 'landscape' });
  M('mariage', 'maries', 'Les deux prénoms', 'Les prénoms des mariés au creux d’un cœur.', 'أحمد ومريم',
    { font: 'aref-ruqaa-bold', fill: LIN(['#C98A7A', '#8E5244']), bg: SOL('#FFF8F4'), frame: { type: 'heart', width: 1.6, pad: 22 }, format: 'square' });
  M('mariage', 'maison', 'Bénédiction de la maison', 'Pour l’entrée : une bénédiction sous un arc de porte.', 'اللهم بارك\nفي هذا البيت',
    { font: 'amiri-bold', fill: SOL('#5B3A1E'), bg: SOL('#F3E7CE'), frame: { type: 'arch', width: 1.6, pad: 16 }, format: 'portrait' });
  M('mariage', 'parents', 'Pour nos parents', '« Seigneur, fais-leur miséricorde comme ils m’ont élevé tout petit ».', 'وَقُل رَّبِّ ارْحَمْهُمَا\nكَمَا رَبَّيَانِي صَغِيرًا',
    { font: 'aref-ruqaa', shape: { type: 'bridge', height: 25 }, fill: SOL('#1B1712'), bg: LIN(['#FCE7D2', '#E7B49B']), harakat: true, format: 'landscape' });
  M('mariage', 'famille', 'Famille', 'Un mot, une couleur chaude, un arc doux dans un cercle.', 'العائلة',
    { font: 'el-messiri-bold', shape: { type: 'arc', bend: 70 }, fill: SOL('#B8733A'), bg: SOL('#FBF4E2'), frame: { type: 'circle', width: 1.4, pad: 20 }, format: 'square' });
  M('mariage', 'amour', 'Rosace de l’amour', '« Amour » répété en rosace, rouge sur rose.', 'حب',
    { font: 'kufam-black', shape: { repeat: 'rosette', copies: 8, spread: 90 }, fill: LIN(['#E53935', '#7B1E2B']), bg: SOL('#FDF0F2'), format: 'square' });
  M('mariage', 'mariage-or-rose', 'Faire-part or rose', 'Or rose délicat sur velours ivoire-rosé, dans un cercle à double filet.', 'بارك الله لكما\nوبارك عليكما',
    { font: 'aref-ruqaa-bold', fill: LIN(ROSE_GOLD), bg: RAD(['#FFF9FA', '#F5DDE3']), frame: { type: 'circle', width: 1.4, double: true, pad: 24, ink: false, color: '#C98A7A' }, format: 'square' });
  M('mariage', 'mariage-velours', 'Mariage velours et or', 'Diwani en or brillant sur bordeaux profond, au creux d’un cœur double.', 'بارك الله لكما\nوبارك عليكما',
    { font: 'layla-diwani', fx: { weight: 1 }, fill: LIN(GOLD2), bg: RAD(['#5C1628', '#22060D']), frame: { type: 'heart', width: 1.6, double: true, pad: 24 }, shadow: SHADOW(0.45, 3, 7), format: 'square' });
  M('mariage', 'mariage-emeraude', 'Union émeraude et or', 'Thuluth doré sur vert impérial sous une arche double, pour un faire-part prestigieux.', 'بالرفاء والبنين',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), frame: { type: 'arch', width: 1.6, double: true, pad: 20 }, shadow: SHADOW(0.45, 3, 7), format: 'portrait' });
  M('mariage', 'mariage-perle', 'Faire-part perle', 'Écriture poétique de Chiraz sépia et points d’or sur parchemin perle.', 'بارك الله لكما\nوبارك عليكما',
    { font: 'ir-shiraz', fill: SOL('#4A3222'), bg: RAD(['#FFFDF9', '#F2E7CF']), fx: { dots: { on: true, color: '#c9a227' } }, frame: { type: 'cartouche', width: 1.2, double: true, pad: 22, ink: false, color: '#c9a227' }, format: 'landscape' });
  M('mariage', 'maries-miroir-or', 'Prénoms en miroir d’or', 'Les prénoms en miroir doré sur bleu nuit, dans un cercle double.', 'أحمد ومريم',
    { font: 'arabic-calligraphy', shape: { repeat: 'mirror', mgap: 4 }, fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070E24']), frame: { type: 'circle', width: 1.6, double: true, pad: 20 }, format: 'square' });
  M('mariage', 'maries-couronne', 'Couronne des mariés', 'Les prénoms en or rose sur ivoire perle, calligraphie tahrīrī.', 'أحمد ومريم',
    { font: 'ir-maryam', fill: LIN(ROSE_GOLD), bg: SOL('#FFFDF9'), frame: { type: 'circle', width: 1.4, double: true, pad: 26, ink: false, color: '#C98A7A' }, format: 'square' });
  M('mariage', 'maison-zellige', 'Maison bénie en zellige', 'Maghribi Assile bleu de Fès dans un octogone blanc sur trame zellige.', 'بيتي جنتي',
    { font: 'maghribi-assile-bold', fill: SOL('#0F4C81'), bg: SOL('#F6F1E7'), pattern: { type: 'stars8', color: '#1b7f79', opacity: 0.16, scale: 9 }, frame: { type: 'octagon', width: 1.6, double: true, pad: 18, ink: false, color: '#1b7f79', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('mariage', 'maison-kiswa', 'Entrée de maison or et noir', 'Bénédiction de la maison en or brillant sur noir satiné, cartouche double.', 'اللهم بارك\nفي هذا البيت',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), frame: { type: 'cartouche', width: 1.8, double: true, pad: 20 }, shadow: SHADOW(0.5, 4, 8), format: 'landscape' });
  M('mariage', 'maison-alhambra', 'Maison d’Alhambra', 'Maghribi brun sur pierre de sable sous une arche double dorée.', 'أهلاً بكم في بيتنا',
    { font: 'bouazzi-maghribi', fill: SOL('#6E2B19'), bg: LIN(['#F5E6C8', '#E2C693']), pattern: { type: 'hex', color: '#8c3b1f', opacity: 0.09, scale: 8 }, frame: { type: 'arch', width: 1.6, double: true, pad: 18, ink: false, color: '#9A7420', panelOn: true, panel: '#fbf4e2' }, format: 'portrait' });
  M('mariage', 'famille-or', 'Famille en médaillon d’or', 'Or brillant au cœur d’une étoile à huit branches sur bleu nuit.', 'العائلة نعمة',
    { font: 'aref-ruqaa-bold', fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070E24']), frame: { type: 'star8', width: 1.8, double: true, pad: 24 }, shadow: SHADOW(0.45, 3, 7), format: 'square' });
  M('mariage', 'parents-enluminure', 'Pour nos parents enluminé', 'Or et voyelles rubis sur parchemin ahar, double cadre.', 'وَقُل رَّبِّ ارْحَمْهُمَا\nكَمَا رَبَّيَانِي صَغِيرًا',
    { font: 'old-madina', fill: LIN(GOLD2), bg: LIN(PARCH), fx: { marks: { on: true, color: '#b3261e' } }, frame: { type: 'rect', width: 1.4, double: true, pad: 20 }, harakat: true, format: 'landscape' });
  M('mariage', 'amour-tulipe', 'Amour en or sur grenat', 'IranNastaliq doré sur velours bordeaux, dans un ovale à double filet.', 'حب',
    { font: 'iran-nastaliq', fill: LIN(GOLD2), bg: RAD(['#5C1628', '#22060D']), frame: { type: 'oval', width: 1.5, double: true, pad: 24 }, shadow: SHADOW(0.45, 3, 7), format: 'square' });
  // Géométrique
  M('geometrique', 'zellige', 'Zellige', 'Bleu de Fès sur fond crème semé d’étoiles, octogone blanc.', 'أهلاً وسهلاً',
    { font: 'aref-ruqaa-bold', fill: SOL('#0F4C81'), bg: SOL('#F6F1E7'), pattern: { type: 'stars8', color: '#1b7f79', opacity: 0.16, scale: 9 }, frame: { type: 'octagon', width: 1.6, pad: 16, ink: false, color: '#1b7f79', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('geometrique', 'mosaique', 'Mosaïque hexagonale', 'Or sur vert profond, nid d’abeille doré, médaillon hexagonal.', 'بسم الله',
    { font: 'amiri-bold', fill: LIN(GOLD), bg: SOL('#0B3B2E'), pattern: { type: 'hex', color: '#c9a227', opacity: 0.18, scale: 7 }, frame: { type: 'hexagon', width: 1.8, pad: 18, panelOn: true, panel: '#0b3b2e' }, format: 'square' });
  M('geometrique', 'arabesque', 'Arabesque', 'Cercles entrelacés or sur grenat, cadre festonné.', 'الحمد لله',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: SOL('#4A1020'), pattern: { type: 'circles', color: '#e3c06a', opacity: 0.12, scale: 10 }, frame: { type: 'scallop', width: 1.4, pad: 20, panelOn: true, panel: '#4a1020' }, format: 'square' });
  M('geometrique', 'chevrons', 'Chevrons', 'Motif moderne en chevrons, lettres blanches sur bleu canard.', 'سلام',
    { font: 'alexandria-black', fill: SOL('#FFFFFF'), bg: SOL('#1F6F78'), pattern: { type: 'chevrons', color: '#ffffff', opacity: 0.12, scale: 8 }, format: 'landscape' });
  M('geometrique', 'losanges', 'Losanges', 'Kufi rouge sur trame de losanges, esprit tapis.', 'بركة',
    { font: 'kufam-black', fill: SOL('#9E2A2B'), bg: SOL('#F2E6C9'), pattern: { type: 'diamonds', color: '#9e2a2b', opacity: 0.12, scale: 8 }, frame: { type: 'diamond', width: 2, pad: 18, panelOn: true, panel: '#f2e6c9' }, format: 'square' });
  M('geometrique', 'koufi-carre', 'Koufi carré', 'Lettres géométriques à angle droit (bannāʾī), turquoise sur ivoire, dans un double carré.', 'بسم الله',
    { font: 'satare-kufic-bold', fill: SOL('#0F5E4A'), bg: SOL('#FAF4E4'), pattern: { type: 'hex', color: '#1b7f79', opacity: 0.08, scale: 8 }, frame: { type: 'rect', width: 2.2, double: true, pad: 18, panelOn: true, panel: '#faf4e4' }, format: 'square' });
  M('geometrique', 'koufi-samarcande', 'Koufi carré Samarcande', 'Koufi carré doré sur turquoise persan, étoiles d’or et double carré.', 'الحمد لله',
    { font: 'satare-kufic-bold', fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.12, scale: 9 }, frame: { type: 'rect', width: 2, double: true, pad: 20 }, format: 'square' });
  M('geometrique', 'koufi-brique', 'Koufi carré brique et sable', 'Rack Kufi terre cuite sur pierre de sable, trame hexagonale et cadre architectural.', 'الملك لله',
    { font: 'rack-kufi', fill: SOL('#8C3B1F'), bg: SOL('#EFE1C2'), pattern: { type: 'hex', color: '#8c3b1f', opacity: 0.1, scale: 8 }, frame: { type: 'rect', width: 2.4, double: true, pad: 18 }, format: 'square' });
  M('geometrique', 'koufi-obsidienne', 'Koufi carré obsidienne', 'Or brillant sur noir mat, géométrie pure à angles droits.', 'الله أكبر',
    { font: 'satare-kufic-black', fill: LIN(GOLD2), bg: RAD(['#22201D', '#050505']), frame: { type: 'rect', width: 2.2, double: true, pad: 20 }, shadow: SHADOW(0.5, 4, 8), format: 'square' });
  M('geometrique', 'koufi-lapis', 'Koufi carré lapis', 'Ivoire net sur bleu lapis semé d’étoiles dorées.', 'سلام',
    { font: 'rack-kufi', fill: SOL('#FFF8E7'), bg: RAD(['#182B5E', '#070E24']), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.12, scale: 9 }, frame: { type: 'rect', width: 2, double: true, pad: 18, ink: false, color: '#D4A537' }, format: 'square' });
  M('geometrique', 'zellige-emeraude', 'Zellige émeraude', 'Or brillant sur vert impérial, étoiles à huit branches et octogone double.', 'بركة',
    { font: 'maghribi-assile-bold', fill: LIN(GOLD2), bg: SOL('#0B3B2E'), pattern: { type: 'stars8', color: '#e3c06a', opacity: 0.15, scale: 8 }, frame: { type: 'octagon', width: 1.8, double: true, pad: 18, panelOn: true, panel: '#0b3b2e' }, format: 'square' });
  M('geometrique', 'zellige-cobalt', 'Zellige royal cobalt', 'Bleu profond et or sur faïence ivoire, étoile à huit branches.', 'نور',
    { font: 'firjar-bold', fill: SOL('#0F3A7D'), bg: SOL('#F8F4EA'), pattern: { type: 'stars8', color: '#c9a227', opacity: 0.16, scale: 8 }, frame: { type: 'star8', width: 2, double: true, pad: 22, ink: false, color: '#c9a227', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('geometrique', 'mosaique-iznik', 'Mosaïque d’Iznik', 'Kufi contemporain bleu cobalt sur hexagone blanc et trame turquoise.', 'سلام',
    { font: 'firjar-wide-bold', fill: SOL('#103778'), bg: SOL('#F4FAF9'), pattern: { type: 'hex', color: '#1ba3a3', opacity: 0.16, scale: 8 }, frame: { type: 'hexagon', width: 1.8, double: true, pad: 18, ink: false, color: '#1ba3a3', panelOn: true, panel: '#ffffff' }, format: 'square' });
  M('geometrique', 'arabesque-saphir', 'Arabesque saphir', 'Or brillant sur bleu nuit, cercles dorés et cadre festonné.', 'سبحان الله',
    { font: 'layla-thuluth', fill: LIN(GOLD2), bg: SOL('#0E1A3A'), pattern: { type: 'circles', color: '#e3c06a', opacity: 0.13, scale: 9 }, frame: { type: 'scallop', width: 1.6, double: true, pad: 20, panelOn: true, panel: '#0e1a3a' }, format: 'square' });
  M('geometrique', 'etoiles-damas', 'Étoiles de Damas', 'Kufi mamelouk cuivre sur nuit profonde, étoiles à six branches et octogone.', 'الحكمة',
    { font: 'qahiri', fill: LIN(COPPER), bg: SOL('#101729'), pattern: { type: 'stars6', color: '#df9b62', opacity: 0.13, scale: 9 }, frame: { type: 'octagon', width: 1.8, double: true, pad: 18, panelOn: true, panel: '#101729' }, format: 'square' });
  M('geometrique', 'abeille-cuivre', 'Nid d’abeille cuivre', 'Kufi d’affiche cuivre sur velours brun, trame hexagonale et hexagone.', 'قوة',
    { font: 'farangis', fill: LIN(COPPER), bg: SOL('#26160C'), pattern: { type: 'hex', color: '#df9b62', opacity: 0.14, scale: 7 }, frame: { type: 'hexagon', width: 2, double: true, pad: 18, panelOn: true, panel: '#26160c' }, format: 'square' });
  M('geometrique', 'losanges-berberes', 'Losanges berbères', 'Maghribi Assile terre cuite sur sable chaud, trame et cadre en losange.', 'أمل',
    { font: 'maghribi-assile-bold', fill: SOL('#9E2A2B'), bg: SOL('#F3E5C8'), pattern: { type: 'diamonds', color: '#b8733a', opacity: 0.16, scale: 8 }, frame: { type: 'diamond', width: 2, double: true, pad: 20, panelOn: true, panel: '#f7ecd5' }, format: 'square' });
  M('geometrique', 'chevrons-or', 'Chevrons or et noir', 'Firjar large en or brillant sur obsidienne, motif chevrons dorés.', 'فن',
    { font: 'firjar-wide-bold', fill: LIN(GOLD2), bg: SOL('#0B0B0C'), pattern: { type: 'chevrons', color: '#d4a537', opacity: 0.12, scale: 8 }, frame: { type: 'rect', width: 1.6, pad: 20 }, format: 'landscape' });
  M('geometrique', 'kaleido-koufi', 'Kaléidoscope koufi', 'Koufi carré en kaléidoscope doré sur turquoise nuit.', 'الله',
    { font: 'satare-kufic-bold', shape: { repeat: 'kaleido', copies: 8, spread: 80 }, fill: LIN(GOLD2), bg: RAD(['#0D5C63', '#072235']), format: 'square' });
  // Moderne
  M('moderne', 'graffiti', 'Calligraffiti', 'Lettres massives bombées sur un dégradé crépuscule, ombre douce.', 'حرية',
    { font: 'jomhuria', shape: { type: 'bulge', intensity: 35 }, fill: SOL('#FFFFFF'), bg: LIN(['#2E1A47', '#8E3B5E', '#E07A5F', '#F2B66D']), shadow: SHADOW(0.45, 5, 10), format: 'landscape' });
  M('moderne', 'relief3d', 'Relief 3D', 'Lettres d’affiche en volume, or et ombre portée.', 'قوة',
    { font: 'lalezar', fill: LIN(GOLD2), bg: LIN(['#1B2A5C', '#070B1A']), fx: { extrude: { on: true, angle: 45, depth: 10, color: '#5b3a1e', shade: true } }, shadow: SHADOW(0.5, 8, 12), format: 'landscape' });
  M('moderne', 'minimal', 'Minimal', 'Une seule ligne fine, noir sur blanc, beaucoup d’espace.', 'سكينة',
    { font: 'beiruti-extralight', fill: SOL('#111111'), bg: SOL('#FFFFFF'), format: 'square' });
  M('moderne', 'pixel', 'Pixel', 'Lettres pixel vertes et lumineuses sur écran noir.', 'أهلاً',
    { font: 'sorena-pixel', fill: SOL('#00E676'), bg: SOL('#050805'), fx: { glow: { on: true, color: '#00e676', size: 8, strength: 0.5 } }, pattern: { type: 'dots', color: '#00e676', opacity: 0.1, scale: 4 }, format: 'landscape' });
  M('moderne', 'machine', 'Machine à écrire', 'Le naskh d’une vieille machine à écrire, sur papier.', 'رسالة إلى صديق',
    { font: 'amiri-typewriter', fill: SOL('#2B2B2B'), bg: SOL('#F4EFE4'), format: 'landscape' });
  M('moderne', 'vague', 'Vague océane', 'La phrase portée par une vague, en dégradé océan.', 'البحر الأزرق',
    { font: 'el-messiri-bold', shape: { type: 'wave', amp: 40, waves: 1.5 }, fill: LIN(['#90E0EF', '#0096C7', '#023E8A']), bg: SOL('#FFFFFF'), format: 'landscape' });
  M('moderne', 'couleur', 'Lettres en couleur', 'Une police dont les points et les signes sont colorés.', 'الخط العربي',
    { font: 'cairo-play-black', fill: SOL('#1B1712'), bg: SOL('#FFFFFF'), format: 'landscape' });
  M('moderne', 'loupe', 'Effet loupe', 'Le centre de la phrase grossi comme sous une loupe.', 'انظر إلى الجمال',
    { font: 'rubik-black', shape: { type: 'fisheye', intensity: 60 }, fill: LIN(['#9B5DE5', '#4A1F45']), bg: SOL('#F3ECFA'), format: 'landscape' });
  M('moderne', 'etire', 'Kashida étirée', 'Des liaisons très longues, à la persane.', 'بسم الله',
    { font: 'mikhak-kashida', fill: SOL('#1B1712'), bg: SOL('#FFFFFF'), format: 'banner' });
  M('moderne', 'chrome-nuit', 'Chrome et nuit', 'Lettres géométriques argent métallique sur noir profond, ombre portée.', 'إيمان',
    { font: 'montserrat-arabic-black', fill: LIN(SILVER), bg: RAD(['#1D2230', '#06070B']), shadow: SHADOW(0.6, 5, 10), format: 'landscape' });
  M('moderne', 'or-rose-minimal', 'Or rose minimal', 'Ligne fine en or rose sur velours anthracite, espace généreux.', 'سكينة',
    { font: 'dastkhat-thin', fill: LIN(ROSE_GOLD), bg: SOL('#171518'), format: 'square' });
  M('moderne', 'duotone-terracotta', 'Duotone terre cuite', 'Kufi contemporain ivoire sur fond partagé terre cuite et sable.', 'الخط العربي',
    { font: 'firjar-bold', fill: SOL('#FFF8E7'), bg: { type: 'linear', stops: [{ c: '#8C3B1F', p: 0 }, { c: '#8C3B1F', p: 0.55 }, { c: '#D8B27A', p: 0.55 }, { c: '#E8CFA2', p: 1 }], angle: 135 }, shadow: SHADOW(0.35, 3, 6), format: 'landscape' });
  M('moderne', 'neon-amethyste', 'Néon améthyste', 'Calligraphie en ruban illuminée d’un néon violet-rose sur nuit.', 'جمال',
    { font: 'arabic-calligraphy', fill: SOL('#FFF5FC'), bg: RAD(['#22123B', '#07040F']), fx: { glow: { on: true, color: '#d946ef', size: 15, strength: 0.9 } }, format: 'landscape' });
  M('moderne', 'neon-emeraude', 'Néon émeraude', 'Koufi carré lumineux en néon turquoise sur nuit profonde.', 'أمل',
    { font: 'rack-kufi', fill: SOL('#ECFFF9'), bg: RAD(['#082F2C', '#030E0D']), fx: { glow: { on: true, color: '#00f5d4', size: 14, strength: 0.85 } }, format: 'landscape' });
  M('moderne', 'relief-cuivre', 'Relief 3D cuivre', 'Titrage monumental cuivre métallique en volume sur velours sépia.', 'قوة',
    { font: 'ir-titr', fill: LIN(COPPER), bg: RAD(['#341F12', '#100905']), fx: { extrude: { on: true, angle: 45, depth: 10, color: '#4A240D', shade: true } }, shadow: SHADOW(0.55, 8, 12), format: 'landscape' });
  M('moderne', 'relief-emeraude', 'Relief 3D émeraude', 'Kufi d’affiche doré en relief 3D sur vert impérial.', 'بركة',
    { font: 'farangis', fill: LIN(GOLD2), bg: RAD(['#13563F', '#05221A']), fx: { extrude: { on: true, angle: 45, depth: 9, color: '#6b4f1d', shade: true } }, shadow: SHADOW(0.5, 7, 11), format: 'landscape' });
  M('moderne', 'galerie-noir-or', 'Affiche de galerie', 'Un mot massif en or sur noir mat, entouré de petites lettres semées dorées.', 'فن',
    { font: 'ir-jadid', fill: LIN(GOLD2), bg: SOL('#0B0B0D'), fx: { scatter: { on: true, color: '#c9a227', density: 50, size: 20, alpha: true } }, format: 'square' });
  M('moderne', 'monoligne-lin', 'Monoligne sur lin', 'Trait aérien encre midad sur papier lin, encadrement minimaliste.', 'حكمة',
    { font: 'vibes', fill: SOL('#1B1712'), bg: SOL('#F4EFE4'), frame: { type: 'rect', width: 0.8, pad: 24 }, format: 'square' });
  M('moderne', 'brutaliste-koufi', 'Brutaliste koufi carré', 'Rack Kufi noir massif sur ivoire mat, bordure architecturale épaisse.', 'سلام',
    { font: 'rack-kufi', fill: SOL('#111111'), bg: SOL('#F6F1E5'), frame: { type: 'rect', width: 3.2, pad: 18 }, format: 'square' });
  M('moderne', 'split-nuit-or', 'Partagé nuit et or', 'Dastkhat noir en blanc pur sur fond coupé bleu nuit et or.', 'العلم نور',
    { font: 'dastkhat-black', fill: SOL('#FFFFFF'), bg: { type: 'linear', stops: [{ c: '#0E1A3A', p: 0 }, { c: '#0E1A3A', p: 0.58 }, { c: '#C9A227', p: 0.58 }, { c: '#E3C06A', p: 1 }], angle: 160 }, shadow: SHADOW(0.45, 3, 6), format: 'landscape' });
  M('moderne', 'ruban-luxe', 'Ruban calligraphique', 'Calligraphie en ruban doré légèrement cintrée sur bleu nuit.', 'الخط العربي',
    { font: 'arabic-calligraphy', shape: { type: 'bridge', height: 22 }, fill: LIN(GOLD2), bg: RAD(['#182B5E', '#070E24']), shadow: SHADOW(0.45, 4, 8), format: 'landscape' });
  M('moderne', 'pixel-retro', 'Pixel rétro ambre', 'Unixel en ambre lumineux sur écran sombre, halo néon doux.', 'سلام',
    { font: 'unixel', fill: SOL('#FFE082'), bg: SOL('#0B0905'), fx: { glow: { on: true, color: '#f59e0b', size: 9, strength: 0.65 } }, pattern: { type: 'dots', color: '#f59e0b', opacity: 0.1, scale: 4 }, format: 'landscape' });
  // Découpe et gravure
  M('decoupe', 'laser-rond', 'Découpe laser ronde', 'Texte en cercle et double bordure, lettres épaissies : contours prêts pour le laser ou le vinyle (SVG découpe, DXF).', 'بسم الله الرحمن الرحيم الحمد لله رب العالمين',
    { font: 'aref-ruqaa-bold', shape: { type: 'circle', cover: 100, ring: 'double', ringW: 8 }, fx: { weight: 1.5 }, fill: SOL('#000000'), bg: NONE });
  M('decoupe', 'enseigne', 'Enseigne', 'Kufi noir, double cadre rectangulaire : pour une enseigne découpée.', 'مطعم الأندلس',
    { font: 'reem-kufi-bold', fill: SOL('#111111'), bg: NONE, fx: { weight: 1 }, frame: { type: 'rect', width: 3, double: true, pad: 14 }, format: 'banner' });
  M('decoupe', 'tampon', 'Tampon', 'Encre rouge et cadre arrondi double : pour un tampon ou un ex-libris.', 'مكتبة',
    { font: 'aref-ruqaa-bold', fill: SOL('#B3261E'), bg: NONE, fx: { weight: 1 }, frame: { type: 'round', width: 3, double: true, pad: 12 } });
  M('decoupe', 'bois', 'Gravure sur bois', 'Brun sur bois clair, cartouche : pour une plaque gravée.', 'بيتي جنتي',
    { font: 'kufam-black', fill: SOL('#5B3A1E'), bg: LIN(['#E9D3AE', '#D6B98A']), frame: { type: 'cartouche', width: 2, pad: 14 }, format: 'banner' });
  M('decoupe', 'plaque', 'Plaque de porte', 'Lettres dorées sur ardoise, cadre arrondi.', 'أهلاً وسهلاً',
    { font: 'el-messiri-bold', fill: LIN(GOLD), bg: SOL('#2F3437'), frame: { type: 'round', width: 1.6, pad: 14 }, format: 'banner' });
  M('decoupe', 'pochoir', 'Pochoir', 'Lettres creuses noires, à découper ou à peindre.', 'سلام',
    { font: 'lalezar', fill: SOL('#111111'), bg: NONE, fx: { hollow: { on: true, width: 3 } } });
  M('decoupe', 'laser-etoile', 'Découpe étoile à 8 branches', 'Koufi carré épaissi dans une étoile double, prêt pour le laser ou le vinyle.', 'ما شاء الله',
    { font: 'satare-kufic-bold', fill: SOL('#000000'), bg: NONE, fx: { weight: 1.2 }, frame: { type: 'star8', width: 2.8, double: true, pad: 22 }, format: 'square' });
  M('decoupe', 'laser-koufi-carre', 'Découpe métal koufi carré', 'Rack Kufi massif et double cadre carré, pensé pour la découpe métal.', 'بسم الله',
    { font: 'rack-kufi', fill: SOL('#000000'), bg: NONE, fx: { weight: 1 }, frame: { type: 'rect', width: 3, double: true, pad: 16 }, format: 'square' });
  M('decoupe', 'laser-mihrab', 'Découpe bois mihrab', 'Thuluth épaissi sous une arche brisée double, sans fond.', 'الحمد لله',
    { font: 'layla-thuluth', fill: SOL('#111111'), bg: NONE, fx: { weight: 1.5 }, frame: { type: 'arch', width: 2.8, double: true, pad: 18 }, format: 'portrait' });
  M('decoupe', 'laser-prenom', 'Prénom découpé', 'Prénom épaissi au trait net, prêt pour découpe bois, acrylique ou vinyle.', 'مريم',
    { font: 'aref-ruqaa-bold', fill: SOL('#000000'), bg: NONE, fx: { weight: 1.8 } });
  M('decoupe', 'enseigne-luxe', 'Enseigne luxe dorée', 'Kufi contemporain doré sur noir mat, cadre rectangulaire double.', 'مطعم الأندلس',
    { font: 'firjar-bold', fill: LIN(GOLD2), bg: SOL('#0C0C0E'), fx: { weight: 0.8 }, frame: { type: 'rect', width: 2.4, double: true, pad: 16 }, format: 'banner' });
  M('decoupe', 'plaque-zellige', 'Plaque de maison', 'Maghribi Assile doré sur vert profond, dans un cartouche à double bordure.', 'بيتي جنتي',
    { font: 'maghribi-assile-bold', fill: LIN(GOLD2), bg: SOL('#0B3B2E'), frame: { type: 'cartouche', width: 2, double: true, pad: 16 }, format: 'banner' });
  M('decoupe', 'tampon-sceau', 'Tampon sceau rond', 'Sceau circulaire rouge carmin à double bordure, sans fond.', 'بسم الله\nالرحمن\nالرحيم',
    { font: 'reem-kufi-bold', shape: { type: 'seal', cover: 72, ring: 'double', ringW: 7, sep: 'dot' }, fx: { weight: 0.8 }, fill: SOL('#B3261E'), bg: NONE, format: 'square' });
  M('decoupe', 'gravure-ardoise', 'Gravure sur ardoise', 'Kufi mamelouk argenté sur ardoise sombre, octogone double.', 'السلام عليكم',
    { font: 'qahiri', fill: LIN(SILVER), bg: SOL('#272B2E'), frame: { type: 'octagon', width: 2, double: true, pad: 16 }, format: 'square' });
  M('decoupe', 'gravure-noyer', 'Gravure sur noyer', 'Or antique gravé sur bois de noyer chaud, cadre arrondi double.', 'العائلة نعمة',
    { font: 'amiri-bold', fill: LIN(GOLD), bg: LIN(['#5A3921', '#3B2313']), frame: { type: 'round', width: 2, double: true, pad: 16 }, format: 'banner' });
  M('decoupe', 'pochoir-koufi', 'Pochoir koufi', 'Lettres creuses en koufi carré, prêtes à découper ou à peindre.', 'نور',
    { font: 'rack-kufi', fill: SOL('#111111'), bg: NONE, fx: { hollow: { on: true, width: 3 } } });
  M('decoupe', 'cadre-mariage-laser', 'Cadre mariage découpe', 'Prénoms dans un cœur double épaissi, sans fond, prêt pour la découpe.', 'أحمد ومريم',
    { font: 'arabic-calligraphy', fill: SOL('#111111'), bg: NONE, fx: { weight: 1.4 }, frame: { type: 'heart', width: 2.8, double: true, pad: 22 }, format: 'square' });
