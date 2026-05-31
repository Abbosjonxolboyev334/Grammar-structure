const turkishGrammarData = [
    {
        id: 'tr-simdiki-zaman',
        title: 'Şimdiki Zaman',
        category: 'tenses',
        subtitle: 'Hozirgi davomiy zamon',
        rules: {
            affirmative: {
                formula: 'Fiil + -iyor / -ıyor / -uyor / -üyor + Şahıs Eki',
                example: 'Ben Türkçe öğreniyorum. (O ders çalışıyor.)',
                usage: 'Ayni gapirib turgan paytda sodir bo\'layotgan yoki yaqin kelajakda amalga oshirilishi rejalashtirilgan harakatlarni ifodalash uchun ishlatiladi.',
                keywords: 'şimdi (hozir), şu anda (ayni paytda), bugün (bugun), hemen (darhol)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -iyor/ıyor/uyor/üyor + Şahıs Eki',
                example: 'Ben bugün okula gitmiyorum.',
                usage: 'Hozirgi zamonda inkor shaklini yasash uchun fe\'l o\'zagiga inkor qo\'shimchasi (-me/-ma) qo\'shiladi. "-iyor" ta\'sirida bu qo\'shimcha "-mı, -mi, -mu, -mü" ko\'rinishiga o\'zgaradi.',
                keywords: 'hiç (hech), asla (hech qachon)'
            },
            interrogative: {
                formula: 'Fiil + -iyor/ıyor/uyor/üyor + Soru Eki (mu/mü) + Şahıs Eki ?',
                example: 'Sen de bizimle geliyor musun?',
                usage: 'Savol yasash uchun "mu" so\'roq yuklamasi ishlatiladi va shaxs qo\'shimchalari so\'roq yuklamasiga qo\'shiladi (faqat "onlar" bundan mustasno: onlar geliyorlar mı?).',
                keywords: 'mi, mı, mu, mü, ne zaman'
            }
        }
    },
    {
        id: 'tr-genis-zaman',
        title: 'Geniş Zaman',
        category: 'tenses',
        subtitle: 'Keng / Oddiy hozirgi-kelasi zamon',
        rules: {
            affirmative: {
                formula: 'Fiil + -r / -ar / -er / -ır / -ir / -ur / -ür + Şahıs Eki',
                example: 'Her sabah kahve içerim. (Kuşlar uçar.)',
                usage: 'Odat tusiga kirgan, doimiy takrorlanadigan ish-harakatlarni yoxud ilmiy haqiqatlarni ifodalash uchun qo\'llaniladi. Kelasi zamon ma\'nosida ham kelishi mumkin.',
                keywords: 'her gün (har kuni), her zaman (har doim), genellikle (odatda), sık sık (tez-tez)'
            },
            negative: {
                formula: 'Fiil + -mez / -maz (1-shaxs uchun: -mem / -mam) + Şahıs Eki',
                example: 'Ben sigara içmem. (O yalan söylemez.)',
                usage: 'Inkor shaklida zamon qo\'shimchasi (-r) tushib qoladi va uning o\'rniga "-mez/-maz" ishlatiladi. Birinchi shaxs birlik va ko\'plikda esa "-mem/-mam" shakli qo\'llaniladi.',
                keywords: 'hiçbir zaman (hech qachon), asla'
            },
            interrogative: {
                formula: 'Fiil + -r/ar/er + Soru Eki (mı/mi) + Şahıs Eki ?',
                example: 'Benimle dans eder misin?',
                usage: 'Savol shaklida zamon qo\'shimchali fe\'ldan so\'ng so\'roq yuklamasi alohida yoziladi va shaxs qo\'shimchalari yuklamaga qo\'shiladi.',
                keywords: '...er misin?, ...ar mısınız?'
            }
        }
    },
    {
        id: 'tr-gecmis-zaman-di',
        title: 'Görülen Geçmiş Zaman',
        category: 'tenses',
        subtitle: 'O\'tgan aniq (guvoh bo\'lingan) zamon',
        rules: {
            affirmative: {
                formula: 'Fiil + -di / -dı / -du / -dü / -ti / -tı / -tu / -tü + Şahıs Eki',
                example: 'Dün sinemaya gittim. (Dersi bitirdik.)',
                usage: 'O\'tmishda sodir bo\'lgan va gapiruvchi o\'zi bevosita guvoh bo\'lgan yoki aniq bilgan tugallangan ish-harakatlar uchun ishlatiladi.',
                keywords: 'dün (kecha), geçen hafta (o\'tgan hafta), önce (avval), 2020\'de'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -di/dı/du/dü + Şahıs Eki',
                example: 'Anahtarlarımı bulamadım. (Gelmediler.)',
                usage: 'Fe\'l o\'zagiga avval inkor qo\'shimchasi (-me/-ma), so\'ngra o\'tgan zamon qo\'shimchasi va shaxs qo\'shimchasi qo\'shiladi.',
                keywords: 'hiç, henüz (hali)'
            },
            interrogative: {
                formula: 'Fiil + -di/dı/du/dü + Soru Eki (mi/mı/mu/mü) ?',
                example: 'Ödevini yaptın mı?',
                usage: 'O\'tgan zamonda savol berish uchun fe\'ldan so\'ng so\'roq yuklamasi alohida yoziladi. Shaxs qo\'shimchalari fe\'lning o\'zida qoladi, so\'roq yuklamasiga o\'tmaydi.',
                keywords: 'yaptın mı?, geldiler mi?'
            }
        }
    },
    {
        id: 'tr-gecmis-zaman-mis',
        title: 'Duyulan Geçmiş Zaman',
        category: 'tenses',
        subtitle: 'O\'tgan noaniq (eshitilgan / anglangan) zamon',
        rules: {
            affirmative: {
                formula: 'Fiil + -miş / -mış / -muş / -müş + Şahıs Eki',
                example: 'Ali dün eve çok geç gelmiş. (Bebek uyumuş.)',
                usage: 'Ish-harakatning o\'tmishda sodir bo\'lganligini birovdan eshitganlikni, yoki keyinchalik anglab yetganlikni ifodalash uchun ishlatiladi. Ertak va hikoyalarda ko\'p qo\'llaniladi.',
                keywords: 'güya (guya), dediklerine göre (aytishlariga qaraganda), meğer (bilsam/ko\'rsam)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -miş/mış/muş/müş + Şahıs Eki',
                example: 'Sınav sonuçları açıklanmamış.',
                usage: 'Fe\'l o\'zagiga inkor qo\'shimchasi (-me/-ma) qo\'shilib, so\'ngra eshitilgan o\'tgan zamon va shaxs qo\'shimchalari ulanadi.',
                keywords: 'duymadım, henüz'
            },
            interrogative: {
                formula: 'Fiil + -miş/mış/muş/müş + Soru Eki (mi/mı/mu/mü) + Şahıs Eki ?',
                example: 'Oraya daha önce gitmiş miydim?',
                usage: 'So\'roq yuklamasi alohida yoziladi. Agar murakkab zamon bo\'lmasa, shaxs qo\'shimchasi yuklamaga qo\'shiladi (masalan: Gitmiş misin?).',
                keywords: 'gitmiş mi?, uyumuş musun?'
            }
        }
    },
    {
        id: 'tr-gelecek-zaman',
        title: 'Gelecek Zaman',
        category: 'tenses',
        subtitle: 'Kelasi zamon',
        rules: {
            affirmative: {
                formula: 'Fiil + -ecek / -acak + Şahıs Eki',
                example: 'Yarın İzmir\'e gideceğim. (Gelecekler.)',
                usage: 'Kelajakda sodir bo\'lishi aniq rejalashtirilgan yoki kutilayotgan ish-harakatlarni ifodalaydi. Birinchi shaxsda "-ecek/-acak" dagi "k" tovushi "ğ" ga aylanadi (gideceğim, gideceğiz).',
                keywords: 'yarın (ertaga), gelecek ay (kelasi oy), yakında (tez orada)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -ye/ya (oraliq tovush) + -ecek/acak + Şahıs Eki',
                example: 'Bu akşam dışarı çıkmayacağım.',
                usage: 'Inkor shaklida fe\'l o\'zagi va kelasi zamon qo\'shimchasi o\'rtasiga inkor (-me/-ma) va oraliq "y" tovushi qo\'shiladi.',
                keywords: 'asla, katiyen'
            },
            interrogative: {
                formula: 'Fiil + -ecek/acak + Soru Eki (mi/mı) + Şahıs Eki ?',
                example: 'Sen de bizimle kalacak mısın?',
                usage: 'Kelasi zamon fe\'lidan keyin so\'roq yuklamasi yozilib, shaxs qo\'shimchalari yuklamaga ulanadi.',
                keywords: 'yapacak mısın?, gidecek miyiz?'
            }
        }
    },
    {
        id: 'tr-simdiki-zamanin-hikayesi',
        title: 'Şimdiki Zamanın Hikayesi',
        category: 'tenses',
        subtitle: 'O\'tgan davomli zamon (-iyordu)',
        rules: {
            affirmative: {
                formula: 'Fiil + -iyordu / -ıyordu / -uyordu / -üyordu + Şahıs Eki',
                example: 'Ben o zamanlar Ankara\'da yaşıyordum.',
                usage: 'O\'tmishda ma\'lum bir vaqt ichida davom etib turgan, lekin hozir tugagan ish-harakatlar yoki odatlarni ifodalaydi. Ingliz tilidagi Past Continuous ga to\'g\'ri keladi.',
                keywords: 'o zamanlar (o\'sha paytda), eskiden (ilgari), ...ken (...ligida/paytda)'
            },
            negative: {
                formula: 'Fiil + -mıyordu / -miyordu / -muyordu / -müyordu + Şahıs Eki',
                example: 'Seni duymuyordum çünkü müzik dinliyordum.',
                usage: 'O\'tgan davomli zamondagi inkor holatini bildirish uchun fe\'l o\'zagiga inkor va o\'tgan zamon davomiyligi qo\'shiladi.',
                keywords: 'hiç, o sırada'
            },
            interrogative: {
                formula: 'Fiil + -iyor / -ıyor + mu/mü + -y- (oraliq) + -du/dü + Şahıs Eki ?',
                example: 'Sen o sırada ders mi çalışıyordun?',
                usage: 'So\'roq shaklida zamon va hikoya qo\'shimchalari so\'roq yuklamasiga ulanib keladi (çalışıyor muydun?).',
                keywords: 'bakıyor muydun?, gidiyor muydunuz?'
            }
        }
    },
    {
        id: 'tr-gereklilik-kipi',
        title: 'Gereklilik Kipi',
        category: 'tenses',
        subtitle: 'Lozimlik / Majburiyat mayli (-meli / -malı)',
        rules: {
            affirmative: {
                formula: 'Fiil + -meli / -malı + Şahıs Eki',
                example: 'Bugün çok çalışmalıyım. (Oraya gitmeliyiz.)',
                usage: 'Ish-harakatning bajarilishi shart, lozim yoki majburiy ekanligini anglatadi. Ba\'zan taxmin yoki tavsiya ma\'nolarida ham keladi.',
                keywords: 'mutlaka (albatta), lazım (kerak), gerek (lozim)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -meli/malı + Şahıs Eki',
                example: 'Yalan söylememelisin. (Geç kalmamalıyız.)',
                usage: 'Bajarilishi taqiqlangan yoki maslahat berilmaydigan harakatlar uchun fe\'l o\'zagi va lozimlik qo\'shimchasi orasiga "-me/-ma" qo\'yiladi.',
                keywords: 'asla, hiçbir şekilde'
            },
            interrogative: {
                formula: 'Fiil + -meli/malı + Soru Eki (mi) + Şahıs Eki ?',
                example: 'Ben de ona yardım etmeli miyim?',
                usage: 'Lozimlik ma\'nosida savol berish uchun ishlatiladi. Shaxs qo\'shimchasi so\'roq yuklamasiga ulanadi.',
                keywords: 'gitmeli miyim?, yapmalı mıyız?'
            }
        }
    },
    {
        id: 'tr-dilek-sart-kipi',
        title: 'Dilek-Şart Kipi',
        category: 'tenses',
        subtitle: 'Istak-shart mayli (-se / -sa)',
        rules: {
            affirmative: {
                formula: 'Fiil + -se / -sa + Şahıs Eki',
                example: 'Kar yağsa dışarı çıkıp oynarız. (Zengin olsam...)',
                usage: 'Harakatning bajarilishini biror shartga bog\'laydi yoki amalga oshishi qiyin bo\'lgan shaxsiy istak, farazni ifodalaydi.',
                keywords: 'eğer (agar), keşke (qani edi / koshki)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -se/sa + Şahıs Eki',
                example: 'Gelmesen çok üzülürüm. (Keşke geç kalmasa.)',
                usage: 'Shart yoki istakning bajarilmasligi holatini ifodalaydi.',
                keywords: 'eğer ... -mese'
            },
            interrogative: {
                formula: 'Fiil + -se/sa + Soru Eki (mi) + Şahıs Eki ?',
                example: 'Oraya gitsek mi? (Biz de katılsak mı?)',
                usage: 'Odatda taklif kiritish yoxud ikkilanish, maslahat so\'rash ma\'nolarida qo\'llaniladi.',
                keywords: 'yapsak mı?, yesek mi?'
            }
        }
    },
    {
        id: 'tr-yeterlik-fiili',
        title: 'Yeterlik Fiili',
        category: 'tenses',
        subtitle: 'Qobiliyat va imkoniyat fe\'li (-abil / -ebil)',
        rules: {
            affirmative: {
                formula: 'Fiil + -e / -a + bil + Zamon Eki + Şahıs Eki',
                example: 'Ben İngilizce konuşabilirim. (Yazabilirsin.)',
                usage: 'Jismoniy yoki aqliy qobiliyat, ruxsat yoki ehtimollikni ifodalashda qo\'llaniladi. Ingliz tilidagi "can" modal fe\'liga to\'g\'ri keladi.',
                keywords: 'belki (balki), yapabilmek, mümkün (mumkin)'
            },
            negative: {
                formula: 'Fiil + -e / -a + -me / -ma + Zamon Eki + Şahıs Eki',
                example: 'Ben Türkçe konuşamam. (Bugün gelemem.)',
                usage: 'Mutloq qila olmaslikni bildirish uchun "bil" tushib qoladi va uning o\'rniga faqat "-e/-a" va inkor qo\'shimchasi "-me/-ma" qo\'yiladi (konuşamam, yapamazsın).',
                keywords: 'imkansız (imkonsiz), asla, hiç'
            },
            interrogative: {
                formula: 'Fiil + -ebil/abil + Zamon Eki + Soru Eki + Şahıs Eki ?',
                example: 'Bana yardım edebilir misiniz?',
                usage: 'Qobiliyatni aniqlash yoki juda muloyimlik bilan ruxsat, yordam so\'rashda keng ishlatiladi.',
                keywords: 'yapabilir miyim?, açabilir misiniz?'
            }
        }
    },
    {
        id: 'tr-istek-kipi',
        title: 'İstek Kipi',
        category: 'tenses',
        subtitle: 'Istak mayli (-eyim / -elim)',
        rules: {
            affirmative: {
                formula: 'Fiil + -e / -a + Şahıs Eki',
                example: 'Bugün sinemaya gidelim. (Biraz dinleneyim.)',
                usage: 'Taklif bildirish yoki o\'z istagini muloyimlik bilan ifodalash uchun ishlatiladi. Ko\'pincha 1-shaxs birlik (-eyim/-ayayım) va ko\'plik (-elim/-alım) shakllarida ishlatiladi.',
                keywords: 'hadi (qani/davay), gidelim, yapalım, bakayım'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -ye / -ya + -e / -a + Şahıs Eki',
                example: 'Bugün dışarı çıkmayalım. (Ona yalan söylemeyeyim.)',
                usage: 'Istak maylining inkor ko\'rinishida fe\'l o\'zagiga inkor qo\'shimchasi (-me/-ma) va keyin "y" bog\'lovchi tovushi qo\'shiladi.',
                keywords: 'etmeyelim, konuşmayayım'
            },
            interrogative: {
                formula: 'Fiil + -e / -a + Soru Eki (mi/mı) + Şahıs Eki ?',
                example: 'Sana yardım edeyim mi? (Oraya gidelim mi?)',
                usage: 'Suhbatdoshdan maslahat yoki rozilik so\'rashda taklif ko\'rinishida qo\'llaniladi.',
                keywords: 'yapayım mı?, alalım mı?'
            }
        }
    },
    {
        id: 'tr-emir-kipi',
        title: 'Emir Kipi',
        category: 'tenses',
        subtitle: 'Buyruq mayli (Imperative)',
        rules: {
            affirmative: {
                formula: 'Sen: Fiil (o\'zi), Siz: -in/iniz, O: -sin, Onlar: -sinler',
                example: 'Buraya gel! (Lütfen kapıyı kapatınız. O buraya gelsin.)',
                usage: 'Buyruq, topshiriq, qat\'iy maslahat yoki iltimoslarni ifodalash uchun ishlatiladi. Birinchi shaxslarda (men, biz) buyruq shakli mavjud emas.',
                keywords: 'hemen (darhol), lütfen (iltimos), çabuk (tez)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + Şahıs Eki',
                example: 'Derste konuşma! (Oraya gitmesinler.)',
                usage: 'Taqiqlash holatlarini bildiradi. Fe\'l o\'zagiga to\'g\'ridan-to\'g\'ri "-me/-ma" qo\'shiladi.',
                keywords: 'asla, sakın (aslo/zinhor)'
            },
            interrogative: {
                formula: 'O / Onlar uchun: Fiil + -sin + Soru Eki ?',
                example: 'O da içeri gelsin mi? (Onlar burada beklesinler mi?)',
                usage: 'Faqat 3-shaxs (u/ular) uchun so\'roq shakli bo\'lib, biror harakatga ruxsat so\'rash ma\'nosini beradi.',
                keywords: 'gelsin mi?, yapsınlar mı?'
            }
        }
    },
    {
        id: 'tr-genis-zamanin-hikayesi',
        title: 'Geniş Zamanın Hikayesi',
        category: 'tenses',
        subtitle: 'O\'tgan keng / odatiy zamon (-erdi / -ardı)',
        rules: {
            affirmative: {
                formula: 'Fiil + Geniş Zaman (-r/er/ar) + Hikaye (-di/dı/du/dü) + Şahıs Eki',
                example: 'Eskiden her gün spor yapardım. (O çok okurdu.)',
                usage: 'O\'tmishda doimiy takrorlanib turgan, odat tusiga kirgan, ammo hozirda butunlay to\'xtagan harakatlar uchun ishlatiladi.',
                keywords: 'eskiden (ilgari), o zamanlar, çocukken (bolaligimda)'
            },
            negative: {
                formula: 'Fiil + -mezdi / -mazdı + Şahıs Eki',
                example: 'Küçükken hiç sebze yemezdim. (Yalan söylemezdi.)',
                usage: 'O\'tmishdagi inkor odatlarni ko\'rsatadi. Inkor qo\'shimchasi "-mez/-maz" va o\'tgan zamon qo\'shilib yasaladi.',
                keywords: 'asla ... -mezdi, hiç'
            },
            interrogative: {
                formula: 'Fiil + Geniş Zaman + Soru Eki (mi) + Hikaye (-di) + Şahıs Eki ?',
                example: 'Sen de eskiden çok ders çalışır mıydın?',
                usage: 'O\'tmishdagi odat yoki muntazam harakatlar haqida so\'rash uchun ishlatiladi.',
                keywords: 'yapar mıydın?, gider miydiniz?'
            }
        }
    },
    {
        id: 'tr-gelecek-zamanin-hikayesi',
        title: 'Gelecek Zamanın Hikayesi',
        category: 'tenses',
        subtitle: 'O\'tgan kelasi zamon (-ecekti / -acaktı)',
        rules: {
            affirmative: {
                formula: 'Fiil + Gelecek Zaman (-ecek/acak) + Hikaye (-ti/tı) + Şahıs Eki',
                example: 'Dün sana gelecektim ama işim çıktı.',
                usage: 'O\'tmishda rejalashtirilgan, ammo ma\'lum sabablarga ko\'ra bajarilmay qolib ketgan ish-harakatlarni afsuslanish bilan ifodalaydi.',
                keywords: 'ama (lekin), fakat, niyetlenmek, dün'
            },
            negative: {
                formula: 'Fiil + -meyecekti / -mayacaktı + Şahıs Eki',
                example: 'Aslında o sınava girmeyecekti.',
                usage: 'O\'tmishda rejalashtirilmagan harakatning bajarilmaganligini yoki sodir bo\'lganligini bildiradi.',
                keywords: 'hiç ... -meyecekti'
            },
            interrogative: {
                formula: 'Fiil + -ecek / -acak + mi / mı + -y- + -di + Şahıs Eki ?',
                example: 'Sen de bizimle tatile gelecek miydin?',
                usage: 'O\'tmishdagi bajarilmagan reja haqida so\'rashda qo\'llaniladi.',
                keywords: 'yapacak mıydın?, gidecek miydik?'
            }
        }
    },

    // OTHERS
    {
        id: 'tr-durum-ekleri',
        title: 'Durum Ekleri',
        category: 'others',
        subtitle: 'Kelishiklar (Cases)',
        rules: {
            affirmative: {
                formula: 'İsim + Kelishik Qo\'shimchasi (-ı/i/u/ü, -e/a, -de/da, -den/dan, -in/ın)',
                example: 'Evde oturuyorum. (Okula gidiyorum. Kitabı aldım.)',
                usage: 'Turk tilida 6 ta kelishik bor: Yalın (Bosh), Belirtme (Tushum: -i), Yönelme (Jo\'nalish: -e), Bulunma (O\'rin-payt: -de), Ayrılma (Chiqish: -den), İlgi (Qaratqich: -in).',
                keywords: 'evden, okula, masada, yolu, kalemin'
            },
            negative: {
                formula: 'İsim + Kelishik Eki + değil (emas) / yok (yo\'q)',
                example: 'Ben okulda değilim. (Evde ekmek yok.)',
                usage: 'Kelishikli otlarning inkor holati asosan "değil" (emas) yoki "yok" inkor so\'zlari orqali ifodalanadi.',
                keywords: 'değil, yok'
            },
            interrogative: {
                formula: 'İsim + Kelishik Eki + Soru Eki ?',
                example: 'Kitabın masada mı? (O da okulda mı?)',
                usage: 'Kelishikdagi otlardan so\'ng so\'roq yuklamasi alohida yozilib savol hosil qilinadi.',
                keywords: 'nerede?, kimde?, nereye?'
            }
        }
    },
    {
        id: 'tr-iyelik-ekleri',
        title: 'İyelik Ekleri',
        category: 'others',
        subtitle: 'Egalik qo\'shimchalari',
        rules: {
            affirmative: {
                formula: 'İsim + -(i)m / -(i)n / -(s)i / -(i)miz / -(i)niz / -leri',
                example: 'Benim arabam kırmızı. (Senin evin güzel.)',
                usage: 'Narsaning kimga qarashli ekanligini ko\'rsatadi. Egalik olmoshlari (benim, senin, onun, bizim, sizin, onların) bilan birga ishlatiladi.',
                keywords: 'benim (mening), senin (sening), onun (uning), bizim (bizning), sizin (sizning), onların (ularning)'
            },
            negative: {
                formula: 'İsim + İyelik Eki + değil / yok',
                example: 'Bu benim kitabım değil. (Benim arabam yok.)',
                usage: 'Egalikka xos inkor gaplarda egalik qo\'shimchali otga "değil" yoki "yok" (ega bo\'lmaslik ma\'nosida) qo\'shiladi.',
                keywords: 'arabam yok, evim değil'
            },
            interrogative: {
                formula: 'İsim + İyelik Eki + Soru Eki ?',
                example: 'Bu senin kalemin mi? (Onun evi büyük mü?)',
                usage: 'Egalikdagi otlar yuklama yordamida so\'roq shakliga keltiriladi.',
                keywords: 'telefonun mu?, çantanız mı?'
            }
        }
    },
    {
        id: 'tr-cogul-eki',
        title: 'Çoğul Eki',
        category: 'others',
        subtitle: 'Ko\'plik qo\'shimchasi (-lar / -ler)',
        rules: {
            affirmative: {
                formula: 'İsim + -lar / -ler',
                example: 'Kitaplar masada. (Öğrenciler derste.)',
                usage: 'Otlar va uchinchi shaxs fe\'llarining ko\'pligini yasashda qo\'llaniladi. So\'nggi unli qalin bo\'lsa "-lar", ingichka bo\'lsa "-ler" qo\'shiladi.',
                keywords: 'kalemler, elmalar, çocuklar, evler'
            },
            negative: {
                formula: 'İsim + -lar/ler + değil / yok',
                example: 'Bu kalemler benim değil. (Sınıfta öğrenciler yok.)',
                usage: 'Ko\'plikdagi otlarning inkor shakli "değil" va "yok" yordamida yasaladi.',
                keywords: 'insanlar yok, bunlar değil'
            },
            interrogative: {
                formula: 'İsim + -lar/ler + Soru Eki (mı/mi) ?',
                example: 'Bu kitaplar senin mi? (Çocuklar uyudu mu?)',
                usage: 'Ko\'plikdagi otlardan so\'ng so\'roq yuklamasi qo\'yiladi. Agar fe\'l bo\'lsa, so\'roq yuklamasi eng oxirida keladi.',
                keywords: 'odalar mı?, geldiler mi?'
            }
        }
    },
    {
        id: 'tr-edilgen-cati',
        title: 'Edilgen Çatı',
        category: 'others',
        subtitle: 'Majhul nisbat (Passive)',
        rules: {
            affirmative: {
                formula: 'Fiil + -il / -ıl / -ul / -ül / -in / -ın / -un / -ün + Zamon Eki',
                example: 'Mektup yazıldı. (Sınıf temizlendi. Ev yapılıyor.)',
                usage: 'Harakatni bajaruvchi shaxs aniq bo\'lmaganda yoki u muhim bo\'lmaganda qo\'llaniladi. Fe\'l undosh bilan tugasa "-il", unli bilan tugasa "-n" qo\'shiladi.',
                keywords: 'tarafından (tomonidan), edilmek, yapılmak'
            },
            negative: {
                formula: 'Fiil + -il/in + -me / -ma + Zamon Eki',
                example: 'Çöpler henüz dökülmedi. (Kapı kilitlenmedi.)',
                usage: 'Majhul nisbat fe\'lidan so\'ng inkor qo\'shimchasi qo\'shilib inkor shakli yasaladi.',
                keywords: 'yapılmadı, verilmedi'
            },
            interrogative: {
                formula: 'Fiil + -il/in + Zamon Eki + Soru Eki ?',
                example: 'Yerler temizlendi mi? (Araba tamir edildi mi?)',
                usage: 'Zamon qo\'shimchasiga ega bo\'lgan majhul fe\'ldan so\'ng so\'roq yuklamasi alohida yoziladi.',
                keywords: 'yapıldı mı?, ödendi mi?'
            }
        }
    },
    {
        id: 'tr-ulaclar',
        title: 'Ulaçlar',
        category: 'others',
        subtitle: 'Ravishdoshlar (-ip, -erek, -ince)',
        rules: {
            affirmative: {
                formula: 'Fiil + -ip / -erek / -ince (va ohangdoshlari)',
                example: 'Gidip ekmek aldım. (Kitap okuyarak öğrendim. Eve gelince beni ara.)',
                usage: 'Ikki harakatni bir-biriga bog\'lash, harakat usulini (-erek: ...ib/qilib) yoki harakat vaqtini (-ince: ...ganida) ifodalash uchun ishlatiladi.',
                keywords: 'koşup (yugurib), gülerek (kulib), başlayınca (boshlaganda)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + -dan / -den',
                example: 'Hiç durmadan ders çalıştı. (Bize haber vermeden gitti.)',
                usage: 'Harakatni bajarmasdan turib keyingi harakatga o\'tish ko\'rinishidagi inkor shakli "-madan/-meden" qo\'shimchasi yordamida yasaladi.',
                keywords: 'bakmadan (qaramasdan), bilmeden'
            },
            interrogative: {
                formula: 'Ulaç gap oxiridagi asosiy fe\'l so\'roq qilinadi',
                example: 'Oraya yürüyerek mi gittiniz? (Eve gelince arayacak mısın?)',
                usage: 'Ravishdoshlarning o\'zi so\'roq shakliga kirmaydi, savol gapdagi asosiy fe\'lga tushadi.',
                keywords: 'ederek mi?, görünce mi?'
            }
        }
    },
    {
        id: 'tr-sifat-fiiller',
        title: 'Sıfat-Fiiller',
        category: 'others',
        subtitle: 'Sifatdoshlar (-en, -diğ-, -ecek)',
        rules: {
            affirmative: {
                formula: 'Fiil + -en (faol) / -diğ- + Egalik (majhul/obyekt) / -ecek',
                example: 'Koşan çocuk düştü. (Okuduğum kitap çok güzel. Gelecek hafta.)',
                usage: 'Fe\'ldan sifat yasab otlarni aniqlash uchun xizmat qiladi. "-en" ish-harakatni qilayotgan shaxsni (koşan: yugurayotgan), "-diği" esa bajarilgan obyektni (okuduğum: men o\'qigan) anglatadi.',
                keywords: 'yazan adam (yozayotgan odam), yaptığım iş (men qilgan ish)'
            },
            negative: {
                formula: 'Fiil + -me / -ma + Sifatdosh Qo\'shimchasi',
                example: 'Çalışmayan öğrenci geçemez. (Bilmediğim konular var.)',
                usage: 'Fe\'l negiziga inkor yuklamasi qo\'shilgan holda sifatdosh hosil qilinadi.',
                keywords: 'gelmeyen (kelmayotgan), görmediğim (men ko\'rmagan)'
            },
            interrogative: {
                formula: 'Sifatdosh aniqlayotgan ot yoki bosh fe\'l so\'roq qilinadi',
                example: 'Seni arayan kişi Ali miydi? (Söylediğim sözü duydun mu?)',
                usage: 'Sifatdoshlar gapda sifat vazifasini bajargani uchun savol ohangi gapning oxiriga to\'g\'ri keladi.',
                keywords: 'tanıdığın mı?, alacağımız mı?'
            }
        }
    },
    {
        id: 'tr-edatlar',
        title: 'Edatlar',
        category: 'others',
        subtitle: 'Ko\'makchilar (Gibi, Kadar, İçin)',
        rules: {
            affirmative: {
                formula: 'İsim + gibi (kabi) / kadar (qadar) / için (uchun) / -e göre (ko\'ra)',
                example: 'Senin gibi çalışkan. (Buz kadar soğuk. Senin için aldım.)',
                usage: 'Mustaqil lug\'aviy ma\'noga ega bo\'lmagan, so\'zlarni bir-biriga bog\'lab ma\'no (o\'xshashlik, tenglik, sabab) beradigan yordamchi so\'zlar.',
                keywords: 'benim gibi (men kabi), akşama kadar, bana göre'
            },
            negative: {
                formula: 'Edatli birikma + değil',
                example: 'Bu kitap senin için değil. (Senin kadar güçlü değilim.)',
                usage: 'Inkor shakli butun birikmadan so\'ng "değil" so\'zini qo\'yish orqali yasaladi.',
                keywords: 'gibi değil, için değil'
            },
            interrogative: {
                formula: 'İsim + Edat + Soru Eki ?',
                example: 'Bu hediye benim için mi? (Onun kadar uzun mu?)',
                usage: 'Edatli birikmadan so\'ng so\'roq yuklamasi alohida yozilib savol shakliga keltiriladi.',
                keywords: 'senin için mi?, kar gibi mi?'
            }
        }
    },
    {
        id: 'tr-karsilastirma',
        title: 'Karşılaştırma ve Üstünlük',
        category: 'others',
        subtitle: 'Qiyosiy va orttirma daraja (Daha, En)',
        rules: {
            affirmative: {
                formula: 'daha + Sıfat (Qiyosiy) / en + Sıfat (Orttirma)',
                example: 'Bu araba daha hızlı. (En büyük şehir İstanbul\'dur.)',
                usage: 'Narsa va belgilarni taqqoslash uchun "daha" (yana/koproq), ularni eng yuqori darajada ajratish uchun "en" (eng) so\'zlari sifatdan oldin qo\'yiladi.',
                keywords: 'daha güzel (chiroyliroq), en iyi (eng yaxshi), -den daha...'
            },
            negative: {
                formula: 'o kadar ... değil / en ... olmayan',
                example: 'Bu film o kadar güzel değil. (En çalışkan olmayan öğrenci.)',
                usage: 'Taqqoslashning inkor holatida "o kadar ... değil" (u qadar ... emas) tuzilishi ishlatiladi.',
                keywords: 'o kadar değil, en kötü'
            },
            interrogative: {
                formula: 'daha + Sıfat + mı/mi? / en + Sıfat + mı/mi?',
                example: 'Sen ondan daha mı uzunsun? (En pahalı araba bu mu?)',
                usage: 'Taqqoslash gaplaridan so\'ng so\'roq yuklamalari bilan savol beriladi.',
                keywords: 'daha kolay mı?, en büyük mü?'
            }
        }
    },
    {
        id: 'tr-baglaclar',
        title: 'Bağlaçlar',
        category: 'others',
        subtitle: 'Bog\'lovchilar (Çünkü, Ama, Ve)',
        rules: {
            affirmative: {
                formula: 'Cümle 1 + bağlaç + Cümle 2',
                example: 'Ders çalıştım çünkü sınavım var. (Gittim ama bulamadım.)',
                usage: 'So\'zlar yoki gaplarni bog\'lash uchun qo\'llaniladigan yordamchi elementlar (ve, ama, fakat, çünkü, veya, hem... hem...).',
                keywords: 've (va), ama (lekin), çünkü (chunki), veya (yoki), hem... hem... (ham... ham...)'
            },
            negative: {
                formula: 'ne ... ne ... (inkor bog\'lovchi)',
                example: 'Ne kitap okuyor ne ders çalışıyor. (Hech birini qilmayapti)',
                usage: '"Ne ... ne ..." bog\'lovchisi gapni inkor shakliga keltirgani sababli, uning fe\'li grammatik jihatdan tasdiq shaklida bo\'lishi shart.',
                keywords: 'ne aradı ne sordu'
            },
            interrogative: {
                formula: 'Bog\'lovchili gap oxirida so\'roq yuklamasi bilan keladi',
                example: 'Çok yoruldun mu yoksa uykun mu geldi?',
                usage: 'So\'roq bog\'lovchilari (yoksa, mi) yordamida muqobil savollar yaratishda qo\'llaniladi.',
                keywords: 'yoksa ... mı?, mi yoksa mi?'
            }
        }
    },
    {
        id: 'tr-dolayli-anlatim',
        title: 'Dolaylı Anlatım',
        category: 'others',
        subtitle: 'O\'zlashtirma gaplar',
        rules: {
            affirmative: {
                formula: 'Fiil + -eceğini / -diğini + söyledi / belirtti',
                example: 'Ali yarın geleceğini söyledi. (Kitap okuduğunu belirtti.)',
                usage: 'Birovning aytgan gapini o\'zgartirib o\'zlashtirma gap ko\'rinishida uchinchi shaxsga yetkazish uchun ishlatiladi. Kelasi zamon uchun "-eceğini", hozirgi/o\'tgan uchun "-diğini" qo\'shiladi.',
                keywords: 'söyledi (dedi), belirtti (ta\'kidladi), rica etti (iltimos qildi)'
            },
            negative: {
                formula: 'Fiil + -meyeceğini / -mediğini + söyledi',
                example: 'Oraya gitmeyeceğini söyledi. (Konuyu bilmediğini belirtti.)',
                usage: 'O\'zlashtirilayotgan fe\'l o\'zagiga inkor qo\'shimchasi qo\'shilib gap uzatiladi.',
                keywords: 'yapmayacağını söyledi'
            },
            interrogative: {
                formula: 'Fiil + -ip -mediğini + sordu',
                example: 'Bizimle gelip gelmeyeceğini sordu. (Ödevini yapıp yapmadığını sordu.)',
                usage: 'So\'roq gaplarni o\'zlashtirishda "qilgan-qilmaganligini" shakli uchun fe\'lga "-ip -mediğini sordu" tuzilishi qo\'shiladi.',
                keywords: 'sordu (so\'radi), isteyip istemediğini'
            }
        }
    },
    {
        id: 'tr-cift-fiiller',
        title: 'Birleşik Fiiller',
        category: 'others',
        subtitle: 'Tezlik va Davomiylik fe\'llari',
        rules: {
            affirmative: {
                formula: 'Fiil + -iver (Tezlik) / -edur / -ekal (Davomiylik)',
                example: 'Bunu hemen yapıver. (Siz gidedurun. Arkasından bakakaldı.)',
                usage: 'Tezkor bajariladigan harakatlar uchun "-iver" (tezda qilib yuborish), harakatning davom etayotganini bildirish uchun "-edur/-egel/-ekal" qo\'shimchalari asosiy fe\'lga qo\'shiladi.',
                keywords: 'yapıver (qilib yubor), bakakalmak (qarab qolmoq), gidedurmak'
            },
            negative: {
                formula: 'Fiil + -meyiver / -emeyiver',
                example: 'Bugün de okula gitmeyiver. (Qilmasang ham bo\'laveradi)',
                usage: 'Tezlik fe\'lining inkorida unchalik muhim bo\'lmagan yoxud voz kechsa bo\'ladigan harakatlar uchun "-meyiver" shakli ishlatiladi.',
                keywords: 'yapmayıver'
            },
            interrogative: {
                formula: 'Birleşik Fiil + Zamon Eki + Soru Eki ?',
                example: 'Bu mektubu hemen yaziverir misin?',
                usage: 'Tezlik yoki iltimosni juda muloyimlik va tezda bajarishni so\'rashda ishlatiladi.',
                keywords: 'yapıverir misin?, gidedursun mu?'
            }
        }
    },
    {
        id: 'tr-belgisiz-zamirler',
        title: 'Belgisiz Zamirler',
        category: 'others',
        subtitle: 'Gumon olmoshlari (Herkes, Biri)',
        rules: {
            affirmative: {
                formula: 'herkes (hamma) / biri (biri/kimdir) / hepsi (barchasi) / bazıları (ba\'zilar)',
                example: 'Herkes derse katıldı. (Seni dışarıda biri bekliyor.)',
                usage: 'Kimligi yoki nimaligi aniq ma\'lum bo\'lmagan shaxs yoki narsalarni umumiy ravishda ko\'rsatish uchun ishlatiladi.',
                keywords: 'herkes, biri, hepsi, bazıları, birileri'
            },
            negative: {
                formula: 'hiç kimse / hiçbir şey + Olumsuz Fiil',
                example: 'Hiç kimse beni aramadı. (Masada hiçbir şey yok.)',
                usage: 'Inkor ma\'nosida "hiç kimse" (hech kim) yoki "hiçbir şey" (hech narsa) so\'zlari inkor fe\'llar bilan birga qo\'llaniladi.',
                keywords: 'hiç kimse ... yok, hiçbir şey ... değil'
            },
            interrogative: {
                formula: 'Belgisiz Zamir + Soru Eki ?',
                example: 'Herkes burada mı? (Biri kapıyı mı çaldı?)',
                usage: 'Gumon olmoshlari gap tarkibida kelib, oxirida savol yuklamasi orqali so\'roq qilinadi.',
                keywords: 'kimse var mı?, hepsi mi?'
            }
        }
    },
    {
        id: 'tr-kendilik-zamiri',
        title: 'Dönüşlülük Zamiri (Kendi)',
        category: 'others',
        subtitle: 'O\'zlik olmoshi (Kendi)',
        rules: {
            affirmative: {
                formula: 'kendi + Egalik Eki (kendim, kendin, kendi, kendimiz, kendiniz, kendileri)',
                example: 'Bu resmi kendim yaptım. (Kendi evine gitti.)',
                usage: 'Harakat subyektining o\'zini urg\'ulash yoxud harakatning subyektning o\'ziga qaytishini ko\'rsatishda ishlatiladi.',
                keywords: 'kendim (o\'zim), kendin (o\'zing), kendi kendine (o\'z-o\'zidan)'
            },
            negative: {
                formula: 'kendi + Egalik Eki + değil',
                example: 'Bunu yapan kendisi değil.',
                usage: 'O\'zlikni inkor qilish uchun "değil" inkor so\'zi ishlatiladi.',
                keywords: 'kendim değilim'
            },
            interrogative: {
                formula: 'kendi + Egalik Eki + Soru Eki ?',
                example: 'Bunu kendin mi yazdın? (Kendisi mi söyledi?)',
                usage: 'Harakatning aynan shaxsning o\'zi tomonidan bajarilganiga ishonch hosil qilish uchun so\'rashda qo\'llaniladi.',
                keywords: 'kendin mi?, kendileri mi?'
            }
        }
    },
    {
        id: 'tr-kosul-cumleleri',
        title: 'Koşul Cümleleri (ise)',
        category: 'others',
        subtitle: 'Shart gaplar (ise)',
        rules: {
            affirmative: {
                formula: 'İsim/Sıfat/Fiil + -se / -sa (yoki "ise" alohida)',
                example: 'Hava güzelse yürürüz. (Çalışıyorsa başarılı olur.)',
                usage: 'Biror vaziyat yoki natijaning kelib chiqishini ma\'lum bir shartning bajarilishiga bog\'lovchi grammatik vosita.',
                keywords: 'eğer (agar), ise, yoksa (aks holda)'
            },
            negative: {
                formula: 'İsim/Sıfat + değilse / Fiil + -mezse / -mazsa',
                example: 'Evde değilse kütüphanededir. (Gelmezse başlarız.)',
                usage: 'Shartning bajarilmasligi holatini bildirishda otlar uchun "değilse", fe\'llar uchun esa inkor zamon va shart qo\'shimchasi ulanadi.',
                keywords: 'değilse (emas bo\'lsa), yapmazsa'
            },
            interrogative: {
                formula: 'Koşul Cümlesi + ana cümle soru eki',
                example: 'Yağmur yağarsa şemsiye alacak mısın?',
                usage: 'Shart qismiga emas, balki shartning natijasi bo\'lgan asosiy gapning oxiriga so\'roq ohangi yoki yuklamasi qo\'shiladi.',
                keywords: 'olursa ... mi?, gelirse ne olur?'
            }
        }
    }
];

