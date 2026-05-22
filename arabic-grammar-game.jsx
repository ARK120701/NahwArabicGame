import { useState, useCallback } from "react";

const UNITS = [
  {
    id: 1, title: "المبتدأ والخبر", titleEn: "Subject & Predicate", icon: "م", color: "#C8860A",
    lessons: [
      {
        id: "1-1", title: "تعريف المبتدأ والخبر", titleEn: "Mubtada & Khabar", xp: 20,
        theory: {
          arabic: "الجملة الاسمية تتكوّن من مبتدأ وخبر",
          english: "A nominal sentence has a Subject (مبتدأ mubtada) and Predicate (خبر khabar). NO verb \'to be\' in present tense. Steps to translate: (1) Remove \'is\', (2) Translate words, (3) Give TWO dammahs to both.",
          examples: [
            { ar: "مَحمودٌ عَالِمٌ", en: "Mahmood is knowledgeable" },
            { ar: "حَامِدٌ صَالِحٌ", en: "Haamid is pious" },
            { ar: "الرَّجُلُ قَوِيٌّ", en: "The man is strong" },
          ],
          rule: "Both مبتدأ and خبر get TWO dammahs (ٌ). If مبتدأ is a common noun, add ال — tanween then becomes single harakah. If مبتدأ is feminine, خبر must be feminine too (add ة).",
        },
        questions: [
          { type: "mcq", prompt: "In \'مَحمودٌ عَالِمٌ\' (Mahmood is knowledgeable), which word is مبتدأ?", options: ["عَالِمٌ", "مَحمودٌ", "ـمودٌ", "عَالِ"], answer: 1, explain: "مَحمودٌ is the مبتدأ — the subject being described." },
          { type: "mcq", prompt: "\'The man is strong\' in Arabic:", options: ["رَجُلٌ قَوِيٌّ", "الرَّجُلُ قَوِيٌّ", "رَجُلُ قَوِيِّ", "الرَّجُلِ قَوِيٌّ"], answer: 1, explain: "Add ال to make رجل definite → الرَّجُلُ (single dammah). خبر قَوِيٌّ keeps two dammahs." },
          { type: "mcq", prompt: "If مبتدأ is feminine (المرأة), the خبر must:", options: ["Stay masculine", "Also be feminine (add ة)", "Get three dammahs", "Have ال added"], answer: 1, explain: "Agreement in gender: المرأةُ صالحةٌ — both feminine. If مبتدأ is feminine, add ة to خبر." },
          { type: "tap_correct", prompt: "Tap ALL correctly formed nominal sentences:", words: [
            { ar: "الرَّجُلُ قَوِيٌّ", correct: true }, { ar: "قَوِيٌّ الرَّجُلُ", correct: false },
            { ar: "زَيْدٌ صَادِقٌ", correct: true }, { ar: "الْوَلَدُ ذَكِيٌّ", correct: true },
            { ar: "صَالِحٌ الأَبُ", correct: false },
          ], explain: "مبتدأ comes FIRST, then خبر. Both must have correct vowels." },
          { type: "build_sentence", prompt: "Build: \'The water is sweet\' (الْمَاءُ عَذْبٌ)", words: ["عَذْبٌ", "الْمَاءُ", "مَاءٌ", "الْعَذْبُ"], answer: ["الْمَاءُ", "عَذْبٌ"], explain: "الْمَاءُ (definite مبتدأ, single dammah) + عَذْبٌ (indefinite خبر, two dammahs)." },
        ]
      },
      {
        id: "1-2", title: "أداة التعريف ال", titleEn: "The Definite Article", xp: 20,
        theory: {
          arabic: "أداة التعريف (ال) تُعرِّف الاسم وتُزيل التنوين",
          english: "The definite article ال attaches to the start of a noun. It changes tanween (double harakah ٌ/ٍ/ً) to a single harakah (ُ/ِ/َ). ال can also mean \'a whole category\': الإنسان = mankind, الحمد = all praise.",
          examples: [
            { ar: "رَجُلٌ → الرَّجُلُ", en: "a man → the man" },
            { ar: "كِتَابٌ → الْكِتَابُ", en: "a book → the book" },
            { ar: "مَدْرَسَةٌ → الْمَدْرَسَةُ", en: "a school → the school" },
          ],
          rule: "Tanween disappears when ال is added: رَجُلٌ → الرَّجُلُ. CRITICAL: The مضاف (first word in a possessive) NEVER takes ال or tanween.",
        },
        questions: [
          { type: "mcq", prompt: "What happens to tanween (ٌ) when ال is added?", options: ["Stays the same", "Doubles", "Becomes single dammah (ُ)", "Disappears entirely"], answer: 2, explain: "رَجُلٌ → الرَّجُلُ: double dammah ٌ → single dammah ُ." },
          { type: "tap_correct", prompt: "Tap ALL definite nouns:", words: [
            { ar: "الْكِتَابُ", correct: true }, { ar: "قَلَمٌ", correct: false },
            { ar: "الشَّمْسُ", correct: true }, { ar: "وَلَدٌ", correct: false },
            { ar: "الْمَاءُ", correct: true }, { ar: "بَيْتٌ", correct: false },
          ], explain: "Definite nouns begin with ال. Words with tanween (ٌ) are indefinite." },
          { type: "mcq", prompt: "الإِنسَانُ with ال for \'category\' means:", options: ["The man", "A man", "Mankind / humanity", "The slave"], answer: 2, explain: "الإِنسَانُ can mean \'mankind\' (whole category): الحَمْد = all praise, not just \'the praise.\'." },
        ]
      }
    ]
  },
  {
    id: 2, title: "مضاف ومضاف إليه", titleEn: "Possessive Construction", icon: "إ", color: "#1A6B5A",
    lessons: [
      {
        id: "2-1", title: "تركيب الإضافة", titleEn: "The Idaafa Construction", xp: 25,
        theory: {
          arabic: "المضاف يُنسَب إلى المضاف إليه",
          english: "The idaafa construction shows possession: مضاف (possessed) + مضاف إليه (possessor). Steps: (1) Remove apostrophe-s or \'of\', (2) Reverse word order if using apostrophe, (3) مضاف gets SINGLE dammah, (4) مضاف إليه gets TWO kasrahs (ٍ).",
          examples: [
            { ar: "قَلَمُ مَحْمُودٍ", en: "Mahmood\'s pen → pen Mahmood" },
            { ar: "بَابُ الْبَيْتِ", en: "Door of the house" },
            { ar: "خَاتَمُ ذَهَبٍ", en: "Ring of gold" },
          ],
          rule: "CRITICAL: مضاف NEVER takes ال or tanween (ٌ/ٍ/ً). If مضاف إليه is indefinite → two kasrahs (ٍ). If مضاف إليه has ال → single kasrah (ِ): بَابُ الْبَيْتِ.",
        },
        questions: [
          { type: "mcq", prompt: "In \'قَلَمُ مَحْمُودٍ\', which word is مضاف?", options: ["مَحْمُودٍ", "قَلَمُ", "Both", "Neither"], answer: 1, explain: "قَلَمُ (pen) is the مضاف — possessed item. Single dammah, NO tanween, NO ال." },
          { type: "mcq", prompt: "Can the مضاف take alif-lam (ال)?", options: ["Yes, always", "Yes, if definite", "No, NEVER", "Only with proper nouns"], answer: 2, explain: "A critical rule: the مضاف NEVER accepts ال or tanween." },
          { type: "mcq", prompt: "In \'بَابُ الْبَيْتِ\', the مضاف إليه (الْبَيْتِ) has:", options: ["Two kasrahs ٍ", "Single kasrah ِ (because of ال)", "Two dammahs ٌ", "No vowel"], answer: 1, explain: "الْبَيْتِ has ال, so only single kasrah ِ — not two kasrahs." },
          { type: "mcq", prompt: "\'Khalid\'s book\' in Arabic:", options: ["خَالِدٌ كِتَابٌ", "الْكِتَابُ خَالِدٌ", "كِتَابُ خَالِدٍ", "خَالِدٍ كِتَابُ"], answer: 2, explain: "كِتَابُ (single dammah, no tanween) + خَالِدٍ (two kasrahs)." },
          { type: "build_sentence", prompt: "Build: \'Heat of the sun\' (حَرُّ الشَّمْسِ)", words: ["الشَّمْسِ", "حَرٌّ", "حَرُّ", "الشَّمْسُ"], answer: ["حَرُّ", "الشَّمْسِ"], explain: "حَرُّ (single dammah, no tanween) + الشَّمْسِ (single kasrah — has ال)." },
        ]
      }
    ]
  },
  {
    id: 3, title: "الفعل الماضي", titleEn: "Past Tense Verb", icon: "ف", color: "#6B2A8A",
    lessons: [
      {
        id: "3-1", title: "الصيغ الأربع عشرة", titleEn: "The 14 Seeghahs", xp: 40,
        theory: {
          arabic: "للفعل الماضي أربع عشرة صيغة",
          english: "The past tense has 14 verb forms (صيغة seeghah) based on person (1st/2nd/3rd), gender (M/F), and number (S/D/P). The basic form فَعَلَ = \'he did\' (3rd S/M = غائب مذكر واحد). The root letters are: ف (1st), ع (2nd), ل (3rd).",
          examples: [
            { ar: "فَعَلَ / فَعَلَتْ", en: "He did (3rd S/M) / She did (3rd S/F)" },
            { ar: "فَعَلُوا / فَعَلْنَ", en: "They did (3rd P/M) / They did (3rd P/F)" },
            { ar: "فَعَلْتَ / فَعَلْتِ / فَعَلْتُ", en: "You did (2nd S/M) / (2nd S/F) / I did (1st S)" },
          ],
          rule: "Active voice (معروف): فَعَلَ. Passive voice (مجهول): put DAMMAH on 1st letter (ف) + KASRAH on 2nd letter (ع) → فُعِلَ = \'it was done.\' All 14 forms follow this pattern for passive.",
        },
        questions: [
          { type: "mcq", prompt: "فَعَلَ means:", options: ["She did", "They did (M)", "He did", "I did"], answer: 2, explain: "فَعَلَ = he (3rd S/M, غائب مذكر واحد) did. This is the basic verb form." },
          { type: "mcq", prompt: "What is the seeghah of فَعَلُوا?", options: ["3rd S/M (غائب مذكر واحد)", "3rd P/M (غائب مذكر جمع)", "2nd D/M (حاضر مذكر تثنية)", "3rd P/F (غائب مؤنث جمع)"], answer: 1, explain: "فَعَلُوا = they (3rd P/M, plural masculine). The واو indicates masculine plural." },
          { type: "mcq", prompt: "فَعَلْتُ means:", options: ["You (S/M) did", "She did", "I did", "We did"], answer: 2, explain: "فَعَلْتُ = I did (1st S, متكلم واحد). Dammah on ت marks 1st person singular." },
          { type: "mcq", prompt: "To form PASSIVE past tense from فَعَلَ:", options: ["Add تْ to end", "Dammah on 1st letter + kasrah on 2nd → فُعِلَ", "Add ال at start", "Remove last letter"], answer: 1, explain: "فَعَلَ → فُعِلَ: dammah on ف + kasrah on ع = \'it was done.\'(passive مجهول)" },
          { type: "tap_correct", prompt: "Tap forms meaning \'they did\' (any gender/number):", words: [
            { ar: "فَعَلُوا", correct: true }, { ar: "فَعَلَتَا", correct: true },
            { ar: "فَعَلَ", correct: false }, { ar: "فَعَلْنَ", correct: true },
            { ar: "فَعَلَا", correct: true }, { ar: "فَعَلْتَ", correct: false },
          ], explain: "فَعَلُوا (P/M), فَعَلَا (D/M), فَعَلَتَا (D/F), فَعَلْنَ (P/F) all mean \'they did.\'." },
        ]
      }
    ]
  },
  {
    id: 4, title: "فِعل، فاعِل، مفعول", titleEn: "Verb, Subject, Object", icon: "ع", color: "#8A3B1A",
    lessons: [
      {
        id: "4-1", title: "ترتيب الجملة الفعلية", titleEn: "VSO Word Order", xp: 35,
        theory: {
          arabic: "ترتيب الجملة الفعلية: فعل ثم فاعل ثم مفعول به",
          english: "Verbal sentence order: Verb (فعل) first → Subject/Doer (فاعل) second → Object (مفعول به) third. فاعل = one doing the action. مفعول = one the action is done TO.",
          examples: [
            { ar: "نَصَرَ حَامِدٌ مَحْمُودًا", en: "Haamid helped Mahmood (verb+subject+object)" },
            { ar: "فَتَحَ خَادِمٌ بَابًا", en: "A slave opened a door" },
            { ar: "فَتَحَ الْخَادِمُ الْبَابَ", en: "The slave opened the door" },
          ],
          rule: "فاعل gets DAMMAH (ُ or ٌ). مفعول gets FATHAH (َ or ً). When ال is present, tanween drops to single harakah: الخادمُ (not خادمٌ), البابَ (not باباً).",
        },
        questions: [
          { type: "mcq", prompt: "In Arabic verbal sentences, which comes FIRST?", options: ["فاعل (subject)", "مفعول (object)", "فعل (verb)", "خبر (predicate)"], answer: 2, explain: "The verb (فعل) comes first, then فاعل, then مفعول. This is VSO word order." },
          { type: "mcq", prompt: "In \'نَصَرَ حَامِدٌ مَحْمُودًا\', the مفعول (object) is:", options: ["نَصَرَ (helped)", "حَامِدٌ (Haamid)", "مَحْمُودًا (Mahmood)", "None"], answer: 2, explain: "مَحْمُودًا is the مفعول — it has two fathahs (ً), showing it is the object." },
          { type: "mcq", prompt: "What vowel does the فاعل (subject) get?", options: ["Fathah (َ/ً)", "Kasrah (ِ/ٍ)", "Dammah (ُ/ٌ)", "Sukoon (ْ)"], answer: 2, explain: "فاعل always gets DAMMAH: two dammahs ٌ if indefinite, single ُ if definite (with ال)." },
          { type: "build_sentence", prompt: "Build: \'A slave opened a door\' (فَتَحَ خَادِمٌ بَابًا)", words: ["بَابًا", "خَادِمٌ", "فَتَحَ", "بَابٌ"], answer: ["فَتَحَ", "خَادِمٌ", "بَابًا"], explain: "Verb (فَتَحَ) → فاعل with dammah (خَادِمٌ) → مفعول with fathah (بَابًا)." },
        ]
      }
    ]
  },
  {
    id: 5, title: "حُروف الجارة", titleEn: "Prepositions", icon: "ح", color: "#1A4B8A",
    lessons: [
      {
        id: "5-1", title: "الحروف الجارة العشرة", titleEn: "The 10 Main Prepositions", xp: 30,
        theory: {
          arabic: "حروف الجر تجرّ ما بعدها فيأخذ الاسم الكسرة",
          english: "Prepositions cause the following noun to take KASRAH (مجرور). There are 10 main prepositions. After them, the noun always ends in kasrah.",
          examples: [
            { ar: "فِي الدَّارِ", en: "in the house" },
            { ar: "مِنَ الْبَيْتِ إِلَى الْمَسْجِدِ", en: "from the house to the mosque" },
            { ar: "جَلَسَ زَيْدٌ عَلَى الْكُرْسِيِّ", en: "Zaid sat on the chair" },
          ],
          rule: "The 10 main prepositions: بِ (with/in), فِي (in), مِنْ (from), إِلَى (to), عَلَى (on), لِ (for), كَ (like), حَتَّى (until), عَنْ (about), وَ (by-oath). After each, noun takes kasrah (ِ or ٍ).",
        },
        questions: [
          { type: "mcq", prompt: "What does فِي mean?", options: ["from", "on", "in / regarding", "to"], answer: 2, explain: "فِي = in or regarding: فِي الدَّارِ = in the house." },
          { type: "mcq", prompt: "After a preposition, the noun takes:", options: ["Dammah (ُ/ٌ)", "Fathah (َ/ً)", "Kasrah (ِ/ٍ)", "Sukoon (ْ)"], answer: 2, explain: "Nouns after prepositions are مجرور — they always take kasrah." },
          { type: "tap_correct", prompt: "Tap all PREPOSITIONS:", words: [
            { ar: "مِنْ", correct: true }, { ar: "كَتَبَ", correct: false },
            { ar: "إِلَى", correct: true }, { ar: "عَلَى", correct: true },
            { ar: "الْبَيْتُ", correct: false }, { ar: "فِي", correct: true }, { ar: "لِ", correct: true },
          ], explain: "مِنْ (from), إِلَى (to), عَلَى (on), فِي (in), لِ (for) are prepositions." },
          { type: "mcq", prompt: "لِزَيْدٍ means:", options: ["from Zaid", "for/belonging to Zaid", "like Zaid", "with Zaid"], answer: 1, explain: "لِ = for / belonging to: لِزَيْدٍ = belonging to Zaid. Also in: السَّيَّارَةُ لِزَيْدٍ (the car is Zaid\'s)." },
          { type: "mcq", prompt: "\'I wrote with the pen\' — بِالْقَلَمِ means:", options: ["in the pen", "with/by the pen", "for the pen", "to the pen"], answer: 1, explain: "بِ = with/by (instrument): كَتَبْتُ بِالْقَلَمِ = I wrote with the pen." },
        ]
      }
    ]
  },
  {
    id: 6, title: "الضَّمائر", titleEn: "Pronouns", icon: "ه", color: "#8A1A6B",
    lessons: [
      {
        id: "6-1", title: "الضمائر المتصلة", titleEn: "Attached Pronouns", xp: 35,
        theory: {
          arabic: "الضمائر نوعان: متصلة ومنفصلة",
          english: "Attached pronouns are suffixed to: (1) Nouns = possessive. (2) Verbs = objective (object). (3) Prepositions. Detached pronouns stand alone as subjects.",
          examples: [
            { ar: "قَلَمُهُ / كِتَابُكَ / كِتَابِي", en: "his pen / your book / my book" },
            { ar: "نَصَرْتُهُ / أَمَرَكَ", en: "I helped him / he commanded you" },
            { ar: "فِيهِ / لَهُ / عَلَيْهِ", en: "in it / for him / on him" },
          ],
          rule: "Key attached pronouns: هُ=his/him, هَا=her/it, كَ=your/you(S/M), كِ=your/you(S/F), ي/نِي=my/me, نَا=our/us, هُمْ=their/them(P/M), هُنَّ=their/them(P/F). Detached subjects: هُوَ=he, هِيَ=she, أَنْتَ=you(S/M), أَنَا=I, نَحْنُ=we.",
        },
        questions: [
          { type: "mcq", prompt: "قَلَمُهُ means:", options: ["my pen", "your pen", "his pen", "her pen"], answer: 2, explain: "هُ attached to a noun = \'his\': قَلَمُهُ = his pen." },
          { type: "mcq", prompt: "نَصَرْتُهُ means:", options: ["He helped me", "I helped him", "You helped him", "He helped you"], answer: 1, explain: "نَصَرْتُ (I helped) + هُ (him) = نَصَرْتُهُ = I helped him." },
          { type: "mcq", prompt: "The detached pronoun for \'she\' is:", options: ["هُوَ", "أَنْتَ", "هِيَ", "نَحْنُ"], answer: 2, explain: "هِيَ = she (3rd person singular feminine, detached/independent pronoun)." },
          { type: "tap_correct", prompt: "Tap all 3rd person pronouns (he/she/they):", words: [
            { ar: "هُوَ", correct: true }, { ar: "هِيَ", correct: true },
            { ar: "أَنَا", correct: false }, { ar: "هُمْ", correct: true },
            { ar: "نَحْنُ", correct: false }, { ar: "هُنَّ", correct: true },
          ], explain: "هُوَ (he), هِيَ (she), هُمْ (they M), هُنَّ (they F) = 3rd person pronouns." },
          { type: "mcq", prompt: "فِيهِ means:", options: ["from it", "in it", "for it", "on it"], answer: 1, explain: "فِي (in) + هِ (it/him) = فِيهِ = in it / in him." },
        ]
      }
    ]
  },
  {
    id: 7, title: "الفعل المضارع", titleEn: "Present & Future Tense", icon: "ي", color: "#2A6B1A",
    lessons: [
      {
        id: "7-1", title: "صيغ الفعل المضارع", titleEn: "Present Tense Forms", xp: 40,
        theory: {
          arabic: "الفعل المضارع يدلّ على الحال والاستقبال معاً",
          english: "The present/future tense (فعل مضارع) covers BOTH present and future. Formed by adding prefixes to the root. Together with الماضي and الضمائر, the مضارع is a foundation of Arabic that must be memorized thoroughly.",
          examples: [
            { ar: "يَفْعَلُ / تَفْعَلُ / أَفْعَلُ / نَفْعَلُ", en: "He does / She does / I do / We do" },
            { ar: "يَفْعَلُونَ / تَفْعَلْنَ", en: "They do (P/M) / They do (P/F)" },
            { ar: "يُفْعَلُ", en: "It is being done (passive)" },
          ],
          rule: "Prefixes: يَ=3rd M, تَ=3rd F or 2nd M, أَ=1st S, نَ=1st P. Passive مضارع: dammah on prefix + fathah on 3rd root letter: يَفْعَلُ → يُفْعَلُ (\'it is being done\').",
        },
        questions: [
          { type: "mcq", prompt: "يَفْعَلُ means:", options: ["He did", "He does / will do", "I do", "She does"], answer: 1, explain: "يَفْعَلُ = he does OR will do. The مضارع covers present AND future." },
          { type: "mcq", prompt: "Which prefix marks \'I\' (1st S)?", options: ["يَ", "تَ", "أَ", "نَ"], answer: 2, explain: "أَ marks 1st person singular: أَفْعَلُ = I do/will do. نَ marks 1st plural (we)." },
          { type: "mcq", prompt: "تَفْعَلُونَ means:", options: ["He does", "She does", "You (S/M) do", "You (P/M) do/will do"], answer: 3, explain: "تَفْعَلُونَ = you (plural masculine) do/will do." },
          { type: "mcq", prompt: "Passive present tense form is:", options: ["يَفْعَلُ", "فُعِلَ", "يُفْعَلُ", "اِفْعَلُ"], answer: 2, explain: "يُفْعَلُ: dammah on يُ + fathah on عَ = \'it is being done\' (passive مجهول)." },
          { type: "tap_correct", prompt: "Tap all PRESENT/FUTURE tense forms:", words: [
            { ar: "يَكْتُبُ", correct: true }, { ar: "كَتَبَ", correct: false },
            { ar: "تَفْتَحُ", correct: true }, { ar: "فَتَحَتْ", correct: false },
            { ar: "أَذْهَبُ", correct: true }, { ar: "ذَهَبْتُ", correct: false },
          ], explain: "Present tense forms start with يَ/تَ/أَ/نَ prefixes. Past tense forms lack these prefixes." },
        ]
      }
    ]
  },
  {
    id: 8, title: "الصِّفة والموصوف", titleEn: "Adjective & Described Noun", icon: "ص", color: "#6B6B1A",
    lessons: [
      {
        id: "8-1", title: "تطابق الصفة والموصوف", titleEn: "Adjective-Noun Agreement", xp: 35,
        theory: {
          arabic: "الصفة تأتي بعد الموصوف وتتطابق معه",
          english: "The adjective (صفة) comes AFTER the noun it describes (موصوف) — opposite of English! Steps: (1) Translate words, (2) Reverse order (noun then adjective), (3) Give both same vowels.",
          examples: [
            { ar: "مُسْلِمٌ صَادِقٌ", en: "a truthful Muslim" },
            { ar: "الرَّجُلُ الصَّالِحُ", en: "the pious man" },
            { ar: "مُعَلِّمَةٌ صَالِحَةٌ", en: "a pious female teacher" },
          ],
          rule: "4 agreement rules: (1) If noun is definite (ال), adjective also gets ال. (2) If noun is feminine, adjective gets ة. (3) Both have the same case ending. (4) Proper nouns don\'t get ال, but their adjective still does: خَالِدٌ الْفَاتِحُ.",
        },
        questions: [
          { type: "mcq", prompt: "In Arabic, the adjective goes:", options: ["Before the noun", "After the noun", "At sentence start", "Before the verb"], answer: 1, explain: "Adjective comes AFTER noun: رَجُلٌ صَالِحٌ (a pious man). Opposite of English!" },
          { type: "mcq", prompt: "If the noun is الرَّجُلُ (definite), adjective must be:", options: ["صَالِحٌ (no ال)", "الصَّالِحُ (with ال)", "صَالِحَةٌ (feminine)", "صَالِحًا (fathah)"], answer: 1, explain: "Definiteness must match: الرَّجُلُ الصَّالِحُ — both get ال." },
          { type: "mcq", prompt: "\'A pious female teacher\' in Arabic:", options: ["أُسْتَاذَةٌ صَالِحٌ", "أُسْتَاذَةٌ صَالِحَةٌ", "الأُسْتَاذَةُ صَالِحٌ", "صَالِحَةٌ أُسْتَاذَةٌ"], answer: 1, explain: "Feminine noun → feminine adjective (add ة): أُسْتَاذَةٌ صَالِحَةٌ. Order: noun first!" },
          { type: "mcq", prompt: "\'Conquering Khalid\' — why does خَالِدٌ NOT get ال?", options: ["It\'s a verb", "It\'s already a proper noun", "It\'s feminine", "Adjectives never use ال"], answer: 1, explain: "Proper nouns are already definite — they don\'t take ال. But their adjective still does: خَالِدٌ الْفَاتِحُ." },
          { type: "tap_correct", prompt: "Tap CORRECTLY formed adjective-noun phrases:", words: [
            { ar: "رَجُلٌ صَالِحٌ", correct: true }, { ar: "صَالِحٌ رَجُلٌ", correct: false },
            { ar: "الرَّجُلُ الصَّالِحُ", correct: true }, { ar: "رَجُلٌ الصَّالِحُ", correct: false },
            { ar: "امْرَأَةٌ صَالِحَةٌ", correct: true },
          ], explain: "Adjective after noun; same definiteness; gender agreement required." },
        ]
      }
    ]
  },
  {
    id: 9, title: "الأمر والنهي", titleEn: "Commands & Prohibitions", icon: "أ", color: "#8A1A1A",
    lessons: [
      {
        id: "9-1", title: "صيغ الأمر والنهي", titleEn: "Imperative & Prohibitive", xp: 40,
        theory: {
          arabic: "الأمر يطلب الفعل والنهي يطلب تركه",
          english: "IMPERATIVE (أمر): commands to DO something: \'Read! Write!\'. PROHIBITIVE (نهي): commands NOT to do something: \'Don\'t go! Don\'t fear!\'. Both are 2nd person only.",
          examples: [
            { ar: "اُكْتُبْ! (S/M)", en: "Write! — command to one male" },
            { ar: "لا تَكْتُبْ! (S/M)", en: "Don\'t write! — prohibition to one male" },
            { ar: "اِسْمَعُوا! (P/M)", en: "Listen! — command to males" },
          ],
          rule: "PROHIBITIVE: لا + present tense + sukoon on last letter. IMPERATIVE: use اِ/اُ prefix, remove present tense prefix, sukoon on last. Key rule: if middle root letter in مضارع has dammah → اُ prefix (e.g. اُنْصُرْ); if fathah or kasrah → اِ prefix (e.g. اِكْتُبْ، اِسْمَعْ).",
        },
        questions: [
          { type: "mcq", prompt: "The نهي (prohibitive/don\'t) is formed by:", options: ["Just the verb stem", "لا + present tense verb", "اِ + verb stem", "Past tense + لا"], answer: 1, explain: "نهي = لا + present tense: لا تَكْتُبْ = Don\'t write! Verb gets sukoon on last letter." },
          { type: "mcq", prompt: "اِذْهَبْ means:", options: ["Don\'t go", "He goes", "Go! (command to S/M)", "He went"], answer: 2, explain: "اِذْهَبْ is أمر of ذَهَبَ. Means \'Go!\' (command to one male)." },
          { type: "mcq", prompt: "\'Don\'t go\' to one male (S/M):", options: ["اِذْهَبْ", "لا يَذْهَبُ", "لا تَذْهَبْ", "ذَهَبَ لا"], answer: 2, explain: "لا تَذْهَبْ = Don\'t go! (to S/M) = لا + 2nd person present + sukoon." },
          { type: "mcq", prompt: "اُنْصُرْ has dammah on ا because:", options: ["Random choice", "Middle root letter of يَنْصُرُ has dammah", "It\'s plural", "All imperatives use dammah"], answer: 1, explain: "Rule: if middle root letter in مضارع has dammah (يَنْصُرُ), أمر prefix gets dammah: اُنْصُرْ." },
          { type: "tap_correct", prompt: "Tap all IMPERATIVE (أمر) forms:", words: [
            { ar: "اُكْتُبْ", correct: true }, { ar: "لا تَذْهَبْ", correct: false },
            { ar: "اِفْتَحُوا", correct: true }, { ar: "لا تَضْرِبْ", correct: false },
            { ar: "اِسْمَعِي", correct: true }, { ar: "لا تَأْكُلْ", correct: false },
          ], explain: "Imperatives begin with اِ/اُ (no لا). Prohibitives begin with لا." },
        ]
      }
    ]
  },
  {
    id: 10, title: "المفرد والمثنى والجمع", titleEn: "Singular, Dual & Plural", icon: "ج", color: "#1A5A8A",
    lessons: [
      {
        id: "10-1", title: "أوزان العدد في الاسم", titleEn: "Noun Number Patterns", xp: 40,
        theory: {
          arabic: "الاسم مفرد أو مثنى أو جمع",
          english: "Arabic nouns have three numbers: singular (مفرد), dual (مثنى), and plural (جمع). The dual adds ان (nominative) or يْن (accusative/genitive). The plural varies by type.",
          examples: [
            { ar: "مُسْلِمٌ → مُسْلِمَانِ → مُسْلِمُونَ", en: "one Muslim → two Muslims → Muslims (3+)" },
            { ar: "مُسْلِمَةٌ → مُسْلِمَتَانِ → مُسْلِمَاتٌ", en: "Muslimah → two Muslimahs → Muslimahs" },
            { ar: "ذَهَبَ رَجُلَانِ إِلَى السُّوقِ", en: "Two men went to the market" },
          ],
          rule: "Dual nominative (dammah case): add ان. Dual accusative/genitive (fathah/kasrah): add يْن. Sound masculine plural: ون (nominative) or ين (others). Sound feminine plural: change ة to ات. Broken plurals (جمع التكسير) must be memorized per word.",
        },
        questions: [
          { type: "mcq", prompt: "What suffix forms the DUAL nominative?", options: ["ون", "ان", "ات", "ين"], answer: 1, explain: "Add ان to the singular: مُسْلِمٌ → مُسْلِمَانِ (two Muslims, nominative)." },
          { type: "mcq", prompt: "مُسْلِمَانِ means:", options: ["one Muslim", "two Muslims", "Muslims (many)", "Muslim women"], answer: 1, explain: "مُسْلِمَانِ = two Muslims. The ان ending marks dual nominative." },
          { type: "mcq", prompt: "After a preposition, the dual becomes:", options: ["ان", "ون", "يْن", "ات"], answer: 2, explain: "Dual takes يْن after prepositions: مِنَ الْمُسْلِمَيْنِ (from the two Muslims)." },
          { type: "mcq", prompt: "Sound masculine plural in nominative case:", options: ["مُسْلِمُونَ", "مُسْلِمِينَ", "مُسْلِمَاتٌ", "مُسْلِمَانِ"], answer: 0, explain: "مُسْلِمُونَ = Muslims (nominative). Changes to مُسْلِمِينَ in accusative/genitive." },
          { type: "tap_correct", prompt: "Tap all DUAL forms:", words: [
            { ar: "مُسْلِمَانِ", correct: true }, { ar: "مُسْلِمُونَ", correct: false },
            { ar: "رَجُلَانِ", correct: true }, { ar: "الْعُلَمَاءُ", correct: false },
            { ar: "الْوَلَدَيْنِ", correct: true }, { ar: "كِتَابٌ", correct: false },
          ], explain: "Dual ends in ان (nominative) or يْن (accusative/genitive)." },
        ]
      }
    ]
  },
];

