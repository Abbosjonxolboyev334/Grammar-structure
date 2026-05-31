const russianGrammarData = [
    {
        id: 'ru-nastoyashee-vremya',
        title: 'Настоящее время',
        category: 'tenses',
        subtitle: 'Hozirgi zamon',
        rules: {
            affirmative: {
                formula: 'Глагол + Окончание настоящего времени (-у/-ю, -ешь, -ет, -ем, -ете, -ут/-ют / -ат/-ят)',
                example: 'Я изучаю русский язык. (Он работает в офисе.)',
                usage: 'Ayni paytda sodir bo\'layotgan yoki doimiy ravishda takrorlanib turadigan harakatlarni ifodalaydi. Rus tilida fe\'llar I va II tuslanishga bo\'linadi.',
                keywords: 'сейчас (hozir), сегодня (bugun), всегда (har doim), обычно (odatda)'
            },
            negative: {
                formula: 'не + Глагол в настоящем времени',
                example: 'Я не курю. (Она не понимает по-русски.)',
                usage: 'Inkor shaklini yasash uchun fe\'ldan oldin "не" inkor yuklamasi qo\'yiladi.',
                keywords: 'никогда не (hech qachon ... -maslik)'
            },
            interrogative: {
                formula: 'Глагол в настоящем времени ... ? (Интонация)',
                example: 'Ты говоришь по-русски? (Вы понимаете?)',
                usage: 'Savol gaplar asosan maxsus so\'roq so\'zlari yordamida yoki so\'roq ohangi (intonatsiya) orqali yasaladi.',
                keywords: 'что (nima), где (nereda), когда (qachon)'
            }
        }
    },
    {
        id: 'ru-proshedshee-vremya',
        title: 'Прошедшее время',
        category: 'tenses',
        subtitle: 'O\'tgan zamon',
        rules: {
            affirmative: {
                formula: 'Основа инфинитива + -л (м.р.) / -ла (ж.р.) / -ло (ср.р.) / -ли (мн.ч.)',
                example: 'Вчера я смотрел фильм. (Она написала письмо.)',
                usage: 'O\'tmishda bo\'lib o\'tgan ish-harakatlar uchun qo\'llaniladi. Fe\'lning o\'tgan zamon shakli shaxsga qarab emas, balki jins va songa qarab o\'zgaradi.',
                keywords: 'вчера (kecha), в прошлом году (o\'tgan yili), раньше (ilgari)'
            },
            negative: {
                formula: 'не + Глагол в прошедшем времени',
                example: 'Я не читал эту книгу. (Они не пришли.)',
                usage: 'O\'tgan zamondagi inkor gaplarda "не" yuklamasi tegishli o\'tgan zamon fe\'li oldidan qo\'yiladi.',
                keywords: 'никогда не, ещё не (hali ... -madi)'
            },
            interrogative: {
                formula: 'Глагол в прошедшем времени ... ? (Интонация)',
                example: 'Ты сделал домашнее задание? (Вы ходили в кино?)',
                usage: 'O\'tgan zamon haqida savol berishda ohang o\'tgan zamon fe\'liga qaratiladi.',
                keywords: 'что ты делал?, куда вы ходили?'
            }
        }
    },
    {
        id: 'ru-budushee-vremya',
        title: 'Будущее время',
        category: 'tenses',
        subtitle: 'Kelasi zamon',
        rules: {
            affirmative: {
                formula: 'СВ: Спряжение глагола / НСВ: буду/будешь... + Инфинитив',
                example: 'Я напишу письмо (СВ). Я буду читать книгу (НСВ).',
                usage: 'Kelajakda sodir bo\'ladigan harakatlarni ifodalaydi. Tugallangan (СВ) fe\'llar kelasi oddiy zamonni, tugallanmagan (НСВ) fe\'llar esa murakkab kelasi zamonni hosil qiladi.',
                keywords: 'завтра (ertaga), скоро (tezda), в следующем месяце'
            },
            negative: {
                formula: 'не + Глагол в будущем времени',
                example: 'Я не буду делать это. (Он не придет.)',
                usage: 'Kelasi zamondagi harakatni inkor qilish uchun "не" yuklamasi qo\'yiladi.',
                keywords: 'больше не (boshqa ... -maslik)'
            },
            interrogative: {
                formula: 'Глагол в будущем времени ... ? (Интонация)',
                example: 'Ты будешь чай? (Когда ты придешь?)',
                usage: 'Kelajakdagi niyat yoki harakat haqida so\'roq gap ohang yoki so\'roq so\'zlari yordamida shakllantiriladi.',
                keywords: 'что ты будешь делать?, когда напишешь?'
            }
        }
    },
    {
        id: 'ru-imenitelny-padezh',
        title: 'Именительный падеж',
        category: 'others',
        subtitle: 'Bosh kelishik (Nominative Case)',
        rules: {
            affirmative: {
                formula: 'Кто? (Kim?) / Что? (Nima?) - Первоначальная форма',
                example: 'Книга лежит на столе. (Студент изучает правила.)',
                usage: 'Gapning egasi yoki predikat vazifasida keladigan so\'zlarning boshlang\'ich lug\'aviy shakli.',
                keywords: 'кто (kim), что (nima)'
            },
            negative: {
                formula: 'У нас нет + Родительный падеж (Именительный падеж в отрицании не употребляется)',
                example: 'Этой книги здесь нет. (Али нет в классе.)',
                usage: 'Rus tilida inkor gaplarda bor bo\'lmagan narsa bosh kelishikda emas, balki qaratqich kelishigida keladi.',
                keywords: 'нет (yo\'q)'
            },
            interrogative: {
                formula: 'Кто это? / Что это?',
                example: 'Кто это написал? (Что это такое?)',
                usage: 'Predmet yoki shaxsning kim/nimaligini aniqlash uchun beriladigan asosiy savollar.',
                keywords: 'кто?, что?'
            }
        }
    },
    {
        id: 'ru-roditelny-padezh',
        title: 'Родительный падеж',
        category: 'others',
        subtitle: 'Qaratqich kelishigi (Genitive Case)',
        rules: {
            affirmative: {
                formula: 'Кого? (Kimning/Kimni?) / Чего? (Nimaning/Nimani?) - Окончания: -а/-я, -ы/-и',
                example: 'Книга брата. (У меня есть машина. Стакан воды.)',
                usage: 'Tegishlilik, miqdor-o\'lchov, biror narsaning borligini (у меня есть...) ifodalash uchun yoki ba\'zi predloglardan keyin (без, для, от, из) qo\'llaniladi.',
                keywords: 'у меня есть, без (sanksiz/siz), для (uchun), после (keyin)'
            },
            negative: {
                formula: 'нет / не было / не будет + Родительный падеж',
                example: 'У меня нет машины. (Вчера не было дождя.)',
                usage: 'Biror narsaning mutloq yo\'qligini ko\'rsatish uchun majburiy ravishda qaratqich kelishigi ishlatiladi.',
                keywords: 'нет, не было, не будет'
            },
            interrogative: {
                formula: 'У кого? / Чего? / Кого нет?',
                example: 'У кого есть ручка? (Кого сегодня нет в школе?)',
                usage: 'Egalikni yoki biror kishining yo\'qligini so\'rash uchun ishlatiladi.',
                keywords: 'у кого?, чего?'
            }
        }
    },
    {
        id: 'ru-datelny-padezh',
        title: 'Дательный падеж',
        category: 'others',
        subtitle: 'Jo\'nalish kelishigi (Dative Case)',
        rules: {
            affirmative: {
                formula: 'Кому? (Kimga?) / Чему? (Nimaga?) - Окончания: -у/-ю, -е/-и',
                example: 'Я звоню другу. (Подарить маме цветы. Идти по улице.)',
                usage: 'Harakat yo\'naltirilgan vositali to\'ldiruvchini ko\'rsatish, yoshni aytish (мне 20 лет) yoki "к", "по" predloglari bilan birga ishlatiladi.',
                keywords: 'к (sari/ga), по (bo\'ylab), звонить (tel qilmoq), помогать (yordam bermoq)'
            },
            negative: {
                formula: 'не + Дательный падеж в контексте действия',
                example: 'Я не даю книгу брату.',
                usage: 'Inkor gaplarda jo\'nalish kelishigi o\'z shaklini saqlaydi, faqat fe\'l oldiga "не" qo\'shiladi.',
                keywords: 'не звонить кому-то'
            },
            interrogative: {
                formula: 'Кому? / Чему? / Сколько лет?',
                example: 'Кому ты звонишь? (Сколько лет твоей сестре?)',
                usage: 'Harakat kimga qaratilganligini yoki kimning yoshini aniqlash uchun savol beriladi.',
                keywords: 'кому?, чему?, сколько лет?'
            }
        }
    },
    {
        id: 'ru-vinitelny-padezh',
        title: 'Винительный падеж',
        category: 'others',
        subtitle: 'Tushum kelishigi (Accusative Case)',
        rules: {
            affirmative: {
                formula: 'Кого? (Jonli) / Что? (Jonsiz) - Окончания: -у/-ю (ж.р.), жонлиларда = Родительный',
                example: 'Я читаю книгу (jonsiz). Я вижу друга (jonli, м.р.).',
                usage: 'Harakat bevosita yo\'naltirilgan to\'g\'ri to\'ldiruvchini ko\'rsatish uchun ishlatiladi. Jonsiz narsalar bosh kelishik bilan bir xil bo\'ladi, jonli erkak jinsi esa qaratqich kelishigi bilan mos keladi.',
                keywords: 'читать (o\'qimoq), любить (sevmoq), видеть (ko\'rmoq), через (orqali)'
            },
            negative: {
                formula: 'не + глагол + Винительный/Родительный падеж',
                example: 'Я не вижу книгу (или книги).',
                usage: 'Inkor gaplarda ba\'zan tushum kelishigi o\'rniga qaratqich kelishigi ham keng qo\'llaniladi (ayniqsa mavhum otlarda).',
                keywords: 'не знать, не любить'
            },
            interrogative: {
                formula: 'Кого? / Что?',
                example: 'Кого ты любишь? (Что ты делаешь?)',
                usage: 'Harakat obyekti haqida so\'rash uchun ishlatiladi.',
                keywords: 'кого?, что?, куда (qayerga)'
            }
        }
    },
    {
        id: 'ru-tvoritelny-padezh',
        title: 'Творительный падеж',
        category: 'others',
        subtitle: 'Birgalik / Qurol kelishigi (Instrumental Case)',
        rules: {
            affirmative: {
                formula: 'Кем? (Kim bilan?) / Чем? (Nima bilan?) - Окончания: -ом/-ем, -ой/-ей',
                example: 'Я пишу ручкой (qurol). Я гуляю с другом (birgalik).',
                usage: 'Harakat qurolini ifodalash, birgalikni bildirish ("с" predlogi bilan), kasb-hunar yoki qiziqishlarni anglatish ("быть", "стать", "интересоваться" fe\'llari bilan) uchun qo\'llaniladi.',
                keywords: 'с (bilan), перед (oldida), под (tagida), интересоваться (qiziqmoq)'
            },
            negative: {
                formula: 'не + Творительный падеж в контексте',
                example: 'Он не интересуется спортом. (Я не пишу карандашом.)',
                usage: 'Inkor qilishda kelishik o\'zgarmaydi, harakat fe\'li inkor qilinadi.',
                keywords: 'не быть кем-то, не заниматься чем-то'
            },
            interrogative: {
                formula: 'Кем? / Чем? / С кем?',
                example: 'С кем ты гуляешь? (Чем ты интересуешься?)',
                usage: 'Harakat kim bilan yoki nima yordamida bajarilganini aniqlash uchun ishlatiladi.',
                keywords: 'кем?, чем?, с кем?'
            }
        }
    },
    {
        id: 'ru-predlozhny-padezh',
        title: 'Предложный падеж',
        category: 'others',
        subtitle: 'O\'rin-payt kelishigi (Prepositional Case)',
        rules: {
            affirmative: {
                formula: 'О ком? (Kim haqida?) / О чём? (Nima haqida?) / Где? (Qayerda?) - Окончание: -е / -и',
                example: 'Я думаю о маме. (Книга лежит на столе. Мы в школе.)',
                usage: 'Faqat predloglar bilan ("о", "в", "на", "при") ishlatiladi. O\'rin-joy (где?) yoki nutq/fikr mavzusini (о ком/о чём?) bildiradi.',
                keywords: 'о (haqida), в (ichida), на (ustida), думать (o\'ylamoq), жить (yashamoq)'
            },
            negative: {
                formula: 'не думать о ... / не находиться в ...',
                example: 'Я не думаю о работе. (Его нет в офисе.)',
                usage: 'O\'rin-joy yoki fikrni inkor qilishda ishlatiladi, kelishik o\'zgarishsiz qoladi.',
                keywords: 'не в ..., не на ...'
            },
            interrogative: {
                formula: 'О ком? / О чём? / Где?',
                example: 'О чём ты думаешь? (Где ты живёшь?)',
                usage: 'Joyni yoki suhbat/o\'ylash mavzusini so\'rash uchun qo\'llaniladi.',
                keywords: 'где?, о ком?, о чём?'
            }
        }
    },
    {
        id: 'ru-glagoly-dvizheniya',
        title: 'Глаголы движения',
        category: 'others',
        subtitle: 'Harakat fe\'llari (Идти - Ходить / Ехать - Ездить)',
        rules: {
            affirmative: {
                formula: 'Идти/Ехать (bir tomonga) vs Ходить/Ездить (har xil tomonga / muntazam)',
                example: 'Я иду в школу (hozir ayni ketyapman). Я каждый день хожу в школу (odatda).',
                usage: 'Rus tilida harakat fe\'llari piyoda (идти/ходить) va ulovda (ехать/ездить), shuningdek bir tomonlama (однонаправленные) va ko\'p tomonlama (разнонаправленные) guruhlarga bo\'linadi.',
                keywords: 'пешком (piyoda), на машине (mashinada), каждый день, сейчас'
            },
            negative: {
                formula: 'не + Глагол движения',
                example: 'Сегодня я не иду в театр. (Он не ходит пешком.)',
                usage: 'Harakatni inkor qilishda fe\'ldan avval "не" qo\'yiladi.',
                keywords: 'никогда не ходить'
            },
            interrogative: {
                formula: 'Куда? / Как? + Глагол движения',
                example: 'Куда ты идёшь? (На чём ты едешь?)',
                usage: 'Harakat yo\'nalishi yoki usuli haqida so\'rashda qo\'llaniladi.',
                keywords: 'куда (qayerga), откуда (qayerdan), как (qanday)'
            }
        }
    },
    {
        id: 'ru-rod-sushestvitelnyh',
        title: 'Род существительных',
        category: 'others',
        subtitle: 'Otlarning jinsi (Gender of nouns)',
        rules: {
            affirmative: {
                formula: 'Мужской (undosh, -й, -ь) / Женский (-а/-я, -ь) / Средний (-о/-е, -мя)',
                example: 'Дом (м.р.), Книга (ж.р.), Окно (ср.р.).',
                usage: 'Rus tilidagi barcha otlar uchta jinsga (мужской, женский, средний) bo\'linadi. Otlarning jinsi gapdagi sifat, olmosh va o\'tgan zamon fe\'llarining moslashuvini belgilaydi.',
                keywords: 'он (u - м.р.), она (u - ж.р.), оно (u - ср.р.)'
            },
            negative: {
                formula: 'Jinsga qarab sifatlar mos ravishda inkor qilinadi',
                example: 'Это не новый дом. Это не старая книга. Это не большое окно.',
                usage: 'Jins o\'zgarmaydi, inkor ohangi va "не" yuklamasi gapdagi aniqlovchilarga ta\'sir qiladi.',
                keywords: 'не мой, не твоя, не его'
            },
            interrogative: {
                formula: 'Чей? (м.р.) / Чья? (ж.р.) / Чьё? (ср.р.)',
                example: 'Чей это словарь? (Чья это ручка? Чьё это письмо?)',
                usage: 'Predmetning tegishliligini so\'rashda uning jinsiga qarab mos so\'roq olmoshi tanlanadi.',
                keywords: 'чей?, чья?, чьё?'
            }
        }
    },
    {
        id: 'ru-mnozhestvennoe-chislo',
        title: 'Множественное число',
        category: 'others',
        subtitle: 'Ko\'plik soni (Plural of nouns)',
        rules: {
            affirmative: {
                formula: 'Окончания: -ы / -и (м.р., ж.р.) / -а / -я (ср.р.)',
                example: 'Стол -> Столы, Книга -> Книги, Окно -> Окна.',
                usage: 'Narsa va shaxslarning ko\'pligini yasashda ishlatiladi. Rus tilida ko\'plik shaklini yasashda 7 ta undosh qoidasiga (г, к, х, ж, ч, ш, щ lardan keyin har doim "и" yoziladi) rioya qilinadi.',
                keywords: 'книги, дома, друзья, студенты'
            },
            negative: {
                formula: 'не + Существительные во множественном числе',
                example: 'Это не мои карандаши. (На полках нет книг.)',
                usage: 'Ko\'plikdagi otlarning inkor shakli inkor gap tuzilmalarida qo\'llaniladi.',
                keywords: 'не они, нет книг'
            },
            interrogative: {
                formula: 'Чьи это ... ? / Какие это ... ?',
                example: 'Чьи это учебники? (Какие это книги?)',
                usage: 'Ko\'plikdagi otlarning egaligini yoki sifatini aniqlash uchun so\'rashda ishlatiladi.',
                keywords: 'чьи?, какие?, сколько?'
            }
        }
    },
    {
        id: 'ru-vozvratnye-glagoly',
        title: 'Возвратные глаголы',
        category: 'others',
        subtitle: 'O\'zlik fe\'llari (-ся / -сь)',
        rules: {
            affirmative: {
                formula: 'Глагол + -ся (undoshdan keyin) / -сь (unlidan keyin)',
                example: 'Я учусь в университете. (Она одевается.)',
                usage: 'Harakat subyektning o\'ziga qaratilganligini yoki o\'zaro birgalikdagi harakatni (встречаться), ba\'zan esa shaxssiz holatni (мне нравится) ifodalaydi.',
                keywords: 'учиться (o\'qimoq), одеваться (kiyinmoq), интересоваться'
            },
            negative: {
                formula: 'не + Возвратный глагол',
                example: 'Я не причёсываюсь каждый час. (Он не моется холодной водой.)',
                usage: 'Inkor "не" yuklamasini fe\'ldan oldin qo\'yish orqali yasaladi. "-ся/-сь" qo\'shimchalari fe\'l oxirida qoladi.',
                keywords: 'не учиться, не встречаться'
            },
            interrogative: {
                formula: 'Возвратный глагол ... ? (Интонация)',
                example: 'Ты где учишься? (Вы когда встречаетесь?)',
                usage: 'Savol intonatsiya yoki maxsus so\'roq so\'zlari yordamida yasaladi.',
                keywords: 'как называется?, где находится?'
            }
        }
    },
    {
        id: 'ru-stepeni-sravneniya',
        title: 'Степени сравнения',
        category: 'others',
        subtitle: 'Sifat darajalari (Comparatives & Superlatives)',
        rules: {
            affirmative: {
                formula: 'Сравнительная: более + Свойство / суффиксы -ее, -е. Превосходная: самый + Свойство',
                example: 'Этот дом более высокий. (Москва красивее Ташкента. Он самый лучший студент.)',
                usage: 'Narsalarning belgilarini o\'zaro solishtirish (qiyosiy daraja) yoki eng yuqori ekanligini ko\'rsatish (orttirma daraja) uchun ishlatiladi.',
                keywords: 'более (ko\'proq), самый (eng), красивее (chiroyliroq), лучше (yaxshiroq)'
            },
            negative: {
                formula: 'не такой ... как / менее + Свойство',
                example: 'Этот фильм не такой интересный, как тот. (Эта комната менее просторная.)',
                usage: 'Taqqoslashdagi inkor "не такой ... как" (u qadar ... emas) yoki "менее" (kamroq) so\'zlari yordamida hosil qilinadi.',
                keywords: 'менее (kamroq), не такой как'
            },
            interrogative: {
                formula: 'Кто более ... ? / Какой самый ... ?',
                example: 'Какой город самый красивый? (Кто из вас старше?)',
                usage: 'Belgi yoki xususiyat darajasini aniqlash maqsadida savollar berishda ishlatiladi.',
                keywords: 'какой самый...?, кто сильнее?'
            }
        }
    },
    {
        id: 'ru-prichastie',
        title: 'Причастие',
        category: 'others',
        subtitle: 'Sifatdosh (Participle)',
        rules: {
            affirmative: {
                formula: 'Глагол + Суффиксы: -ущ/-ющ, -ащ/-ящ (наст.вр.) / -вш, -ш (прош.вр.) + Окончание прилагательного',
                example: 'Читающий мальчик (o\'qiyotgan bola). Написанное письмо (yozilgan xat).',
                usage: 'Fe\'l va sifat xususiyatlariga ega bo\'lgan, predmetning harakat orqali belgisini bildiradigan shakl. Faol (действительные) va majhul (страдательные) turlarga bo\'linadi.',
                keywords: 'делающий (qilayotgan), сделанный (qilingan), открытая дверь'
            },
            negative: {
                formula: 'не + Причастие',
                example: 'Непрочитанная книга лежала на столе. (Ученик, не сделавший домашнее задание.)',
                usage: 'Sifatdosh oldidan "не" yuklamasi qo\'shiladi. Agar qaram so\'zlari bo\'lmasa, qo\'shib yoziladi (непрочитанная книга).',
                keywords: 'не сделанный, закрытый'
            },
            interrogative: {
                formula: 'Sifatdosh aniqlayotgan ot so\'roq qilinadi',
                example: 'Как зовут мальчика, читающего книгу? (Где лежит отправленное письмо?)',
                usage: 'Sifatdosh gapda aniqlovchi bo\'lib kelgani uchun savol ohangi gapning oxiriga tushadi.',
                keywords: 'какой именно?, кем сделанный?'
            }
        }
    },
    {
        id: 'ru-deeprichastie',
        title: 'Деепричастие',
        category: 'others',
        subtitle: 'Ravishdosh (Gerund / Verbal Adverb)',
        rules: {
            affirmative: {
                formula: 'НСВ: Основа наст.вр. + -я / СВ: Основа прош.вр. + -в / -вши',
                example: 'Читая книгу, я узнал много нового. (Сделав домашнее задание, он пошел гулять.)',
                usage: 'Asosiy harakatga qo\'shimcha bo\'lgan ikkinchi darajali harakatni ifodalash uchun ishlatiladi. Gapda har doim ravish vazifasini bajaradi.',
                keywords: 'читая (o\'qib/o\'qiyotganda), сделав (qilib/qilgach), думая'
            },
            negative: {
                formula: 'не + Деепричастие (раздельно)',
                example: 'Не зная правил, нельзя правильно писать. (Он ушел, не попрощавшись.)',
                usage: 'Ravishdoshlar har doim "не" yuklamasi bilan alohida yoziladi (istisnolar mavjud: недоумевая).',
                keywords: 'не зная (bilmasdan), не думая'
            },
            interrogative: {
                formula: 'Деепричастие bilan kelgan asosiy fe\'l so\'roq qilinadi',
                example: 'Что ты узнал, читая эту книгу? (Куда он пошел, сделав работу?)',
                usage: 'Ravishdoshli birikma gapning holi bo\'lgani uchun savol bosh gapdagi kesimga beriladi.',
                keywords: 'как?, при каких обстоятельствах?'
            }
        }
    },
    {
        id: 'ru-povelitelnoe-naklonenie',
        title: 'Повелительное наклонение',
        category: 'others',
        subtitle: 'Buyruq mayli (Imperative)',
        rules: {
            affirmative: {
                formula: 'Ты: Основа + -и / -ь / -й. Вы: + -те. 3-е лицо: пусть + Глагол',
                example: 'Читай книгу! (Пишите аккуратно! Пусть он придет.)',
                usage: 'Buyruq, iltimos, maslahat yoki chaqiriqni ifodalaydi. Uchinchi shaxs uchun "пусть" yoki "пускай" yordamchi so\'zlari qo\'shiladi.',
                keywords: 'быстро (tezda), пожалуйста (iltimos), давай (qani/davay)'
            },
            negative: {
                formula: 'не + Глагол в повелительном наклонении (обычно НСВ)',
                example: 'Не делай этого! (Не опаздывайте на уроки!)',
                usage: 'Taqiqlash holatlarida fe\'l oldidan "не" yuklamasi qo\'yiladi. Taqiqlarda odatda tugallanmagan ko\'rinishdagi (НСВ) fe\'llar ishlatiladi.',
                keywords: 'никогда не ..., не трогай'
            },
            interrogative: {
                formula: 'Savol sifatida deyarli ishlatilmaydi, faqat ruxsat so\'rash ohangida',
                example: 'Мне открыть окно? (Можно войти?)',
                usage: 'Buyruq maylining o\'zida so\'roq shakli bo\'lmaydi, o\'rniga shart yoki imkoniyat so\'roqlari ishlatiladi.',
                keywords: 'можно?, надо?'
            }
        }
    },
    {
        id: 'ru-neopredelennye-mestoimeniya',
        title: 'Неопределенные местоимения',
        category: 'others',
        subtitle: 'Gumon olmoshlari (-то, -нибудь, кое-)',
        rules: {
            affirmative: {
                formula: 'Местоимение + суффиксы -то, -нибудь / приставка кое-',
                example: 'Кто-то звонил тебе. (Дай мне что-нибудь почитать. Кое-кто пришел.)',
                usage: 'Noma\'lum shaxs yoki narsalarni ifodalaydi. "-то" gapiruvchiga ham noma\'lum bo\'lganda, "-нибудь" esa har qanday variant to\'g\'ri kelganda ishlatiladi.',
                keywords: 'кто-то (kimdir), что-нибудь (nadir/narsa), кое-что (alla narsa)'
            },
            negative: {
                formula: 'не употребляются с суффиксами в отрицании, заменяются на отрицательные',
                example: 'Я ничего не знаю. (Там никого нет.)',
                usage: 'Inkor gaplarda gumon olmoshlari emas, balki bo\'lishsizlik olmoshlari (никто, ничто) ishlatilishi shart.',
                keywords: 'никто не, ничего'
            },
            interrogative: {
                formula: 'Местоимение-нибудь + Глагол ... ?',
                example: 'Кто-нибудь пришел? (Ты хочешь что-нибудь сказать?)',
                usage: 'So\'roq va shart gaplarda har doim "-нибудь" qo\'shimchali gumon olmoshlari ishlatiladi.',
                keywords: 'кто-нибудь?, что-нибудь?'
            }
        }
    },
    {
        id: 'ru-otrisatelnye-mestoimeniya',
        title: 'Отрицательные местоимения',
        category: 'others',
        subtitle: 'Bo\'lishsizlik olmoshlari (Никто, Ничто)',
        rules: {
            affirmative: {
                formula: 'ни- / не- + Местоимение (никто, ничто, никакой, ничей)',
                example: 'Никто не знал ответа. (Я ничего не купил.)',
                usage: 'Harakat yoki predmetning butunlay yo\'qligini yoki inkor etilishini bildiradi. Rus tilida ikki karra inkor qoidasi bor: olmosh ham, fe\'l ham inkor bo\'ladi (никто не пришел).',
                keywords: 'никто (hech kim), ничто/ничего (hech narsa), никакой (hech qanday)'
            },
            negative: {
                formula: 'Отрицательное местоимение + не + Глагол',
                example: 'Мы никуда не ходили. (Он ни с кем не говорил.)',
                usage: 'Olmosh bilan predlog kelsa, predlog "ни" va olmosh o\'rtasiga tushadi va uchta alohida so\'z bo\'lib yoziladi (ни с кем, ни у кого).',
                keywords: 'ни о чём не, ни у кого'
            },
            interrogative: {
                formula: 'Savol gaplarda odatda qo\'llanilmaydi, ratorik so\'roqlardan tashqari',
                example: 'Разве ты ничего не видел?',
                usage: 'Ritorik va taajjublanish so\'roqlarida inkor gap tarkibida kelishi mumkin.',
                keywords: 'разве никто не...?'
            }
        }
    },
    {
        id: 'ru-kolichestvennye-chislitelnye',
        title: 'Количественные числительные',
        category: 'others',
        subtitle: 'Sanoq sonlar va ularning kelishiklari',
        rules: {
            affirmative: {
                formula: 'Числительное (один, два, пять...) + Существительное в нужном падеже',
                example: 'Один студент (И.п.). Два студента (Р.п. ед.ч.). Пять студентов (Р.п. мн.ч.).',
                usage: 'Predmetlar sonini bildiradi. 1 sonidan keyin ot Bosh kelishik birlikda, 2, 3, 4 sonlaridan keyin Qaratqich kelishik birlikda, 5 va undan ortiq sonlardan keyin Qaratqich kelishik ko\'plikda keladi.',
                keywords: 'один, два, три, четыре, пять, сколько (qancha)'
            },
            negative: {
                formula: 'нет + Числительное в Родительном падеже',
                example: 'У меня нет даже двух рублей. (Не хватает пяти студентов.)',
                usage: 'Inkor gaplarda va miqdor yetishmaganda sonlar ham tegishli kelishiklarda (asosan qaratqich) turlanadi.',
                keywords: 'нет двух, без пяти'
            },
            interrogative: {
                formula: 'Сколько ... ?',
                example: 'Сколько стоит этот учебник? (Сколько у тебя братьев?)',
                usage: 'Predmetlar sonini aniqlash uchun "сколько" (qancha) so\'roq so\'zi qo\'llaniladi.',
                keywords: 'сколько?, со сколькими?'
            }
        }
    },
    {
        id: 'ru-poryadkovye-chislitelnye',
        title: 'Порядковые числительные',
        category: 'others',
        subtitle: 'Tartib sonlar (First, Second...)',
        rules: {
            affirmative: {
                formula: 'Числительное + Окончание прилагательного (-ый/-ой, -ая, -ое, -ые)',
                example: 'Первый урок (м.р.). Вторая книга (ж.р.). Третье окно (ср.р.).',
                usage: 'Predmetlarning sanoq tartibini bildiradi va gapda xuddi sifatlar kabi jins, son va kelishiklarda to\'liq turlanadi.',
                keywords: 'первый (birinchi), второй (ikkinchi), третий, десятый'
            },
            negative: {
                formula: 'не + Порядковое числительное',
                example: 'Это не первый мой визит. (Мы живем не на десятом этаже.)',
                usage: 'Tartibni inkor qilish uchun son oldidan "не" yuklamasi qo\'yiladi.',
                keywords: 'не первый, не второй'
            },
            interrogative: {
                formula: 'Какой по счету? / Который?',
                example: 'Какой сегодня день? (На каком этаже ты живешь?)',
                usage: 'Tartib tartibini yoki qaysi ekanligini aniqlash uchun sifat so\'roq so\'zlari qo\'llaniladi.',
                keywords: 'какой?, который?, на каком?'
            }
        }
    },
    {
        id: 'ru-soyuzy',
        title: 'Союзы',
        category: 'others',
        subtitle: 'Bog\'lovchilar (Потому что, но, если)',
        rules: {
            affirmative: {
                formula: 'Предложение 1 + союз + Предложение 2',
                example: 'Я учусь, потому что хочу получить профессию. (Я устал, но продолжил работать.)',
                usage: 'Sodda gaplarni qo\'shma gapga bog\'lash uchun xizmat qiladi. Sabab (потому что), zidlov (но, а), shart (если) va ketma-ketlik bog\'lovchilari mavjud.',
                keywords: 'потому что (chunki), но (lekin), если (agar), и (va), или (yoki)'
            },
            negative: {
                formula: 'ни ... ни ... (двойной союз)',
                example: 'Он не знает ни русского, ни английского языка.',
                usage: 'Ikkala a\'zoni ham inkor qilish uchun "ни ... ни ..." (na ... va na ...) takroriy bog\'lovchisi inkor fe\'li bilan birga ishlatiladi.',
                keywords: 'ни ... ни ...'
            },
            interrogative: {
                formula: 'или (so\'roq gaplarda muqobillik uchun)',
                example: 'Ты пойдешь в кино или останешься дома?',
                usage: 'Ikki xildan birini tanlash so\'ralganda gaplar "или" bog\'lovchisi orqali bog\'lanadi.',
                keywords: 'или ... или?, ли ... или?'
            }
        }
    },
    {
        id: 'ru-kratkie-prilagatelnye',
        title: 'Краткие прилагательные',
        category: 'others',
        subtitle: 'Sifatning qisqa shakllari',
        rules: {
            affirmative: {
                formula: 'Основа прилагательного + Нулевое окончание (м.р.) / -а (ж.р.) / -о (ср.р.) / -ы (мн.ч.)',
                example: 'Этот дом красив. (Эта книга интересна. Окно открыто.)',
                usage: 'Sifatning faqat gapda kesim vazifasida keladigan va vaqtinchalik xususiyatni ifodalaydigan shakli. Kelishiklarda turlanmaydi.',
                keywords: 'рад (xursand), занят (band), должен (majbur), готов (tayyor)'
            },
            negative: {
                formula: 'не + Краткое прилагательное',
                example: 'Я не занят сегодня. (Он не согласен с нами. Дверь не закрыта.)',
                usage: 'Qisqa sifatlarni inkor qilish uchun ulardan oldin "не" alohida yoziladi.',
                keywords: 'не рад, не должен, не готов'
            },
            interrogative: {
                formula: 'Краткое прилагательное ... ? (Интонация)',
                example: 'Ты готов к экзамену? (Вы согласны со мной?)',
                usage: 'Suhbatdoshning hozirgi holati yoki roziligini so\'rash uchun keng qo\'llaniladi.',
                keywords: 'готов?, согласен?, должен?'
            }
        }
    },
    {
        id: 'ru-bezlichnye-predlozheniya',
        title: 'Безличные предложения',
        category: 'others',
        subtitle: 'Shaxssiz gaplar (Мне холодно)',
        rules: {
            affirmative: {
                formula: 'Дательный падеж + Слова состояния / Безличный глагол (-ет/-о)',
                example: 'Мне холодно. (Ей надо идти. На улице темнеет.)',
                usage: 'Gapda harakat bajaruvchi faol shaxs (ega) qatnashmaydigan, faqat subyektning holati yoki tabiat hodisalari ifodalanadigan gaplar. Subyekt har doim Jo\'nalish kelishigida keladi.',
                keywords: 'холодно (sovuq), тепло (issiq), скучно (zerikarli), надо (kerak)'
            },
            negative: {
                formula: 'не + Безличное слово / нет + Родительный',
                example: 'Мне не скучно здесь. (Нам не надо спешить. Времени нет.)',
                usage: 'Holatni inkor qilish uchun shaxssiz so\'z oldidan "не" yuklamasi qo\'yiladi.',
                keywords: 'не нужно, не трудно'
            },
            interrogative: {
                formula: 'Дательный падеж + Безличное слово ... ?',
                example: 'Тебе не холодно? (Надо ли нам идти?)',
                usage: 'Suhbatdoshning jismoniy yoki ruhiy holatini so\'rashda qo\'llaniladi.',
                keywords: 'тебе скучно?, можно?'
            }
        }
    },
    {
        id: 'ru-slozhnopodchinennye-predlozheniya',
        title: 'Сложноподчиненные предложения',
        category: 'others',
        subtitle: 'Ergashgan gaplar (Который, чтобы)',
        rules: {
            affirmative: {
                formula: 'Главное предложение + который / чтобы / что + Придаточное',
                example: 'Вот книга, которую я вчера купил. (Я хочу, чтобы ты пришел.)',
                usage: 'Bosh gapga ergash gapni bog\'lovchi so\'zlar orqali bog\'laydi. "Который" aniqlovchi ergash gapni, "чтобы" esa maqsad yoki istak gaplarini hosil qiladi.',
                keywords: 'который (qaysiki/o\'sha), чтобы (uchun / -ishini), что (deb / nimaligini)'
            },
            negative: {
                formula: 'Ergash gap tarkibidagi fe\'l yoki so\'z inkor qilinadi',
                example: 'Я знаю, что ты не придешь. (Вот студент, который не сделал домашнее задание.)',
                usage: 'Inkor qilish qaysi gapda kerak bo\'lsa, o\'sha gap tarkibidagi so\'z oldiga "не" qo\'yiladi.',
                keywords: 'который не ..., чтобы не ...'
            },
            interrogative: {
                formula: 'Savol asosan bosh gap kesimiga qaratiladi',
                example: 'Где книга, которую ты читал? (Зачем ты хочешь, чтобы я пришел?)',
                usage: 'Butun qo\'shma gap so\'roq so\'zi orqali so\'roq qilinishi mumkin.',
                keywords: 'какой?, для чего?'
            }
        }
    },
    {
        id: 'ru-slova-kategorii-sostoyaniya',
        title: 'Слова категории состояния',
        category: 'others',
        subtitle: 'Holat so\'zlari (Хорошо, жаль)',
        rules: {
            affirmative: {
                formula: 'Слово состояния (обычно на -о) + Инфинитив',
                example: 'Здесь очень хорошо отдыхать. (Мне жаль его. Пора спать.)',
                usage: 'Inson, hayvon, tabiat yoki atrof-muhitning jismoniy yoxud ruhiy holatini, bahosini ifodalaydigan va gapda kesim bo\'lib keladigan maxsus turkum.',
                keywords: 'хорошо (yaxshi), жаль (afsus), пора (vaqti bo\'ldi), можно (mumkin)'
            },
            negative: {
                formula: 'не + Слово состояния',
                example: 'Мне совсем не жаль потраченного времени. (Еще не пора уходить.)',
                usage: 'Holatni inkor qilishda "не" yuklamasi holat so\'zi oldidan yoziladi.',
                keywords: 'не хорошо, не пора, нельзя'
            },
            interrogative: {
                formula: 'Слово состояния + ли ... ?',
                example: 'Хорошо ли тебе здесь? (Не пора ли нам домой?)',
                usage: 'Holat yoki vaqt haqida so\'rash uchun so\'roq ohangi yoki "ли" yuklamasi ishlatiladi.',
                keywords: 'пора?, можно?, хорошо?'
            }
        }
    },
    {
        id: 'ru-vidy-glagolov',
        title: 'Виды глаголов',
        category: 'others',
        subtitle: 'Fe\'l ko\'rinishlari (СВ и НСВ)',
        rules: {
            affirmative: {
                formula: 'НСВ (процесс, повторяемость) vs СВ (результат, однократность)',
                example: 'Я писал письмо два часа (НСВ). Я написал письмо за час (СВ).',
                usage: 'Rus tilida har bir fe\'l juftlikka ega: Несовершенный вид (НСВ - tugallanmagan: jarayon, takrorlanish) va Совершенный вид (СВ - tugallangan: natija, bir marta sodir bo\'lish).',
                keywords: 'долго (uzoq), часто (tez-tez) - НСВ; вдруг (to\'satdan), сразу (birdaniga) - СВ'
            },
            negative: {
                formula: 'не + НСВ (процесс/нежелание) / не + СВ (боязнь не сделать)',
                example: 'Я не писал письмо (НСВ - yozganim yo\'q). Я не написал письмо (СВ - ulgurmadim/natija yo\'q).',
                usage: 'Inkor gaplarda "не" dan keyin НСВ kelsa - harakat umuman bajarilmaganini, СВ kelsa - harakatni bajarishga harakat qilingan ammo natijaga erishilmaganini bildiradi.',
                keywords: 'не делать (qilmaslik), не сделать (qila olmaslik)'
            },
            interrogative: {
                formula: 'Глагол НСВ / СВ + ... ?',
                example: 'Ты писал эту работу? (Jaroyon) / Ты написал эту работу? (Natija)',
                usage: 'Suhbatdoshdan harakatning o\'zi (jarayoni) yoki uning yakuniy natijasi haqida so\'rashga qarab tegishli ko\'rinish tanlanadi.',
                keywords: 'что ты делал?, что ты сделал?'
            }
        }
    }
];