const turkishExerciseDB = {
    'tr-simdiki-zaman': {
        scramble: [
            "Ben her gün Türkçe öğreniyorum",
            "Biz şu an sinemada film izliyoruz",
            "O her sabah süt içiyor",
            "Sen bugün neden okula gitmiyorsun ?",
            "Onlar bahçede futbol oynuyorlar",
            "Annem mutfakta lezzetli yemek yapıyor",
            "Siz şu an ne yapıyorsunuz ?",
            "Babam fabrikada çok yoğun çalışıyor",
            "Kardeşim odasında güzel kitap okuyor",
            "Bugün hava çok güzel yağmur yağıyor"
        ],
        identify: [
            "Ben şu anda ders çalışıyorum.",
            "Biz yarın akşam sinemaya gidiyoruz.",
            "O neden bizimle konuşmuyor?",
            "Siz de Türkçe öğreniyor musunuz?",
            "Çocuklar parkta neşeyle oynuyorlar.",
            "Şu an dışarıda kar yağıyor.",
            "Annem mutfakta çay demliyor.",
            "Babam işten eve geliyor.",
            "Kuşlar gökyüzünde çok güzel uçuyorlar.",
            "Tren istasyona şimdi yaklaşıyor."
        ]
    },
    'tr-genis-zaman': {
        scramble: [
            "Ben her sabah erken uyanırım",
            "O asla yalan söylemez",
            "Biz her hafta sonu pikniğe gideriz",
            "Sen boş zamanlarında ne yaparsın ?",
            "Babam akşamları gazete okur",
            "Kuşlar kışın sıcak ülkelere uçarlar",
            "Ben kahve içmem ama çay severim",
            "Siz de bizimle gelir misiniz ?",
            "Su yüz derecede kaynar",
            "Dünya güneşin etrafında döner"
        ],
        identify: [
            "Her sabah spor yaparım.",
            "O genellikle kitap okumayı sever.",
            "Babam sigara içmez.",
            "Benimle akşam yemeği yer misiniz?",
            "Kediler sütten çok hoşlanır.",
            "Biz her yaz Antalya'ya gideriz.",
            "Güneş doğudan doğar, batıdan batar.",
            "Siz hafta sonları çalışır mısınız?",
            "Onlar asla geç kalmazlar.",
            "İنسانlar nefes almadan yaşayamaz."
        ]
    },
    'tr-gecmis-zaman-di': {
        scramble: [
            "Dün akşam arkadaşımla sinemaya gittim",
            "Ödevimi bitirdim ve dışarı çıktım",
            "Biz geçen hafta İstanbul'a seyahat ettik",
            "Sen benim anahtarlarımı gördün mü ?",
            "O dün bize hiç gelmedi",
            "Sınav sonuçları dün açıklandı",
            "Onlar maçı kazanıp çok mutlu oldular",
            "Babam bana yeni bir bilgisayar aldı",
            "Gece boyunca çok şiddetli yağmur yağdı",
            "Telefonumu evde unuttum"
        ],
        identify: [
            "Dün akşam çok güzel bir film izledim.",
            "Araba anahtarını nereye koydun?",
            "Geçen sene universityden mezun oldum.",
            "Biz onunla dün kütüphanede karşılaştık.",
            "O dersine hiç çalışmadı.",
            "Yemekten sonra çay içtik.",
            "Öğretmen sınıfa girdi va ders başladı.",
            "Uçağımız iki saat önce indi.",
            "Onlar bu sabah erken yola çıktılar.",
            "Paketi dün kargoya verdim."
        ]
    },
    'tr-gecmis-zaman-mis': {
        scramble: [
            "Ali dün çok hastalanmış okula gelmemiş",
            "Ben uyurken deprem olmuş hiç duymadım",
            "Dün akşam cüzdanını otobüste düşürmüş",
            "Bizim takım maçı kazanmış çok sevindim",
            "Sınavı çok kolay geçmiş herkes geçmiş",
            "Annem küçükken çok yaramaz bir çocukmuş",
            "Eski zamanlarda buralar hep ormanmış",
            "Oraya gitmek için çok para harcamış",
            "Anahtarı evde unuttuğunu yolda anlamış",
            "Yeni bir ev satın almışlar hayırlı olsun"
        ],
        identify: [
            "Kardeşim dün gece çok ağlamış.",
            "O daha önce hiç Türkiye'ye gitmemiş.",
            "Duyduğuma göre sınav ertelenmiş.",
            "Mektup dün adrese ulaşmış.",
            "Meğer cüzdanımı evde unutmuşum.",
            "Onlar çoktan yola çıkmışlar.",
            "Filmi herkes çok beğenmiş.",
            "Telefonumun şarjı tamamen bitmiş.",
            "Öğretmen ödevleri kontrol etmiş mi?",
            "Dün gece dışarıda çok kar yağmış."
        ]
    },
    'tr-gelecek-zaman': {
        scramble: [
            "Yarın sabah erken yola çıkacağız",
            "Ben gelecekte doktor olacağım",
            "Sen de bizimle sinemaya gelecek misin ?",
            "Hafta sonu hava çok güzel olacak",
            "Biz yeni bir ev satın alacağız",
            "Onlar yarınki toplantıya katılmayacaklar",
            "Akşam saat sekizde seni arayacağım",
            "Bu projeyi haftaya bitireceğiz",
            "O bu akşam ders çalışacak",
            "Siz ne zaman tatile gideceksiniz ?"
        ],
        identify: [
            "Yarin İzmir'e uçacağım.",
            "Bu akşam dışarıda yemek yiyeceğiz.",
            "O sınavı kesinlikle kazanacak.",
            "Siz de bize katılacak mısınız?",
            "Onlar yeni bir işe başlayacaklar.",
            "Hava raporuna göre yarın yağmur yağacak.",
            "Gelecek ay taşınacağız.",
            "Bu konuyu sonra konuşacağız.",
            "Ödevlerimi akşama kadar bitireceğim.",
            "O bizimle bir daha konuşmayacak."
        ]
    },
    'tr-simdiki-zamanin-hikayesi': {
        scramble: [
            "Ben eskiden Ankara'da yaşıyordum",
            "Telefon çaldığında ben banyo yapıyordum",
            "O zamanlar her gün spor yapıyordum",
            "Biz seni dışarıda saatlerce bekliyorduk",
            "Sen neden dün beni dinlemiyordun ?",
            "Öğretmen sınıfa girdiğinde öğrenciler konuşuyorlardı",
            "Dün akşam elektrikler kesildiğinde kitap okuyordum",
            "Kardeşim küçükken çok süt içiyordu",
            "Siz o sırada nereye gidiyordunuz ?",
            "Yağmur yağarken biz yolda yürüyorduk"
        ],
        identify: [
            "Ben eskiden çok sigara içiyordum.",
            "Sen aradığında ben uyuyordum.",
            "O zamanlar Türkçe hiç bilmiyordu.",
            "Biz çocukken sokaklarda özgürce oynuyorduk.",
            "Öğretmen ders anlatırken o resim çiziyordu.",
            "Siz dün akşam ne yapıyordunuz?",
            "Onlar her hafta sonu pikniğe gidiyorlardı.",
            "Kar yağarken biz dışarıda yürüyorduk.",
            "Telefonum çaldığında yemek yiyordum.",
            "Kardeşim odasında ders çalışıyordu."
        ]
    },
    'tr-gereklilik-kipi': {
        scramble: [
            "Sınavı kazanmak için çok çalışmalıyım",
            "Her gün taze meyve yemeliyiz",
            "Sen de bizimle oraya gelmelisin",
            "Bugün mutlaka doktora gitmeliyim",
            "Yalan söylememelisin bu hiç doğru değil",
            "Biz çevremizi her zaman temiz tutmalıyız",
            "Onlar bu akşam erken uyumalılar",
            "Siz bu kitabı mutlaka okumalısınız",
            "Kırmızı ışıkta kesinlikle durmalıyız",
            "Ona gerçeği söylemeli miyim ?"
        ],
        identify: [
            "Derslerime daha çok çalışmalıyım.",
            "Yarın işe erken gitmeliyiz.",
            "Bence ona her şeyi anlatmalısın.",
            "Çocuklar bu saatte uyumalılar.",
            "Sağlığımız için spor yapmalıyız.",
            "Bu ilacı günde iki kez içmelisiniz.",
            "Yalan söylemekten vazgeçmelisin.",
            "Oraya gitmek için izin almalı mıyım?",
            "Öğretmeni dikkatlice dinlemeliyiz.",
            "Bu akşam dışarı çıkmamalıyım."
        ]
    },
    'tr-dilek-sart-kipi': {
        scramble: [
            "Keşke benim de çok param olsa",
            "Eğer yağmur yağarsa dışarı çıkmayız",
            "Sen de bizimle gelsen çok mutlu oluruz",
            "Keşke dün onunla konuşsaydım",
            "Hava güzel olsa pikniğe gideriz",
            "Eğer ders çalışırsan sınavı geçersin",
            "Keşke şimdi güzel bir tatilde olsam",
            "Zamanım olsa sana kesinlikle yardım ederdim",
            "Eğer acıkırsan mutfakta yemek var",
            "Keşke o da bizimle gelseydi"
        ],
        identify: [
            "Keşke benim de bir arabam olsa.",
            "Eğer çok çalışırsan başarılı olursun.",
            "Hava güzel olursa yürüyüşe çıkarız.",
            "Keşke dün akşam sana inansaydım.",
            "Sen de gelsen çok eğleniriz.",
            "Param olursa yeni bir ev alacağım.",
            "Keşke şimdi onun yanında olsaydım.",
            "Eğer istersen sana yardım edebilirim.",
            "Vaktim olsaydı kesinlikle gelirdim.",
            "Keşke öğretmen bugün ödev vermese."
        ]
    },
    'tr-yeterlik-fiili': {
        scramble: [
            "Ben çok güzel Türkçe konuşabilirim",
            "Sen bu ağır kutuyu kaldırabilir misin ?",
            "O maalesef bugün bizimle gelemez",
            "Biz bu zor soruyu çözebiliriz",
            "Burada araba park edemezsiniz yasaktır",
            "Lütfen pencereyi biraz açabilir misiniz ?",
            "Ben yarın erken uyanamam çok uykum var",
            "Onlar bu projeyi zamanında bitirebilirler",
            "Siz de bu şarkıyı söyleyebilir misiniz ?",
            "Bugün belki çok kar yağabilir"
        ],
        identify: [
            "Ben iki yabancı dil konuşabilirim.",
            "Bu akşam size gelebilirim.",
            "Lütfen bana yardım edebilir misiniz?",
            "O bu kadar kısa sürede yazamaz.",
            "Biz bu sorunu kolayca çözebiliriz.",
            "Burada sigara içemezsiniz.",
            "Bugün öğleden sonra yağmur yağabilir.",
            "Bu kutuyu tek başıma taşıyamam.",
            "Onlar sınavı kolayca geçebilirler.",
            "Bunu bana tekrar anlatabilir misiniz?"
        ]
    },
    'tr-istek-kipi': {
        scramble: [
            "Bugün sinemaya yeni bir filme gidelim",
            "Sana yardım edeyim sen hiç yorulma",
            "Akşam hep beraber güzel bir yemek yiyelim",
            "Lütfen biraz sessiz olayım çok işim var",
            "Hadi dışarı çıkıp temiz hava alalım",
            "Bu konuyu yarın uzun uzun konuşalım",
            "Sana harika bir Türk kahvesi yapayım",
            "Biz de bu akşam maça gidelim mi",
            "Yarın sabah erkenden yola çıkalım",
            "Bu güzel şarkıyı beraber söyleyelim"
        ],
        identify: [
            "Hadi hemen sinemaya gidelim.",
            "Sana yardım edeyim mi?",
            "Yarın tatile beraber çıkalım.",
            "Biraz odamda dinleneyim.",
            "Bugün yalan söylemeyeyim.",
            "Bize ne zaman gelelim dersin?",
            "Hadi Türkçe pratik yapalım.",
            "Bu kitabı ben okuyayım.",
            "Sana bir bardak çay alayım.",
            "Dışarıda akşam yemeği yiyelim."
        ]
    },
    'tr-emir-kipi': {
        scramble: [
            "Lütfen kapıyı kapat ve hemen otur",
            "Derste yüksek sesle asla konuşma",
            "Söyle ona yarın sabah buraya gelsin",
            "Beni burada sessizce bekleyin sakın gitmeyin",
            "Odanı hemen topla ve dersine çalış",
            "Lütfen bize yardım edin çok zor durumdayız",
            "Onlar da bu akşam bizimle gelsinler",
            "Bana hemen gerçeği söyle yalan konuşma",
            "Bu kutuları hemen depoya taşıyın",
            "Acele et geç kalıyoruz tren kalkacak"
        ],
        identify: [
            "Lütfen hemen buraya gelin.",
            "Derste asla gürültü yapma!",
            "Odanı bugün mutlaka temizle.",
            "O da bizimle sinemaya gelsin.",
            "Sakın yalan söyleme!",
            "Bana telefonumu getirir misin?",
            "Kapıyı kapatınız lütfen.",
            "Çocuklar bahçede beklesinler.",
            "Bunu hemen şimdi yap!",
            "Burada asla sigara içmeyiniz."
        ]
    },
    'tr-genis-zamanin-hikayesi': {
        scramble: [
            "Eskiden her sabah erken uyanır spor yapardım",
            "Küçükken hiç sebze yemezdim hep ağlardım",
            "O zamanlar her hafta sonu sinemaya giderdik",
            "Babam gençliğinde çok futbol oynardı",
            "Sen de eskiden çok kitap okur muydun",
            "Biz çocukken sokaklarda özgürce oynardık",
            "Öğretmenimiz bize her gün masal anlatırdı",
            "Onlar eskiden burada yaşarlardı sonra taşındılar",
            "Ben hiç yalan söylemezdim çok dürüsttüm",
            "Annem eskiden çok lezzetli börekler yapardı"
        ],
        identify: [
            "Eskiden her gün süt içerdim.",
            "O küçükken hiç ağlamazdı.",
            "Biz çocukken bu parkta oynardık.",
            "Babam gençken çok seyahat ederdi.",
            "Sen de eskiden piyano çalar mıydın?",
            "Genellikle akşamları erken uyurlardı.",
            "Küçükken hiç ıspanak yemezdim.",
            "O zamanlar her şey çok ucuzdu.",
            "Öğretmenimiz bize yardım ederdi.",
            "Biz her yaz Antalya'ya giderdik."
        ]
    },
    'tr-gelecek-zamanin-hikayesi': {
        scramble: [
            "Dün akşam sana gelecektim ama işim çıktı",
            "Ben aslında yeni bir araba satın alacaktım",
            "Sen de bizimle tatile gelecek miydin",
            "Biz dün buluşacaktık ama o unuttu",
            "O sınavı kazanacaktı ama hiç çalışmadı",
            "Onlar maçı izleyeceklerdi ama elektrik kesildi",
            "Sana gerçeği söyleyecektim ama çok korktum",
            "Dün mektubu gönderecektim ama postaneye gidemedim",
            "Bu işi geçen hafta bitirecektik maalesef kaldı",
            "Siz dün akşam bizi arayacak mıydınız"
        ],
        identify: [
            "Dün sana telefon edecektim ama vaktim olmadı.",
            "Biz dün akşam sinemaya gidecektik.",
            "O sınavı kesinlikle kazanacaktı.",
            "Sen de bizimle kalacak mıydın?",
            "Aslında dün yola çıkacaktık.",
            "Sana bir hediye alacaktım.",
            "Onlar yeni ev alacaklardı ama vazgeçtiler.",
            "Maçı kazanacaktık ama şansımız yaver gitmedi.",
            "Bu projeyi dün teslim edecektim.",
            "Siz dün toplantıya katılacak mıydınız?"
        ]
    },
    'tr-durum-ekleri': {
        scramble: [
            "Ben şu an evde güzelce dinleniyorum",
            "Yarın sabah erkenden okula gideceğim",
            "Kardeşim marketten taze ekmek ve süt aldı",
            "Lütfen bu ağır kitabı masanın üzerine koy",
            "Biz her yaz deniz kenarında tatil yaparız",
            "Siz dün akşam saat kaçta eve döndünüz",
            "Babam işten eve çok geç döndü",
            "Onlar sokakta neşeyle oyun oynuyorlar",
            "Köpek bahçede büyük bir kemik kemiriyor",
            "Kalemimi dün okulda arkadaşımdan geri aldım"
        ],
        identify: [
            "Kitabı kütüphaneden aldım.",
            "Annem şu an mutfakta yemek pişiriyor.",
            "Yarın akşam Ankara'ya gideceğiz.",
            "Lütfen çöpleri kutuya atın.",
            "Cüzdanımı masanın üzerinde unuttum.",
            "Biz dün akşam sinemadan döndük.",
            "Siz nerede yaşıyorsunuz?",
            "Köpek bahçede hızla koşuyor.",
            "Ona doğum gününde saat aldım.",
            "Otobüsten inip metroya bindim."
        ]
    },
    'tr-iyelik-ekleri': {
        scramble: [
            "Benim yeni arabam kırmızı renkli",
            "Senin evin okula gerçekten çok yakın",
            "Onun babası hastanede başhekim olarak çalışıyor",
            "Bizim öğretmenimiz çok kibar ve bilgili bir insan",
            "Sizin çantanız dün nerede kalmış",
            "Onların bahçesi çok büyük ve çiçeklerle dolu",
            "Benim akıllı telefonumun şarjı tamamen bitti",
            "Senin kurşun kalemin masanın altında duruyor",
            "Bizim evimiz harika bir deniz manzaralıdır",
            "Onun annesi çok güzel yemekler pişirir"
        ],
        identify: [
            "Benim çantam masanın altında.",
            "Senin kardeşin kaç yaşında?",
            "Onun köpeği çok sevimli.",
            "Bizim okulumuz şehre çok uzak.",
            "Sizin telefonunuz çalıyor.",
            "Onların evi çok geniş.",
            "Benim gözlerim yeşil renklidir.",
            "Senin fikrin gerçekten harika.",
            "Onun odası çok temiz va düzenli.",
            "Bizim arabamız çok hızlı gidiyor."
        ]
    },
    'tr-cogul-eki': {
        scramble: [
            "Kitaplar masanın üzerinde düzgünce duruyor",
            "Çocuklar parkta neşeyle top oynuyorlar",
            "Ağaçlar ilkbaharda çok güzel çiçek açar",
            "Öğrenciler sınıfta sessizce öğretmeni bekliyorlar",
            "Kuşlar gökyüzünde sürü halinde uçuyorlar",
            "Bu renkli kalemler senin mi",
            "Evler kışın çok soğuk oluyor",
            "Kadınlar konuşurken erkekler dikkatle dinliyor",
            "Yıldızlar geceleri gökyüzünde çok güzel parlar",
            "Bu sulu elmalar gerçekten çok tatlı"
        ],
        identify: [
            "Kalemler çantamın içinde.",
            "Öğrenciler bahçede koşuyorlar.",
            "Çiçekler ilkbaharda açar.",
            "Bu kitaplar kütüphaneye ait.",
            "Kuşlar sıcak ülkelere uçtular.",
            "Kediler sokakta oynuyorlar.",
            "Evler çok pahalı olmuş.",
            "Onlar bizi bekliyorlar.",
            "Çocuklar odalarında uyudular.",
            "Meyveler vitamin deposudur."
        ]
    },
    'tr-edilgen-cati': {
        scramble: [
            "Dün okuldaki bütün sınıflar temizlendi",
            "Bu güzel mektup onun tarafından yazıldı",
            "Hırsız dün polisler tarafından yakalandı",
            "Yeni köprü iki yılda başarıyla tamamlandı",
            "Lezzetli yemekler akşam yemeği için hazırlandı",
            "Zor sınav soruları dün gece basıldı",
            "Sınıfın kapısı dün akşam kilitlendi",
            "Tüm faturalar dün bankadan ödendi",
            "Bu araba geçen sene tamir edildi",
            "Eski binalar belediye tarafından yıkıldı"
        ],
        identify: [
            "Kapı dün gece kilitlendi.",
            "Mektup adrese teslim edildi.",
            "Bu ev geçen sene inşa edildi.",
            "Yerler sabah erkenden silindi.",
            "Sınav sonuçları nihayet açıklandı.",
            "Tüm hazırlıklar tamamlandı.",
            "Bu kitap binlerce kez okundu.",
            "Toplantı yarına ertelendi.",
            "Hırsız dün yakalandı.",
            "Yemekler masaya servis edildi."
        ]
    },
    'tr-ulaclar': {
        scramble: [
            "Gidip marketten ekmek va süt aldım",
            "Ağlayarak odasına koştu ve kapıyı kapattı",
            "Eve gelince lütfen hemen beni telefonla ara",
            "Hiç durmadan saatlerce ders çalıştı yoruldu",
            "Konuşarak sorunlarımızı kolayca halledebiliriz bence",
            "Kitap okuyarak yeni kelimeler öğrendim",
            "Sınavı kazanınca hepimiz çok mutlu olduk",
            "Ödevini bitirip hemen dışarı oynamaya çıktı",
            "Bize haber vermeden erkenden yola çıkmışlar",
            "Gülerek bana baktı va el salladı"
        ],
        identify: [
            "Gidip cüzdanımı masadan aldım.",
            "Koşarak otobüse yetişmeye çalıştı.",
            "Eve gelince ellerini güzelce yıka.",
            "Hiç sıkılmadan beni dinledi.",
            "Ödevini yapıp hemen uyudu.",
            "Çok çalışarak sınavı kazandı.",
            "Gülerek yanımıza geldi.",
            "Güneş doğunca yola çıktık.",
            "Bize sormadan dışarı çıkma.",
            "Soruyu bilince öğretmen sevindi."
        ]
    },
    'tr-sifat-fiiller': {
        scramble: [
            "Parkta koşan küçük çocuk aniden düştü",
            "Senin okuduğun bu kitap gerçekten çok güzel",
            "Gelecek ay yeni bir eve taşınacağız",
            "Sınıfta konuşmayan öğrencileri öğretmen çok sever",
            "Benim bilmediğim birçok zor konu var",
            "Dün beni arayan kişi Ali miydi",
            "Onun yazdığı mektubu henüz okumadım",
            "Kırılan bardağı çöpe hemen fırlattım",
            "Söylediğin sözleri asla unutmayacağım söz",
            "Tanıdığım bir doktor bana bu ilacı verdi"
        ],
        identify: [
            "Koşan adam aniden yere yığıldı.",
            "Bana verdiğin kitabı çok beğendim.",
            "Gelecek hafta tatile gideceğiz.",
            "Ağlayan bebeği annesi kucağına aldı.",
            "Geçen yıl yaptığım hataları tekrarlamayacağım.",
            "Yazılan mektupları postacı götürdü.",
            "Gördüğüm rüyayı hemen anlattım.",
            "Sınavda çıkacak konuları biliyorum.",
            "Beni seven insanları hiç unutmam.",
            "Kırık sandalyeyi bahçeye koyduk."
        ]
    },
    'tr-edatlar': {
        scramble: [
            "Senin gibi çalışkan bir insan görmedim",
            "Buz kadar soğuk bir su içtim hastalandım",
            "Bu güzel hediyeyi senin için aldım",
            "Bana göre bu soru hiç zor değil",
            "Akşama kadar kütüphanede ders çalıştık",
            "Evimiz okula kadar çok uzak mesafede",
            "Cennet gibi güzel bir vatanımız var",
            "Bu zor karar bana göre çok doğru",
            "Babam için yeni bir gömlek satın aldım",
            "Sabaha kadar heyecanla güzel kitap okudum"
        ],
        identify: [
            "Babam gibi cesur olmak istiyorum.",
            "Deniz kadar mavi gözleri vardı.",
            "Bu ders benim uchun çok önemli.",
            "Bana göre Türkçe öğrenmek kolay.",
            "Okula kadar yaya olarak yürüdük.",
            "Gül gibi güzel bir yüzü var.",
            "Senin için yeni bir kalem aldım.",
            "Akşama kadar bahçede çalıştık.",
            "Onun kadar zengin bir adam yok.",
            "Sınava göre bu konular daha zor."
        ]
    },
    'tr-karsilastirma': {
        scramble: [
            "Bu yeni araba eskisinden daha hızlı",
            "Türkiye'nin en büyük şehri İstanbul'dur bence",
            "Benim kardeşim benden daha uzun boylu",
            "Sınıfımızın en çalışkan öğrencisi dün hastalandı",
            "Türkçe Rusçadan daha kolay bir dildir",
            "En pahalı bilgisayarı satın almak istiyor",
            "Bu film diğerinden çok daha sürükleyici",
            "Dünyanın en yüksek dağı Everest dağıdır",
            "Ona göre bu iş çok daha kolay",
            "Yaz mevsimi kış mevsiminden daha güzel"
        ],
        identify: [
            "Uçak trenden daha hızlıdır.",
            "Dünyanın en zengin insanı kim?",
            "Bugün dünden daha soğuk.",
            "Bu bizim en iyi arkadaşımız.",
            "Türkçe öğrenmek düşündüğümden daha kolay.",
            "En güzel çiçek güldür.",
            "Sizin eviniz bizimkinden daha büyük.",
            "En pahalı elbiseyi o aldı.",
            "O benden daha genç görünüyor.",
            "Sınıfın en tembel öğrencisi o."
        ]
    },
    'tr-baglaclar': {
        scramble: [
            "Çok ders çalıştım çünkü yarın sınavım var",
            "Oraya gittim ama onu evde bulamadım",
            "Ne kitap okuyor ne de ders çalışıyor",
            "Hem Türkçe hem de İngilizce konuşabiliyor",
            "Dün akşam elektrikler kesildi ve karanlık oldu",
            "Yarın sinemaya veya tiyatroya gitmek istiyorum",
            "Seni aradım fakat telefonun kapalıydı maalesef",
            "Dışarı çıkacaktım ama çok yağmur yağıyordu",
            "Ne beni aradı ne de mesaj gönderdi",
            "Spor yapıyor çünkü sağlıklı kalmak istiyor"
        ],
        identify: [
            "Okula gidemedim çünkü çok hastaydım.",
            "Onu aradım ama cevap vermedi.",
            "Hem annesini hem babasını davet etti.",
            "Ne yemek yedi ne su içti.",
            "Yarın Türkçe veya İngilizce çalışacağım.",
            "Seni seviyorum ama sana inanmıyorum.",
            "Kitap okudu ve sonra hemen uyudu.",
            "Param yoktu yoksa kesinlikle alırdım.",
            "Çok yorgundu fakat çalışmaya devam etti.",
            "Ne ders çalışıyor ne oyun oynuyor."
        ]
    },
    'tr-dolayli-anlatim': {
        scramble: [
            "Ali yarın okula kesinlikle geleceğini söyledi",
            "O bana kitap okumayı çok sevdiğini belirtti",
            "Öğretmen yarın sınav yapacağını bize duyurdu",
            "Annem bana odamı hemen toplamamı söyledi",
            "Bizimle sinemaya gelip gelmeyeceğini bana sordu",
            "Doktor bana günde iki litre su içmemi söyledi",
            "Ödevini yapıp yapmadığını bana merakla sordu",
            "Onunla bir daha asla konuşmayacağını belirtti",
            "Yarın tatile gideceklerini arkadaşlarına söyledi",
            "Benimle Türkçe pratik yapmak istediğini bildirdi"
        ],
        identify: [
            "Ali bugün çok yorgun olduğunu söyledi.",
            "Öğretmen yarın ders yapılmayacağını belirtti.",
            "Bana ödevimi yapıp yapmadığımı sordu.",
            "Babam eve erken gelmemi söyledi.",
            "Bizimle gelmek isteyip istemediğini sordu.",
            "Sınavı kazandığını herkese duyurdu.",
            "Oraya gitmeyeceğini açıkça söyledi.",
            "Bana nereye gideceğimi sordu.",
            "O konuyu çok iyi bildiğini belirtti.",
            "Yarın sinemaya gideceklerini söylediler."
        ]
    },
    'tr-cift-fiiller': {
        scramble: [
            "Lütfen şu bulaşıkları hemen yıkayıver arkadaşım",
            "Siz önden gidedurun ben arkadan yetişirim",
            "Korkudan ne yapacağını bilemeyip donakaldı öylece",
            "Bu mektubu hemen postaya veriver çok acele",
            "O gidedursun biz burada biraz dinlenelim",
            "Soru karşısında şaşırıp öylece bakakaldı zavallı",
            "Lütfen bana bir bardak su getiriver",
            "Sen yazadur ben konuyu sana anlatırım",
            "Kuş aniden kafesten uçup gidiverdi gökyüzüne",
            "Biz çalışaduralım o tatil yapsın bakalım"
        ],
        identify: [
            "Bunu benim için hemen yapıver.",
            "Siz ders çalışadurun, ben geliyorum.",
            "Aniden karşısına çıkınca bakakaldı.",
            "Lütfen kapıyı kapatıver.",
            "Onlar gidedursunlar, biz bekleriz.",
            "Kuş ellerimden uçup gidiverdi.",
            "Sen bunu yazadur, ben kontrol ederim.",
            "Soruyu görünce öylece donakaldı.",
            "Hemen bana bir çay dolduruver.",
            "Biz burada bekleyeduralım, o uyusun."
        ]
    },
    'tr-belgisiz-zamirler': {
        scramble: [
            "Herkes dün akşamki toplantıya heyecanla katıldı",
            "Seni dışarıda okul kapısında biri bekliyor",
            "Masadaki lezzetli elmaların hepsi kırmızı renkte",
            "Bazıları futbol oynamayı basketboldan çok sever",
            "Hiç kimse bana bu zor sorunun cevabını söylemedi",
            "Kutunun içinde hiçbir şey yok bomboş duruyor",
            "Birileri bahçede yüksek sesle şarkı söylüyor",
            "Öğrencilerin birkaçı dün derse hiç gelmedi",
            "Herkes Türkçe öğrenmek için çok gayret ediyor",
            "Sana söyleyecek hiçbir şeyim kalmadı artık"
        ],
        identify: [
            "Herkes sınıfta sessizce oturuyordu.",
            "Seni kütüphanede biri sordu.",
            "Elmaların hepsi çürük çıktı.",
            "Bazıları sinemaya gitmeyi sevmez.",
            "Hiç kimse gerçeği bilmiyordu.",
            "Kutuda hiçbir şey bulamadım.",
            "Birileri kapıyı hızlıca vurdu.",
            "Öğrencilerin birkaçı ödev yapmamış.",
            "Herkes bugün çok neşeli görünüyor.",
            "Bana hiçbir şey söylemedi."
        ]
    },
    'tr-kendilik-zamiri': {
        scramble: [
            "Bu güzel resmi kendi ellerimle yaptım",
            "O her gün kendi evine gidip dinleniyor",
            "İnsan bazen kendi kendine konuşur ve rahatlar",
            "Bu zor ödevi kendin mi yazdın gerçekten",
            "Biz kendi işimizi kendimiz kolayca yaparız",
            "Siz kendi odanızı neden hiç temizlemiyorsunuz",
            "Onlar kendi arabalarını geçen hafta sattılar",
            "Bunu yapan kişi kesinlikle kendisi değil",
            "Kendi fikrimi sana açıkça söylemek istiyorum",
            "Kendi kendine Türkçe öğrenmeye çalışıyor aferin"
        ],
        identify: [
            "Bu resmi kendim çizdim.",
            "O her zaman kendi evinde ders çalışır.",
            "Kendi kendime konuşuyordum.",
            "Bunu kendiniz mi yazdınız?",
            "Biz kendi arabamızı temizledik.",
            "Siz kendi işinize bakınız lütfen.",
            "Onlar kendi hatalarını kabul ettiler.",
            "Bunu söyleyen kendisi değil.",
            "Kendi çantamı evde unuttum.",
            "Kendine yeni bir telefon aldı."
        ]
    },
    'tr-kosul-cumleleri': {
        scramble: [
            "Hava bugün güzel olursa dışarıda yürürüz",
            "Eğer ders çalışırsan sınavı kesinlikle geçersin",
            "Evde değilse mutlaka kütüphanede ders çalışıyordur",
            "Yağmur yağarsa yanına şemsiyeni almayı unutma",
            "Zamanın varsa bana biraz yardım edebilir misin",
            "Oraya gitmezsen o sana çok darılır gücenir",
            "Bunu kendin yazdıysan gerçekten çok başarılısın",
            "Param olursa gelecek sene ev satın alacağım",
            "Eğer istersen yarın beraber sinemaya gidebiliriz",
            "Öğretmen kızarsa bir daha derse geç kalmam"
        ],
        identify: [
            "Hava güzel olursa yürüyüşe çıkarız.",
            "Çok çalışırsan başarılı olursun.",
            "Evde yoksa iş yerindedir.",
            "Yağmur yağarsa maçı iptal ederiz.",
            "Vaktin varsa bir kahve içelim mi?",
            "Gelmezsen çok üzüleceğim.",
            "Kendin yaptıysan tebrik ederim.",
            "Param olursa araba alacağım.",
            "İstersen sana yardım edebilirim.",
            "Öğretmen sorarsa gerçeği söyle."
        ]
    }
};