const INTERMEDIATE_UNITS = [
  {
    id: "i1", title: "الإعراب", titleEn: "I'raab — Grammatical Cases", icon: "إ", color: "#A0522D",
    lessons: [
      {
        id: "i1-1", title: "المعرب والمبني", titleEn: "Declinable vs Indeclinable", xp: 40,
        theory: {
          arabic: "الكلمة إما معربة تتغير حركتها أو مبنية تبقى حركتها ثابتة",
          english: "Every word in Arabic is either mu'rab (مُعرَب — declinable: its ending changes with grammatical role) or mabni (مَبنِي — indeclinable: its ending never changes regardless of role). This is the foundation of i'raab.",
          examples: [
            { ar: "رَجُلٌ / رَجُلًا / رَجُلٍ", en: "mu'rab — ending changes: ٌ / ً / ٍ" },
            { ar: "هُوَ / هِيَ / أَنَا", en: "mabni — pronouns: ending never changes" },
            { ar: "الَّذِي / هَذَا / حَيْثُ", en: "mabni — relative/demonstrative/adverbs: fixed" },
          ],
          rule: "Signs of i'raab: Raf' (رفع) = dammah ُ, Nasb (نصب) = fathah َ, Jarr (جر) = kasrah ِ, Jazm (جزم) = sukoon ْ. Mabni words are: pronouns, demonstratives, relative pronouns, most particles, and some adverbs.",
        },
        questions: [
          { type: "mcq", prompt: "A مُعرَب (declinable) word is one that:", options: ["Never changes its ending", "Changes its ending based on grammatical role", "Always ends in dammah", "Has no vowel signs"], answer: 1, explain: "مُعرَب = declinable: its final vowel changes (ُ/َ/ِ) depending on whether it is subject, object, or after a preposition." },
          { type: "mcq", prompt: "Which word is مَبنِي (indeclinable — never changes)?", options: ["رَجُلٌ", "الْكِتَابُ", "هُوَ", "مُسْلِمٌ"], answer: 2, explain: "هُوَ (he) is a pronoun — مبني. Its form never changes regardless of its grammatical role." },
          { type: "mcq", prompt: "What is the sign of Raf' (رفع — nominative)?", options: ["Fathah َ", "Kasrah ِ", "Dammah ُ", "Sukoon ْ"], answer: 2, explain: "Raf' (رفع) = dammah ُ. This marks the فاعل, مبتدأ, and خبر." },
          { type: "tap_correct", prompt: "Tap all مَبنِي (indeclinable) words:", words: [
            { ar: "هَذَا", correct: true }, { ar: "رَجُلٌ", correct: false },
            { ar: "الَّذِي", correct: true }, { ar: "مُسْلِمٌ", correct: false },
            { ar: "أَنَا", correct: true }, { ar: "كِتَابٌ", correct: false },
            { ar: "حَيْثُ", correct: true },
          ], explain: "Mabni words include: pronouns (أنا، هو، هي), demonstratives (هذا), relative pronouns (الذي), and most adverbs (حيث)." },
          { type: "mcq", prompt: "The 4 signs of i'raab in order (raf', nasb, jarr, jazm) are:", options: ["ُ / َ / ِ / ْ", "ِ / ُ / َ / ْ", "َ / ُ / ِ / ْ", "ْ / ُ / َ / ِ"], answer: 0, explain: "Raf' ُ → Nasb َ → Jarr ِ → Jazm ْ. Jazm only applies to verbs (الفعل المضارع)." },
        ]
      },
      {
        id: "i1-2", title: "المرفوعات", titleEn: "Marfoo'aat — Words in Raf'", xp: 45,
        theory: {
          arabic: "المرفوعات هي الأسماء التي تأخذ الضمة في آخرها",
          english: "Marfoo' (مرفوع) words take dammah (ُ) as their sign. The main marfoo' nouns are: مبتدأ (subject of nominal sentence), خبر (predicate), فاعل (doer of verb), نائب الفاعل (substitute subject in passive), and others.",
          examples: [
            { ar: "جَاءَ زَيْدٌ — زَيْدٌ فاعل مرفوع", en: "Zayd came — Zayd is marfoo' as فاعل" },
            { ar: "الرَّجُلُ عَالِمٌ — كلاهما مرفوع", en: "The man is learned — both are marfoo'" },
            { ar: "ضُرِبَ الْوَلَدُ — الولد نائب الفاعل مرفوع", en: "The boy was hit — الولد is marfoo' as substitute subject" },
          ],
          rule: "The main marfoo' categories: (1) مبتدأ, (2) خبر, (3) فاعل, (4) نائب الفاعل. They all take dammah (ُ) if singular, or واو if masculine sound plural (مسلمون), or ألف if dual (مسلمان).",
        },
        questions: [
          { type: "mcq", prompt: "In 'جَاءَ زَيْدٌ' (Zayd came), زَيْدٌ is:", options: ["مفعول به (object)", "فاعل مرفوع (marfoo' subject)", "مبتدأ (nominal subject)", "حال (state)"], answer: 1, explain: "زَيْدٌ is فاعل — the one who came. فاعل is always مرفوع (dammah ُ or ٌ)." },
          { type: "mcq", prompt: "In the passive 'ضُرِبَ الْوَلَدُ' (the boy was hit), الوَلَدُ is:", options: ["فاعل", "نائب الفاعل مرفوع", "مفعول به", "مبتدأ"], answer: 1, explain: "In passive voice, the object takes the place of the subject and becomes نائب الفاعل — it is still مرفوع (dammah)." },
          { type: "tap_correct", prompt: "Tap all MARFOO' words in these sentences:", words: [
            { ar: "الطَّالِبُ", correct: true }, { ar: "الْكِتَابَ", correct: false },
            { ar: "مُجْتَهِدٌ", correct: true }, { ar: "فِي الْفَصْلِ", correct: false },
            { ar: "جَاءَ الْأُسْتَاذُ", correct: true },
          ], explain: "Marfoo' words have dammah: الطالبُ (مبتدأ), مجتهدٌ (خبر), الأستاذُ (فاعل)." },
          { type: "mcq", prompt: "The dual مُسْلِمَانِ is marfoo'. What marks the raf' in the dual?", options: ["Dammah ُ", "ألف (ان- ending)", "واو (ون- ending)", "Fathah َ"], answer: 1, explain: "In the dual, raf' is marked by ان (e.g. مُسلِمَانِ), nasb/jarr by ين (مُسلِمَيْنِ)." },
        ]
      }
    ]
  },
  {
    id: "i2", title: "المنصوبات والمجرورات", titleEn: "Nasb & Jarr Cases", icon: "ن", color: "#2F6B5A",
    lessons: [
      {
        id: "i2-1", title: "المنصوبات", titleEn: "Mansoobaat — Words in Nasb", xp: 45,
        theory: {
          arabic: "المنصوبات هي الأسماء التي تأخذ الفتحة",
          english: "Mansob (منصوب) words take fathah (َ) as their sign. Key mansob nouns: مفعول به (direct object), حال (state/condition), مفعول مطلق (absolute object), مفعول له (object of reason), مفعول فيه/ظرف (adverb), تمييز (specification).",
          examples: [
            { ar: "ضَرَبَ زَيْدٌ عَمْرًا — عمرًا مفعول به منصوب", en: "Zayd hit Amr — عمرًا is mansob as direct object" },
            { ar: "جَاءَ زَيْدٌ رَاكِبًا — رَاكِبًا حال منصوب", en: "Zayd came riding — راكبًا is mansob as حال" },
            { ar: "ضَرَبْتُهُ تَأْدِيبًا — تأديبًا مفعول له", en: "I hit him to discipline — تأديبًا is mansob as مفعول له" },
          ],
          rule: "The 5 types of مفعول: (1) مفعول به (direct object), (2) مفعول مطلق (absolute/cognate object — same root as verb), (3) مفعول له (object of reason — why), (4) مفعول معه (accompaniment — with واو المعية), (5) مفعول فيه/ظرف (time/place adverb). All are منصوب.",
        },
        questions: [
          { type: "mcq", prompt: "In 'ضَرَبَ زَيْدٌ عَمْرًا', what is عَمْرًا?", options: ["فاعل مرفوع", "مفعول به منصوب", "خبر", "حال"], answer: 1, explain: "عَمْرًا is the direct object (مفعول به) — the one being hit. It takes fathah (ً)." },
          { type: "mcq", prompt: "'جَاءَ زَيْدٌ رَاكِبًا' — رَاكِبًا is:", options: ["مفعول به", "فاعل", "حال منصوب (state)", "مبتدأ"], answer: 2, explain: "رَاكِبًا = حال — it describes the condition of Zayd at the time he came. حال is always منصوب." },
          { type: "mcq", prompt: "مفعول مطلق means:", options: ["The direct object", "An absolute/cognate object — same root as the verb (for emphasis or description)", "The time/place of the action", "The reason for the action"], answer: 1, explain: "مفعول مطلق uses the same root as the verb: ضَرَبْتُهُ ضَرْبًا (I hit him a hitting). It adds emphasis or describes the type/number of the action." },
          { type: "tap_correct", prompt: "Tap all MANSOB (فتحة) words:", words: [
            { ar: "عَمْرًا", correct: true }, { ar: "زَيْدٌ", correct: false },
            { ar: "رَاكِبًا", correct: true }, { ar: "الرَّجُلُ", correct: false },
            { ar: "تَأْدِيبًا", correct: true }, { ar: "الْعَالِمُ", correct: false },
          ], explain: "Mansob words take fathah (َ/ً): مفعول به، حال، مفعول له — all end in fathah or two fathahs." },
        ]
      },
      {
        id: "i2-2", title: "أسماء الموصول", titleEn: "Relative Pronouns", xp: 40,
        theory: {
          arabic: "الأسماء الموصولة تربط الجملة بما قبلها",
          english: "Relative pronouns (أسماء الموصول) are indeclinable (مبني). They connect a relative clause (صلة الموصول) to what precedes it. The clause after them must contain a pronoun that refers back (عائد).",
          examples: [
            { ar: "الَّذِي — جَاءَ الَّذِي نَصَرَ زَيْدًا", en: "الَّذِي = who/that (S/M): The one who helped Zayd came" },
            { ar: "الَّتِي — جَاءَتِ الَّتِي نَصَرَتْ زَيْدًا", en: "الَّتِي = who/that (S/F): The one (F) who helped Zayd came" },
            { ar: "الَّذِينَ — جَاءَ الَّذِينَ نَصَرُوا زَيْدًا", en: "الَّذِينَ = who/that (P/M): Those who helped Zayd came" },
          ],
          rule: "Table: الَّذِي (S/M), الَّتِي (S/F), اللَّذَانِ (D/M Raf'), اللَّذَيْنِ (D/M Nasb/Jarr), اللَّوَاتِي or اللَّاتِي (P/F), الَّذِينَ (P/M). All mabni except the duals. The صلة الموصول (relative clause) must be a complete sentence with an عائد (back-referring pronoun).",
        },
        questions: [
          { type: "mcq", prompt: "الَّذِي is used for:", options: ["Singular feminine", "Singular masculine", "Plural masculine", "Dual feminine"], answer: 1, explain: "الَّذِي = who/that for singular masculine (S/M). e.g. جَاءَ الرَّجُلُ الَّذِي نَصَرَكَ = The man who helped you came." },
          { type: "mcq", prompt: "In 'جَاءَ الَّذِي نَصَرَ زَيْدًا', what is the عائد (back-referent) in the clause?", options: ["الَّذِي", "زَيْدًا", "The hidden هُوَ in نَصَرَ", "جَاءَ"], answer: 2, explain: "The عائد is the hidden pronoun هُوَ embedded in نَصَرَ (he helped) — it refers back to الَّذِي." },
          { type: "mcq", prompt: "Which relative pronoun is used for plural masculine (P/M)?", options: ["الَّذِي", "الَّتِي", "الَّذِينَ", "اللَّذَانِ"], answer: 2, explain: "الَّذِينَ = who/that (P/M): الرِّجَالُ الَّذِينَ جَاؤُوا = the men who came." },
          { type: "tap_correct", prompt: "Tap all relative pronouns (أسماء الموصول):", words: [
            { ar: "الَّذِي", correct: true }, { ar: "هُوَ", correct: false },
            { ar: "الَّتِي", correct: true }, { ar: "هَذَا", correct: false },
            { ar: "الَّذِينَ", correct: true }, { ar: "أَنَا", correct: false },
          ], explain: "Relative pronouns: الَّذِي، الَّتِي، الَّذِينَ، اللَّاتِي، اللَّذَانِ etc. هُوَ/هَذَا/أَنَا are personal/demonstrative pronouns." },
        ]
      }
    ]
  },
  {
    id: "i3", title: "أسماء الإشارة والضمائر", titleEn: "Demonstratives & Pronouns", icon: "ذ", color: "#5A2D8A",
    lessons: [
      {
        id: "i3-1", title: "أسماء الإشارة", titleEn: "Demonstrative Pronouns", xp: 40,
        theory: {
          arabic: "أسماء الإشارة تشير إلى قريب أو بعيد",
          english: "Demonstrative isms (أسماء الإشارة) point to near (للقريب) or far (للبعيد) things. They are all mabni (indeclinable) EXCEPT the duals, which change between raf' and nasb/jarr.",
          examples: [
            { ar: "هَذَا (S/M near) / هَذِهِ (S/F near)", en: "this (masc.) / this (fem.)" },
            { ar: "ذَلِكَ (S/M far) / تِلْكَ (S/F far)", en: "that (masc.) / that (fem.)" },
            { ar: "هَؤُلَاءِ (P, near) / أُولَئِكَ (P, far)", en: "these / those" },
          ],
          rule: "Near: هَذَا (S/M), هَذِهِ (S/F), هَذَانِ/هَذَيْنِ (D/M), هَاتَانِ/هَاتَيْنِ (D/F), هَؤُلَاءِ (P). Far: ذَلِكَ (S/M), تِلْكَ (S/F), أُولَئِكَ (P). If the خبر is also مَعْرِفَة (definite), insert a pronoun separator: هَذَا هُوَ الْكِتَابُ.",
        },
        questions: [
          { type: "mcq", prompt: "هَذَا is used for:", options: ["Far feminine", "Near masculine singular", "Far masculine plural", "Near feminine singular"], answer: 1, explain: "هَذَا = this (near, singular masculine). هَذِهِ = this (near, singular feminine)." },
          { type: "mcq", prompt: "'That book' (far, S/M) in Arabic:", options: ["هَذَا الْكِتَابُ", "ذَلِكَ الْكِتَابُ", "هَؤُلَاءِ الْكِتَابُ", "تِلْكَ الْكِتَابُ"], answer: 1, explain: "ذَلِكَ = that (far, S/M): ذَلِكَ الْكِتَابُ = that book." },
          { type: "mcq", prompt: "'These women' (near, plural) in Arabic:", options: ["هَذَا النِّسَاءُ", "تِلْكَ النِّسَاءُ", "هَؤُلَاءِ النِّسَاءُ", "ذَلِكَ النِّسَاءُ"], answer: 2, explain: "هَؤُلَاءِ = these (near, plural — used for both M and F). هَؤُلَاءِ النِّسَاءُ = these women." },
          { type: "tap_correct", prompt: "Tap all NEAR demonstratives (للقريب):", words: [
            { ar: "هَذَا", correct: true }, { ar: "ذَلِكَ", correct: false },
            { ar: "هَذِهِ", correct: true }, { ar: "تِلْكَ", correct: false },
            { ar: "هَؤُلَاءِ", correct: true }, { ar: "أُولَئِكَ", correct: false },
          ], explain: "Near: هَذَا، هَذِهِ، هَؤُلَاءِ. Far: ذَلِكَ، تِلْكَ، أُولَئِكَ." },
        ]
      }
    ]
  },
  {
    id: "i4", title: "أوزان الجموع", titleEn: "Plural Patterns", icon: "ج", color: "#8A5A1A",
    lessons: [
      {
        id: "i4-1", title: "الجمع السالم والمكسر", titleEn: "Sound & Broken Plurals", xp: 50,
        theory: {
          arabic: "الجمع إما سالم يبقى أصل الكلمة فيه، أو مكسر يتغير فيه",
          english: "Sound plural (جمع سالم): the singular form stays intact, just suffix added. Broken plural (جمع مكسر/تكسير): the singular letter sequence BREAKS and rearranges. Most Arabic nouns use broken plurals which must be memorized.",
          examples: [
            { ar: "مُسْلِمٌ → مُسْلِمُونَ (sound M) / مُسْلِمَاتٌ (sound F)", en: "Muslim → Muslims (sound masc.) / (sound fem.)" },
            { ar: "رَجُلٌ → رِجَالٌ (broken)", en: "man → men (broken plural — pattern فِعَال)" },
            { ar: "كِتَابٌ → كُتُبٌ (broken)", en: "book → books (broken plural — pattern فُعُل)" },
          ],
          rule: "Sound masc. plural: add ون (raf') or ين (nasb/jarr). Sound fem. plural: remove ة, add ات. Broken plurals have common patterns (أوزان) to memorize: أَفْعَال (أقوال), فِعَال (رجال→رجال), فُعَلَاء (علماء), أَفْعِلَة (أسئلة), فُعُول (قلوب), فُعَل (غُرَف). Restricted plural (جمع قلة) = 3-10. Unrestricted (جمع كثرة) = 3+.",
        },
        questions: [
          { type: "mcq", prompt: "What type of plural is رِجَالٌ (men, from رَجُلٌ)?", options: ["Sound masculine plural (جمع مذكر سالم)", "Sound feminine plural", "Broken plural (جمع تكسير)", "Dual"], answer: 2, explain: "رِجَالٌ is a broken plural — the letter sequence of رَجُل breaks and reforms as رِجَال (pattern: فِعَال)." },
          { type: "mcq", prompt: "The sound masculine plural of مُسْلِمٌ in raf' case:", options: ["مُسْلِمَاتٌ", "مُسْلِمِينَ", "مُسْلِمُونَ", "مُسَلِّمٌ"], answer: 2, explain: "مُسْلِمُونَ = Muslims (sound masc. plural, raf'). In nasb/jarr: مُسْلِمِينَ." },
          { type: "mcq", prompt: "To form the sound feminine plural of مُدَرِّسَةٌ (female teacher):", options: ["مُدَرِّسُونَ", "مُدَرِّسِين", "مُدَرِّسَاتٌ (remove ة, add ات)", "مَدَارِسُ"], answer: 2, explain: "Remove ة, add ات: مُدَرِّسَةٌ → مُدَرِّسَاتٌ (female teachers, sound feminine plural)." },
          { type: "tap_correct", prompt: "Tap all BROKEN plurals (جمع تكسير):", words: [
            { ar: "كُتُبٌ", correct: true }, { ar: "مُسْلِمُونَ", correct: false },
            { ar: "عُلَمَاءُ", correct: true }, { ar: "مُدَرِّسَاتٌ", correct: false },
            { ar: "رِجَالٌ", correct: true }, { ar: "طَالِبُونَ", correct: false },
            { ar: "قُلُوبٌ", correct: true },
          ], explain: "Broken plurals: كُتُب (books), عُلَماء (scholars), رِجال (men), قُلوب (hearts) — the singular letter pattern breaks." },
          { type: "mcq", prompt: "جَمْع القِلَّة (restricted plural) denotes:", options: ["More than 10", "3 to 10", "Exactly 2", "100+"], answer: 1, explain: "جمع القلة = 3 to 10. جمع الكثرة = 3 and above. Some plurals are specifically for small numbers (e.g. أَفْعُل, أَفْعَال, أَفْعِلَة, فِعْلَة)." },
        ]
      }
    ]
  },
  {
    id: "i5", title: "الحال والتمييز", titleEn: "Haal & Tamyeez", icon: "ح", color: "#1A5A3A",
    lessons: [
      {
        id: "i5-1", title: "الحال", titleEn: "Haal — State / Condition", xp: 45,
        theory: {
          arabic: "الحال اسم منصوب يبيّن هيئة صاحبه وقت وقوع الفعل",
          english: "Haal (حال) is a mansob noun that describes the CONDITION or STATE of the فاعل or مفعول at the time the action occurs. It answers: 'In what state/manner?' It is always indefinite (نكرة) and always منصوب.",
          examples: [
            { ar: "جَاءَ زَيْدٌ رَاكِبًا", en: "Zayd came while riding (riding = حال of زيد)" },
            { ar: "رَأَيْتُ زَيْدًا نَائِمًا", en: "I saw Zayd while he was sleeping (نائمًا = حال)" },
            { ar: "كَلَّمْتُهُ جَالِسَيْنِ", en: "I spoke to him while both of us were sitting" },
          ],
          rule: "Rules for حال: (1) Always منصوب (fathah). (2) Generally indefinite (نكرة). (3) The one whose condition is described (ذو الحال) is generally definite (مَعرِفة). (4) If ذو الحال is نكرة, حال comes before it. (5) حال can be a sentence — if nominal sentence, add واو; if past-tense verbal, add قَد before it.",
        },
        questions: [
          { type: "mcq", prompt: "In 'جَاءَ زَيْدٌ رَاكِبًا', what is رَاكِبًا?", options: ["مفعول به", "فاعل", "حال منصوب", "خبر"], answer: 2, explain: "رَاكِبًا = حال — it describes the state of زَيْدٌ (ذو الحال) when he came. It takes fathah (ً)." },
          { type: "mcq", prompt: "The حال is typically:", options: ["مَعرِفة (definite)", "نكرة (indefinite) + منصوب", "Always مرفوع", "Only a noun, never a sentence"], answer: 1, explain: "حال is typically نكرة (indefinite) and منصوب: رَاكِبًا، نَائِمًا، جَالِسًا." },
          { type: "mcq", prompt: "If ذو الحال (the person in the state) is indefinite (نكرة), where does حال go?", options: ["After it, as usual", "Before it: جَاءَ رَاكِبًا رَجُلٌ", "It becomes مرفوع", "It disappears"], answer: 1, explain: "If ذو الحال is نكرة, حال comes BEFORE it: جَاءَنِي رَاكِبًا رَجُلٌ = A man came to me while riding." },
          { type: "mcq", prompt: "When حال is a nominal sentence (جملة اسمية), you must add:", options: ["قَدْ before it", "واو before it (واو الحال)", "ال to it", "Nothing"], answer: 1, explain: "Nominal sentence حال requires واو الحال: جَاءَ زَيْدٌ وَهُوَ رَاكِبٌ = Zayd came while he was riding." },
        ]
      },
      {
        id: "i5-2", title: "المفعول المطلق", titleEn: "Maf'ool Mutlaq", xp: 45,
        theory: {
          arabic: "المفعول المطلق مصدر من لفظ الفعل يؤكده أو يبيّن نوعه أو عدده",
          english: "Maf'ool mutlaq (مفعول مطلق) is the masdar (verbal noun) of the same root as the governing verb. It is منصوب and is used for: (1) Emphasis (تأكيد), (2) Describing the type of action (بيان النوع), or (3) Stating how many times (بيان العدد).",
          examples: [
            { ar: "ضَرَبْتُهُ ضَرْبًا (تأكيد)", en: "I hit him a hitting (emphasis)" },
            { ar: "جَلَسَ جِلْسَةَ الْقَارِئ (نوع)", en: "He sat like a reader sits (type)" },
            { ar: "ضَرَبْتُهُ ضَرْبَتَيْنِ (عدد)", en: "I hit him twice (number)" },
          ],
          rule: "The masdar used as مفعول مطلق shares the same root (جذر) as the verb. It always gets nasb (فتحة). Sometimes the verb is dropped and only the مفعول مطلق or its adjective (صفة) remains: خَيْرَ مَقْدَمٍ (originally: قَدِمْتَ قُدُومًا خَيْرَ مَقْدَمٍ).",
        },
        questions: [
          { type: "mcq", prompt: "In 'ضَرَبْتُهُ ضَرْبًا', what is ضَرْبًا?", options: ["فاعل", "مفعول به", "مفعول مطلق (same root, emphasis)", "حال"], answer: 2, explain: "ضَرْبًا is مفعول مطلق — masdar of ضَرَبَ, used for emphasis (تأكيد). Both share root ض-ر-ب." },
          { type: "mcq", prompt: "The 3 uses of مفعول مطلق are:", options: ["Subject, object, state", "Emphasis, type of action, number of times", "Definiteness, gender, number", "Past, present, future"], answer: 1, explain: "مفعول مطلق is used for: (1) تأكيد (emphasis: ضَرَبَ ضَرْبًا), (2) بيان النوع (type: جَلَسَ جِلْسَةَ العالِم), (3) بيان العدد (times: ضَرَبَ ضَرْبَتَيْن)." },
          { type: "mcq", prompt: "مفعول مطلق is always:", options: ["مرفوع", "مجرور", "منصوب", "مجزوم"], answer: 2, explain: "مفعول مطلق is always منصوب (fathah/ً) — it is a type of مفعول." },
          { type: "tap_correct", prompt: "Tap all مفعول مطلق examples:", words: [
            { ar: "ضَرَبْتُهُ ضَرْبًا", correct: true }, { ar: "جَاءَ زَيْدٌ", correct: false },
            { ar: "جَلَسَ جِلْسَةَ الْعَالِمِ", correct: true }, { ar: "رَأَيْتُ رَجُلًا", correct: false },
            { ar: "ضَرَبَ ضَرْبَتَيْنِ", correct: true },
          ], explain: "مفعول مطلق: ضَرْبًا (from ضَرَبَ), جِلْسَةَ (from جَلَسَ), ضَرْبَتَيْن (from ضَرَبَ) — all same root as verb." },
        ]
      }
    ]
  },
  {
    id: "i6", title: "الظرف والنسبة", titleEn: "Adverbs & Relative Adjective", icon: "ظ", color: "#4A1A6B",
    lessons: [
      {
        id: "i6-1", title: "ظرف الزمان والمكان", titleEn: "Adverbs of Time & Place", xp: 40,
        theory: {
          arabic: "الظرف اسم منصوب يدل على زمان الفعل أو مكانه",
          english: "Zarf (ظرف) / Maf'ool feeh (مفعول فيه) is a mansob noun indicating the TIME or PLACE of an action. It is a type of مفعول and always منصوب. Zarfs are of two types: limited (محدود) and unlimited (مبهم).",
          examples: [
            { ar: "سَافَرْتُ شَهْرًا (محدود زمان)", en: "I travelled for a month (limited time)" },
            { ar: "صَلَّيْتُ فِي الْمَسْجِدِ (محدود مكان)", en: "I prayed in the mosque (limited place — uses فِي)" },
            { ar: "جَلَسْتُ أَمَامَهُ (مبهم مكان)", en: "I sat in front of him (unlimited place — no فِي needed)" },
          ],
          rule: "Limited (محدود) zarfs: the preposition فِي is stated: فِي الْمَسْجِدِ. Unlimited (مبهم) zarfs: فِي is implied/hidden — words like أَمَامَ، خَلْفَ، فَوْقَ، تَحْتَ، عِنْدَ، حَيْثُ. These take mansob without فِي being written. Both limited and unlimited are منصوب.",
        },
        questions: [
          { type: "mcq", prompt: "In 'سَافَرْتُ شَهْرًا', شَهْرًا is:", options: ["فاعل", "مفعول به", "ظرف زمان منصوب", "حال"], answer: 2, explain: "شَهْرًا = ظرف زمان (adverb of time) — how long the travel lasted. It is منصوب (two fathahs ً)." },
          { type: "mcq", prompt: "Unlimited (مبهم) place zarfs like أَمَامَ، خَلْفَ:", options: ["Need فِي written out", "Use فِي implied (hidden) — written without فِي", "Are مرفوع", "Are مجرور"], answer: 1, explain: "Unlimited zarfs don't need فِي written — it's implied: جَلَسْتُ أَمَامَهُ = I sat in front of him (فِي is hidden)." },
          { type: "tap_correct", prompt: "Tap all ZARF (ظرف) words:", words: [
            { ar: "يَوْمًا", correct: true }, { ar: "زَيْدٌ", correct: false },
            { ar: "أَمَامَهُ", correct: true }, { ar: "الْكِتَابَ", correct: false },
            { ar: "شَهْرًا", correct: true }, { ar: "مُسْلِمٌ", correct: false },
            { ar: "خَلْفَهُ", correct: true },
          ], explain: "Zarfs: يَوْمًا (a day), أَمَامَهُ (in front of him), شَهْرًا (a month), خَلْفَهُ (behind him) — all منصوب." },
        ]
      },
      {
        id: "i6-2", title: "الاسم المنسوب", titleEn: "Relative Adjective (Nisba)", xp: 35,
        theory: {
          arabic: "الاسم المنسوب هو اسم تُضاف إليه ياء مشددة للنسبة",
          english: "The relative adjective (اسم منسوب) is formed by adding a shaddah-ياء (ـيّ/ـِيَّة) to the end of a noun to mean 'of/related to/from'. It follows the same agreement rules as any adjective.",
          examples: [
            { ar: "مِصْرٌ → مِصْرِيٌّ", en: "Egypt → Egyptian" },
            { ar: "عَرَبٌ → عَرَبِيٌّ", en: "Arab → Arabic/Arabian" },
            { ar: "إِسْلَامٌ → إِسْلَامِيٌّ", en: "Islam → Islamic" },
          ],
          rule: "Formation: add ـِيّ (with shaddah) to the noun. For nouns ending in ة, remove the ة first: مَدِينَةٌ → مَدِينِيٌّ. For مقصور (ending ى), change ى to و first: مُصْطَفَى → مُصْطَفَوِيٌّ. For feminine nisba: add ة to the nisba → مِصْرِيَّةٌ.",
        },
        questions: [
          { type: "mcq", prompt: "The nisba (relative adjective) of عَرَبٌ (Arab) is:", options: ["عَرَبِيٌّ", "عَرَبٌ", "عَرَبَةٌ", "أَعْرَابٌ"], answer: 0, explain: "Add ـِيّ: عَرَبٌ → عَرَبِيٌّ (Arabic/Arabian). With shaddah on the ي." },
          { type: "mcq", prompt: "The feminine form of مِصْرِيٌّ (Egyptian M) is:", options: ["مِصْرِيٌّ", "مِصْرِيَّةٌ", "مِصْرَاءُ", "مِصْرِيَانِ"], answer: 1, explain: "Add ة to the nisba for feminine: مِصْرِيٌّ → مِصْرِيَّةٌ (Egyptian F)." },
          { type: "mcq", prompt: "To form nisba from مَدِينَةٌ (city), you first:", options: ["Add ي directly", "Remove ة, then add ـِيّ → مَدِينِيٌّ", "Double the last letter", "Add ال"], answer: 1, explain: "Nouns ending in ة: remove ة first, then add ـِيّ: مَدِينَةٌ → مَدِينِيٌّ (from the city / urban)." },
          { type: "tap_correct", prompt: "Tap all correctly formed NISBA adjectives:", words: [
            { ar: "عَرَبِيٌّ", correct: true }, { ar: "عَرَبٌ", correct: false },
            { ar: "إِسْلَامِيٌّ", correct: true }, { ar: "إِسْلَامٌ", correct: false },
            { ar: "مِصْرِيَّةٌ", correct: true }, { ar: "مِصْرٌ", correct: false },
          ], explain: "Nisba adjectives end in ـِيّ (M) or ـِيَّة (F) with shaddah on the ي." },
        ]
      }
    ]
  },
];

