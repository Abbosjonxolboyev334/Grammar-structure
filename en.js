const englishGrammarData = [
    // TENSES
    {
        id: 'present-simple',
        title: 'Present Simple',
        category: 'tenses',
        subtitle: 'Hozirgi oddiy zamon',
        rules: {
            affirmative: {
                formula: 'S + V1 (or V-s/es for he/she/it)',
                example: 'I play football every day. (She plays tennis.)',
                usage: 'Odat tusiga kirgan, doimiy ravishda takrorlanib turadigan ish-harakatlarni yoxud hammaga ma\'lum bo\'lgan ilmiy, umumiy haqiqatlarni ifodalash uchun ishlatiladi.',
                keywords: 'always, usually, often, sometimes, rarely, seldom, never, every day/week/month, on Mondays'
            },
            negative: {
                formula: 'S + do/does + not + V1',
                example: 'I do not (don\'t) play football every day.',
                usage: 'Inkor qilishda (biror narsani har doim qilmaslikni bildirishda) "do/does" yordamchi fe\'lidan foydalaniladi. Ega 3-shaxs birlik (he/she/it) bo\'lganda "does", qolgan barcha shaxslar uchun "do" qo\'yiladi.',
                keywords: 'never, don\'t usually, doesn\'t often'
            },
            interrogative: {
                formula: 'Do/Does + S + V1 ?',
                example: 'Do you play football every day?',
                usage: 'Savol berayotganda, yordamchi fe\'l (do/does) har doim egadan oldinga o\'tadi. Bunda asosiy fe\'l hech qanday qo\'shimcha (-s/es) olmaydi.',
                keywords: 'How often...?, Do you ever...?'
            }
        }
    },
    {
        id: 'present-continuous',
        title: 'Present Continuous',
        category: 'tenses',
        subtitle: 'Hozirgi davomiy zamon',
        rules: {
            affirmative: {
                formula: 'S + am/is/are + V-ing',
                example: 'I am playing football right now.',
                usage: 'Ayni gapirilib turgan vaqtda (ayni paytda) sodir bo\'layotgan yoki vaqtinchalik davom etib turgan harakatlarni ifodalash uchun qo\'llaniladi. Shuningdek, 100% rejalashtirilgan kelajak harakatlari uchun ham ishlatilishi mumkin.',
                keywords: 'now, right now, at the moment, currently, Look!, Listen!'
            },
            negative: {
                formula: 'S + am/is/are + not + V-ing',
                example: 'I am not playing football right now.',
                usage: 'Hozirgi paytda bajarilmayotgan ish-harakatni ifodalaydi. Buning uchun to be (am/is/are) ga not inkor yuklamasi qo\'shiladi.',
                keywords: 'not now, not at the moment'
            },
            interrogative: {
                formula: 'Am/Is/Are + S + V-ing ?',
                example: 'Are you playing football right now?',
                usage: 'Birovlardan hozir ayni paytda nima qilayotganligini so\'rashda ishlatiladi. To be fe\'li egadan oldinga chiqadi.',
                keywords: 'What are you doing...?'
            }
        }
    },
    {
        id: 'past-simple',
        title: 'Past Simple',
        category: 'tenses',
        subtitle: 'O\'tgan oddiy zamon',
        rules: {
            affirmative: {
                formula: 'S + V2 (or V-ed)',
                example: 'I played football yesterday. (I went home)',
                usage: 'O\'tgan zamonda aniq bir paytda boshlanib, o\'sha paytda to\'la tugallanib bo\'lgan harakatlar uchun ishlatiladi. Zamon qachon sodir bo\'lganligi odatda ta\'kidlanadi.',
                keywords: 'yesterday, last week/month/year, ... ago, in 1990, the other day'
            },
            negative: {
                formula: 'S + did + not (didn\'t) + V1',
                example: 'I did not play football yesterday.',
                usage: 'O\'tgan zamondagi inkor ma\'noni yasash uchun yagona "did" yordamchi fe\'lidan foydalaniladi. Eslatma: "did" kelganda asosiy fe\'l dastlabki (V1) holatiga qaytadi.',
                keywords: 'didn\'t ... yesterday'
            },
            interrogative: {
                formula: 'Did + S + V1 ?',
                example: 'Did you play football yesterday?',
                usage: 'O\'tgan zamonda bo\'lib o\'tgan voqea haqida so\'rash uchun "Did" so\'zi gap boshiga egadan oldinga olib chiqiladi.',
                keywords: 'When did you...?, What time did you...?'
            }
        }
    },
    {
        id: 'past-continuous',
        title: 'Past Continuous',
        category: 'tenses',
        subtitle: 'O\'tgan davomiy zamon',
        rules: {
            affirmative: {
                formula: 'S + was/were + V-ing',
                example: 'I was playing football at 5 PM yesterday.',
                usage: 'O\'tgan zamondagi ma\'lum bir aniq vaqtda (nuqtada) davom etayotgan jarayonni ko\'rsatish uchun. Ko\'pincha qaysidir boshqa harakat sodir bo\'lganda nima davom etayotganligini bildirish(When/While)da keladi.',
                keywords: 'at 5 PM yesterday, at this time last week, while, when, all day yesterday'
            },
            negative: {
                formula: 'S + was/were + not + V-ing',
                example: 'I was not playing football at 5 PM yesterday.',
                usage: 'O\'tgan vaqtdagi aniq paytda sodir bo\'lmayotgan, davom etmaydigan jarayonlarni bildiradi.',
                keywords: 'wasn\'t/weren\'t + V-ing'
            },
            interrogative: {
                formula: 'Was/Were + S + V-ing ?',
                example: 'Were you playing football when I called?',
                usage: 'Birovdan kecha muayyan paytda nima bilan mashg\'ul bo\'lib turgani so\'ralganda. Was/Were egadan oldinga siljiydi.',
                keywords: 'What were you doing when...?'
            }
        }
    },
    {
        id: 'present-perfect',
        title: 'Present Perfect',
        category: 'tenses',
        subtitle: 'Hozirgi tugallangan zamon',
        rules: {
            affirmative: {
                formula: 'S + have/has + V3 (or V-ed)',
                example: 'I have played football many times.',
                usage: 'O\'tgan zamonda sodir bo\'lgan, lekin qachon bo\'lgani noaniq yoki qachon bo\'lganidan ko\'ra HOZIRGI KUNDAGI natijasi va tajribasi muhimroq bo\'lgan hodisalar uchun ishlatiladi.',
                keywords: 'just, already, yet, recently, lately, ever, never, since, for, so far, up to now'
            },
            negative: {
                formula: 'S + have/has + not (haven\'t/hasn\'t) + V3',
                example: 'I have not played football yet.',
                usage: 'Biron ishni hozirgi paytgacha umuman qilmaganlikni yoki kutilayotgan ish hali tugallanmaganligini bildirish uchun (ko\'pincha "yet" bilan).',
                keywords: 'not yet, never, haven\'t/hasn\'t'
            },
            interrogative: {
                formula: 'Have/Has + S + V3 ?',
                example: 'Have you ever played football?',
                usage: 'Insonning hayotiy tajribasini (biron marta qilganmisiz?) so\'rash yoki biror o\'zgarish hozirgi paytgacha yakunlanganligini tekshirish uchun.',
                keywords: 'Have you ever...?, Has she already...?'
            }
        }
    },
    {
        id: 'present-perfect-continuous',
        title: 'Present Perfect Continuous',
        category: 'tenses',
        subtitle: 'Hozirgi tugallangan davomiy zamon',
        rules: {
            affirmative: {
                formula: 'S + have/has + been + V-ing',
                example: 'I have been playing football for 2 hours.',
                usage: 'O\'tmishda boshlanib, hozirgi vaqtgacha uzluksiz DAVOM ETIB KELAYOTGAN va hali ham tugallanmagan jarayonlar/harakatlar uchun ishlatiladi. Davomiylikka kuchli urg\'u beriladi.',
                keywords: 'for 2 hours, since morning, all day, how long, lately, recently'
            },
            negative: {
                formula: 'S + have/has + not + been + V-ing',
                example: 'I have not been playing football lately.',
                usage: 'Yaqin oraliqda ma\'lum bir muddat davomida qilinmayotgan jarayonni bildiradi.',
                keywords: 'haven\'t been ... for long'
            },
            interrogative: {
                formula: 'Have/Has + S + been + V-ing ?',
                example: 'How long have you been playing football?',
                usage: 'Jarayon qancha vaqtdan beri davom etib kelayotganini so\'rashda ishlatiladi. Odatda "How long" bilan birga keladi.',
                keywords: 'How long have you been...?'
            }
        }
    },
    {
        id: 'past-perfect',
        title: 'Past Perfect',
        category: 'tenses',
        subtitle: 'O\'tgan tugallangan zamon',
        rules: {
            affirmative: {
                formula: 'S + had + V3 (or V-ed)',
                example: 'I had played football before it started to rain.',
                usage: 'O\'tgan zamondagi biron voqeadan oldin, undan ham eskiroq bo\'lib o\'tgan va to\'la YAKUNLANGAN harakatni bildiradi. Ya\'ni, "O\'tmishning o\'tmishi".',
                keywords: 'before, after, by the time, already, just, till/until, when'
            },
            negative: {
                formula: 'S + had + not (hadn\'t) + V3',
                example: 'I had not played football before I moved here.',
                usage: 'O\'tmishdagi qaysidir nuqtagacha biror ish hech qachon qilinmagan yoki ulgurilmaganligini ifodalaydi.',
                keywords: 'hadn\'t ever, before'
            },
            interrogative: {
                formula: 'Had + S + V3 ?',
                example: 'Had you played football before it started to rain?',
                usage: 'O\'tmishning o\'sha aniq nuqtasidan (yoki boshqa hodisadan) avval ish-harakat bajarib bo\'linganmi-yo\'qmi degan savolni qo\'yadi.',
                keywords: 'Had you already... by the time...?'
            }
        }
    },
    {
        id: 'future-simple',
        title: 'Future Simple',
        category: 'tenses',
        subtitle: 'Kelasi oddiy zamon',
        rules: {
            affirmative: {
                formula: 'S + will + V1',
                example: 'I think I will play football tomorrow.',
                usage: 'Kelajakdagi taxmin qilish, va\'da berish, ayni gapirib turgan paytda o\'z-o\'zidan (spontaneously) qabul qilingan qarorlar va umid qilish holatlari uchun ishlatiladi.',
                keywords: 'tomorrow, next week/month/year, later, soon, in 2 days, I think, I promise, probably'
            },
            negative: {
                formula: 'S + will + not (won\'t) + V1',
                example: 'I will not (won\'t) play football tomorrow.',
                usage: 'Kelajakda qilinishi umuman reja qilinmagan yoki rad etiluvchi xarakatlarni (yo\'q, buni qilmayman degan ma\'noda) ifodalash uchun.',
                keywords: 'won\'t'
            },
            interrogative: {
                formula: 'Will + S + V1 ?',
                example: 'Will you play football tomorrow?',
                usage: 'Birovning kelajakdagi niyatini so\'rash, yoki iltimos/taklif (Masalan: Will you help me? - menga yordam qilib yuborolmaysizmi?) qilinganda qo\'llaniladi.',
                keywords: 'Will you...?'
            }
        }
    },
    {
        id: 'be-going-to',
        title: 'Be going to',
        category: 'tenses',
        subtitle: 'Rejalashtirilgan kelasi zamon',
        rules: {
            affirmative: {
                formula: 'S + am/is/are + going to + V1',
                example: 'I am going to play football next weekend.',
                usage: 'Kelajak uchun oldindan ob-don rejalashtirib qo\'yilgan aniq niyatlar (intentions) yoki hozirgi KO\'ZGA KO\'RINIB TURGAN dalillarga asoslangan holda yaqinlashib kelayotgan harakatlarni (Bashorat) bildirish uchun (Masalan, qora bulutni ko\'rib yomg\'ir yog\'adi deyish).',
                keywords: 'tomorrow, present evidence (Look at those clouds!), plans'
            },
            negative: {
                formula: 'S + am/is/are + not + going to + V1',
                example: 'I am not going to play football next weekend.',
                usage: 'Oldindan o\'ylab qo\'yilgan, aniq niyat qilinmagan qarorlar.',
                keywords: 'not going to'
            },
            interrogative: {
                formula: 'Am/Is/Are + S + going to + V1 ?',
                example: 'Are you going to play football next weekend?',
                usage: 'Birovdan uning aniq rejalari va niyatlari to\'g\'risida so\'raganda.',
                keywords: 'What are you going to do...?'
            }
        }
    },
    {
        id: 'future-continuous',
        title: 'Future Continuous',
        category: 'tenses',
        subtitle: 'Kelasi davomiy zamon',
        rules: {
            affirmative: {
                formula: 'S + will be + V-ing',
                example: 'I will be playing football at this time tomorrow.',
                usage: 'Kelajakning aniq bir muayyan vaqtida yoki nuqtasida boshlanib davom etayotgan jarayon. Bunda aynan shu "soatda", "vaqtda" xarakatning davom etishi tasavvur qilinadi.',
                keywords: 'at this time tomorrow, at 5 PM tomorrow, all day tomorrow'
            },
            negative: {
                formula: 'S + will + not (won\'t) + be + V-ing',
                example: 'I will not be playing football this time tomorrow.',
                usage: 'Kelasi zamonning ma\'lum paytida uzluksiz bo\'lmaydigan, qilinmaydigan narsani bildiradi.',
                keywords: 'won\'t be ...-ing'
            },
            interrogative: {
                formula: 'Will + S + be + V-ing ?',
                example: 'Will you be playing football this time tomorrow?',
                usage: 'Kelajakda muayyan nuqtadagi rejadagi jarayonni so\'rash.',
                keywords: 'Will you be doing...?'
            }
        }
    },
    {
        id: 'past-perfect-continuous',
        title: 'Past Perfect Continuous',
        category: 'tenses',
        subtitle: 'O\'tgan tugallangan davomiy zamon',
        rules: {
            affirmative: {
                formula: 'S + had + been + V-ing',
                example: 'I had been playing football for an hour when he arrived.',
                usage: 'O\'tmishning o\'tmishidan (juda eski vaqtdan) to o\'tmishdagi boshqa nuqtagacha (ma\'lum vaqtgacha) DAVOM ETIB qolgan jarayon. Sababni izohlash uchun ko\'p qo\'llaniladi: "He was tired because he had been running".',
                keywords: 'for, since, how long, before, all day/night... (but in the past context!)'
            },
            negative: {
                formula: 'S + had + not + been + V-ing',
                example: 'I had not been playing football before he came.',
                usage: 'O\'tgan zamondagi biron chegaragacha bo\'lgan davomiylikni inkor etadi.',
                keywords: 'hadn\'t been'
            },
            interrogative: {
                formula: 'Had + S + been + V-ing ?',
                example: 'Had you been playing football for a long time?',
                usage: 'O\'tgan zamongacha necha vaqtdan beri bu narsa davom etayotganini aniqlash.',
                keywords: 'How long had you been...?'
            }
        }
    },
    {
        id: 'future-perfect',
        title: 'Future Perfect',
        category: 'tenses',
        subtitle: 'Kelasi tugallangan zamon',
        rules: {
            affirmative: {
                formula: 'S + will have + V3 (or V-ed)',
                example: 'I will have played football by 5 PM tomorrow.',
                usage: 'Kelajakdagi belgilangan biron vaqt CHIZIG\'IGACHA to\'liq tugallanib bo\'ladigan ishlarni harakatni ko\'rsatish uchun ishlatiladi.',
                keywords: 'by (by 5 PM, by tomorrow, by next year), by the time, before'
            },
            negative: {
                formula: 'S + will + not (won\'t) + have + V3',
                example: 'I will not have played football by 5 PM.',
                usage: 'Kelajak chegarasigacha hali tugallanib bo\'lmagan bo\'ladigan hodisa.',
                keywords: 'won\'t have finished'
            },
            interrogative: {
                formula: 'Will + S + have + V3 ?',
                example: 'Will you have played football by 5 PM?',
                usage: 'Muayyan kelajak muddatigacha biror narsani tamomlashga ulgurishi haqida so\'rash.',
                keywords: 'Will you have done... by...?'
            }
        }
    },
    {
        id: 'future-perfect-continuous',
        title: 'Future Perfect Continuous',
        category: 'tenses',
        subtitle: 'Kelasi tugallangan davomiy zamon',
        rules: {
            affirmative: {
                formula: 'S + will have been + V-ing',
                example: 'By next year, I will have been playing football for 10 years.',
                usage: 'Kelajakdagi biron aniq nuqtagacha qanchadir MO\'DDAT DAN BERI davom ETAYOTGAN bo\'lishini urg\'ulash uchun qo\'llaniladi.',
                keywords: 'by next year... for 10 years, by the time... for hours'
            },
            negative: {
                formula: 'S + will + not + have been + V-ing',
                example: 'I won\'t have been playing football for long.',
                usage: 'Kelajak nuqtasigacha ma\'lum muddat davom etmaydigan jarayon (kam ishlatiladi).',
                keywords: 'won\'t have been... for'
            },
            interrogative: {
                formula: 'Will + S + have been + V-ing ?',
                example: 'Will you have been playing football for 10 years?',
                usage: 'Kelajakdagi nuqtagacha jarayonning umumiy davomiyligini qancha bo\'lishini so\'rash.',
                keywords: 'How long will you have been...?'
            }
        }
    },

    // OTHER TOPICS
    {
        id: 'passive-voice',
        title: 'Passive Voice',
        category: 'others',
        subtitle: 'Majhul nisbat (Present Simple misolida)',
        rules: {
            affirmative: {
                formula: 'Object + am/is/are + V3 (by Subject)',
                example: 'Football is played by me every day.',
                usage: 'Harakatni bajaruvchidan ko\'ra, u bajarilgan obyekt muhim bo\'lganda ishlatiladi.',
                keywords: 'by + agent, in passive contexts'
            },
            negative: {
                formula: 'Object + am/is/are + not + V3',
                example: 'Football is not played every day.',
                usage: '"to be" ga "not" qo\'shilib yasaladi.',
                keywords: 'is not + V3, are not + V3'
            },
            interrogative: {
                formula: 'Am/Is/Are + Object + V3 ?',
                example: 'Is football played every day?',
                usage: '"to be" obyektdan oldinga chiqadi.',
                keywords: 'Is it + V3 ...?'
            }
        }
    },
    {
        id: 'modal-verbs',
        title: 'Modal Verbs (Can)',
        category: 'others',
        subtitle: 'Modal fe\'llar',
        rules: {
            affirmative: {
                formula: 'S + can/must/should/etc. + V1',
                example: 'I can play football very well.',
                usage: 'Qobiliyat, imkoniyat, ruxsat yoki majburiyatni ifodalaydi.',
                keywords: 'can, able to'
            },
            negative: {
                formula: 'S + can + not (cannot/can\'t) + V1',
                example: 'I cannot play football.',
                usage: 'Modal fe\'lga "not" qo\'shiladi. Asosiy fe\'l hech qachon o\'zgarmaydi.',
                keywords: 'cannot, can\'t'
            },
            interrogative: {
                formula: 'Can/Must/Should + S + V1 ?',
                example: 'Can you play football?',
                usage: 'Modal fe\'l egadan oldinga chiqadi.',
                keywords: 'Can you...?'
            }
        }
    },
    {
        id: 'conditionals-1',
        title: 'First Conditional',
        category: 'others',
        subtitle: 'Shart ergash gaplar 1',
        rules: {
            affirmative: {
                formula: 'If + S + V1 (Present), S + will + V1 (Future)',
                example: 'If I play football, I will be tired.',
                usage: 'Kelajakdagi shartli va ehtimoli yuqori bo\'lgan rejalarni yoki natijani bildiradi.',
                keywords: 'if, unless, as soon as, when'
            },
            negative: {
                formula: 'If + S + don\'t/doesn\'t + V1, S + won\'t + V1',
                example: 'If I do not play football, I won\'t be tired.',
                usage: 'Shart (if) qismi ham, natija qismi ham inkor bo\'lishi mumkin.',
                keywords: 'if ... don\'t ... won\'t'
            },
            interrogative: {
                formula: 'Will + S + V1 + if + S + V1 ?',
                example: 'Will you be tired if you play football?',
                usage: 'So\'roq qilmoqchi bo\'lgan natija qismi oldinga chiqadi.',
                keywords: 'Will you... if...?'
            }
        }
    },
    {
        id: 'conditionals-2',
        title: 'Second Conditional',
        category: 'others',
        subtitle: 'Shart ergash gaplar 2',
        rules: {
            affirmative: {
                formula: 'If + S + V2 (Past), S + would + V1',
                example: 'If I played football, I would be happy.',
                usage: 'Hozirgi yoki kelajakdagi haqiqatga to\'g\'ri kelmaydigan, faraziy situatsiya va uning natijasini bildiradi.',
                keywords: 'if, would, were (instead of was)'
            },
            negative: {
                formula: 'If + S + didn\'t + V1, S + wouldn\'t + V1',
                example: 'If I didn\'t play football, I wouldn\'t be happy.',
                usage: 'Past Simple va Would fe\'lining inkor shakllari ishlatiladi.',
                keywords: 'if ... didn\'t ... wouldn\'t'
            },
            interrogative: {
                formula: 'Would + S + V1 + if + S + V2 ?',
                example: 'Would you be happy if you played football?',
                usage: 'So\'roq qilinganda asosan natija qismidagi Would egadan oldinga o\'tadi.',
                keywords: 'Would you... if you...?'
            }
        }
    },
    {
        id: 'conditionals-3',
        title: 'Third Conditional',
        category: 'others',
        subtitle: 'Shart ergash gaplar 3',
        rules: {
            affirmative: {
                formula: 'If + S + had + V3, S + would have + V3',
                example: 'If I had played football, I would have won.',
                usage: 'O\'tgan zamonda sodir bo\'lmagan hodisa haqida afsuslanish yoki tasavvur qilish uchun ishlatiladi.',
                keywords: 'if + had + V3, would have + V3'
            },
            negative: {
                formula: 'If + S + hadn\'t + V3, S + wouldn\'t have + V3',
                example: 'If I hadn\'t played football, I wouldn\'t have won.',
                usage: 'Ikkala qism ham afsuslanish orqali o\'tgan zamonga qaratiladi.',
                keywords: 'hadn\'t ... wouldn\'t have'
            },
            interrogative: {
                formula: 'Would + S + have + V3 + if + S + had + V3 ?',
                example: 'Would you have won if you had played football?',
                usage: 'Would oldinga o\'tish orqali yasaladi.',
                keywords: 'Would you have... if you had...?'
            }
        }
    },
    {
        id: 'articles',
        title: 'Articles (a, an, the)',
        category: 'others',
        subtitle: 'Artikllar',
        rules: {
            affirmative: {
                formula: '(a/an) for singular unspecific vs (the) for specific',
                example: 'I bought a ball. The ball is red.',
                usage: 'Noaniq (a/an) artikllar narsani birinchi marta eslaganda; Aniq (the) aniq narsalarga ishlatiladi.',
                keywords: 'a, an, the'
            },
            negative: {
                formula: 'Not practically used for standalone negatives',
                example: 'This is not a ball. It is not the ball I wanted.',
                usage: 'Zarracha to\'g\'ridan-to\'g\'ri ot oldidan o\'zgarmaydi, inkor fe\'lga tushadi.',
                keywords: 'not a, not the'
            },
            interrogative: {
                formula: 'Is/Are/Did + S + V + article + noun ?',
                example: 'Did you buy a ball?',
                usage: 'So\'roq gaplarda ham ot turiga qarab artikllar saqlanadi.',
                keywords: 'Is this a...?, Are you the...?'
            }
        }
    },
    {
        id: 'prepositions',
        title: 'Prepositions of Time',
        category: 'others',
        subtitle: 'Vaqt predloglari',
        rules: {
            affirmative: {
                formula: 'in (months/years) / on (days) / at (time)',
                example: 'I play football in May, on Monday, at 5 PM.',
                usage: 'Vaqtni aniq belgilab ko\'rsatish uchun in, on, at predloglari joylashadi.',
                keywords: 'in, on, at'
            },
            negative: {
                formula: 'Normal negative structure + prepositions',
                example: 'I do not play football in May.',
                usage: 'Predloglar ishtirok etadigan gapda inkor doim fe\'l orqali tuziladi.',
                keywords: 'not in, not on, not at'
            },
            interrogative: {
                formula: 'Normal interrogative structure + prepositions?',
                example: 'Do you play football on Monday?',
                usage: 'Predlog joylashuvi so\'roq gapda o\'zgarmaydi.',
                keywords: 'Do you work in...?, At what time...?'
            }
        }
    },
    {
        id: 'relative-clauses',
        title: 'Relative Clauses',
        category: 'others',
        subtitle: 'Ergashgan izohlovchi gaplar',
        rules: {
            affirmative: {
                formula: 'Noun + who/which/that + Clause',
                example: 'The man who is playing football is my brother.',
                usage: 'Otga qo\'shimcha ta\'rif berish uchun who(odamlarga), which(narsa-buyumlarga) ishlatiladi.',
                keywords: 'who, which, that, whom, whose'
            },
            negative: {
                formula: 'Noun + who/which/that + negative verb',
                example: 'The man who is not playing football is my brother.',
                usage: 'Ergashgan gapning ichida inkor shakl qo\'llaniladi.',
                keywords: 'who doesn\'t, which isn\'t'
            },
            interrogative: {
                formula: 'Is/Are + Noun + who/which/that + Clause?',
                example: 'Is the man who is playing football your brother?',
                usage: 'Bosh gap so\'roq bo\'lib, ergashgan gap o\'z o\'rnida qoladi.',
                keywords: 'Is the ... who ...?'
            }
        }
    },
    {
        id: 'reported-speech',
        title: 'Reported Speech',
        category: 'others',
        subtitle: 'O\'zlashtirma gaplar',
        rules: {
            affirmative: {
                formula: 'S + said (that) + S + Backshifted Verb',
                example: 'He said (that) he played football.',
                usage: 'Birovlarning gapini yetkazish. Zamon bir bosqich o\'tmishga o\'tadi (masalan, Present Simple -> Past Simple).',
                keywords: 'said, told, that'
            },
            negative: {
                formula: 'S + said (that) + S + negative Backshifted Verb',
                example: 'He said (that) he didn\'t play football.',
                usage: 'Inkor xuddi darak gapdagi kabi, lekin inkor shaklida va bir zamon orqada keladi.',
                keywords: 'said he didn\'t'
            },
            interrogative: {
                formula: 'S + asked + if/whether + S + Backshifted Verb',
                example: 'He asked if I played football.',
                usage: 'So\'roq gapni yetkazishda "ask", "if" / "whether" va yordamchi fe\'lsiz to\'g\'ri tartib qo\'llaniladi.',
                keywords: 'asked if, asked whether'
            }
        }
    },
    {
        id: 'modal-must',
        title: 'Modal Verbs (Must / Have to)',
        category: 'others',
        subtitle: 'Majburiyat ifodalash',
        rules: {
            affirmative: {
                formula: 'S + must / have to + V1',
                example: 'I must play football today. (I have to play...)',
                usage: '"Must" gapiruvchining o\'z ichki majburiyati bo\'lsa, "have to" tashqi vaziyat taqozosi bilan bo\'lgan majburiyatdir.',
                keywords: 'must, have to, has to'
            },
            negative: {
                formula: 'S + mustn\'t / don\'t have to + V1',
                example: 'You mustn\'t play here. You don\'t have to play today.',
                usage: '"Mustn\'t" - qat\'iy taqiq. "Don\'t have to" - shart emaslik (ihtiyoriylik).',
                keywords: 'mustn\'t, don\'t have to'
            },
            interrogative: {
                formula: 'Must + S + V1 ? / Do(es) + S + have to + V1 ?',
                example: 'Must I play now? Do I have to play?',
                usage: '"Must" egadan oldinga chiqadi. "Have to" so\'rog\'i esa do/does orqali yasaladi.',
                keywords: 'Must I...?, Do you have to...?'
            }
        }
    },
    {
        id: 'modal-should',
        title: 'Modal Verbs (Should / Ought to)',
        category: 'others',
        subtitle: 'Maslahat ifodalash',
        rules: {
            affirmative: {
                formula: 'S + should / ought to + V1',
                example: 'You should play football. It is good for health.',
                usage: 'Maslahat yoki to\'g\'ri ishni qilishni taklif qilishda ishlatiladi.',
                keywords: 'should, ought to'
            },
            negative: {
                formula: 'S + shouldn\'t / ought not to + V1',
                example: 'You shouldn\'t play football in the rain.',
                usage: '"Should" ga "not" qo\'shiladi.',
                keywords: 'shouldn\'t, ought not to'
            },
            interrogative: {
                formula: 'Should + S + V1 ?',
                example: 'Should I play football?',
                usage: '"Should" egadan oldinga chiqadi.',
                keywords: 'Should I...?, Should we...?'
            }
        }
    },
    {
        id: 'question-tags',
        title: 'Question Tags',
        category: 'others',
        subtitle: 'Ajratilgan so\'roq gaplar',
        rules: {
            affirmative: {
                formula: 'Positive statement, negative tag?',
                example: 'You play football, don\'t you?',
                usage: 'Darak gap kelsa, uning dumi (tag) inkor yordamchi fe\'l va olmoshdan iborat bo\'ladi.',
                keywords: '..., don\'t you?, ..., isn\'t he?'
            },
            negative: {
                formula: 'Negative statement, positive tag?',
                example: 'You don\'t play football, do you?',
                usage: 'Inkor gapning dumi (tag) tasdiq shaklida keladi.',
                keywords: '..., do you?, ..., is he?'
            },
            interrogative: {
                formula: 'Special cases',
                example: 'I am late, aren\'t I? Let\'s go, shall we?',
                usage: '"I am" dumi doim "aren\'t I?", "Let\'s" ning dumi "shall we?" bo\'ladi.',
                keywords: 'aren\'t I?, shall we?, will you?'
            }
        }
    },
    {
        id: 'used-to',
        title: 'Used to',
        category: 'others',
        subtitle: 'O\'tmishdagi odatlar',
        rules: {
            affirmative: {
                formula: 'S + used to + V1',
                example: 'I used to play football when I was young.',
                usage: 'O\'tgan zamonda doimiy bo\'lgan, lekin hozirda tugagan odat yoki holat.',
                keywords: 'used to + verb'
            },
            negative: {
                formula: 'S + didn\'t use to + V1',
                example: 'I didn\'t use to play football.',
                usage: 'Past simplega o\'xshab "didn\'t" keladi va "use to" dan "-d" tushib qoladi.',
                keywords: 'didn\'t use to'
            },
            interrogative: {
                formula: 'Did + S + use to + V1 ?',
                example: 'Did you use to play football?',
                usage: '"Did" egadan oldinga o\'tadi va "use to" dan "-d" tushib qoladi.',
                keywords: 'Did you use to...?'
            }
        }
    },
    {
        id: 'passive-past',
        title: 'Passive Voice (Past Simple)',
        category: 'others',
        subtitle: 'Majhul nisbat (O\'tgan zamon)',
        rules: {
            affirmative: {
                formula: 'Object + was/were + V3 (by Subject)',
                example: 'Football was played yesterday.',
                usage: 'Harakat o\'tgan zamonda obyekt ustida bajarilganini bildiradi.',
                keywords: 'was + V3, were + V3'
            },
            negative: {
                formula: 'Object + was/were + not + V3',
                example: 'Football was not played yesterday.',
                usage: '"was/were" ga "not" qo\'shiladi.',
                keywords: 'was not + V3, wasn\'t + V3'
            },
            interrogative: {
                formula: 'Was/Were + Object + V3 ?',
                example: 'Was football played yesterday?',
                usage: '"Was/Were" obyektdan oldinga o\'tadi.',
                keywords: 'Was ... + V3?'
            }
        }
    },
    {
        id: 'passive-future',
        title: 'Passive Voice (Future Simple)',
        category: 'others',
        subtitle: 'Majhul nisbat (Kelasi zamon)',
        rules: {
            affirmative: {
                formula: 'Object + will be + V3',
                example: 'Football will be played tomorrow.',
                usage: 'Harakat kelajakda obyekt ustida bajarilishini bildiradi.',
                keywords: 'will be + V3'
            },
            negative: {
                formula: 'Object + will + not + be + V3',
                example: 'Football will not be played tomorrow.',
                usage: '"will" ga "not" qo\'shiladi.',
                keywords: 'won\'t be + V3'
            },
            interrogative: {
                formula: 'Will + Object + be + V3 ?',
                example: 'Will football be played tomorrow?',
                usage: '"Will" obyektdan oldinga o\'tadi.',
                keywords: 'Will ... be + V3?'
            }
        }
    },
    {
        id: 'comparatives-superlatives',
        title: 'Degrees of Comparison',
        category: 'others',
        subtitle: 'Sifat darajalari',
        rules: {
            affirmative: {
                formula: 'S + V + adj-er + than + S2 / S + V + the adj-est',
                example: 'He is faster than me. He is the fastest player.',
                usage: 'Qiyosiy darajada sifatga "-er" va "than" qo\'shiladi (uzun so\'zlar oldiga "more"). Orttirma darajada "the" va "-est" (uzun so\'zlarga "the most").',
                keywords: '-er than, the -est, more than, the most'
            },
            negative: {
                formula: 'S + V-neg + as + adj + as + S2',
                example: 'He is not as fast as me.',
                usage: 'Tenglikni inkor qilish uchun "not as... as..." (yoki "not so... as...") ishlatiladi.',
                keywords: 'not as ... as'
            },
            interrogative: {
                formula: 'Is/Are + S1 + adj-er + than + S2 ?',
                example: 'Is he faster than you?',
                usage: 'Sifat darajalari aynan so\'roq bo\'lmaydi, balki to be oldinga chiqish orqali so\'roq yasaladi.',
                keywords: 'Is ... faster than...?'
            }
        }
    },
    {
        id: 'causative-verbs',
        title: 'Causative Form',
        category: 'others',
        subtitle: 'Buyruq mayli / Majburlash',
        rules: {
            affirmative: {
                formula: 'S + have/get + Object + V3',
                example: 'I had my car repaired. (Birovga qildirtdim)',
                usage: 'Harakatni o\'zi emas, birovga qildirgan holatlarda "have/get something done" strukturasi ishlatiladi.',
                keywords: 'have something done, get something done'
            },
            negative: {
                formula: 'S + didn\'t have/get + Object + V3',
                example: 'I didn\'t have my car repaired.',
                usage: 'Zamoniga qarab inkor yordamchi fe\'l qo\'shiladi ("don\'t/didn\'t/won\'t").',
                keywords: 'didn\'t have ... done'
            },
            interrogative: {
                formula: 'Did + S + have/get + Object + V3 ?',
                example: 'Did you have your car repaired?',
                usage: 'Zamon yordamchi fe\'li ("Do/Did/Will") egadan oldinga o\'tadi.',
                keywords: 'Did you have ... done?'
            }
        }
    },
    {
        id: 'gerund-infinitive',
        title: 'Gerund vs Infinitive',
        category: 'others',
        subtitle: 'Fe\'lning noaniq shakllari',
        rules: {
            affirmative: {
                formula: 'Verb + to V1 / Verb + V-ing',
                example: 'I want to play. I enjoy playing.',
                usage: '"Want, decide, hope" kabi fe\'llardan keyin "to V1", "enjoy, mind, suggest" kabilardan keyin esa "V-ing" (gerund) keladi.',
                keywords: 'to + verb, verb-ing'
            },
            negative: {
                formula: 'Verb + not to V1 / Verb + not V-ing',
                example: 'I decided not to play. I regret not playing.',
                usage: 'Infinitiv yoki Gerundni inkor qilish uchun ularning o\'zidan oldin "not" qo\'yiladi.',
                keywords: 'not to, not -ing'
            },
            interrogative: {
                formula: 'Do + S + verb + to V1/V-ing ?',
                example: 'Do you want to play? Do you enjoy playing?',
                usage: 'Asosiy fe\'l zamonga xos yordamchi bilan so\'roqqa aylanadi.',
                keywords: 'Do you want to...?, Do you like...?'
            }
        }
    },
    {
        id: 'wishes',
        title: 'Wishes (I wish / If only)',
        category: 'others',
        subtitle: 'Istak / Afsuslanish',
        rules: {
            affirmative: {
                formula: 'I wish + S + V2 / had V3',
                example: 'I wish I had a car. I wish I had played.',
                usage: 'Hozirgi holatdan qoniqmaslik bildirish uchun "wish + Past Simple", o\'tgan zamondan afsuslanish uchun "wish + Past Perfect" ishlatiladi.',
                keywords: 'I wish, If only'
            },
            negative: {
                formula: 'I wish + S + didn\'t V1 / hadn\'t V3',
                example: 'I wish I didn\'t have to go. I wish I hadn\'t said that.',
                usage: 'Shart (wish) qismi inkor emas, unga ergashayotgan gap inkor bo\'ladi.',
                keywords: 'wish I didn\'t, wish I hadn\'t'
            },
            interrogative: {
                formula: 'Do you wish + S + V2 ?',
                example: 'Do you wish you lived here?',
                usage: '"Do you wish..." orqali birovning afsus yoki istagi so\'raladi.',
                keywords: 'Do you wish...?'
            }
        }
    }
];

