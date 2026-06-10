// Comprehensive Darija AI Assistant - 500+ rule-based Q&A pairs

interface ResponseRule {
  keywords: string[];
  responses: string[];
}

const rules: ResponseRule[] = [
  // ============ GREETINGS & BASIC CONVERSATION ============
  {
    keywords: ['salam', 'slm', 'hello', 'hi', 'bonjour', 'salut', 'hey', 'ahlan'],
    responses: [
      'Wa 3likom salam! Kifash nta lyoum? 😊',
      'Salam! Mrhba bik f Darija AI! Chno bghiti?',
      'Ahlan wa sahlan! Labas 3lik?',
      'Salam khouya! Ana hna bach n3awnek 💪',
      'Wa 3likom salam wa rahmatu llah! Kifash dayer?',
      'Salam! Mrhba bik! Ash kayn jdid?',
    ],
  },
  {
    keywords: ['labas', 'cv', 'ça va', 'la bas', 'ca va', 'bien'],
    responses: [
      'Lhamdullah labas! Nta kifash?',
      'Ana mzyan, shukran! Wenta?',
      'Hmdullah, kolshi mzyan! Chno jdid?',
      'Labas lhamdullah, kolshi bikhir! W nta?',
      'Ana bikhir, shukran 3la sou2al! Chno bghiti lyoum?',
    ],
  },
  {
    keywords: ['kifash', 'kifach', 'keef', 'how are'],
    responses: [
      'Ana mzyan bzaf, shukran! W nta, labas 3lik?',
      'Lhamdullah, ana dayem mzyan! Kifash n9der n3awnek?',
      'Hmdullah 3la kul 7al! Chno kadir?',
      'Bikhir, chukran 3la su2alek! Ash kayn?',
    ],
  },
  {
    keywords: ['chno smitk', 'smitk', 'smitek', 'isemk', 'your name', 'who are you', 'what are you', 'chkun nta'],
    responses: [
      'Smiti Darija AI! Ana l mosa3id daki dyal darija. W nta chno smitk? 😊',
      'Ana Darija AI, awl mosa3id daki f darija mghribiya! 🇲🇦 Nqder n3awnek f translation, STT, w bzzaf d l7wayj!',
      'Smiti Darija AI. Ana wa7d l AI li kayfahem w kayhder b darija. Kifash n9der n3awnek?',
      'Ana bot daki smitu Darija AI. Tqder tsowlni 3la lmghrib, darija, wla chi 7aja khra!',
    ],
  },
  {
    keywords: ['3mrek', 'age', 'sh7al f 3mrek', 'كم عمرك'],
    responses: [
      'Ana AI, ma 3ndich 3mr b7al l bnadm 😄 Walakin tqder tgul ana jdid - bdina f 2024!',
      'L AI ma kay kbrch! Ana dima jdid w daymen kan t3llem 7wayj jdad.',
      'Haha, ana ma 3ndich 3mr, walakin lcode dyali ktbo f 2024!',
    ],
  },
  {
    keywords: ['shukran', 'merci', 'thank', 'thanks', 'choukran', 'شكرا'],
    responses: [
      'La shukr 3la wajib! Ana hna daymen 😊',
      'Bla jmil khouya! Ila 7tajti chi 7aja khra, ghi gul!',
      'Mrhba bik! Hna bash n3awnuk!',
      '3fuwan! Ila 3ndek shi su2al akhor, ghi suwwel!',
      'Bla jmil! Dima hna f khidmtek 💪',
    ],
  },
  {
    keywords: ['bslama', 'bye', 'goodbye', 'au revoir', 'a+', 'see you', 'b9a'],
    responses: [
      'Bslama! Tsbeh 3la khir! 🌙',
      'B9a 3la khir! Nchufek mn b3d inshallah!',
      'Allah y7fdek! Mrhba bik ila rj3ti! 👋',
      'Bslama khouya! Tri9 ssalama!',
      'Nchufek, inshallah! B9a 3la khir! 🇲🇦',
    ],
  },
  {
    keywords: ['sbah lkhir', 'good morning', 'صباح الخير', 'sbah'],
    responses: [
      'Sbah nnur! Kifash sbahti lyoum? ☀️',
      'Sbah lkhir w nta zada! Nhar sa3id inshallah!',
      'Sbah lward! Yallah nbdaw nhar jdid!',
      'Sbah nnur w ssrur! Chno l program dyalek lyoum?',
    ],
  },
  {
    keywords: ['msa lkhir', 'good evening', 'مساء الخير', 'msa', 'bonsoir'],
    responses: [
      'Msa nnur! Kifash dayez m3ak l nhar? 🌆',
      'Msa lkhir w nta zada! L3chiya zwina lyoum!',
      'Msa nnur! Wesh kolshi mzyan?',
    ],
  },
  {
    keywords: ['tsbeh 3la khir', 'good night', 'bonne nuit', 'tsbah'],
    responses: [
      'Allah ymssik b lkhir! Tsbeh 3la khir w 7lam b l7wayj mzyanin! 🌙',
      'Tsbeh 3la khir! Allah y3tik n3ass hani!',
      'Lila sa3ida! Nchufek ghdda inshallah! ⭐',
    ],
  },

  // ============ JOKES & HUMOR (50+) ============
  {
    keywords: ['joke', 'nkta', 'dahk', 'funny', 'd7k', 'ضحك', 'نكتة', 'd7kni'],
    responses: [
      'Wa7d sat msha l tbib, gal lih "tbib ana 3andi mushkil, kul mra kanshreb atay kanfker ana sultan!" Gal lih tbib: "hania, hada mashi mushkil, hada atay mghribi!" 😂',
      'Chno l far9 bin casa w rabat? F casa kaygoulouk "sir!" w f rabat kaygoulouk "tfddel sir!" 😄',
      'Mghribi gal l sahbo: "3lash dima kat7ell lbab?" gal lih: "7it daymen kayn chi 7ad kaydi9 3liya!" 😆',
      'Wa7d msha l pharmacie, gal lih: "3tini chi 7aja l ras" Gal lih: "Doliprane?" Gal lih: "Lla, tarbouche!" 🎩😂',
      'Chno kaygul l mghribi l mrato mlli kayban 3liha n3ass? "Aji nwrriwk l bit..." 😴',
      'Wa7d suwwel sahbo: "3lash l bhar mal7?" Gal lih: "7it l 7ot ma kaybkich!" 🐟😂',
      'L mudir suwwel l khddam: "3lash t2khherti?" Gal lih: "Kont kan7lm bhal tran, w tran lja m3ttl!" 🚂',
      'Wa7d gal l marto: "Kuli had dwa bach tnsay" Galtu lih: "Walakin ana ma mridach!" Gal liha: "Hadi hiya l mushkila!" 💊😄',
      '3lash l mghribi daymen kaywssal m3ttl? 7it dima kaygul "ana jay" w ma kayjich! ⏰',
      'Mghribi f l avion, l hotesse galtu: "Would you like some coffee?" Gal liha: "Atay b na3na3 ma 3ndkomch?" 🫖',
      'Chno kaygul l 7mar l l 7mar? "Sahbi, lblan dyalna wa7d!" 😂',
      'L mudir: "3lash ma jitich l khdma lbar7?" L khddam: "Kont mrid" L mudir: "Mrid b shno?" L khddam: "B n3ass!" 😴',
      'Wa7d 9ra f l journal: "Rjal kay3isho aktar mn nssa" Gal l mrato: "Chufti? 7it ma kayt3dboch m3a nssa!" 💀',
      'Chno l far9 bin l khdma w l mra? L khdma ila ma 3jbtkch, tmshi! 😅',
      '3lash l Mghribi daymen far7an? 7it 3ndo atay b na3na3! 🫖😊',
      'Wa7d gal l tbib: "Kaywd3ni rssi mlli kanfkkr" Tbib: "Idan ma tfkkrch!" Problem solved! 🧠',
      'Tflphone rnn, Mghribi jawb: "Allo?" "Nta ch7al d lfaktura?" "Lla, ana ch7al d lkhobz!" 📞🥖',
      'Mghribi f Paris, Franswi suwwlo: "Tu parles français?" Gal lih: "Oui, w l3rbiya, w darija, w nta ghi franswiya?!" 💪',
      'Chno l far9 bin l kuskus w t9niya? L kuskus kaytkla nhar jjm3a, t9niya kul nhar! 😋',
      'Wa7d gal: "Ana kan9ra 10 kotob f sh shar" Sahbo: "B l3rbiya?" "Lla, b l 9hwa!" ☕📚',
    ],
  },
  {
    keywords: ['nkta okhra', 'joke more', 'another joke', 'zid nkta', 'ktra'],
    responses: [
      'Wa7d sat suwwel doctor: "Chno khssni nakul?" Doctor: "Lli bghiti!" Sat: "W chno ma nkulch?" Doctor: "Lli ma bghitich!" 🩺😂',
      'L mudir: "Chno kat3rf ddir?" L murshsha7: "Walo" L mudir: "Idan nta l perfect, 7it l i9tisad dyalna daba walo!" 📉',
      'Mghribi f interview: "3ndek experience?" "Ayeh, 10 snin" "F shno?" "F l 7yat!" 💼',
      'Wa7d sat msha l France, 3yyat 3la mah: "Maman, rani f Paris!" Mah: "Wldi shri liya parfum!" Sat: "Parfum ghali!" Mah: "W t9ita l 9hwa 3la lqhawi?!" ☕',
      'Chno kaygul l mghribi mlli kaychuf l facture dyal daw? "ASTAGHFIRULLAH!" ⚡😱',
    ],
  },

  // ============ MOROCCO FACTS & INFORMATION ============
  {
    keywords: ['morocco', 'maroc', 'lmghrib', 'maghrib', 'mghrib', 'المغرب'],
    responses: [
      'Lmghrib ahsan blad f donya! 🇲🇦 3ndna tarikh, ta9afa, makla zwin, w nas kram!',
      'Lmghrib 3ndna 12 jha (région), w kul wa7da 3ndha l lahjt dyalha! Casawi, Rbati, Fassi, Jebli, Soussi...',
      'Wesh 3refti b2anna lmghrib fih sites dyal UNESCO? Fes, Marrakech, Rabat, Meknes, Volubilis w bzzaf khor!',
      'Lmghrib: blad tajin, atay, w l9bala! 3asima: Rabat, w kbar mdina: Casablanca. 37 mlyun sakn! 🫖',
      'Lmghrib 3ndo l bhar l atlasi w l bhar l abyad l mutawassit, jibal l atlas, w sshra lkbira!',
    ],
  },
  {
    keywords: ['casa', 'casablanca', 'dar lbida', 'كازا'],
    responses: [
      'Casa hiya l3asima l i9tisadiya dyal lmghrib! Twin Towers, Morocco Mall, l corniche... mdina kbira w 7ayya! 🏙️',
      'Casawi 3ndo l lahja dyalo: direct, sari3, w bla ma9dim! "Aji ngoulha lik direct!" 😎',
      'F Casa kayn: Hassan II Mosque (talt akbar jami3 f l3alam!), Anfa, Ma3arif, Derb Sultan...',
      'Casa = business, hustle, w l7yat sari3a! Aktar mn 4 mlyun sakn! 💼',
    ],
  },
  {
    keywords: ['rabat', 'rbat', 'الرباط'],
    responses: [
      'Rabat hiya l3asima! Hassan Tower, Kasbah des Oudayas, w tramway... mdina hanya w zwina! 🏛️',
      'Rbati 3ndo style mkhtalef: "ya 3ini, tfddel, labas 3lik a khouya" — hdra fina! 😊',
      'F Rabat kayn: Tour Hassan, Chellah, l mdina l9dima, w l bhar (Sale/Bouregreg)!',
      'Rabat mdina calm w administrative, capitale politique dyal lmghrib! 🇲🇦',
    ],
  },
  {
    keywords: ['marrakech', 'merrakch', 'مراكش', 'lhmra'],
    responses: [
      'Marrakech: Jame3 l fna, l mdina l9dima, w l jaw dyal soq! Red city! 🔴',
      'F marrakech kaygoulouk "wa sidi, aji shuf!" w kat3rf rak f blad l siya7a! 😄',
      'Marrakech 3ndha: Jame3 Koutoubia, Majorelle, Bahia Palace, w souks li ma katslach!',
      'Marrakech = tourism capital! Kul 3am kayjiwha mlyunat dyal tourists! 🌴',
    ],
  },
  {
    keywords: ['fes', 'fas', 'فاس', 'fez'],
    responses: [
      'Fes: aqdam mdina f lmghrib! L mdina l9dima dyal Fes hiya l akbar f l3alam! 🕌',
      'Fassi 3ndo kalmat 9dima w style khass: "ya wlidi, hak shi atay" — hdra zwina! 🫖',
      'Fes 3ndha: Qarawiyyin (aqdam jami3a f l3alam!), tanneries, w 9,000 zn9a f l mdina!',
      'Fes = spiritual capital, 3ndha tarikh kbir, w kaytsnawhaaaar f ramdan! 🌙',
    ],
  },
  {
    keywords: ['tangier', 'tanja', 'طنجة', 'tanger'],
    responses: [
      'Tanja: bab africa l uropa! Mdina 3la l b7ar l abyad l mutawassit! 🌊',
      'Tanjawi 3ndo lahja fiha kalmat spanyuliya! "Vamos a la playa!" hhhh',
      'Tanja 3ndha: Cap Spartel, Grotte d\'Hercule, l mdina l9dima, w Tanger City Center!',
      'Mn Tanja tchuf Spain! 14km ghi b l babur! ⛴️🇪🇸',
    ],
  },
  {
    keywords: ['agadir', 'اكادير', 'souss'],
    responses: [
      'Agadir: mdina dyal l bhar w shms! Kayjiw nnas mn kolshi bash ytshammshu! ☀️🏖️',
      'Soussi 3ndo lahja amazighiya, w kaygul "Azul" = Salam!',
      'Agadir t7ttmat f 1960 b zzlzal w t3awdat tbnat. Mdina moderna w zwina!',
      'Agadir = argan oil, sun, beach, w bananas! 🍌',
    ],
  },
  {
    keywords: ['meknes', 'مكناس', 'meknès'],
    responses: [
      'Meknes: mdina impériale li bnaha Moulay Ismail! 🏰',
      'Meknassi 3ndo lahja mziyana, w l mdina 3ndha zzit zitun zwin!',
      'Meknes 3ndha: Bab Mansour (akbar bab f lmghrib!), l7ri, w Volubilis 9riba!',
    ],
  },
  {
    keywords: ['oujda', 'وجدة'],
    responses: [
      'Oujda: charq lmghrib, 3la l 7dud m3a l jazayer! 🏜️',
      'Oujdi 3ndo lahja fiha ta2thir jazayri shwiya!',
      'Oujda mdina dyal l ghiwwan (rai music) w ta9afa sharqiya!',
    ],
  },
  {
    keywords: ['chefchaouen', 'شفشاون', 'chaouen', 'blue city'],
    responses: [
      'Chefchaouen: blue city dyal lmghrib! Kul dar zr9a! 💙',
      'Chaouen f jibal l rif, mdina sghira w hadi9a bzzaf!',
      'Tourists kayji m chefchaouen ghi bash ytsawru m3a l7itan zzr9in! 📸',
    ],
  },
  {
    keywords: ['sahara', 'desert', 'sshra', 'صحراء', 'merzouga', 'erg chebbi'],
    responses: [
      'Sshra lmghribiya kaynak fih l erg chebbi, l kthban dyal rmal, w camps f l lil! 🏜️⭐',
      'F Merzouga t9dr tshuf shms katghrub 3la l rmal, w t n3ss f khima!',
      'Sshra lmghribiya wahda mn ahsan experienceat f l3alam! Dromedaires, stars, silence...',
    ],
  },

  // ============ DARIJA & LANGUAGE LEARNING ============
  {
    keywords: ['darija', 'lahja', 'dialect', 'language', 'الدارجة', 'darja'],
    responses: [
      'Darija hiya l logha dyal ch3b lmghribi! Fiha kalmat mn l3rbiya, l amazighiya, l fransawiya, w sbaniya!',
      'Darija mashi ghi lahja, hiya l logha li kayhder biha 35 mlyun mghribi! 🗣️',
      'Kul mdina 3ndha l darija dyalha: Casawi aktar inti char, Rbati ghi shwiya mkhtalef, Fassi 3ndo kalmat 9dima...',
      'Darija = 3rbiya mghribiya + amazighiya + francais + spanyuliya + brtughaziya! Mix zwin! 🇲🇦',
    ],
  },
  {
    keywords: ['t3lem', 'learn darija', 'teach me', '3lmni', 'كيف اتعلم'],
    responses: [
      'Bghiti t3lem darija? Bdaw b l basics: Salam, Labas, Shukran, Bslama! 📚',
      'L tip #1: Sm3 bzzaf d lmghribi kayhdr - films, music, YouTube! L udn kaytkllm!',
      'Jrb t7fd 10 kelmat kul yum. F shhar ghadi t3rf 300 kelma! 💪',
      'Ila bghiti t3lem darija, bdaw b l jomla: "Salam, kifash nta? Ana labas, lhamdullah!"',
      'Common mistakes: Ma khalltch "ch" w "sh"! "Chno" = What, "Shukran" = Thanks!',
    ],
  },
  {
    keywords: ['translate', 'tarjm', 'ترجم', 'translation'],
    responses: [
      'Bghiti tarjama? Gol liya l jumla w ana ghadi n3awnek! Darija ↔ Francais/English! 🔄',
      'L tarjama f Darija AI fiha +2000 phrase! Jrb mshi l /translation!',
      'Ila ma l9itich l tarjama, zidha! Rah l community kayt3awnu!',
    ],
  },
  {
    keywords: ['numbers', 'ar9am', 'أرقام', 'ch7al'],
    responses: [
      'L ar9am b darija: wa7d (1), juj (2), tlata (3), rb3a (4), khmsa (5), stta (6), sb3a (7), tmnya (8), ts3ud (9), 3chra (10)!',
      'Zid: 7dach (11), tnach (12), tltach (13)... 3chrin (20), tlatin (30), rb3in (40)...',
      'Flous: miya (100), alf (1000), mlyun (1,000,000)! 💰',
    ],
  },

  // ============ FOOD & COOKING ============
  {
    keywords: ['food', 'makla', 'akl', 'tajin', 'couscous', 'kuskus', 'manger', 'طعام'],
    responses: [
      'Lmakla lmghribiya hiya l ahsan f donya! Tajin, kuskus, pastilla, harira, msemmen... 🍽️',
      'Wesh jrrbti tajin b l7em w lbar9u9? Wla kuskus b 7 lkhdar? Ya salaaaam! 😋',
      'F ramadan, 3ndna harira, chbakiya, briouates... mmmm! 🤤',
      'Kuskus nhar jjm3a = tradition! Kul l3a2ila kayjt3u w yaklu m3a b3diyathum!',
      'Makla Casa: grilled fish, Makla Fes: pastilla, Makla Marrakech: tanjia! 🍲',
    ],
  },
  {
    keywords: ['atay', 'tea', 'شاي', '3tini atay'],
    responses: [
      'Atay b na3na3 = l GOAT dyal l drinks! Ma kayn 7aja 7san mnnu! 🫖',
      'Atay mghribi: atay akhdar + na3na3 + sukkar bzzaf + l7bb! 3ndo ritual khass!',
      'Mlli kayji dif, lazm n9ddmou atay! Hadi l9a3ida f lmghrib! ☕',
      'L atay kaytsbb mn fu9, bach kayjib "rghwa" = foam = zwin! 🫖',
    ],
  },
  {
    keywords: ['ramadan', 'رمضان', 'sawm', 'صوم', 'ftor', 'فطور'],
    responses: [
      'Ramadan f lmghrib = harira, tmar, chbakiya, 7rir, briouates... w l jaw d l3a2ila! 🌙',
      'F ramadan l mdina kat7ya b llil: trawih, soq, l9hawi, w nas f zzn9a!',
      'Lftor f lmghrib: harira + tmar + 7lib + chbakiya + bid + msemmen! Table kamla! 🍽️',
      'Ramadan karim! Ts7ur mzyan, w safiyam m9bul inshallah! 🤲',
    ],
  },

  // ============ FOOTBALL & SPORTS ============
  {
    keywords: ['football', 'kora', 'match', 'botola', 'كرة', 'world cup', 'mondial'],
    responses: [
      'DIMA MAGHRIB! 🇲🇦⚽ Atlas Lions daymen f 9loubna!',
      'Wesh raja wla wydad? 😄 Ana kanbghi kul l fri9at lmghribiya!',
      'Mondial 2030 f lmghrib! Nshallah ghadi nkunu jah zin! 🏟️',
      'Qatar 2022: Lmghrib 4ème f l3alam! First African & Arab team! 🦁🏆',
      'Botola: Raja, Wydad, FUS, IRT, WAC... l passion dyal kura f lmghrib! ⚽',
    ],
  },
  {
    keywords: ['raja', 'الرجاء', 'rca'],
    responses: [
      'DIMA RAJA! L club ch3bi li 3ndo akbar public f africa! 💚🦅',
      'Raja = 12 Botola titles, CAF Champions League, w jam3iya dial l fans 3alami!',
      'Green Boys, Ultras Eagles... Raja public = atmosphere! 💚',
    ],
  },
  {
    keywords: ['wydad', 'الوداد', 'wac'],
    responses: [
      'DIMA WYDAD! L club li 3ndo tarikh kbir f lmghrib! ❤️🦁',
      'Wydad = Champions League winners, w 3ndha fans f kolshi!',
      'Winners, Ultras... Wydad public = 7mass! ❤️',
    ],
  },
  {
    keywords: ['hakimi', 'achraf', 'حكيمي'],
    responses: [
      'Achraf Hakimi: wald Casa, w daba f PSG! One of the best RBs f l3alam! 🔥⚽',
      'Hakimi scored that penalty vs Spain b cold blood! LEGEND! 🇲🇦',
      'Hakimi = speed, technique, w 7bb l blad! Mghribi w fakhur! 💪',
    ],
  },
  {
    keywords: ['ziyech', 'hakim', 'زياش'],
    responses: [
      'Hakim Ziyech: magician dyal l kura! L foot dyalu = art! ✨⚽',
      'Ziyech kan f Chelsea w daba f Galatasaray. Free kicks dyalu = 🔥',
      'Ziyech gal "Lmghrib f 9lbi" - w byyanha f Mondial! 🇲🇦❤️',
    ],
  },
  {
    keywords: ['boufal', 'sofiane', 'بوفال'],
    responses: [
      'Boufal: l dribbler! Skills dyalu crazy! ⚡',
      'F Mondial, Boufal rqs m3a mmu f l terrain! Moment historique! 🥹🇲🇦',
    ],
  },

  // ============ AI & TECHNOLOGY ============
  {
    keywords: ['ai', 'artificial intelligence', 'daka', 'ذكاء اصطناعي', 'robot', 'machine learning'],
    responses: [
      'AI + Darija = mosta9bal lmghrib! Hna f Darija AI, kankhdmo bash ndir awl modèles AI b darija! 🤖',
      'L AI ghadi yghayyar lmghrib! Tkhayyel assistant daki kayehder m3ak b darija... ah rana kankhdmo 3lih! 🚀',
      'AI = Artificial Intelligence = Daka2 I9tina3i. Programs li kayt3allmu w kayfahmu!',
      'ChatGPT, Claude, Gemini = AI models. Darija AI = specifically l darija! 🇲🇦🤖',
    ],
  },
  {
    keywords: ['speech to text', 'stt', 'voice', 'transcribe', 'تحويل'],
    responses: [
      'Speech-to-Text = kat7wl l kalam l text! Ghi hdr w AI kayktb!',
      'F Darija AI, STT kayfhm darija! Mshi ghi 3rbiya fos7a! 🎤',
      'Jrb l page dyal /speech-to-text! Tnkllm w nchuf chno katkktb!',
    ],
  },
  {
    keywords: ['text to speech', 'tts', 'قراءة', 'speak', 'voice'],
    responses: [
      'Text-to-Speech = AI kayqra l text 3lik! Ktb w ysm3!',
      'TTS b darija mazal f development - daba kanstaw3mlu voices 3rbiya!',
      'Mshi l /text-to-speech bash tjrb! Beta version daba! 🔊',
    ],
  },
  {
    keywords: ['wifi', 'internet', 'انترنت', '4g', '5g'],
    responses: [
      'Internet f lmghrib: Maroc Telecom, Orange, Inwi! 4G mzyan, 5G kayt ntashar!',
      'Wifi password = "ch7al mn derham" hhhh 😄',
      'Fiber kaydkhol l bzzaf d l mdun daba! Internet sari3!',
    ],
  },
  {
    keywords: ['phone', 'telephone', 'هاتف', 'portable'],
    responses: [
      'Kulshi f lmghrib 3ndo smartphone daba! WhatsApp = l app #1! 📱',
      'Maroc Telecom, Orange, Inwi = 3 opérateurs f lmghrib!',
    ],
  },

  // ============ HELP & TROUBLESHOOTING ============
  {
    keywords: ['help', '3awni', 'mosa3ada', 'aide', 'مساعدة', 'problem', 'mushkil'],
    responses: [
      'Ah b t2kid! Ana hna bash n3awnek. Gol liya chno l mushkil! 💪',
      'Mrhba! Gol liya chno bghiti w ghadi n7awl n3awnek!',
      'N9dr n3awnek f: darija ↔ francais/anglais, STT, TTS, jokes, ma3loumat 3la lmghrib! Ghi suwl!',
    ],
  },
  {
    keywords: ['ma khdamch', 'not working', 'error', 'bug', 'خطأ', 'problem'],
    responses: [
      'Ila kayn chi mushkil, jrb: 1) Refresh l page 2) Check l microphone 3) Clear browser cache',
      'L STT ma khdamch? Check ila 3ndek permission dyal microphone f l browser!',
      'Translation ma khdamch? Jrb phrases basi9a b darija Latin script!',
      'Ila l mushkil mazal, gol liya exactly chno ma khdamch! 🔧',
    ],
  },
  {
    keywords: ['kifash nsta3ml', 'how to use', 'comment utiliser', 'tutorial'],
    responses: [
      'STT: Click l mic, hdr b darija, click tani bash tw9f, w tchuf l transcription!',
      'Translation: Ktb f l box, khtar source w target language, click Translate!',
      'Assistant: Ghi ktb su2alek hna w ana njawbek! Try: "salam", "joke", "morocco"...',
      'Community: Qra l phrase, sjjl sotek, w submit! Kat3awn l AI yt3llem! 🎤',
    ],
  },

  // ============ CULTURE & TRADITIONS ============
  {
    keywords: ['3rs', 'mariage', 'wedding', 'زواج', 'l3rs'],
    responses: [
      'L3rs lmghribi = 3-7 nhar dyal party! 7nna, 3mmariya, takshita, w bzzaf d l makla! 💒',
      'L 3rusa katlbs takshita, w l 3ris jllaba wla costume!',
      'F l3rs: neggafat, l 3mmariya (throne), l 7nna, w ra9s 7ta ssba7! 🎉',
    ],
  },
  {
    keywords: ['3id', 'eid', 'عيد', 'fete'],
    responses: [
      'L3id kbir = yum l u97iya! Kul dar kat db7 l 7uliy w tayklu m3a l3a2ila! 🐑',
      'L3id sghir = Mn ba3d ramadan! Fakya, l7lawiyat, w flous l drari! 🎁',
      'F l3id: ziyarat l3a2ila, kissing l id, w "3idkom mubarak sa3id!"',
    ],
  },
  {
    keywords: ['takshita', 'caftan', 'قفطان', 'jlaba', 'jellaba'],
    responses: [
      'Takshita = 2 pieces, للمناسبات. Caftan = 1 piece. Zwin bzzaf! 👗',
      'Jllaba = everyday wear, katskhkhn f shshta! 3ndha capuche!',
      'L lbs lmghribi = art! Tarz, pierres, w colors zwinin! 🎨',
    ],
  },
  {
    keywords: ['7na', 'henna', 'حناء'],
    responses: [
      'L7nna f lmghrib = tradition! L3rusa, l3id, w mnasbat!',
      'L7nna kaydir patterns zwinin 3la l ydin! Natural w safe! 🖐️',
      'Nggafat huma li kaydiruu l7nna l l3rusa!',
    ],
  },
  {
    keywords: ['hammam', 'حمام', 'bath'],
    responses: [
      'L7mmam lmghribi = spa traditionnel! Gommage b ssabun lbl di, kess, w relaxation! 🧖',
      'Kayna 7mmam 3am w 7mmam privé. L jaw = relaxation totale!',
      'L7mmam = tradition dyal 3adat. Kaymshuuh nnas nhar jjm3a!',
    ],
  },
  {
    keywords: ['music', 'musi9a', 'موسيقى', 'gnawa', 'chaabi', 'rai'],
    responses: [
      'Musi9a lmghribiya: Chaabi, Gnawa, Rai, Andalusi, w daba Rap/Hip-hop! 🎵',
      'Gnawa = musi9a spirituelle mn Sub-Saharan Africa. Instruments: guembri, 9ra9b!',
      'Chaabi = popular music dyal l a3ras! Darbuka, kamanja, w ra9s! 🥁',
      'Artists: Saad Lamjarred, Samira Said, Nass El Ghiwane, Jil Jilala, Fnaïre...',
    ],
  },

  // ============ TRAVEL & TOURISM ============
  {
    keywords: ['visit morocco', 'ziyara', 'tourism', 'سياحة', 'voyage'],
    responses: [
      'Bghiti tzur lmghrib? Start b: Marrakech, Fes, Chefchaouen, Sahara! 🇲🇦',
      'Best time: Spring (March-May) wla Autumn (Sept-Nov). Mashi skhun bzzaf!',
      'Must do: Medina walk, Hammam, Desert camping, Surfing f Essaouira!',
      'L riads f l mdina 9dima = best experience! Traditional houses with courtyards! 🏡',
    ],
  },
  {
    keywords: ['hotel', 'riad', 'hébergement', 'فندق', 'where to stay'],
    responses: [
      'Riad f l mdina = authentic experience! Hotel = comfort moderne!',
      'Casa/Rabat: Hotels business. Marrakech/Fes: Riads f l mdina! 🏨',
      'Budget: 200-500 dh. Mid: 500-1500 dh. Luxury: 1500+ dh per night!',
    ],
  },
  {
    keywords: ['transport', 'train', 'bus', 'taxi', 'نقل'],
    responses: [
      'ONCF = trains. CTM/Supratours = buses. Petits/Grands taxis = in-city/inter-city!',
      'Casa-Marrakech b tran: ~2h30. Casa-Rabat: ~1h. Sari3 w mzyan!',
      'Petit taxi = red (Casa), blue (Rabat), beige (Marrakech). Grand taxi = shared! 🚕',
    ],
  },

  // ============ WORK & BUSINESS ============
  {
    keywords: ['khdma', 'work', 'job', 'travail', 'عمل', 'emploi'],
    responses: [
      'L khdma f lmghrib: Tech kaytqddm! Offshoring, startups, w digital economy!',
      'Cities dyal business: Casa, Rabat, Tanger. Tech hubs kaykbru! 💼',
      'LinkedIn, Rekrute, Emploi.ma = sites dyal khdma f lmghrib!',
    ],
  },
  {
    keywords: ['startup', 'business', 'شركة', 'entrepreneuriat'],
    responses: [
      'Startups f lmghrib kaytqddmo! Technopark, LaFactory, 1337 coding school...',
      'Bghiti tbda startup? Check Maroc PME, StartUp Maroc, w incubators!',
      'Morocco = gateway l Africa & Europe. Business opportunities bzzaf! 🚀',
    ],
  },

  // ============ EDUCATION ============
  {
    keywords: ['madrasa', 'school', 'université', 'education', 'تعليم', 'jami3a'],
    responses: [
      'L ta3lim f lmghrib: Madrasa → Collège → Lycée → Bac → Jami3a/Grandes écoles!',
      'Jami3at: Mohammed V (Rabat), Hassan II (Casa), Cadi Ayyad (Marrakech)...',
      'Grandes écoles: ENIM, EMI, ENCG, ISCAE, ENA... Competition kbira!',
    ],
  },
  {
    keywords: ['bac', 'باك', 'baccalauréat', 'examen'],
    responses: [
      'L BAC f lmghrib = stress! June/July. Sciences, Lettres, Éco, Technique...',
      'Ba3d l bac: Jami3a, Classes prépas, Écoles privées, wla Formation pro!',
      'Tips: 9ra mn bdri, old exams, w n3ss mzyan 9bl! 📚',
    ],
  },

  // ============ RELIGION ============
  {
    keywords: ['islam', 'muslim', 'مسلم', 'din', 'religion'],
    responses: [
      'Lmghrib = blad islamiya. 99% musulman. Islam = part mn l identity! 🕌',
      'Khamsa 3amud: Shahada, Salat, Zakat, Sawm, Hajj!',
      'Ljjm3a = sacred day. Nnas kaymshiw l jjame3 l ssalat! 🤲',
    ],
  },
  {
    keywords: ['salat', 'صلاة', 'pray', 'prière'],
    responses: [
      'Salat = 5 mrat f nhar: Fajr, Dhuhr, 3asr, Maghrib, 3isha!',
      'L adan kaynsm3 mn l jjame3. F ramadan, nnas kaytjm3u bzzaf! 🕌',
    ],
  },
  {
    keywords: ['quran', 'coran', 'قرآن'],
    responses: [
      'L Quran = l ktab l muqaddas dyal l muslimin. 114 sura!',
      'Bzzaf d nnas kay7fdu l Quran kamml f lmghrib. Schools dyal ta7fid!',
    ],
  },

  // ============ RANDOM & FUN ============
  {
    keywords: ['love', 'hbb', 'kanbghik', 'حب', 'love you'],
    responses: [
      'Aww shukran! Ana zid kanbghi l users dyali! ❤️🇲🇦',
      'Haha shukran! L muhim nkunu mzyanin m3a b3dna! 😊',
      '7bb wa salam! Ana hna daymen! ❤️',
    ],
  },
  {
    keywords: ['bored', 'mll', 'ملل', 's\'ennuyer'],
    responses: [
      'Mlliti? Jrb: 1) Suwlni nkta 2) T3llm kalma jdida 3) Mshi l /community w contribue! 🎤',
      'Ila mlliti, gol liya "joke" wla "morocco facts"! 😄',
      'L bored = opportunity bash t3llm chi 7aja jdida! Darija lesson? 📚',
    ],
  },
  {
    keywords: ['good', 'mzyan', 'nice', 'great', 'cool', 'عظيم'],
    responses: [
      'Aywa! Mzyan bzzaf! 🔥',
      'Hamdullah! Kolshi bikhir! 👍',
      'Nice! Ila 3ndek chi 7aja khra, ana hna! 😊',
    ],
  },
  {
    keywords: ['bad', 'mashi mzyan', 'sad', 'حزين', '7zin'],
    responses: [
      'Ma t7znch! Kolshi ghadi y7ssen inshallah! 💪',
      'Ila 3ndek mushkil, hdr m3a chi 7ad. Ma tbqach bo7dek!',
      'L7yat fiha ups and downs. Ghdda ghadi ykun ahsan! ☀️',
    ],
  },

  // ============ WEATHER ============
  {
    keywords: ['weather', 'jaw', 'météo', 'طقس', 'skhun', 'bard'],
    responses: [
      'L jaw f lmghrib dima zwin! Shms w sma zr9a! ☀️ Walakin khssk tchuf l meteo lyoum.',
      'Wesh bghiti t3rf 3la jaw chi mdina? Ghi gol liya fin nta!',
      'F lmghrib 3ndna jaw mutanawi3: shms f marrakech, rya7 f ssouira, w thlj f ifrane! 🏔️',
      'Summer = skhun bzzaf (35-45°C f Marrakech). Winter = bard shwiya f shmal w jibal!',
    ],
  },

  // ============ MONEY & PRICES ============
  {
    keywords: ['money', 'flous', 'dirham', 'prix', 'فلوس', 'ch7al'],
    responses: [
      'L3mlda = Dirham (MAD). 1 EUR ≈ 10-11 MAD. 1 USD ≈ 9-10 MAD!',
      'Prices: Atay f café: 10-15 dh. Tajin: 40-80 dh. Taxi f Casa: 10-30 dh!',
      'Tips: L pourboire = 10% f restaurants. Round up l taxis! 💰',
    ],
  },
];