const VOCAB_CARDS = [
  // Nouns — Beginner
  {ar:"رَجُلٌ",en:"a man",cat:"Nouns",lvl:"beginner"},
  {ar:"امْرَأَةٌ",en:"a woman",cat:"Nouns",lvl:"beginner"},
  {ar:"وَلَدٌ",en:"a boy",cat:"Nouns",lvl:"beginner"},
  {ar:"بِنْتٌ",en:"a girl",cat:"Nouns",lvl:"beginner"},
  {ar:"أَبٌ",en:"a father",cat:"Nouns",lvl:"beginner"},
  {ar:"أُمٌّ",en:"a mother",cat:"Nouns",lvl:"beginner"},
  {ar:"بَيْتٌ",en:"a house",cat:"Nouns",lvl:"beginner"},
  {ar:"دَارٌ",en:"a home / abode",cat:"Nouns",lvl:"beginner"},
  {ar:"كِتَابٌ",en:"a book",cat:"Nouns",lvl:"beginner"},
  {ar:"قَلَمٌ",en:"a pen",cat:"Nouns",lvl:"beginner"},
  {ar:"بَابٌ",en:"a door",cat:"Nouns",lvl:"beginner"},
  {ar:"مَدْرَسَةٌ",en:"a school",cat:"Nouns",lvl:"beginner"},
  {ar:"مَسْجِدٌ",en:"a mosque",cat:"Nouns",lvl:"beginner"},
  {ar:"كُرْسِيٌّ",en:"a chair",cat:"Nouns",lvl:"beginner"},
  {ar:"شَمْسٌ",en:"the sun",cat:"Nouns",lvl:"beginner"},
  {ar:"مَاءٌ",en:"water",cat:"Nouns",lvl:"beginner"},
  {ar:"ذَهَبٌ",en:"gold",cat:"Nouns",lvl:"beginner"},
  {ar:"خَاتَمٌ",en:"a ring",cat:"Nouns",lvl:"beginner"},
  {ar:"سُوقٌ",en:"a market",cat:"Nouns",lvl:"beginner"},
  {ar:"طَالِبٌ",en:"a student",cat:"Nouns",lvl:"beginner"},
  {ar:"مُعَلِّمٌ",en:"a teacher (m)",cat:"Nouns",lvl:"beginner"},
  {ar:"قَلْبٌ",en:"a heart",cat:"Nouns",lvl:"beginner"},
  // Adjectives — Beginner
  {ar:"عَالِمٌ",en:"knowledgeable",cat:"Adjectives",lvl:"beginner"},
  {ar:"صَالِحٌ",en:"pious / righteous",cat:"Adjectives",lvl:"beginner"},
  {ar:"قَوِيٌّ",en:"strong",cat:"Adjectives",lvl:"beginner"},
  {ar:"صَادِقٌ",en:"truthful / honest",cat:"Adjectives",lvl:"beginner"},
  {ar:"عَذْبٌ",en:"sweet (of water)",cat:"Adjectives",lvl:"beginner"},
  {ar:"ذَكِيٌّ",en:"intelligent / clever",cat:"Adjectives",lvl:"beginner"},
  {ar:"كَرِيمٌ",en:"generous",cat:"Adjectives",lvl:"beginner"},
  {ar:"جَمِيلٌ",en:"beautiful",cat:"Adjectives",lvl:"beginner"},
  {ar:"كَبِيرٌ",en:"big / old",cat:"Adjectives",lvl:"beginner"},
  {ar:"صَغِيرٌ",en:"small / young",cat:"Adjectives",lvl:"beginner"},
  // Verbs — Beginner (past tense)
  {ar:"نَصَرَ",en:"he helped / supported",cat:"Verbs",lvl:"beginner"},
  {ar:"فَتَحَ",en:"he opened",cat:"Verbs",lvl:"beginner"},
  {ar:"كَتَبَ",en:"he wrote",cat:"Verbs",lvl:"beginner"},
  {ar:"ذَهَبَ",en:"he went",cat:"Verbs",lvl:"beginner"},
  {ar:"جَلَسَ",en:"he sat",cat:"Verbs",lvl:"beginner"},
  {ar:"ضَرَبَ",en:"he hit / struck",cat:"Verbs",lvl:"beginner"},
  {ar:"سَمِعَ",en:"he heard / listened",cat:"Verbs",lvl:"beginner"},
  {ar:"رَجَعَ",en:"he returned",cat:"Verbs",lvl:"beginner"},
  {ar:"قَرَأَ",en:"he read",cat:"Verbs",lvl:"beginner"},
  {ar:"أَكَلَ",en:"he ate",cat:"Verbs",lvl:"beginner"},
  {ar:"أَمَرَ",en:"he commanded",cat:"Verbs",lvl:"beginner"},
  // Pronouns — Beginner
  {ar:"هُوَ",en:"he",cat:"Pronouns",lvl:"beginner"},
  {ar:"هِيَ",en:"she",cat:"Pronouns",lvl:"beginner"},
  {ar:"أَنَا",en:"I",cat:"Pronouns",lvl:"beginner"},
  {ar:"نَحْنُ",en:"we",cat:"Pronouns",lvl:"beginner"},
  {ar:"أَنْتَ",en:"you (m.s.)",cat:"Pronouns",lvl:"beginner"},
  {ar:"أَنْتِ",en:"you (f.s.)",cat:"Pronouns",lvl:"beginner"},
  {ar:"هُمْ",en:"they (m.pl.)",cat:"Pronouns",lvl:"beginner"},
  {ar:"هُنَّ",en:"they (f.pl.)",cat:"Pronouns",lvl:"beginner"},
  // Prepositions — Beginner
  {ar:"فِي",en:"in / regarding",cat:"Prepositions",lvl:"beginner"},
  {ar:"مِنْ",en:"from",cat:"Prepositions",lvl:"beginner"},
  {ar:"إِلَى",en:"to / towards",cat:"Prepositions",lvl:"beginner"},
  {ar:"عَلَى",en:"on / upon",cat:"Prepositions",lvl:"beginner"},
  {ar:"لِ",en:"for / belonging to",cat:"Prepositions",lvl:"beginner"},
  {ar:"بِ",en:"with / by (instrument)",cat:"Prepositions",lvl:"beginner"},
  {ar:"عَنْ",en:"about / from",cat:"Prepositions",lvl:"beginner"},
  {ar:"كَ",en:"like / as",cat:"Prepositions",lvl:"beginner"},
  {ar:"مَعَ",en:"with (together)",cat:"Prepositions",lvl:"beginner"},
  // Grammar Terms — Intermediate
  {ar:"مُعرَب",en:"declinable (ending changes with role)",cat:"Grammar",lvl:"intermediate"},
  {ar:"مَبنِي",en:"indeclinable (ending is fixed)",cat:"Grammar",lvl:"intermediate"},
  {ar:"فاعِل",en:"doer / subject of the verb",cat:"Grammar",lvl:"intermediate"},
  {ar:"مَفعُول بِه",en:"direct object",cat:"Grammar",lvl:"intermediate"},
  {ar:"حَال",en:"state / condition (mansob)",cat:"Grammar",lvl:"intermediate"},
  {ar:"مَصدَر",en:"verbal noun / infinitive",cat:"Grammar",lvl:"intermediate"},
  {ar:"نائب الفاعل",en:"passive subject (substitute doer)",cat:"Grammar",lvl:"intermediate"},
  {ar:"ظَرف",en:"adverb of time or place",cat:"Grammar",lvl:"intermediate"},
  {ar:"تَمييز",en:"specification / tamyeez (mansob)",cat:"Grammar",lvl:"intermediate"},
  {ar:"مَفعُول مُطلَق",en:"cognate object — same root as verb",cat:"Grammar",lvl:"intermediate"},
  // Demonstratives — Intermediate
  {ar:"هَذَا",en:"this (m.s. — near)",cat:"Demonstratives",lvl:"intermediate"},
  {ar:"هَذِهِ",en:"this (f.s. — near)",cat:"Demonstratives",lvl:"intermediate"},
  {ar:"ذَلِكَ",en:"that (m.s. — far)",cat:"Demonstratives",lvl:"intermediate"},
  {ar:"تِلْكَ",en:"that (f.s. — far)",cat:"Demonstratives",lvl:"intermediate"},
  {ar:"هَؤُلَاءِ",en:"these (pl. — near)",cat:"Demonstratives",lvl:"intermediate"},
  {ar:"أُولَئِكَ",en:"those (pl. — far)",cat:"Demonstratives",lvl:"intermediate"},
  // Relative Pronouns — Intermediate
  {ar:"الَّذِي",en:"who / that (m.s.)",cat:"Rel. Pronouns",lvl:"intermediate"},
  {ar:"الَّتِي",en:"who / that (f.s.)",cat:"Rel. Pronouns",lvl:"intermediate"},
  {ar:"الَّذِينَ",en:"who / that (m.pl.)",cat:"Rel. Pronouns",lvl:"intermediate"},
  // Broken Plurals — Intermediate
  {ar:"رِجَالٌ",en:"men (broken pl. of رَجُل)",cat:"Plurals",lvl:"intermediate"},
  {ar:"كُتُبٌ",en:"books (broken pl. of كِتَاب)",cat:"Plurals",lvl:"intermediate"},
  {ar:"عُلَمَاءُ",en:"scholars (broken pl. of عَالِم)",cat:"Plurals",lvl:"intermediate"},
  {ar:"قُلُوبٌ",en:"hearts (broken pl. of قَلْب)",cat:"Plurals",lvl:"intermediate"},
  {ar:"بُيُوتٌ",en:"houses (broken pl. of بَيْت)",cat:"Plurals",lvl:"intermediate"},
  {ar:"مُسْلِمُونَ",en:"Muslims (sound m.pl.)",cat:"Plurals",lvl:"intermediate"},
  {ar:"مُسْلِمَاتٌ",en:"Muslim women (sound f.pl.)",cat:"Plurals",lvl:"intermediate"},
  // Nisba — Intermediate
  {ar:"عَرَبِيٌّ",en:"Arabic / Arabian",cat:"Nisba",lvl:"intermediate"},
  {ar:"مِصْرِيٌّ",en:"Egyptian",cat:"Nisba",lvl:"intermediate"},
  {ar:"إِسْلَامِيٌّ",en:"Islamic",cat:"Nisba",lvl:"intermediate"},
  {ar:"مَدِينِيٌّ",en:"urban / from the city",cat:"Nisba",lvl:"intermediate"},
];