const englishExerciseDB = {
    'present-simple': {
        scramble: [
            "We go to school every day",
            "She does not like hot tea",
            "Do they play tennis on Sundays ?",
            "My father works in a big bank",
            "I usually wake up at seven",
            "He speaks English very well",
            "The sun rises in the east",
            "Water boils at 100 degrees",
            "Does he live in this city ?",
            "They do not know the answer"
        ],
        identify: [
            "I drink coffee every morning.",
            "Water boils at 100 degrees Celsius.",
            "He does not play the guitar.",
            "Do you speak English?",
            "She always arrives late.",
            "They never go swimming in winter.",
            "My brother works in London.",
            "Does the train leave at 8 AM?",
            "We don't watch TV often.",
            "The earth goes round the sun."
        ]
    },
    'present-continuous': {
        scramble: [
            "I am reading a book now",
            "She is not cooking dinner at the moment",
            "Are they playing football in the yard ?",
            "Look ! The boys are running fast",
            "He is studying for his exams currently",
            "We are not watching TV right now",
            "Is it raining outside today ?",
            "The dog is barking loudly now",
            "I am waiting for my friend",
            "Are you listening to me ?"
        ],
        identify: [
            "Shh! The baby is sleeping now.",
            "They are building a new hospital currently.",
            "I am not going to the party tonight.",
            "Are you enjoying the movie?",
            "Look! It is starting to rain.",
            "She is studying really hard these days.",
            "We are having lunch right now.",
            "Is he working on the project?",
            "My friends are waiting for me.",
            "I am reading a great novel at the moment."
        ]
    },
    'past-simple': {
        scramble: [
            "I visited my grandmother yesterday",
            "They did not go to the cinema",
            "Did you finish your homework ?",
            "She bought a new dress last week",
            "We saw a good movie last night",
            "He arrived late for the meeting",
            "Did they win the match ?",
            "I did not understand the question",
            "The train left two minutes ago",
            "She found her lost keys"
        ],
        identify: [
            "I cooked dinner last night.",
            "She didn't pass the exam.",
            "Did you see Tom yesterday?",
            "We went to Paris in 2019.",
            "They won the championship last year.",
            "He opened the door and walked in.",
            "I didn't hear the alarm clock.",
            "When did they arrive?",
            "Columbus discovered America in 1492.",
            "It rained heavily two days ago."
        ]
    },
    'past-continuous': {
        scramble: [
            "I was watching TV at 8 PM yesterday",
            "She was not sleeping when I called",
            "Were they playing chess all evening ?",
            "He was reading a book while she cooked",
            "It was raining hard yesterday morning",
            "We were having a great time at the party",
            "What were you doing at that time ?",
            "They were not listening to the teacher",
            "I was walking in the park when it started",
            "Was he driving too fast ?"
        ],
        identify: [
            "I was having a shower when the phone rang.",
            "They were playing tennis at 5 PM yesterday.",
            "She wasn't looking when the accident happened.",
            "What were you doing all evening?",
            "The sun was shining and birds were singing.",
            "We were cleaning the house while they played.",
            "He was reading when the lights went out.",
            "Were they listening to the news?",
            "I was definitely not sleeping at that time.",
            "My brother was studying all night long."
        ]
    },
    'present-perfect': {
        scramble: [
            "I have already finished my work",
            "She has not called me yet",
            "Have you ever been to Paris ?",
            "They have just left the building",
            "He has lived here since 2010",
            "We have not seen him recently",
            "Has she bought the tickets already ?",
            "I have known her for five years",
            "They have never tried sushi before",
            "Have you finished your homework yet ?"
        ],
        identify: [
            "I have lost my keys.",
            "She hasn't finished the report yet.",
            "Have you ever eaten caviar?",
            "We have just arrived from the airport.",
            "He has worked here for three months.",
            "They have lived in London since 2015.",
            "I have never seen such a beautiful sunset.",
            "Has the postman come yet?",
            "She has been to France twice.",
            "I have known him all my life."
        ]
    },
    'present-perfect-continuous': {
        scramble: [
            "I have been waiting for two hours",
            "She has not been feeling well lately",
            "Have you been crying ?",
            "They have been playing since morning",
            "He has been working hard all week",
            "We have not been living here long",
            "How long have you been studying English ?",
            "It has been raining all day",
            "I have been trying to call you",
            "Has she been sleeping since noon ?"
        ],
        identify: [
            "I have been waiting for the bus for 30 minutes.",
            "She is tired because she has been working hard.",
            "How long have you been learning French?",
            "It has been raining since yesterday.",
            "They haven't been talking to each other lately.",
            "He has been fixing the car all morning.",
            "Your eyes are red, have you been crying?",
            "We have been living here for ten years.",
            "I have been trying to open this jar for ages.",
            "Has he been studying for the exam?"
        ]
    },
    'past-perfect': {
        scramble: [
            "I had already eaten when they arrived",
            "She had not finished the work by then",
            "Had you seen him before the meeting ?",
            "The train had left before we got there",
            "He had lost his phone before the trip",
            "We realised we had forgotten the tickets",
            "Had she spoken to the boss already ?",
            "They had never met before that day",
            "I had cleaned the room before guests came",
            "He had lived in Rome before he moved here"
        ],
        identify: [
            "When I arrived at the station, the train had left.",
            "She hadn't cooked dinner when the guests arrived.",
            "Had you finished your work before the movie started?",
            "I was tired because I had worked all day.",
            "They realised they had lost the map.",
            "He had already eaten by the time I called.",
            "We hadn't met before last night's party.",
            "Had she prepared everything before the event?",
            "The film had started before we bought popcorn.",
            "I remembered everything I had studied."
        ]
    },
    'future-simple': {
        scramble: [
            "I will help you with your homework",
            "She will not go to the party tomorrow",
            "Will they arrive on time ?",
            "I think it will rain soon",
            "He will definitely call you back",
            "We won't tell anyone your secret",
            "Will you open the window please ?",
            "They will buy a new car next year",
            "I will probably stay at home tonight",
            "Will he win the competition ?"
        ],
        identify: [
            "I will call you later.",
            "She won't come to the meeting tomorrow.",
            "Will you help me carry these bags?",
            "I think our team will win the match.",
            "He will be 30 years old next month.",
            "We will definitely visit you next summer.",
            "Will it rain tomorrow?",
            "I promise I won't tell anyone.",
            "They will probably buy a new house.",
            "Maybe I will stay in tonight."
        ]
    },
    'going-to': {
        scramble: [
            "I am going to buy a new laptop",
            "She is not going to take the exam",
            "Are they going to travel this summer ?",
            "He is going to start a new business",
            "Look at the clouds, it is going to rain",
            "We are not going to sell our house",
            "What are you going to do tonight ?",
            "I am going to visit my grandparents",
            "Is he going to invite her ?",
            "They are going to build a new bridge"
        ],
        identify: [
            "I am going to buy a new car next week.",
            "She isn't going to quit her job.",
            "Are you going to watch the game tonight?",
            "Look out! You are going to fall.",
            "He is going to study medicine at university.",
            "We are going to stay in a nice hotel.",
            "What are they going to cook for dinner?",
            "I am not going to let this happen again.",
            "According to the weather forecast, it is going to snow.",
            "Is she going to accept the offer?"
        ]
    },
    'future-continuous': {
        scramble: [
            "I will be sleeping at midnight",
            "She will not be working tomorrow",
            "Will they be flying to London at 5 PM ?",
            "We will be waiting for you at the station",
            "He will be having dinner this time tomorrow",
            "I won\'t be using the car later",
            "Will you be using your computer tonight ?",
            "They will be playing golf all morning",
            "She will be taking her exam at 9 AM",
            "Will he be staying with us ?"
        ],
        identify: [
            "This time tomorrow, I will be flying to Paris.",
            "She won't be working next week; she's on holiday.",
            "Will you be passing by the post office later?",
            "At 8 PM, we will be having dinner.",
            "He will be waiting for you at the entrance.",
            "They will be playing their final match on Sunday.",
            "I will be studying all night for the exam.",
            "Will she be joining us for lunch?",
            "At midnight, everyone will be sleeping.",
            "I won't be attending the meeting tomorrow."
        ]
    },
    'past-perfect-continuous': {
        scramble: [
            "I had been walking for hours when I arrived",
            "She had not been sleeping well before she got sick",
            "Had they been working there long ?",
            "He had been running so he was tired",
            "We had been waiting before the bus finally came",
            "I had not been paying attention to the road",
            "How long had you been studying before the test ?",
            "It had been snowing all night",
            "They had been playing for ages before it rained",
            "Had she been crying before you saw her ?"
        ],
        identify: [
            "I had been driving for 6 hours when I stopped.",
            "She was out of breath because she had been running.",
            "How long had they been waiting before the train arrived?",
            "We had been discussing the issue for hours.",
            "He hadn't been feeling well for a while before the diagnosis.",
            "The ground was wet; it had been raining.",
            "Had you been working there long before you quit?",
            "I had been trying to fix it all morning.",
            "They had been planning the trip for months before they left.",
            "She hadn't been listening to the instructions."
        ]
    },
    'future-perfect': {
        scramble: [
            "I will have finished my work by 5 PM",
            "She won't have graduated by next year",
            "Will they have arrived by dinner time ?",
            "He will have read the book before the deadline",
            "By tomorrow we will have completed the project",
            "I will not have spent all the money",
            "Will she have cooked dinner by the time we arrive ?",
            "They will have built the house by winter",
            "I will have written the report by Monday",
            "Will you have left before I get there ?"
        ],
        identify: [
            "By next year, I will have graduated from university.",
            "She won't have finished the book by tonight.",
            "Will they have built the stadium before the tournament?",
            "I will have saved enough money by Christmas.",
            "He will have painted the whole house by tomorrow.",
            "We will have lived here for 10 years by next week.",
            "By the time you wake up, I will have prepared breakfast.",
            "Will she have learned to drive by the end of the year?",
            "The snow will have melted by spring.",
            "They won't have solved the problem before the meeting."
        ]
    },
    'future-perfect-continuous': {
        scramble: [
            "By next year I will have been working here for 5 years",
            "She won't have been living there for long",
            "Will they have been playing for two hours by 5 PM ?",
            "By midnight we will have been driving for 10 hours",
            "He will have been studying all day",
            "I will not have been sleeping long by then",
            "How long will you have been waiting ?",
            "By next month she will have been teaching for 20 years",
            "They will have been traveling for a week",
            "Will he have been practicing enough ?"
        ],
        identify: [
            "By December, I will have been working here for a year.",
            "She will have been teaching for 30 years by the time she retires.",
            "How long will you have been studying when you finish?",
            "By midnight, we will have been driving for 12 hours.",
            "They will have been talking for hours by the time we arrive.",
            "He won't have been living there for long by then.",
            "Will she have been practicing piano for a long time?",
            "By next summer, I will have been learning English for 5 years.",
            "The machine will have been running continuously for 48 hours.",
            "Will they have been waiting here for too long by 8 PM?"
        ]
    }
};