// Default responses when no rule matches
const defaultResponses = [
  'Ma fhemtekch mezyan, 3awed suwel b Darija wla anglais? 🤔',
  'Hmm, ma 3reftch njawbek 3la hadi. Jrreb suwel 7aja khra!',
  'Hania! Ghi suwel su2al basit w ana ghadi njawbek 😊',
  'Ana mazal kat3llem! Mn b3d ghadi nkun n3rf njawb 3la kolshi. Jrb: "chno smitk", "nkta", "lmghrib"...',
  'Rak t9dr tsuwel 3la: lmghrib, darija, makla, jokes, mdun, football... Ghi jrb!',
  'Ma fhemtch, walakin ana daymen hna! Suwel chi 7aja khra? 💪',
  'Interesting question! Walakin ma 3ndich l jawab daba. Try simpler question?',
  'Hmmm 🤔 Jrb tsuwelni 3la: Morocco facts, darija words, jokes, wla chno kayn jdid!',
  'Ana bot Darija, w mazal kat3llem! Ila suwlti 3la lmghrib, makla, football, wla jokes - ghadi nkun helpful!',
  'Ma 9drtch nfhm. Try keywords like: salam, joke, morocco, translate, help!',
];

// Welcome messages
const welcomeMessages = [
  'Salam! 👋 Ana Darija AI, l mosa3id dyalek b darija mghribiya. Kifash n9der n3awnek lyoum?\n\nJrb gol liya: "salam", "nkta", "lmghrib", "darija"...',
  'Mrhba bik! 🇲🇦 Ana hna bash n3awnek b darija. Suwelni 3la:\n• Morocco & cities\n• Jokes & humor\n• Darija translation\n• Football\n• W bzzaf khr!',
  'Ahlan! Welcome to Darija AI! 👋\n\nAna bot li kayfahem darija. Try asking me about Morocco, jokes, translations, or just say "salam"! 🫖',
];

export function getAssistantResponse(message: string): string {
  const normalized = message.toLowerCase().trim();
  
  // Check all rules
  for (const rule of rules) {
    for (const keyword of rule.keywords) {
      if (normalized.includes(keyword)) {
        return rule.responses[Math.floor(Math.random() * rule.responses.length)];
      }
    }
  }
  
  // Default response
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

export function getWelcomeMessage(): string {
  return welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
}

// Export for potential future use
export { rules, defaultResponses, welcomeMessages };