const READING_PASSAGES = [
  {
    id:"r1",title:"الطَّالِبُ الْمُجْتَهِدُ",titleEn:"The Diligent Student",lvl:"beginner",
    fullText:"الطَّالِبُ مُجْتَهِدٌ. يَذْهَبُ إِلَى الْمَدْرَسَةِ كُلَّ يَوْمٍ. يَقْرَأُ الْكِتَابَ وَيَكْتُبُ الدَّرْسَ.",
    translation:"The student is diligent. He goes to school every day. He reads the book and writes the lesson.",
    diacritics:[
      {plain:"الطالب",opts:["الطَّالِبُ","الطَّالِبِ","الطَّالِبَ","طَالِبٌ"],ans:0,exp:"الطَّالِبُ is مبتدأ → مرفوع, single dammah (definite)."},
      {plain:"مجتهد",opts:["مُجْتَهِدٌ","مُجْتَهِدَ","مُجْتَهِدِ","مُجْتَهِدُ"],ans:0,exp:"مُجْتَهِدٌ is خبر → مرفوع indefinite, two dammahs."},
      {plain:"المدرسة",opts:["الْمَدْرَسَةُ","الْمَدْرَسَةِ","الْمَدْرَسَةَ","الْمَدْرَسَةً"],ans:1,exp:"الْمَدْرَسَةِ follows إِلَى → مجرور, kasrah."},
    ],
    transl_ex:[
      {ar:"الطَّالِبُ مُجْتَهِدٌ",opts:["The student is lazy","The teacher is diligent","The student is diligent","A student is writing"],ans:2},
      {ar:"يَذْهَبُ إِلَى الْمَدْرَسَةِ",opts:["He came from school","He goes to school","She goes to the mosque","He opens the door"],ans:1},
      {ar:"يَقْرَأُ الْكِتَابَ",opts:["He writes the book","She reads the pen","He reads the book","He opens the book"],ans:2},
    ]
  },
  {
    id:"r2",title:"الْأُسْرَةُ الْكَرِيمَةُ",titleEn:"The Generous Family",lvl:"beginner",
    fullText:"هَذِهِ أُسْرَةٌ كَرِيمَةٌ. الْأَبُ مُعَلِّمٌ وَالْأُمُّ طَبِيبَةٌ. لَهُمْ وَلَدَانِ وَبِنْتٌ وَاحِدَةٌ.",
    translation:"This is a generous family. The father is a teacher and the mother is a doctor. They have two boys and one girl.",
    diacritics:[
      {plain:"أسرة",opts:["أُسْرَةٌ","أُسْرَةَ","أُسْرَةِ","أُسْرَةُ"],ans:0,exp:"أُسْرَةٌ is خبر of هذه → indefinite مرفوع, two dammahs."},
      {plain:"الأب",opts:["الأَبُ","الأَبِ","الأَبَ","الأَبٌ"],ans:0,exp:"الأَبُ is مبتدأ → definite مرفوع, single dammah."},
      {plain:"ولدان",opts:["وَلَدَانِ","وَلَدَيْنِ","وَلَدَانَ","وَلَدُونَ"],ans:0,exp:"وَلَدَانِ is dual nominative مرفوع → ان ending."},
    ],
    transl_ex:[
      {ar:"هَذِهِ أُسْرَةٌ كَرِيمَةٌ",opts:["That family is generous","This is a generous family","These are generous families","The family is small"],ans:1},
      {ar:"الْأَبُ مُعَلِّمٌ",opts:["The mother is a teacher","The father is a student","The father is a teacher","A man is teaching"],ans:2},
      {ar:"لَهُمْ وَلَدَانِ",opts:["He has one boy","They have two boys","They have two girls","She has two sons"],ans:1},
    ]
  },
  {
    id:"r3",title:"فِي الْمَسْجِدِ",titleEn:"At the Mosque",lvl:"beginner",
    fullText:"ذَهَبَ زَيْدٌ إِلَى الْمَسْجِدِ. جَلَسَ مَعَ الْعُلَمَاءِ وَسَمِعَ الدَّرْسَ. رَجَعَ إِلَى بَيْتِهِ سَعِيدًا.",
    translation:"Zayd went to the mosque. He sat with the scholars and listened to the lesson. He returned to his house happily.",
    diacritics:[
      {plain:"زيد",opts:["زَيْدٌ","زَيْدًا","زَيْدٍ","زَيْدُ"],ans:0,exp:"زَيْدٌ is فاعل of ذَهَبَ → مرفوع, two dammahs."},
      {plain:"المسجد",opts:["الْمَسْجِدُ","الْمَسْجِدِ","الْمَسْجِدَ","الْمَسْجِدٌ"],ans:1,exp:"الْمَسْجِدِ follows إِلَى → مجرور, kasrah."},
      {plain:"سعيدا",opts:["سَعِيدٌ","سَعِيدًا","سَعِيدِ","سَعِيدُ"],ans:1,exp:"سَعِيدًا is حال (state) → منصوب, two fathahs."},
    ],
    transl_ex:[
      {ar:"ذَهَبَ زَيْدٌ إِلَى الْمَسْجِدِ",opts:["Zayd came from the mosque","Zayd went to the mosque","Zayd sat in the mosque","Zayd opened the mosque"],ans:1},
      {ar:"سَمِعَ الدَّرْسَ",opts:["He wrote the lesson","He read the lesson","He listened to the lesson","He forgot the lesson"],ans:2},
      {ar:"رَجَعَ إِلَى بَيْتِهِ سَعِيدًا",opts:["He went to his house sad","He stayed at his house happily","He returned to his house happily","He returned from his house"],ans:2},
    ]
  },
  {
    id:"r4",title:"الطُّلَّابُ الْمُجْتَهِدُونَ",titleEn:"The Diligent Students",lvl:"intermediate",
    fullText:"جَاءَ الطُّلَّابُ الَّذِينَ نَجَحُوا فِي الامْتِحَانِ. كَانُوا يَدْرُسُونَ دِرَاسَةً مُتَوَاصِلَةً. نَالُوا جَوَائِزَهُمْ فَرِحِينَ.",
    translation:"The students who passed the exam came. They were studying continuously. They received their prizes happily.",
    diacritics:[
      {plain:"الطلاب",opts:["الطُّلَّابُ","الطُّلَّابَ","الطُّلَّابِ","الطُّلَّابٌ"],ans:0,exp:"الطُّلَّابُ is فاعل of جَاءَ → مرفوع, single dammah (definite)."},
      {plain:"دراسة",opts:["دِرَاسَةٌ","دِرَاسَةً","دِرَاسَةِ","دِرَاسَةُ"],ans:1,exp:"دِرَاسَةً is مفعول مطلق (cognate of يَدْرُسُون) → منصوب, two fathahs."},
      {plain:"فرحين",opts:["فَرِحُونَ","فَرِحِينَ","فَرِحًا","فَرِحٌ"],ans:1,exp:"فَرِحِينَ is حال منصوب (pl.) → sound m.pl. in nasb uses ين."},
    ],
    transl_ex:[
      {ar:"الطُّلَّابُ الَّذِينَ نَجَحُوا",opts:["The students who failed","The teachers who studied","The students who passed","The students who came"],ans:2},
      {ar:"يَدْرُسُونَ دِرَاسَةً مُتَوَاصِلَةً",opts:["They study occasionally","They were studying continuously","They studied once","They will study tomorrow"],ans:1},
      {ar:"نَالُوا جَوَائِزَهُمْ",opts:["They lost their prizes","They gave prizes","They received their prizes","They bought prizes"],ans:2},
    ]
  },
  {
    id:"r5",title:"وَصْفُ الرِّحْلَةِ",titleEn:"Description of the Journey",lvl:"intermediate",
    fullText:"سَافَرَ التَّاجِرُ سَفَرًا طَوِيلًا. مَرَّ بِمُدُنٍ كَثِيرَةٍ وَرَأَى أَقْوَامًا مُخْتَلِفِينَ. رَجَعَ إِلَى وَطَنِهِ حَامِلًا تَجَارِبَ نَفِيسَةً.",
    translation:"The merchant travelled a long journey. He passed through many cities and saw different peoples. He returned to his homeland carrying precious experiences.",
    diacritics:[
      {plain:"التاجر",opts:["التَّاجِرُ","التَّاجِرَ","التَّاجِرِ","التَّاجِرٌ"],ans:0,exp:"التَّاجِرُ is فاعل of سَافَرَ → مرفوع, single dammah (definite)."},
      {plain:"سفرا",opts:["سَفَرٌ","سَفَرًا","سَفَرِ","سَفَرُ"],ans:1,exp:"سَفَرًا is مفعول مطلق (same root as سَافَرَ) → منصوب, two fathahs."},
      {plain:"مدن",opts:["مُدُنٌ","مُدُنَ","مُدُنٍ","مُدُنُ"],ans:2,exp:"مُدُنٍ follows بِ → مجرور, two kasrahs (indefinite broken pl.)."},
    ],
    transl_ex:[
      {ar:"سَافَرَ التَّاجِرُ سَفَرًا طَوِيلًا",opts:["The merchant made a short trip","The traveller sailed the sea","The merchant travelled a long journey","The merchant walked to market"],ans:2},
      {ar:"رَأَى أَقْوَامًا مُخْتَلِفِينَ",opts:["He heard different people","He saw different peoples","He met scholars","He read different books"],ans:1},
      {ar:"حَامِلًا تَجَارِبَ نَفِيسَةً",opts:["Carrying precious goods","Carrying precious experiences","Losing precious things","Bringing expensive gifts"],ans:1},
    ]
  },
];