const russianExerciseDB = {
    'ru-nastoyashee-vremya': {
        scramble: [
            "Я каждый день изучаю русский язык",
            "Мой брат сейчас работает в офисе",
            "Мы часто гуляем в красивом парке",
            "Ты хорошо понимаешь это сложное правило ?",
            "Они сейчас пишут длинное письмо другу",
            "Моя мама сегодня готовит вкусный обед",
            "Вы хорошо говорите по-русски или нет ?",
            "Где работает твой отец сейчас ?",
            "Он обычно читает интересные книги вечером",
            "Сейчас на улице идет сильный дождь"
        ],
        identify: [
            "Я учусь в школе каждый день.",
            "Мы сейчас обедаем в ресторане.",
            "Она отлично говорит на русском языке.",
            "Ты понимаешь, что я говорю?",
            "Дети сейчас весело играют в саду.",
            "Обычно он просыпается очень рано.",
            "Мой отец работает инженером на заводе.",
            "Что вы делаете сегодня вечером?",
            "Они никогда не смотрят телевизор.",
            "Сейчас на улице идет пушистый снег."
        ]
    },
    'ru-proshedshee-vremya': {
        scramble: [
            "Вчера я смотрел очень интересный фильм",
            "Она написала длинное письмо своей маме",
            "Мы вчера не ходили в школу",
            "Ты сделал вчера домашнее задание правильно ?",
            "Они жили в Москве три года",
            "Мой друг купил новый красивый телефон",
            "Вчера вечером мы долго гуляли вместе",
            "Где ты вчера был весь день ?",
            "Она прочитала эту книгу за день",
            "В прошлом году мы отдыхали на море"
        ],
        identify: [
            "Вчера я прочитал интересную статью.",
            "Она написала домашнее задание быстро.",
            "Мы не ходили в театр на прошлой неделе.",
            "Ты видел мой новый телефон?",
            "Они жили в Ташкенте пять лет.",
            "Мой брат вчера купил красивую машину.",
            "Вчера весь день шел холодный дождь.",
            "Где вы были во время урока?",
            "Она закончила школу с золотой медалью.",
            "Мы отлично провели время на даче."
        ]
    },
    'ru-budushee-vremya': {
        scramble: [
            "Завтра я буду читать интересную книгу",
            "Она скоро напишет это важное письмо",
            "Мы завтра не пойдем в школу",
            "Ты сделаешь это сложное задание завтра ?",
            "Они будут жить в новом доме",
            "Я обязательно куплю этот красивый телефон",
            "Завтра вечером мы будем вместе гулять",
            "Где ты будешь отдыхать летом ?",
            "Она прочитает этот роман очень скоро",
            "В следующем году мы поедем на море"
        ],
        identify: [
            "Завтра я буду долго спать.",
            "Она напишет ответ на твое письмо скоро.",
            "Мы не пойдем завтра на работу.",
            "Ты поможешь мне решить эту задачу?",
            "Они будут строить новый большой дом.",
            "Я обязательно куплю эту книгу завтра.",
            "Завтра вечером будет сильный мороз.",
            "Где вы будете жить в следующем году?",
            "Она быстро выучит эти новые слова.",
            "Мы поедем на экскурсию в Самарканд."
        ]
    },
    'ru-imenitelny-padezh': {
        scramble: [
            "Эта интересная книга лежит на столе",
            "Мой старший брат работает опытным врачом",
            "Новый студент сегодня пришел в класс",
            "Красивый город Москва является столицей России",
            "Эта тетрадь принадлежит моей младшей сестре",
            "Интересный урок русского языка начался вовремя",
            "Наш учитель очень хорошо объясняет правила",
            "Холодная зима наступила очень быстро в этом году",
            "Этот большой дом был построен недавно",
            "Солнце ярко светит сегодня на небе"
        ],
        identify: [
            "Книга лежит на письменном столе.",
            "Мой брат работает известным врачом.",
            "Новый студент пришел сегодня на занятие.",
            "Город Ташкент очень красив весной.",
            "Эта ручка лежит здесь давно.",
            "Интересный фильм начался пять минут назад.",
            "Наш учитель всегда объясняет очень понятно.",
            "Холодная погода наступила неожиданно.",
            "Этот дом построили в прошлом году.",
            "Солнце светит очень ярко сегодня."
        ]
    },
    'ru-roditelny-padezh': {
        scramble: [
            "У меня сегодня нет свободного времени",
            "Вчера в классе не было Али",
            "Я купил стакан теплого молока в магазине",
            "Эта интересная книга принадлежит моему другу",
            "Мы не можем жить без чистой воды",
            "После школы мы сразу пошли домой",
            "У моей младшей сестры есть кошка",
            "Вчера на улице не было сильного дождя",
            "Я сделал этот подарок для мамы",
            "Этот сок налит из спелого яблока"
        ],
        identify: [
            "У меня сегодня нет учебника.",
            "Вчера на уроке не было учителя.",
            "Дай мне, пожалуйста, стакан воды.",
            "Эта сумка принадлежит моей сестре.",
            "Человек не может жить без воздуха.",
            "После работы я сразу поехал домой.",
            "У моего друга есть собака.",
            "Сегодня на улице нет сильного ветра.",
            "Я купил эти цветы для мамы.",
            "Этот сок сделан из свежих фруктов."
        ]
    },
    'ru-datelny-padezh': {
        scramble: [
            "Я сейчас часто звоню любимой маме",
            "Мне исполнилось ровно двадцать лет вчера",
            "Я медленно шел по широкой улице",
            "Помоги мне сделать это сложное домашнее задание",
            "Мы быстро подошли к красивому дому",
            "Учитель дал полезный совет новому студенту",
            "Я подарю эти красивые цветы сестре",
            "Сколько лет твоему старшему брату сейчас ?",
            "Мы рады этому очень хорошему событию",
            "Она купила подарок своему лучшему другу"
        ],
        identify: [
            "Я часто звоню своему старому другу.",
            "Мне исполнилось восемнадцать лет вчера.",
            "Мы гуляли по красивому парку вечером.",
            "Помоги мне решить это трудное задание.",
            "Автобус подъехал к железнодорожному вокзалу.",
            "Учитель дал хороший совет новому ученику.",
            "Я подарю этот красивый букет маме.",
            "Сколько лет вашей младшей дочери?",
            "Мы были рады этой неожиданной встрече.",
            "Она купила подарок своему любимому брату."
        ]
    },
    'ru-vinitelny-padezh': {
        scramble: [
            "Я люблю читать интересные исторические книги",
            "Вчера я видел твоего старшего брата",
            "Мы перешли дорогу через пешеходный переход",
            "Она хорошо знает этого нового студента",
            "Я положил тетрадь в школьный рюкзак",
            "Каждый день я пью свежий сок",
            "Ты написал это трудное упражнение правильно ?",
            "Я встретил своего старого друга вчера",
            "Они купили новую красивую машину недавно",
            "Куда ты положил мои новые карандаши ?"
        ],
        identify: [
            "Я очень люблю читать детективные романы.",
            "Вчера в парке я видел твоего отца.",
            "Мы перешли через этот длинный мост.",
            "Она хорошо знает этого известного профессора.",
            "Я положил учебник в свою сумку.",
            "Каждое утро я пью горячий кофе.",
            "Ты сделал вчерашнее домашнее задание?",
            "Я встретил своего бывшего одноклассника вчера.",
            "Они купили просторную квартиру в центре.",
            "Куда ты положил мой синий карандаш?"
        ]
    },
    'ru-tvoritelny-padezh': {
        scramble: [
            "Я пишу это упражнение синей ручкой",
            "Вчера вечером я долго гулял с другом",
            "Мой старший брат хочет стать известным врачом",
            "Я очень интересуюсь историей русского языка",
            "Эта тетрадь лежала под толстой книгой",
            "Мы с большим интересом слушали учителя",
            "Перед нашей школой растет большой сад",
            "Она занимается профессиональным спортом каждый день",
            "Чем ты сейчас больше всего интересуешься ?",
            "Он режет спелый хлеб острым ножом"
        ],
        identify: [
            "Я пишу домашнее задание черной ручкой.",
            "Вчера я гулял в парке с сестрой.",
            "Мой сын хочет стать хорошим инженером.",
            "Я интересуюсь классической музыкой с детства.",
            "Ручка упала под письменный стол.",
            "Мы с удовольствием посмотрели этот спектакль.",
            "Перед нашим домом находится детская площадка.",
            "Она занимается теннисом два раза в неделю.",
            "Чем ты любишь заниматься в свободное время?",
            "Он аккуратно режет торт большим ножом."
        ]
    },
    'ru-predlozhny-padezh': {
        scramble: [
            "Я сейчас часто думаю о своей маме",
            "Моя новая книга лежит на письменном столе",
            "Мы сейчас живем в очень красивом городе",
            "Она подробно рассказала нам о своей работе",
            "Наш учитель сейчас находится в учебном классе",
            "На этой стене висит большая карта мира",
            "Я мечтаю о путешествии по всей Европе",
            "В каком университете ты сейчас учишься ?",
            "Мы долго говорили о вчерашнем интересном фильме",
            "На этой полке стоят старые учебники"
        ],
        identify: [
            "Я часто думаю о своей будущей профессии.",
            "Мой словарь лежит на верхней полке.",
            "Мы сейчас живем в очень тихом районе.",
            "Она долго рассказывала о своей поездке.",
            "Наш директор сейчас находится в кабинете.",
            "На столе лежит раскрытая тетрадь.",
            "Я мечтаю о покупке нового компьютера.",
            "В каком институте ты учишься сейчас?",
            "Мы говорили о результатах вчерашнего экзамена.",
            "На вешалке висит теплое зимнее пальто."
        ]
    },
    'ru-glagoly-dvizheniya': {
        scramble: [
            "Я сейчас иду в новую школу пешком",
            "Каждый день я хожу в университет пешком",
            "Мы завтра едем в Самарканд на поезде",
            "Она часто ездит в Москву по работе",
            "Куда ты сейчас так быстро идешь ?",
            "Мой отец всегда ездит на работу на машине",
            "Дети весело бегают по зеленой траве",
            "Вчера мы ходили в исторический музей вместе",
            "На каком автобусе ты обычно ездишь домой ?",
            "Ученики тихо вошли в просторный класс"
        ],
        identify: [
            "Я сейчас иду в библиотеку за книгой.",
            "Каждое утро я хожу на работу пешком.",
            "Мы завтра едем на дачу на машине.",
            "Она часто ездит в командировки в Москву.",
            "Куда ты идешь в такое позднее время?",
            "Мой брат всегда ездит на работу на метро.",
            "Спортсмены быстро бегают по стадиону.",
            "Вчера мы ходили в новый кинотеатр.",
            "На каком трамвае вы обычно ездите домой?",
            "Студенты вошли в аудиторию перед началом лекции."
        ]
    },
    'ru-rod-sushestvitelnyh': {
        scramble: [
            "Этот новый учебник принадлежит моему старшему брату",
            "Эта интересная книга лежит на столе давно",
            "Мое чистое окно выходит в зеленый сад",
            "Чей это новый красивый кожаный словарь ?",
            "Чья это синяя ручка лежит на полу ?",
            "Чье это теплое письмо лежит на тумбочке ?",
            "Этот старый дом был построен очень давно",
            "Наша молодая учительница очень добрая и вежливая",
            "Ее новое красивое платье висит в шкафу",
            "Это теплое солнце ярко светит весь день"
        ],
        identify: [
            "Этот учебник принадлежит моему другу.",
            "Эта книга лежит на столе очень давно.",
            "Мое окно выходит в тихий двор.",
            "Чей это красивый кожаный портфель?",
            "Чья это красная ручка лежит под столом?",
            "Чье это длинное письмо лежит на комоде?",
            "Этот деревянный дом построили сто лет назад.",
            "Наша новая учительница очень приветливая.",
            "Ее синее вечернее платье висит в шкафу.",
            "Это яркое солнце согревает нас весь день."
        ]
    },
    'ru-mnozhestvennoe-chislo': {
        scramble: [
            "Эти новые книги лежат на полке аккуратно",
            "Наши лучшие друзья вчера пришли к нам в гости",
            "Чьи это цветные карандаши лежат на полу ?",
            "Какие интересные фильмы ты смотрел в последнее время ?",
            "В нашем городе есть очень красивые большие парки",
            "Студенты нашего университета успешно сдали все экзамены",
            "На этих деревьях весной распускаются красивые цветы",
            "Эти старые дома были отремонтированы недавно",
            "На столе лежат чистые тетради и новые ручки",
            "Мои любимые книги стоят на этой полке"
        ],
        identify: [
            "Эти книги стоят на книжной полке.",
            "Наши друзья приехали вчера из Москвы.",
            "Чьи это цветные карандаши лежат на ковре?",
            "Какие интересные музеи вы посетили в городе?",
            "В нашей столице есть много красивых парков.",
            "Студенты нашей группы успешно сдали зачет.",
            "На деревьях весной появляются зеленые листья.",
            "Эти старые здания отреставрировали недавно.",
            "На письменном столе лежат тетради и ручки.",
            "Мои любимые картины висят в этой комнате."
        ]
    },
    'ru-vozvratnye-glagoly': {
        scramble: [
            "Я сейчас учусь в Ташкентском государственном университете",
            "Моя младшая сестра быстро одевается утром сама",
            "Мы часто встречаемся с друзьями в уютном кафе",
            "Я очень интересуюсь историей древнего мира",
            "Как называется эта новая красивая улица ?",
            "Где находится центральный банк города ?",
            "Она всегда причесывается перед большим зеркалом",
            "Ты часто моешься холодной водой по утрам ?",
            "Мы вчера встретились в библиотеке случайно",
            "Мне очень нравится этот вкусный фруктовый сок"
        ],
        identify: [
            "Я учусь на филологическом факультете университета.",
            "Мой маленький брат уже сам одевается утром.",
            "Мы часто встречаемся в парке после уроков.",
            "Я интересуюсь классической литературой давно.",
            "Как называется этот новый кинотеатр?",
            "Где находится краеведческий музей города?",
            "Она всегда долго причесывается перед выходом.",
            "Ты каждое утро умываешься холодной водой?",
            "Мы случайно встретились на автобусной остановке.",
            "Мне очень нравится эта классическая музыка."
        ]
    },
    'ru-stepeni-sravneniya': {
        scramble: [
            "Этот новый дом намного выше старого дома",
            "Москва намного красивее и больше нашего города",
            "Он является самым лучшим студентом нашей группы",
            "Этот фильм не такой интересный как предыдущий",
            "Эта комната намного менее просторная чем та",
            "Кто из вас старше на два года ?",
            "Какой город на земле самый большой сейчас ?",
            "Эта сложная задача оказалась намного легче той",
            "Моя мама готовит еду лучше всех в мире",
            "Сегодня погода на улице намного теплее чем вчера"
        ],
        identify: [
            "Этот новый дом значительно выше старого.",
            "Наш город намного зеленее и красивее соседа.",
            "Он считается самым талантливым учеником школы.",
            "Этот рассказ не такой интересный, как прошлый.",
            "Эта аудитория менее просторная, чем соседняя.",
            "Кто из ваших братьев старше вас?",
            "Какой океан на планете самый глубокий?",
            "Эта контрольная работа оказалась намного легче вчерашней.",
            "Моя бабушка печет пироги лучше всех.",
            "Сегодня на улице намного прохладнее, чем вчера."
        ]
    },
    'ru-prichastie': {
        scramble: [
            "Этот читающий книгу мальчик мой младший брат",
            "Написанное вчера письмо лежало на моем столе",
            "Я увидел открытую дверь и медленно вошел",
            "Ученик не сделавший домашнее задание получил двойку",
            "Где лежит отправленное вчера письмо от друга ?",
            "Я знаю человека написавшего эту интересную книгу",
            "Отремонтированная машина стояла во дворе нашего дома",
            "Опавшие сухие листья тихо шуршали под ногами",
            "Цветы стоящие в вазе были очень красивые",
            "Купленный вчера учебник лежал на полке шкафа"
        ],
        identify: [
            "Мальчик, читающий книгу у окна, мой брат.",
            "Написанное мамой письмо лежало на комоде.",
            "Мы увидели открытую дверь и вошли в дом.",
            "Ученик, не сделавший вовремя задание, расстроился.",
            "Где находится отправленная вчера посылка?",
            "Я лично знаю писателя, написавшего эту книгу.",
            "Отремонтированный компьютер работал отлично теперь.",
            "Опавшие желтые листья покрывали дорожки парка.",
            "Цветы, стоящие на моем окне, расцвели.",
            "Купленный вчера словарь лежал на моем столе."
        ]
    },
    'ru-deeprichastie': {
        scramble: [
            "Читая эту книгу я узнал много интересного",
            "Сделав домашнее задание он сразу пошел гулять",
            "Не зная сложных правил нельзя правильно писать",
            "Он ушел из дома даже не попрощавшись",
            "Думая о будущем он медленно шел по парку",
            "Услышав знакомый голос я сразу обернулся назад",
            "Закрыв тяжелую дверь он тихо вышел на улицу",
            "Улыбаясь прохожим она шла по весенней улице",
            "Не думая о плохом мы весело смеялись",
            "Закончив сложную работу мы наконец поехали домой"
        ],
        identify: [
            "Читая этот роман, я забыл о времени.",
            "Сделав все уроки, он пошел играть в футбол.",
            "Не зная дороги, трудно найти нужный дом.",
            "Она вышла из комнаты, даже не взглянув на нас.",
            "Размышляя о жизни, старик сидел у камина.",
            "Услышав громкий крик, все побежали к реке.",
            "Закрыв окно, мама включила кондиционер в комнате.",
            "Приветливо улыбаясь, девушка вошла в кабинет директора.",
            "Не думая о последствиях, он принял это решение.",
            "Закончив проект, инженеры получили заслуженную премию."
        ]
    },
    'ru-povelitelnoe-naklonenie': {
        scramble: [
            "Читай эту интересную книгу каждый день внимательно",
            "Пишите это сложное упражнение очень аккуратно пожалуйста",
            "Пусть он придет ко мне сегодня вечером обязательно",
            "Не делай этого никогда в своей жизни больше",
            "Не опаздывайте на важные уроки русского языка",
            "Иди сюда быстро и покажи мне тетрадь",
            "Пожалуйста помогите нам решить эту трудную задачу",
            "Давай начнем делать домашнюю работу прямо сейчас",
            "Никогда не трогай мои личные вещи на столе",
            "Расскажи мне всю правду и не бойся"
        ],
        identify: [
            "Читай эту книгу каждый вечер перед сном.",
            "Пишите новые слова очень разборчиво, пожалуйста.",
            "Пусть он зайдет в мой кабинет завтра утром.",
            "Не делай этого больше никогда, это опасно.",
            "Не опаздывайте на занятия, профессор очень строгий.",
            "Подойди к доске и напиши это предложение.",
            "Пожалуйста, помогите мне перевести этот текст.",
            "Давай попьем чаю в нашем любимом кафе.",
            "Никогда не трогай чужие вещи без разрешения.",
            "Расскажи мне подробно обо всем, что случилось."
        ]
    },
    'ru-neopredelennye-mestoimeniya': {
        scramble: [
            "Кто-то сегодня вечером громко звонил тебе по телефону",
            "Дай мне пожалуйста что-нибудь почитать интересное перед сном",
            "Кое-кто из наших студентов вчера не пришел",
            "Ты хочешь сказать мне что-нибудь важное сейчас ?",
            "Я видел как кто-то заходил в наш класс",
            "Расскажи мне какую-нибудь интересную историю из жизни",
            "Кое-где в лесу еще лежал белый снег",
            "Она купила в магазине что-то очень красивое",
            "Кто-нибудь пришел сегодня на факультативное занятие ?",
            "Ты ищешь кого-нибудь в этом большом университете ?"
        ],
        identify: [
            "Кто-то постучал в мою дверь поздно вечером.",
            "Дай мне что-нибудь попить, пожалуйста, очень жарко.",
            "Кое-кто из моих друзей уже сдал этот экзамен.",
            "Ты хочешь спросить у меня что-нибудь еще?",
            "Я заметил, как кто-то быстро вышел из кабинета.",
            "Расскажи мне какую-нибудь сказку перед сном.",
            "Кое-где на деревьях уже появились первые почки.",
            "Она принесла в красивой коробке что-то вкусное.",
            "Кто-нибудь хочет пойти со мной в кино сегодня?",
            "Вы ищете кого-нибудь в нашем офисном здании?"
        ]
    },
    'ru-otrisatelnye-mestoimeniya': {
        scramble: [
            "Никто в нашем классе не знал правильного ответа",
            "Я сегодня ничего не купил в этом магазине",
            "Он никогда не говорил ни с кем об этом",
            "Мы вчера никуда не ходили весь длинный день",
            "Ни о чем не беспокойся все будет отлично",
            "У меня сегодня нет ни одной свободной минуты",
            "Я ни у кого не брал этот учебник",
            "Никакой человек не сможет сделать это в одиночку",
            "Ничто не сможет изменить мое окончательное твердое решение",
            "Он не нашел в комнате никаких важных документов"
        ],
        identify: [
            "Никто из присутствующих не знал ответа на вопрос.",
            "Я абсолютно ничего не слышал об этом происшествии.",
            "Он никогда ни с кем не делился своими секретами.",
            "Мы вчера весь день никуда не выходили из дома.",
            "Ни о чем не переживай, все проблемы решатся сами.",
            "У меня сегодня нет ни одной лишней секунды.",
            "Я ни у кого не просил помощи в этой работе.",
            "Никакой студент нашей группы не провалил этот экзамен.",
            "Ничто не может заставить меня изменить мое решение.",
            "Он не обнаружил в шкафу никаких старых документов."
        ]
    },
    'ru-kolichestvennye-chislitelnye': {
        scramble: [
            "В нашем светлом классе сидит один новый студент",
            "На письменном столе лежат два синих учебника физики",
            "В нашей большой группе учится ровно пять студентов",
            "У меня сегодня нет даже двух свободных минут",
            "В этом маленьком магазине не хватает пяти продавцов",
            "Сколько стоит этот новый русско-узбекский словарь ?",
            "Вчера я купил три спелых сочных яблока",
            "У моего лучшего друга есть ровно четыре брата",
            "Мы пригласили в гости десять наших старых одноклассников",
            "Вчера на уроке не хватало четырех учеников"
        ],
        identify: [
            "В нашей аудитории сегодня сидит один аспирант.",
            "На столе учителя лежат два толстых словаря.",
            "В нашей футбольной команде играет одиннадцать человек.",
            "У меня сегодня нет даже пяти свободных минут.",
            "В библиотеке сейчас не хватает трех новых книг.",
            "Сколько стоят эти красивые наручные часы?",
            "Вчера на рынке я купил три килограмма персиков.",
            "У моей двоюродной сестры есть четыре дочери.",
            "Мы позвали на праздник десять близких родственников.",
            "Вчера на занятии отсутствовало пять студентов."
        ]
    },
    'ru-poryadkovye-chislitelnye': {
        scramble: [
            "Сегодня у нас был первый сложный урок математики",
            "Вторая интересная книга оказалась намного лучше первой книги",
            "Мы сейчас живем на десятом этаже большого дома",
            "Это был не первый мой визит в Москву",
            "На каком этаже находится твоя новая квартира ?",
            "Какой сегодня день недели первый или второй ?",
            "Второй урок русского языка начнется через пять минут",
            "Эта спортсменка заняла первое почетное место в соревновании",
            "Я читаю уже третью главу этой интересной книги",
            "Наш класс находится на третьем этаже школы"
        ],
        identify: [
            "Сегодня прошел наш первый экзамен по литературе.",
            "Вторая часть фильма оказалась интереснее первой.",
            "Мы арендуем квартиру на пятом этаже этого дома.",
            "Это далеко не первый мой визит в этот город.",
            "На каком этаже расположена ваша новая студия?",
            "Какой сегодня день месяца по календарю?",
            "Второй семестр начнется в феврале следующего года.",
            "Наш спортсмен занял первое место на олимпиаде.",
            "Я перелистываю уже третью страницу этого документа.",
            "Наш кабинет находится на четвертом этаже школы."
        ]
    },
    'ru-soyuzy': {
        scramble: [
            "Я учусь потому что хочу получить хорошую работу",
            "Я очень сильно устал но продолжил быстро работать",
            "Он не знает ни русского ни английского языка",
            "Ты завтра пойдешь в кино или останешься дома ?",
            "Если завтра будет хорошая погода мы пойдем гулять",
            "Я читал интересную книгу и одновременно слушал музыку",
            "Мы не пошли в школу потому что заболели",
            "Этот фильм был очень длинный но невероятно интересный",
            "Он не купил ни хлеба ни вкусного молока",
            "Я хочу знать пойдешь ли ты с нами завтра"
        ],
        identify: [
            "Я занимаюсь каждый день, потому что хочу сдать тест.",
            "Он пришел вовремя, но встреча уже отменилась.",
            "Она не говорит ни по-испански, ни по-итальянски.",
            "Вы будете пить горячий чай или холодный сок?",
            "Если завтра пойдет дождь, мы останемся в отеле.",
            "Я писал конспект лекции и внимательно слушал профессора.",
            "Мы отменили поездку, потому что сломалась машина.",
            "Эта книга очень сложная, но безумно увлекательная.",
            "Мама не принесла из магазина ни фруктов, ни овощей.",
            "Я хотел бы спросить, придешь ли ты к нам сегодня."
        ]
    },
    'ru-kratkie-prilagatelnye': {
        scramble: [
            "Этот новый большой дом очень красив и прочен",
            "Эта интересная книга очень полезна для всех студентов",
            "Я сегодня очень рад видеть тебя в нашей школе",
            "Я совсем не занят сегодня вечером можем погулять",
            "Ты полностью готов к завтрашнему сложному экзамену ?",
            "Вы согласны со мной или у вас другое мнение ?",
            "Этот молодой человек должен мне сто рублей вчера",
            "Все окна в нашем светлом классе сейчас открыты",
            "Эта сложная задача очень важна для всего проекта",
            "Наша любимая учительница сегодня очень занята работой"
        ],
        identify: [
            "Этот старинный замок невероятно красив осенью.",
            "Эта научная статья очень полезна для исследования.",
            "Я безумно рад встретить вас после стольких лет.",
            "Я абсолютно свободен сегодня, можем сходить в кафе.",
            "Ты готов к сегодняшней важной презентации проекта?",
            "Вы согласны подписать этот договор прямо сейчас?",
            "Каждый гражданин должен соблюдать законы своей страны.",
            "Все двери в нашем новом офисе сейчас открыты.",
            "Это решение крайне важно для развития нашего бизнеса.",
            "Наш классный руководитель сегодня очень занят."
        ]
    },
    'ru-bezlichnye-predlozheniya': {
        scramble: [
            "Мне вчера было очень холодно на улице вечером",
            "Ей надо срочно идти домой делать уроки",
            "На улице сегодня очень быстро темнеет зимой",
            "Мне совсем не скучно здесь проводить свободное время",
            "Нам не надо спешить до поезда еще час",
            "У меня сегодня совсем нет свободного времени к сожалению",
            "Тебе не холодно здесь в этой легкой куртке ?",
            "Нам сегодня нужно обязательно встретиться и поговорить обо всем",
            "Вчера в нашей уютной комнате было очень тепло",
            "Ему трудно решать такие сложные математические задачи"
        ],
        identify: [
            "Мне было невероятно скучно на этой лекции вчера.",
            "Ей нужно срочно ехать в аэропорт встречать маму.",
            "Зимой на улице темнеет значительно раньше, чем летом.",
            "Мне совсем не трудно делать это упражнение по русскому.",
            "Нам не стоит торопиться, время еще есть в запасе.",
            "У меня совсем нет желания идти туда в такую погоду.",
            "Тебе не душно здесь при закрытых окнах в комнате?",
            "Нам необходимо встретиться сегодня вечером для беседы.",
            "Вчера в нашем дачном домике было очень прохладно.",
            "Ему тяжело справляться с этой физической работой самостоятельно."
        ]
    },
    'ru-slozhnopodchinennye-predlozheniya': {
        scramble: [
            "Вот интересная книга которую я вчера купил в магазине",
            "Я очень хочу чтобы ты пришел ко мне сегодня",
            "Я точно знаю что ты завтра не придешь в школу",
            "Вот студент который вчера отлично ответил на все вопросы",
            "Мы пошли в библиотеку чтобы взять новые учебники физики",
            "Она сказала что уже прочитала этот длинный исторический роман",
            "Где лежит тот словарь который я дал тебе вчера ?",
            "Я хочу спросить зачем ты попросил меня прийти сегодня",
            "Это тот самый дом в котором родился известный поэт",
            "Учитель доволен тем как мы написали эту сложную контрольную"
        ],
        identify: [
            "Вот новая статья, которую я прочитал в научном журнале.",
            "Я искренне хочу, чтобы ты поступил в этот университет.",
            "Я прекрасно знаю, что он никогда не обманет меня.",
            "Вот аспирант, который блестяще защитил свою диссертацию.",
            "Мы поехали на вокзал, чтобы вовремя купить билеты.",
            "Она упомянула, что уже завершила перевод этого текста.",
            "Куда ты дел тот учебник, который я одолжил тебе вчера?",
            "Я хочу понять, почему ты не пришел на нашу встречу.",
            "Это та самая школа, в которой я учился десять лет.",
            "Тренер был доволен тем, как ребята сыграли матч."
        ]
    },
    'ru-slova-kategorii-sostoyaniya': {
        scramble: [
            "Здесь очень хорошо отдыхать летом на берегу моря",
            "Мне безумно жаль потраченного впустую вчера времени",
            "Нам уже давно пора ложиться спать поздно уже",
            "Здесь можно быстро выучить новые сложные правила русского",
            "Мне совсем не жаль этого старого сломанного компьютера",
            "Еще не пора уходить с этого интересного праздника",
            "Хорошо ли тебе в этом новом просторном классе ?",
            "Не пора ли нам собираться домой на улице темнеет",
            "Вам нельзя курить в этом общественном месте здесь дети",
            "В лесу сейчас тихо и очень приятно гулять днем"
        ],
        identify: [
            "В этой горной деревне очень легко дышать чистым воздухом.",
            "Мне искренне жаль этого бездомного щенка на улице.",
            "Студентам уже давно пора сдавать свои курсовые работы.",
            "Здесь можно без труда найти любую нужную информацию.",
            "Мне ничуть не жаль расставаться со старыми ненужными вещами.",
            "Нам еще не пора прощаться, вечер только начинается.",
            "Удобно ли вам сидеть на этом новом офисном стуле?",
            "Не пора ли нам поужинать, мы не ели с самого утра?",
            "Вам категорически нельзя пропускать эти важные лекции профессора.",
            "В городском парке сейчас очень прохладно и свежо гулять."
        ]
    },
    'ru-vidy-glagolov': {
        scramble: [
            "Я писал это сложное письмо ровно два длинных часа",
            "Я написал это письмо за один быстрый час вчера",
            "Вчера я долго читал интересную книгу перед сном",
            "Я прочитал всю эту книгу за один вчерашний вечер",
            "Он часто делал ошибки в простых упражнениях раньше",
            "Он сделал отличную презентацию проекта за два дня",
            "Она долго учила эти новые сложные слова вчера",
            "Она выучила все эти новые слова наизусть быстро",
            "Мы вчера весь вечер смотрели интересный футбольный матч",
            "Мы наконец посмотрели этот новый фильм полностью вчера"
        ],
        identify: [
            "Я вчера три часа писал доклад по экономике.",
            "Я написал и оформил этот отчет за тридцать минут.",
            "Отец вчера весь вечер читал свежую прессу.",
            "Я прочитал этот фантастический рассказ за час.",
            "Он постоянно забывал выключать свет в прихожей.",
            "Он успешно выполнил это сложное поручение директора.",
            "Сестра долго учила стихотворение Александра Пушкина.",
            "Она быстро выучила весь текст своей роли наизусть.",
            "Мы вчера два часа смотрели игру нашей сборной.",
            "Мы наконец-то посмотрели долгожданную премьеру в театре."
        ]
    }
};
