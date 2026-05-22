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

function HomeScreen({ xp, level, completed, onStart }) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:20,paddingBottom:20}}>
      <div style={{background:"linear-gradient(135deg,rgba(200,134,10,0.2),rgba(26,107,90,0.15))",border:"1px solid rgba(200,134,10,0.3)",borderRadius:20,padding:"26px 22px",textAlign:"center"}}>
        <div style={{fontSize:50,marginBottom:6}}>🌙</div>
        <h1 style={{fontSize:26,color:"#F5D878",margin:"0 0 4px",fontFamily:"Georgia, serif"}}>نَحْوُ الْعَرَبِيَّة</h1>
        <p style={{fontSize:12,color:"#C8A85A",margin:"0 0 10px"}}>Ten Lessons of Arabic · Based on Das Sabaq</p>
        <div style={{fontSize:12,color:"rgba(240,230,200,0.55)",display:"flex",justifyContent:"center",gap:18}}>
          <span>📚 {completed.size}/{UNITS.reduce((a,u)=>a+u.lessons.length,0)} lessons</span>
          <span>⭐ {xp} XP</span><span>🏆 Lvl {level+1}</span>
        </div>
      </div>
      {UNITS.map((unit,ui)=>{
        const locked=ui>0&&!UNITS[ui-1].lessons.every(l=>completed.has(l.id));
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
  const [screen,setScreen]=useState("home"), [activeLesson,setActiveLesson]=useState(null);
  const [xp,setXp]=useState(0), [level,setLevel]=useState(0), [completed,setCompleted]=useState(new Set()), [lastResult,setLastResult]=useState(null);
  const startLesson=(lesson)=>{setActiveLesson(lesson);setScreen("theory");};
  const handleComplete=(passed,score)=>{
    if(passed){
      const earned=activeLesson.xp;
      setXp(p=>{const n=p+earned,T=[0,60,150,280,440,640,880];let lv=0;while(lv<T.length-1&&n>=T[lv+1])lv++;setLevel(lv);return n;});
      setCompleted(prev=>new Set([...prev,activeLesson.id]));
    }
    setLastResult({passed,score,total:activeLesson.questions.length,xpEarned:passed?activeLesson.xp:0});
    setScreen("result");
  };
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#0D0A05 0%,#100E08 40%,#0A1210 100%)",color:"#F0E6C8",fontFamily:"Trebuchet MS, sans-serif",position:"relative"}}>
      <GeoBg/>
      <style>{"@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} *{box-sizing:border-box} button:active{transform:scale(0.97)!important}"}</style>
      <div style={{position:"sticky",top:0,zIndex:10,background:"rgba(13,10,5,0.92)",backdropFilter:"blur(12px)",borderBottom:"1px solid rgba(200,134,10,0.2)",padding:"12px 20px",display:"flex",alignItems:"center",gap:12}}>
        {screen!=="home"&&<button onClick={()=>setScreen("home")} style={{background:"none",border:"none",color:"#C8860A",fontSize:22,cursor:"pointer",padding:0}}>←</button>}
        <span style={{fontSize:22,fontFamily:"serif"}}>نَحْو</span>
        <XPBar xp={xp} level={level}/>
      </div>
      <div style={{maxWidth:560,margin:"0 auto",padding:"22px 18px"}}>
        {screen==="home"&&<HomeScreen xp={xp} level={level} completed={completed} onStart={startLesson}/>}
        {screen==="theory"&&activeLesson&&<TheoryScreen lesson={activeLesson} onContinue={()=>setScreen("quiz")}/>}
        {screen==="quiz"&&activeLesson&&<QuizScreen lesson={activeLesson} onComplete={handleComplete}/>}
        {screen==="result"&&lastResult&&<ResultScreen {...lastResult} lessonTitle={activeLesson?.titleEn} onHome={()=>setScreen("home")} onRetry={()=>setScreen("theory")}/>}
      </div>
    </div>
  );
}