const HEARTS = 3;

function XPBar({ xp, level }) {
  const T = [0,60,150,280,440,640,880];
  const cur = T[Math.min(level,T.length-1)]||0, nxt = T[Math.min(level+1,T.length-1)]||cur+100;
  const pct = Math.min(100,((xp-cur)/(nxt-cur))*100);
  return (
    <div style={{display:"flex",alignItems:"center",gap:10,flex:1}}>
      <span style={{fontSize:11,color:"#C8860A",fontWeight:700,whiteSpace:"nowrap"}}>LVL {level+1}</span>
      <div style={{flex:1,height:8,background:"rgba(200,134,10,0.2)",borderRadius:99,overflow:"hidden"}}>
        <div style={{width:`${pct}%`,height:"100%",background:"linear-gradient(90deg,#C8860A,#F5B942)",borderRadius:99,transition:"width 0.6s cubic-bezier(.4,2,.6,1)"}}/>
      </div>
      <span style={{fontSize:11,color:"#C8860A",fontWeight:700,whiteSpace:"nowrap"}}>{xp} XP</span>
    </div>
  );
}

function Hearts({ count }) {
  return <div style={{display:"flex",gap:4}}>{Array.from({length:HEARTS}).map((_,i)=><span key={i} style={{fontSize:18,filter:i<count?"none":"grayscale(1) opacity(0.3)",transition:"all 0.3s"}}>❤️</span>)}</div>;
}

function GeoBg() {
  return (
    <svg style={{position:"fixed",inset:0,width:"100%",height:"100%",opacity:0.035,pointerEvents:"none",zIndex:0}} viewBox="0 0 800 700">
      {[...Array(7)].map((_,r)=>[...Array(9)].map((_,c)=><polygon key={`${r}-${c}`} points={`${c*100+50},${r*100} ${c*100+100},${r*100+50} ${c*100+50},${r*100+100} ${c*100},${r*100+50}`} fill="none" stroke="#C8860A" strokeWidth="1"/>))}
    </svg>
  );
}

// ── NAV TABS ──────────────────────────────────────────────────
function NavTabs({ tab, setTab }) {
  const tabs=[{k:"lessons",icon:"📚",label:"Lessons"},{k:"vocab",icon:"🃏",label:"Vocab"},{k:"practice",icon:"🔄",label:"Practice"},{k:"reading",icon:"📖",label:"Reading"}];
  return (
    <div style={{display:"flex",borderRadius:14,overflow:"hidden",border:"1px solid rgba(200,134,10,0.25)",marginBottom:18}}>
      {tabs.map((t,i)=>(
        <button key={t.k} onClick={()=>setTab(t.k)} style={{flex:1,padding:"10px 4px",border:"none",borderRight:i<3?"1px solid rgba(200,134,10,0.15)":"none",background:tab===t.k?"rgba(200,134,10,0.22)":"rgba(255,255,255,0.03)",color:tab===t.k?"#F5D878":"rgba(240,230,200,0.4)",cursor:"pointer",fontSize:10,fontWeight:tab===t.k?700:400,transition:"all 0.2s"}}>
          <div style={{fontSize:17}}>{t.icon}</div>
          <div style={{marginTop:2}}>{t.label}</div>
        </button>
      ))}
    </div>
  );
}

// ── FLASHCARD SCREEN ──────────────────────────────────────────
function FlashcardScreen() {
  const [lvl,setLvl]=useState("all");
  const [cat,setCat]=useState("All");
  const [idx,setIdx]=useState(0);
  const [flipped,setFlipped]=useState(false);
  const [mastered,setMastered]=useState(new Set());

  const allCats=["All",...new Set(VOCAB_CARDS.map(c=>c.cat))];
  const deck=VOCAB_CARDS.filter(c=>(lvl==="all"||c.lvl===lvl)&&(cat==="All"||c.cat===cat));
  const remaining=deck.filter(c=>!mastered.has(c.ar));

  if(deck.length===0) return <div style={{textAlign:"center",padding:40,color:"#C8A85A"}}>No cards match this filter.</div>;

  if(remaining.length===0) return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:20,padding:"40px 0"}}>
      <div style={{fontSize:60}}>🎉</div>
      <h2 style={{color:"#F5D878",fontFamily:"Georgia,serif",margin:0}}>All Mastered!</h2>
      <p style={{color:"#C8A85A",margin:0}}>{mastered.size} cards completed</p>
      <button onClick={()=>{setMastered(new Set());setIdx(0);setFlipped(false);}} style={{background:"linear-gradient(135deg,#C8860A,#F5B942)",border:"none",borderRadius:13,padding:"14px 28px",fontSize:15,color:"#1A0F02",fontWeight:700,cursor:"pointer"}}>🔄 Start Over</button>
    </div>
  );

  const card=remaining[idx%remaining.length];

  const gotIt=()=>{setMastered(prev=>new Set([...prev,card.ar]));setFlipped(false);};
  const again=()=>{setFlipped(false);setIdx(i=>(i+1)%remaining.length);};

  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      {/* Level filter */}
      <div style={{display:"flex",gap:8}}>
        {[["all","All"],["beginner","Beginner"],["intermediate","Intermediate"]].map(([k,l])=>(
          <button key={k} onClick={()=>{setLvl(k);setIdx(0);setFlipped(false);setMastered(new Set());}} style={{flex:1,padding:"7px 4px",borderRadius:10,border:`1px solid ${lvl===k?"#C8860A":"rgba(255,255,255,0.1)"}`,background:lvl===k?"rgba(200,134,10,0.2)":"rgba(255,255,255,0.04)",color:lvl===k?"#F5D878":"rgba(240,230,200,0.45)",cursor:"pointer",fontSize:11,fontWeight:lvl===k?700:400}}>{l}</button>
        ))}
      </div>
      {/* Category filter */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {allCats.filter(c=>lvl==="all"||VOCAB_CARDS.some(v=>v.cat===c&&(lvl==="all"||v.lvl===lvl))).map(c=>(
          <button key={c} onClick={()=>{setCat(c);setIdx(0);setFlipped(false);}} style={{padding:"5px 10px",borderRadius:20,border:`1px solid ${cat===c?"#C8860A":"rgba(255,255,255,0.1)"}`,background:cat===c?"rgba(200,134,10,0.2)":"rgba(255,255,255,0.04)",color:cat===c?"#F5D878":"rgba(240,230,200,0.45)",cursor:"pointer",fontSize:11,fontWeight:cat===c?700:400}}>{c}</button>
        ))}
      </div>
      {/* Progress */}
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{flex:1,height:6,background:"rgba(255,255,255,0.1)",borderRadius:99}}>
          <div style={{width:`${(mastered.size/Math.max(deck.length,1))*100}%`,height:"100%",background:"linear-gradient(90deg,#64C878,#A8EDBE)",borderRadius:99,transition:"width 0.4s"}}/>
        </div>
        <span style={{fontSize:11,color:"#64C878",whiteSpace:"nowrap"}}>{mastered.size}/{deck.length} mastered</span>
      </div>
      {/* Card */}
      <div onClick={()=>setFlipped(f=>!f)} style={{minHeight:200,background:"linear-gradient(135deg,rgba(200,134,10,0.12),rgba(26,107,90,0.08))",border:"1px solid rgba(200,134,10,0.35)",borderRadius:20,padding:"28px 22px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,transition:"all 0.25s",userSelect:"none"}}>
        {!flipped ? (
          <>
            <div style={{fontSize:11,color:"rgba(200,134,10,0.6)",letterSpacing:2,fontWeight:700}}>ARABIC — TAP TO REVEAL</div>
            <div style={{fontSize:38,color:"#F5D878",fontFamily:"serif",direction:"rtl",textAlign:"center",lineHeight:1.6}}>{card.ar}</div>
            <div style={{fontSize:11,color:"rgba(240,230,200,0.3)",marginTop:4}}>{card.cat} · {card.lvl}</div>
          </>
        ) : (
          <>
            <div style={{fontSize:11,color:"rgba(100,200,120,0.7)",letterSpacing:2,fontWeight:700}}>ENGLISH MEANING</div>
            <div style={{fontSize:22,color:"#A8EDBE",textAlign:"center",fontWeight:600}}>{card.en}</div>
            <div style={{fontSize:28,color:"rgba(245,216,120,0.5)",fontFamily:"serif",direction:"rtl",marginTop:6}}>{card.ar}</div>
          </>
        )}
      </div>
      {/* Action buttons (only after flip) */}
      {flipped && (
        <div style={{display:"flex",gap:10}}>
          <button onClick={again} style={{flex:1,background:"rgba(220,80,80,0.15)",border:"1px solid rgba(220,80,80,0.4)",borderRadius:12,padding:"14px",fontSize:14,color:"#F4A0A0",cursor:"pointer",fontWeight:600}}>↻ Again</button>
          <button onClick={gotIt} style={{flex:1,background:"rgba(100,200,120,0.15)",border:"1px solid rgba(100,200,120,0.4)",borderRadius:12,padding:"14px",fontSize:14,color:"#A8EDBE",cursor:"pointer",fontWeight:600}}>✓ Got it!</button>
        </div>
      )}
      {!flipped && <div style={{textAlign:"center",fontSize:12,color:"rgba(240,230,200,0.3)"}}>Card {(idx%remaining.length)+1} of {remaining.length} remaining</div>}
    </div>
  );
}

// ── PRACTICE SCREEN (redo completed exercises) ────────────────
function PracticeScreen({ completedB, completedI, onStart, setMode }) {
  const allLessons=[
    ...UNITS.flatMap(u=>u.lessons.map(l=>({...l,unitTitle:u.titleEn,color:u.color,isIntermediate:false}))),
    ...INTERMEDIATE_UNITS.flatMap(u=>u.lessons.map(l=>({...l,unitTitle:u.titleEn,color:u.color,isIntermediate:true}))),
  ];
  const done=allLessons.filter(l=>(l.isIntermediate?completedI:completedB).has(l.id));

  if(done.length===0) return (
    <div style={{textAlign:"center",padding:"40px 0"}}>
      <div style={{fontSize:50,marginBottom:12}}>📋</div>
      <h3 style={{color:"#F5D878",fontFamily:"Georgia,serif",margin:"0 0 8px"}}>No completed exercises yet</h3>
      <p style={{color:"#C8A85A",fontSize:13}}>Complete lessons in the Lessons tab to unlock redo mode.</p>
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",gap:10}}>
      <div style={{background:"rgba(200,134,10,0.08)",border:"1px solid rgba(200,134,10,0.2)",borderRadius:12,padding:"12px 16px",fontSize:13,color:"#C8A85A"}}>
        🔄 Tap any completed lesson to practise it again — XP will not be re-awarded.
      </div>
      {done.map(lesson=>(
        <button key={lesson.id} onClick={()=>{setMode(lesson.isIntermediate?"intermediate":"beginner");onStart(lesson);}} style={{width:"100%",background:`${lesson.color}15`,border:`1px solid ${lesson.color}44`,borderRadius:13,padding:"13px 16px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",textAlign:"left"}}>
          <div>
            <div style={{fontSize:12,color:lesson.color,fontWeight:600,marginBottom:2}}>{lesson.unitTitle} · {lesson.isIntermediate?"Intermediate":"Beginner"}</div>
            <div style={{fontSize:14,fontWeight:600,color:"#F0E6C8"}}>{lesson.titleEn}</div>
            <div style={{fontSize:15,color:"#C8A85A",fontFamily:"serif"}}>{lesson.title}</div>
          </div>
          <span style={{fontSize:22,marginLeft:8}}>▶</span>
        </button>
      ))}
    </div>
  );
}

// ── READING LIST SCREEN ───────────────────────────────────────
function ReadingScreen({ onSelect }) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{background:"rgba(26,107,90,0.12)",border:"1px solid rgba(26,107,90,0.3)",borderRadius:12,padding:"12px 16px",fontSize:13,color:"#A0E8D4"}}>
        📖 Read each passage, then tackle the Diacritics and Translation challenges.
      </div>
      {READING_PASSAGES.map(p=>(
        <button key={p.id} onClick={()=>onSelect(p)} style={{width:"100%",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:14,padding:"16px",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:44,height:44,borderRadius:12,background:p.lvl==="beginner"?"rgba(200,134,10,0.2)":"rgba(90,45,138,0.25)",border:`2px solid ${p.lvl==="beginner"?"#C8860A":"#8A4FBF"}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{p.lvl==="beginner"?"🌱":"📘"}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:12,color:p.lvl==="beginner"?"#C8860A":"#A070D8",fontWeight:700,marginBottom:2,textTransform:"uppercase",letterSpacing:1}}>{p.lvl}</div>
            <div style={{fontSize:16,fontWeight:600,color:"#F0E6C8"}}>{p.titleEn}</div>
            <div style={{fontSize:18,color:"#F5D878",fontFamily:"serif",direction:"rtl",textAlign:"right",marginTop:2}}>{p.title}</div>
          </div>
          <span style={{fontSize:20,color:"rgba(240,230,200,0.4)"}}>›</span>
        </button>
      ))}
    </div>
  );
}

// ── PASSAGE DETAIL SCREEN ─────────────────────────────────────
function PassageScreen({ passage }) {
  const [phase,setPhase]=useState("read"); // read | diacritics | translation | done
  const [qIdx,setQIdx]=useState(0);
  const [score,setScore]=useState(0);
  const [dScore,setDScore]=useState(null);
  const [tScore,setTScore]=useState(null);
  const [sel,setSel]=useState(null);
  const [rev,setRev]=useState(false);

  const dqs=passage.diacritics;
  const tqs=passage.transl_ex;

  const nextQ=(correct)=>{
    const ns=score+(correct?1:0);
    if(phase==="diacritics"){
      if(qIdx+1>=dqs.length){setDScore(ns);setPhase("translation");setQIdx(0);setScore(0);setSel(null);setRev(false);}
      else{setScore(ns);setQIdx(i=>i+1);setSel(null);setRev(false);}
    } else {
      if(qIdx+1>=tqs.length){setTScore(ns);setPhase("done");}
      else{setScore(ns);setQIdx(i=>i+1);setSel(null);setRev(false);}
    }
  };

  const choose=(i,opts,ans)=>{
    if(rev)return;
    setSel(i);setRev(true);
    setTimeout(()=>nextQ(i===ans),900);
  };

  if(phase==="read") return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:11,color:"#C8860A",fontWeight:700,letterSpacing:2,marginBottom:4}}>READING PASSAGE</div>
        <h2 style={{fontSize:21,color:"#F5D878",fontFamily:"Georgia,serif",margin:"0 0 4px"}}>{passage.titleEn}</h2>
        <div style={{fontSize:19,color:"#F0E6C8",fontFamily:"serif"}}>{passage.title}</div>
      </div>
      <div style={{background:"rgba(200,134,10,0.08)",border:"1px solid rgba(200,134,10,0.25)",borderRadius:14,padding:20}}>
        <div style={{fontSize:11,fontWeight:700,color:"rgba(200,134,10,0.6)",letterSpacing:1,marginBottom:10}}>ARABIC TEXT — النَّصُّ الْعَرَبِيُّ</div>
        <div style={{fontSize:22,color:"#F5D878",fontFamily:"serif",direction:"rtl",textAlign:"right",lineHeight:2}}>{passage.fullText}</div>
      </div>
      <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:14,padding:16}}>
        <div style={{fontSize:11,fontWeight:700,color:"#888",letterSpacing:1,marginBottom:8}}>ENGLISH TRANSLATION</div>
        <div style={{fontSize:14,color:"#C8A85A",lineHeight:1.7}}>{passage.translation}</div>
      </div>
      <div style={{display:"flex",gap:10,marginTop:4}}>
        <div style={{flex:1,background:"rgba(200,134,10,0.08)",border:"1px solid rgba(200,134,10,0.2)",borderRadius:12,padding:"12px",textAlign:"center"}}>
          <div style={{fontSize:20,marginBottom:4}}>🔤</div>
          <div style={{fontSize:12,color:"#C8A85A"}}>Diacritics</div>
          <div style={{fontSize:11,color:"rgba(240,230,200,0.4)"}}>{dqs.length} questions</div>
        </div>
        <div style={{flex:1,background:"rgba(26,107,90,0.08)",border:"1px solid rgba(26,107,90,0.2)",borderRadius:12,padding:"12px",textAlign:"center"}}>
          <div style={{fontSize:20,marginBottom:4}}>🌐</div>
          <div style={{fontSize:12,color:"#A0E8D4"}}>Translation</div>
          <div style={{fontSize:11,color:"rgba(240,230,200,0.4)"}}>{tqs.length} questions</div>
        </div>
      </div>
      <button onClick={()=>{setPhase("diacritics");setQIdx(0);setScore(0);setSel(null);setRev(false);}} style={{background:"linear-gradient(135deg,#C8860A,#F5B942)",border:"none",borderRadius:13,padding:"15px",fontSize:15,color:"#1A0F02",fontWeight:700,cursor:"pointer"}}>Start Challenges →</button>
    </div>
  );

  if(phase==="done") return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:22,padding:"18px 0"}}>
      <div style={{fontSize:64}}>🌟</div>
      <h2 style={{fontSize:22,color:"#F5D878",fontFamily:"Georgia,serif",margin:0}}>Passage Complete!</h2>
      <div style={{display:"flex",gap:16}}>
        {[{icon:"🔤",label:"Diacritics",v:dScore,t:dqs.length},{icon:"🌐",label:"Translation",v:tScore,t:tqs.length}].map((s,i)=>(
          <div key={i} style={{textAlign:"center",background:"rgba(200,134,10,0.15)",border:"1px solid rgba(200,134,10,0.3)",borderRadius:13,padding:"14px 20px"}}>
            <div style={{fontSize:24,marginBottom:4}}>{s.icon}</div>
            <div style={{fontSize:22,fontWeight:700,color:"#F5D878"}}>{s.v}/{s.t}</div>
            <div style={{fontSize:11,color:"#C8A85A",marginTop:2}}>{s.label}</div>
          </div>
        ))}
      </div>
      <button onClick={()=>{setPhase("read");setDScore(null);setTScore(null);}} style={{background:"linear-gradient(135deg,#C8860A,#F5B942)",border:"none",borderRadius:13,padding:"14px 28px",fontSize:15,color:"#1A0F02",fontWeight:700,cursor:"pointer"}}>← Back to Passage</button>
    </div>
  );

  // Diacritics or Translation question phase
  const qs=phase==="diacritics"?dqs:tqs;
  const q=qs[qIdx];
  const opts=q.opts;
  const ans=q.ans;
  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{flex:1,height:6,background:"rgba(255,255,255,0.1)",borderRadius:99}}>
          <div style={{width:`${(qIdx/qs.length)*100}%`,height:"100%",background:phase==="diacritics"?"linear-gradient(90deg,#C8860A,#F5B942)":"linear-gradient(90deg,#1A6B5A,#5DC8A8)",borderRadius:99,transition:"width 0.4s"}}/>
        </div>
        <span style={{fontSize:11,color:"#C8A85A",whiteSpace:"nowrap"}}>{qIdx+1}/{qs.length}</span>
      </div>
      <div style={{background:phase==="diacritics"?"rgba(200,134,10,0.08)":"rgba(26,107,90,0.08)",border:`1px solid ${phase==="diacritics"?"rgba(200,134,10,0.25)":"rgba(26,107,90,0.3)"}`,borderRadius:13,padding:"14px 16px"}}>
        <div style={{fontSize:11,fontWeight:700,color:phase==="diacritics"?"#C8860A":"#5DC8A8",letterSpacing:1,marginBottom:6}}>{phase==="diacritics"?"🔤 DIACRITICS CHALLENGE":"🌐 TRANSLATION CHALLENGE"}</div>
        {phase==="diacritics"
          ? <div style={{fontSize:15,color:"#F0E6C8"}}>Choose the correctly vowelled form of: <strong style={{fontSize:22,fontFamily:"serif",color:"#F5D878",direction:"rtl"}}>{q.plain}</strong></div>
          : <div style={{fontSize:22,color:"#F5D878",fontFamily:"serif",direction:"rtl",textAlign:"right",lineHeight:1.8}}>{q.ar}</div>
        }
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {opts.map((opt,i)=>{
          let bg="rgba(255,255,255,0.06)",border="1px solid rgba(255,255,255,0.12)",color="#F0E6C8";
          if(rev&&i===ans){bg="rgba(100,200,120,0.2)";border="1px solid #64C878";color="#A8EDBE";}
          if(rev&&i===sel&&i!==ans){bg="rgba(220,80,80,0.2)";border="1px solid #DC5050";color="#F4A0A0";}
          return <button key={i} onClick={()=>choose(i,opts,ans)} style={{background:bg,border,color,borderRadius:12,padding:"13px 16px",fontSize:18,cursor:rev?"default":"pointer",textAlign:"center",fontFamily:"serif",direction:"rtl",transition:"all 0.25s"}}>{opt}</button>;
        })}
      </div>
      {rev&&<div style={{background:"rgba(200,134,10,0.12)",border:"1px solid rgba(200,134,10,0.3)",borderRadius:10,padding:"10px 14px",fontSize:13,color:"#E8C878"}}>💡 {phase==="diacritics"?q.exp:"Correct answer selected."}</div>}
    </div>
  );
}

function MCQ({ q, onResult }) {
  const [sel,setSel]=useState(null), [rev,setRev]=useState(false);
  const choose=(i)=>{if(rev)return;setSel(i);setRev(true);setTimeout(()=>onResult(i===q.answer),900);};
  return (
    <div style={{display:"flex",flexDirection:"column",gap:10}}>
      {q.options.map((opt,i)=>{
        let bg="rgba(255,255,255,0.06)",border="1px solid rgba(255,255,255,0.12)",color="#F0E6C8";
        if(rev&&i===q.answer){bg="rgba(100,200,120,0.2)";border="1px solid #64C878";color="#A8EDBE";}
        if(rev&&i===sel&&i!==q.answer){bg="rgba(220,80,80,0.2)";border="1px solid #DC5050";color="#F4A0A0";}
        return <button key={i} onClick={()=>choose(i)} style={{background:bg,border,color,borderRadius:12,padding:"13px 18px",fontSize:16,cursor:rev?"default":"pointer",textAlign:"right",fontFamily:"serif",transition:"all 0.25s",direction:"rtl"}}>{opt}</button>;
      })}
      {rev&&<div style={{background:"rgba(200,134,10,0.12)",border:"1px solid rgba(200,134,10,0.3)",borderRadius:10,padding:"10px 14px",fontSize:13,color:"#E8C878",marginTop:4}}>💡 {q.explain}</div>}
    </div>
  );
}

function TapCorrect({ q, onResult }) {
  const [selected,setSelected]=useState(new Set()), [submitted,setSubmitted]=useState(false);
  const toggle=(i)=>{if(submitted)return;setSelected(prev=>{const s=new Set(prev);s.has(i)?s.delete(i):s.add(i);return s;});};
  const submit=()=>{setSubmitted(true);const ok=q.words.every((w,i)=>w.correct===selected.has(i));setTimeout(()=>onResult(ok),900);};
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center"}}>
        {q.words.map((w,i)=>{
          const s2=selected.has(i);
          let bg=s2?"rgba(200,134,10,0.3)":"rgba(255,255,255,0.06)",border=s2?"2px solid #C8860A":"1px solid rgba(255,255,255,0.15)";
          if(submitted){
            if(w.correct&&s2){bg="rgba(100,200,120,0.25)";border="2px solid #64C878";}
            else if(w.correct&&!s2){bg="rgba(100,200,120,0.1)";border="2px dashed #64C878";}
            else if(!w.correct&&s2){bg="rgba(220,80,80,0.2)";border="2px solid #DC5050";}
          }
          return <button key={i} onClick={()=>toggle(i)} style={{background:bg,border,borderRadius:10,padding:"11px 16px",fontSize:19,color:"#F0E6C8",cursor:submitted?"default":"pointer",fontFamily:"serif",transition:"all 0.2s",direction:"rtl"}}>{w.ar}</button>;
        })}
      </div>
      {!submitted&&<button onClick={submit} disabled={!selected.size} style={{background:"linear-gradient(135deg,#C8860A,#F5B942)",border:"none",borderRadius:10,padding:"12px 24px",fontSize:15,color:"#1A0F02",fontWeight:700,cursor:selected.size?"pointer":"not-allowed",opacity:selected.size?1:0.5}}>Check ✓</button>}
      {submitted&&<div style={{background:"rgba(200,134,10,0.12)",border:"1px solid rgba(200,134,10,0.3)",borderRadius:10,padding:"10px 14px",fontSize:13,color:"#E8C878"}}>💡 {q.explain}</div>}
    </div>
  );
}

function BuildSentence({ q, onResult }) {
  const [placed,setPlaced]=useState([]), [pool,setPool]=useState(()=>[...q.words].sort(()=>Math.random()-0.5));
  const [submitted,setSubmitted]=useState(false), [correct,setCorrect]=useState(null);
  const addW=(w)=>{if(submitted)return;setPlaced(p=>[...p,w]);setPool(p=>p.filter(x=>x!==w));};
  const remW=(w)=>{if(submitted)return;setPool(p=>[...p,w]);setPlaced(p=>p.filter(x=>x!==w));};
  const submit=()=>{const ok=placed.join(" ")===q.answer.join(" ");setCorrect(ok);setSubmitted(true);setTimeout(()=>onResult(ok),900);};
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{minHeight:56,background:"rgba(255,255,255,0.04)",border:`2px dashed ${submitted?(correct?"#64C878":"#DC5050"):"rgba(200,134,10,0.4)"}`,borderRadius:12,padding:"10px 14px",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",justifyContent:"flex-end",direction:"rtl"}}>
        {placed.length===0&&<span style={{color:"rgba(240,230,200,0.3)",fontSize:14}}>Tap words to build →</span>}
        {placed.map((w,i)=><button key={i} onClick={()=>remW(w)} style={{background:"rgba(200,134,10,0.25)",border:"1px solid rgba(200,134,10,0.5)",borderRadius:8,padding:"7px 12px",fontSize:19,color:"#F5D878",fontFamily:"serif",cursor:submitted?"default":"pointer"}}>{w}</button>)}
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center"}}>
        {pool.map((w,i)=><button key={i} onClick={()=>addW(w)} style={{background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:8,padding:"9px 14px",fontSize:19,color:"#F0E6C8",fontFamily:"serif",cursor:submitted?"default":"pointer"}}>{w}</button>)}
      </div>
      {!submitted&&placed.length>0&&<button onClick={submit} style={{background:"linear-gradient(135deg,#C8860A,#F5B942)",border:"none",borderRadius:10,padding:"12px 24px",fontSize:15,color:"#1A0F02",fontWeight:700,cursor:"pointer"}}>Check ✓</button>}
      {submitted&&<div style={{background:"rgba(200,134,10,0.12)",border:"1px solid rgba(200,134,10,0.3)",borderRadius:10,padding:"10px 14px",fontSize:13,color:"#E8C878"}}>💡 {q.explain}</div>}
    </div>
  );
}

function HomeScreen({ xp, level, completed, onStart, mode, setMode }) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:20,paddingBottom:20}}>
      <div style={{background:"linear-gradient(135deg,rgba(200,134,10,0.2),rgba(26,107,90,0.15))",border:"1px solid rgba(200,134,10,0.3)",borderRadius:20,padding:"26px 22px",textAlign:"center"}}>
        <div style={{fontSize:50,marginBottom:6}}>🌙</div>
        <h1 style={{fontSize:26,color:"#F5D878",margin:"0 0 4px",fontFamily:"Georgia, serif"}}>نَحْوُ الْعَرَبِيَّة</h1>
        <p style={{fontSize:12,color:"#C8A85A",margin:"0 0 10px"}}>{mode==="beginner"?"Ten Lessons of Arabic · Das Sabaq":"Tasheel al-Nahw · Intermediate Grammar"}</p>
        <div style={{fontSize:12,color:"rgba(240,230,200,0.55)",display:"flex",justifyContent:"center",gap:18}}>
          <span>📚 {completed.size}/{(mode==="beginner"?UNITS:INTERMEDIATE_UNITS).reduce((a,u)=>a+u.lessons.length,0)} lessons</span>
          <span>⭐ {xp} XP</span><span>🏆 Lvl {level+1}</span>
        </div>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:4}}>
        {[{k:"beginner",label:"🌱 Beginner",sub:"Das Sabaq"},{k:"intermediate",label:"📖 Intermediate",sub:"Tasheel al-Nahw"}].map(m=>(
          <button key={m.k} onClick={()=>setMode(m.k)} style={{flex:1,padding:"10px 8px",borderRadius:12,border:`1.5px solid ${mode===m.k?"#C8860A":"rgba(255,255,255,0.1)"}`,background:mode===m.k?"rgba(200,134,10,0.2)":"rgba(255,255,255,0.04)",color:mode===m.k?"#F5D878":"rgba(240,230,200,0.5)",cursor:"pointer",fontSize:13,fontWeight:mode===m.k?700:400}}>
            <div>{m.label}</div><div style={{fontSize:10,marginTop:2,opacity:0.7}}>{m.sub}</div>
          </button>
        ))}
      </div>
      {(mode==="beginner"?UNITS:INTERMEDIATE_UNITS).map((unit,ui)=>{
        const units=mode==="beginner"?UNITS:INTERMEDIATE_UNITS;const locked=ui>0&&!units[ui-1].lessons.every(l=>completed.has(l.id));
        return (
          <div key={unit.id} style={{opacity:locked?0.45:1}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
              <div style={{width:42,height:42,borderRadius:11,background:`${unit.color}33`,border:`2px solid ${unit.color}66`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:unit.color,fontFamily:"serif"}}>{unit.icon}</div>
              <div>
                <div style={{fontSize:15,fontWeight:700,color:unit.color}}>{unit.titleEn}</div>
                <div style={{fontSize:17,color:"#F0E6C8",fontFamily:"serif"}}>{unit.title}</div>
              </div>
              {locked&&<span style={{marginLeft:"auto",fontSize:18}}>🔒</span>}
            </div>
            {unit.lessons.map(lesson=>{
              const done=completed.has(lesson.id);
              return (
                <button key={lesson.id} onClick={()=>!locked&&onStart(lesson)} disabled={locked} style={{width:"100%",background:done?`${unit.color}1A`:"rgba(255,255,255,0.05)",border:`1px solid ${done?unit.color+"55":"rgba(255,255,255,0.1)"}`,borderRadius:13,padding:"13px 16px",cursor:locked?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                  <div style={{textAlign:"left"}}>
                    <div style={{fontSize:13,fontWeight:600,color:done?unit.color:"#F0E6C8"}}>{lesson.titleEn}</div>
                    <div style={{fontSize:15,color:"#C8A85A",fontFamily:"serif"}}>{lesson.title}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:11,color:"#C8860A",background:"rgba(200,134,10,0.15)",borderRadius:5,padding:"3px 7px"}}>+{lesson.xp} XP</span>
                    <span style={{fontSize:18}}>{done?"✅":"▶"}</span>
                  </div>
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function TheoryScreen({ lesson, onContinue }) {
  const t=lesson.theory;
  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:11,color:"#C8860A",fontWeight:700,marginBottom:4,letterSpacing:2}}>LESSON</div>
        <h2 style={{fontSize:22,color:"#F5D878",fontFamily:"Georgia,serif",margin:"0 0 4px"}}>{lesson.titleEn}</h2>
        <div style={{fontSize:20,color:"#F0E6C8",fontFamily:"serif"}}>{lesson.title}</div>
      </div>
      <div style={{background:"rgba(200,134,10,0.1)",border:"1px solid rgba(200,134,10,0.3)",borderRadius:14,padding:18}}>
        <div style={{fontSize:17,color:"#F0E6C8",fontFamily:"serif",direction:"rtl",lineHeight:1.9,marginBottom:10,textAlign:"right"}}>{t.arabic}</div>
        <div style={{fontSize:13,color:"#C8A85A",lineHeight:1.65}}>{t.english}</div>
      </div>
      <div style={{background:"rgba(26,107,90,0.15)",border:"1px solid rgba(26,107,90,0.4)",borderRadius:14,padding:16}}>
        <div style={{fontSize:11,fontWeight:700,color:"#5DC8A8",marginBottom:10,letterSpacing:1}}>📌 RULE</div>
        <div style={{fontSize:13,color:"#A0E8D4",lineHeight:1.6}}>{t.rule}</div>
      </div>
      <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:14,padding:16}}>
        <div style={{fontSize:11,fontWeight:700,color:"#888",marginBottom:10,letterSpacing:1}}>EXAMPLES أمثلة</div>
        {t.examples.map((ex,i)=>(
          <div key={i} style={{marginBottom:10}}>
            <div style={{fontSize:19,color:"#F5D878",fontFamily:"serif",direction:"rtl",textAlign:"right",lineHeight:1.8}}>{ex.ar}</div>
            <div style={{fontSize:13,color:"#A0A0A0"}}>{ex.en}</div>
          </div>
        ))}
      </div>
      <button onClick={onContinue} style={{background:"linear-gradient(135deg,#C8860A,#F5B942)",border:"none",borderRadius:13,padding:"15px 24px",fontSize:15,color:"#1A0F02",fontWeight:700,cursor:"pointer",marginTop:4}}>
        Start Exercises →
      </button>
    </div>
  );
}

function QuizScreen({ lesson, onComplete }) {
  const [qIdx,setQIdx]=useState(0), [hearts,setHearts]=useState(HEARTS), [score,setScore]=useState(0), [flash,setFlash]=useState(null);
  const qs=lesson.questions;
  const handleResult=useCallback((correct)=>{
    setFlash(correct?"correct":"wrong");
    setTimeout(()=>setFlash(null),500);
    const ns=score+(correct?1:0);
    if(!correct){const nh=hearts-1;setHearts(nh);if(nh<=0){setTimeout(()=>onComplete(false,ns),600);return;}}
    else setScore(ns);
    setTimeout(()=>{if(qIdx+1>=qs.length)onComplete(true,ns);else setQIdx(i=>i+1);},750);
  },[hearts,qIdx,qs.length,score,onComplete]);
  const q=qs[qIdx];
  return (
    <div style={{display:"flex",flexDirection:"column",gap:18,background:flash==="correct"?"rgba(100,200,120,0.08)":flash==="wrong"?"rgba(220,80,80,0.08)":"transparent",borderRadius:20,padding:4,transition:"background 0.3s"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{flex:1,height:8,background:"rgba(255,255,255,0.1)",borderRadius:99}}>
          <div style={{width:`${(qIdx/qs.length)*100}%`,height:"100%",background:"linear-gradient(90deg,#C8860A,#F5B942)",borderRadius:99,transition:"width 0.4s"}}/>
        </div>
        <Hearts count={hearts}/>
      </div>
      <div style={{textAlign:"center",fontSize:12,color:"rgba(240,230,200,0.45)"}}>Question {qIdx+1} of {qs.length}</div>
      <div style={{background:"rgba(200,134,10,0.08)",border:"1px solid rgba(200,134,10,0.2)",borderRadius:13,padding:"16px",fontSize:15,color:"#F0E6C8",lineHeight:1.5}}>{q.prompt}</div>
      <div key={qIdx} style={{animation:"fadeIn 0.3s ease"}}>
        {q.type==="mcq"&&<MCQ q={q} onResult={handleResult}/>}
        {q.type==="tap_correct"&&<TapCorrect q={q} onResult={handleResult}/>}
        {q.type==="build_sentence"&&<BuildSentence q={q} onResult={handleResult}/>}
      </div>
    </div>
  );
}

function ResultScreen({ passed, score, total, xpEarned, lessonTitle, onHome, onRetry }) {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:22,padding:"18px 0"}}>
      <div style={{fontSize:68}}>{passed?"🌟":"💔"}</div>
      <div style={{textAlign:"center"}}>
        <h2 style={{fontSize:24,color:passed?"#F5D878":"#F4A0A0",fontFamily:"Georgia,serif",margin:"0 0 6px"}}>{passed?"أَحْسَنْتَ! Well Done!":"حَاوِلْ مَرَّةً أُخْرَى"}</h2>
        <p style={{fontSize:13,color:"rgba(240,230,200,0.55)",margin:0}}>{passed?`Completed: ${lessonTitle}`:"Don\'t give up — try again!"}</p>
      </div>
      {passed&&<div style={{display:"flex",gap:18}}>
        {[{v:`${score}/${total}`,l:"Correct"},{v:`+${xpEarned}`,l:"XP Earned"}].map((s,i)=>(
          <div key={i} style={{textAlign:"center",background:"rgba(200,134,10,0.15)",border:"1px solid rgba(200,134,10,0.3)",borderRadius:13,padding:"14px 22px"}}>
            <div style={{fontSize:26,fontWeight:700,color:"#F5D878"}}>{s.v}</div>
            <div style={{fontSize:11,color:"#C8A85A",marginTop:3}}>{s.l}</div>
          </div>
        ))}
      </div>}
      <div style={{display:"flex",flexDirection:"column",gap:10,width:"100%"}}>
        <button onClick={onHome} style={{background:"linear-gradient(135deg,#C8860A,#F5B942)",border:"none",borderRadius:13,padding:"15px",fontSize:15,color:"#1A0F02",fontWeight:700,cursor:"pointer"}}>← Back to Map</button>
        {!passed&&<button onClick={onRetry} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:13,padding:"14px",fontSize:14,color:"#F0E6C8",cursor:"pointer"}}>🔄 Try Again</button>}
      </div>
    </div>
  );
}

export default function App() {
  const [mainTab,setMainTab]=useState("lessons");
  const [screen,setScreen]=useState("home");
  const [activeLesson,setActiveLesson]=useState(null);
  const [activePassage,setActivePassage]=useState(null);
  const [mode,setMode]=useState("beginner");
  const [completedB,setCompletedB]=useState(new Set());
  const [completedI,setCompletedI]=useState(new Set());
  const [xp,setXp]=useState(0);
  const [level,setLevel]=useState(0);
  const [lastResult,setLastResult]=useState(null);

  const startLesson=(lesson)=>{setActiveLesson(lesson);setScreen("theory");};

  const handleComplete=(passed,score)=>{
    if(passed){
      const earned=activeLesson.xp;
      setXp(p=>{const n=p+earned,T=[0,60,150,280,440,640,880];let lv=0;while(lv<T.length-1&&n>=T[lv+1])lv++;setLevel(lv);return n;});
      (mode==="beginner"?setCompletedB:setCompletedI)(prev=>new Set([...prev,activeLesson.id]));
    }
    setLastResult({passed,score,total:activeLesson.questions.length,xpEarned:passed?activeLesson.xp:0});
    setScreen("result");
  };

  const goHome=()=>setScreen("home");

  const headerTitle={lessons:"نَحْو",vocab:"بطاقات المفردات",practice:"مراجعة التمارين",reading:"القراءة العربية"};

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#0D0A05 0%,#100E08 40%,#0A1210 100%)",color:"#F0E6C8",fontFamily:"Trebuchet MS, sans-serif",position:"relative"}}>
      <GeoBg/>
      <style>{"@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} *{box-sizing:border-box} button:active{transform:scale(0.97)!important}"}</style>
      <div style={{position:"sticky",top:0,zIndex:10,background:"rgba(13,10,5,0.92)",backdropFilter:"blur(12px)",borderBottom:"1px solid rgba(200,134,10,0.2)",padding:"12px 20px",display:"flex",alignItems:"center",gap:12}}>
        {screen!=="home"&&<button onClick={goHome} style={{background:"none",border:"none",color:"#C8860A",fontSize:22,cursor:"pointer",padding:0}}>←</button>}
        <span style={{fontSize:20,fontFamily:"serif",color:"#F5D878"}}>{screen==="home"?headerTitle[mainTab]:"نَحْو"}</span>
        <XPBar xp={xp} level={level}/>
      </div>
      <div style={{maxWidth:560,margin:"0 auto",padding:"22px 18px"}}>
        {screen==="home"&&(
          <>
            <NavTabs tab={mainTab} setTab={setMainTab}/>
            {mainTab==="lessons"&&<HomeScreen xp={xp} level={level} completed={mode==="beginner"?completedB:completedI} onStart={startLesson} mode={mode} setMode={setMode}/>}
            {mainTab==="vocab"&&<FlashcardScreen/>}
            {mainTab==="practice"&&<PracticeScreen completedB={completedB} completedI={completedI} onStart={startLesson} setMode={setMode}/>}
            {mainTab==="reading"&&<ReadingScreen onSelect={p=>{setActivePassage(p);setScreen("reading_passage");}}/>}
          </>
        )}
        {screen==="theory"&&activeLesson&&<TheoryScreen lesson={activeLesson} onContinue={()=>setScreen("quiz")}/>}
        {screen==="quiz"&&activeLesson&&<QuizScreen lesson={activeLesson} onComplete={handleComplete}/>}
        {screen==="result"&&lastResult&&<ResultScreen {...lastResult} lessonTitle={activeLesson?.titleEn} onHome={goHome} onRetry={()=>setScreen("theory")}/>}
        {screen==="reading_passage"&&activePassage&&<PassageScreen passage={activePassage}/>}
      </div>
    </div>
  );
}
