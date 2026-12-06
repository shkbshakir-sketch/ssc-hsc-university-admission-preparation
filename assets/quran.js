/* ============================================================
   পবিত্র কুরআন — পড়া ও তিলাওয়াত শোনা
   সব ১১৪টি সূরা এক জায়গায়: সূরার নাম (বাংলা/English/আরবি) বা
   নম্বর লিখলেই খুঁজে পাওয়া যায়। কোনো সূরা খুললে প্রতিটি আয়াতের
   আরবি মূলপাঠ (উসমানী) ও বাংলা অর্থ পাশাপাশি আসে, পুরো সূরার
   আরবি তিলাওয়াত (মিশারি রশিদ আল-আফাসি) ও প্রতিটি আয়াতের
   আলাদা তিলাওয়াত শোনা যায়।
   আয়াতের পাঠ ও অডিও আসে AlQuran Cloud / Islamic Network-এর
   পাবলিক API থেকে (api.alquran.cloud — শুধু এই গন্তব্যটিই
   allowlist-এ যোগ করা; বাংলা অনুবাদ: bn.bengali সংস্করণ)।
   ============================================================ */
(function(){
  "use strict";
  var css = ""
  + ".q-wrap{max-width:900px;margin:0 auto}"
  + ".q-search{width:100%;font-size:17px;padding:13px 15px}"
  + ".q-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:9px;margin-top:14px}"
  + ".q-card{text-align:left;padding:11px 12px;border:1.5px solid #b9cec0;border-radius:12px;background:#ffffff;color:#17251d;cursor:pointer;font:inherit;-webkit-text-fill-color:currentColor}"
  + ".q-card:hover{border-color:#1d7a4f}"
  + ".q-card .qn{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;border-radius:50%;background:#1d7a4f;color:#fff;font-weight:700;font-size:14px;padding:0 6px;-webkit-text-fill-color:#fff}"
  + ".q-card .qar{font-size:21px;float:right;line-height:1.25;color:#14532d;font-weight:700}"
  + ".q-card .qbn{font-weight:700;margin-top:7px;font-size:16px;color:#17251d}"
  + ".q-card .qmeta{font-size:12.5px;color:#43584a;margin-top:2px;opacity:1}"
  + ".q-head{text-align:center;padding:16px 10px 6px}"
  + ".q-head .qar-big{font-size:34px;line-height:1.4}"
  + ".q-audio{width:100%;margin:12px 0 4px}"
  + ".q-ayah{border-top:1px solid var(--line,#ddd);padding:14px 2px 10px}"
  + ".q-ayah .qnum{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;border-radius:50%;background:#e7f3ec;color:#14532d;font-weight:700;font-size:13px;padding:0 5px}"
  + ".q-ar{font-size:25px;line-height:2.05;direction:rtl;text-align:right;margin:6px 0 4px;color:var(--ink,#17251d)}"
  + ".q-bn{font-size:16.5px;line-height:1.75;margin:2px 0 0;color:var(--ink,#17251d)}"
  + ".q-play{margin-top:8px}"
  + ".q-playing{background:var(--surface2,#edf2ec);border-radius:10px}"
  + ".q-opts{display:grid;gap:10px;margin-top:14px}"
  + ".q-opt{display:flex;gap:12px;align-items:center;text-align:left;width:100%;padding:15px 16px;border:1.5px solid #1d7a4f;border-radius:14px;background:#ffffff;cursor:pointer;font:inherit;color:#17251d;-webkit-text-fill-color:currentColor}"
  + ".q-opt:hover{background:#e7f3ec}"
  + ".q-opt .qi{font-size:28px;line-height:1}"
  + ".q-opt .qt{font-weight:700;font-size:17.5px;color:#17251d}"
  + ".q-opt .qs{font-size:13.5px;color:#43584a;margin-top:2px;opacity:1}"
  + ".q-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 4px}"
  + ".q-tab{padding:9px 13px;border:1.5px solid #b9cec0;border-radius:999px;background:#ffffff;cursor:pointer;font:inherit;color:#17251d;font-size:15px;-webkit-text-fill-color:currentColor}"
  + ".q-tab.on{background:#1d7a4f;color:#fff;border-color:#1d7a4f;font-weight:700;-webkit-text-fill-color:#fff}"
  + "@media (prefers-color-scheme: dark){"
  + ".q-card{background:#18251b;color:#f2f7f2;border-color:#2c4230}"
  + ".q-card .qbn{color:#ffffff}.q-card .qar{color:#a7e8c3}.q-card .qmeta{color:#c3d4c7}"
  + ".q-opt{background:#18251b;color:#f2f7f2}.q-opt .qt{color:#ffffff}.q-opt .qs{color:#c3d4c7}.q-opt:hover{background:#1e2f22}"
  + ".q-tab{background:#18251b;color:#f2f7f2;border-color:#2c4230}.q-tab.on{background:#1d7a4f;color:#fff}"
  + ".q-ar{color:#f2f7f2}.q-bn{color:#e9f0ea}"
  + ".q-ayah .qnum{background:#14301d;color:#7fe0ab}"
  + "}"
  + "@media (max-width:560px){.q-ar{font-size:22px}.q-grid{grid-template-columns:repeat(auto-fill,minmax(132px,1fr))}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* সূরার তালিকা: নম্বর, আরবি নাম, English নাম, বাংলা নাম, আয়াত সংখ্যা, নাযিলের স্থান
     (মেটাডেটা AlQuran Cloud-এর সূরা-তালিকা থেকে যাচাই করা, ২০২৬-১২-০৫) */
  var Q_SURAHS = [
  {n:1, ar:"ٱلْفَاتِحَةِ", en:"Al-Faatiha", bn:"আল-ফাতিহা", ay:7, rev:"মাক্কী"},
  {n:2, ar:"البَقَرَةِ", en:"Al-Baqara", bn:"আল-বাকারা", ay:286, rev:"মাদানী"},
  {n:3, ar:"آلِ عِمۡرَانَ", en:"Aal-i-Imraan", bn:"আলে-ইমরান", ay:200, rev:"মাদানী"},
  {n:4, ar:"النِّسَاءِ", en:"An-Nisaa", bn:"আন-নিসা", ay:176, rev:"মাদানী"},
  {n:5, ar:"المَائـِدَةِ", en:"Al-Maaida", bn:"আল-মায়িদা", ay:120, rev:"মাদানী"},
  {n:6, ar:"الأَنۡعَامِ", en:"Al-An'aam", bn:"আল-আনআম", ay:165, rev:"মাক্কী"},
  {n:7, ar:"الأَعۡرَافِ", en:"Al-A'raaf", bn:"আল-আরাফ", ay:206, rev:"মাক্কী"},
  {n:8, ar:"الأَنفَالِ", en:"Al-Anfaal", bn:"আল-আনফাল", ay:75, rev:"মাদানী"},
  {n:9, ar:"التَّوۡبَةِ", en:"At-Tawba", bn:"আত-তাওবা", ay:129, rev:"মাদানী"},
  {n:10, ar:"يُونُسَ", en:"Yunus", bn:"ইউনুস", ay:109, rev:"মাক্কী"},
  {n:11, ar:"هُودٍ", en:"Hud", bn:"হুদ", ay:123, rev:"মাক্কী"},
  {n:12, ar:"يُوسُفَ", en:"Yusuf", bn:"ইউসুফ", ay:111, rev:"মাক্কী"},
  {n:13, ar:"الرَّعۡدِ", en:"Ar-Ra'd", bn:"আর-রাদ", ay:43, rev:"মাদানী"},
  {n:14, ar:"إِبۡرَاهِيمَ", en:"Ibrahim", bn:"ইবরাহিম", ay:52, rev:"মাক্কী"},
  {n:15, ar:"الحِجۡرِ", en:"Al-Hijr", bn:"আল-হিজর", ay:99, rev:"মাক্কী"},
  {n:16, ar:"النَّحۡلِ", en:"An-Nahl", bn:"আন-নাহল", ay:128, rev:"মাক্কী"},
  {n:17, ar:"الإِسۡرَاءِ", en:"Al-Israa", bn:"আল-ইসরা", ay:111, rev:"মাক্কী"},
  {n:18, ar:"الكَهۡفِ", en:"Al-Kahf", bn:"আল-কাহফ", ay:110, rev:"মাক্কী"},
  {n:19, ar:"مَرۡيَمَ", en:"Maryam", bn:"মারইয়াম", ay:98, rev:"মাক্কী"},
  {n:20, ar:"طه", en:"Taa-Haa", bn:"ত্ব-হা", ay:135, rev:"মাক্কী"},
  {n:21, ar:"الأَنبِيَاءِ", en:"Al-Anbiyaa", bn:"আল-আম্বিয়া", ay:112, rev:"মাক্কী"},
  {n:22, ar:"الحَجِّ", en:"Al-Hajj", bn:"আল-হাজ্জ", ay:78, rev:"মাদানী"},
  {n:23, ar:"المُؤۡمِنُونَ", en:"Al-Muminoon", bn:"আল-মুমিনুন", ay:118, rev:"মাক্কী"},
  {n:24, ar:"النُّورِ", en:"An-Noor", bn:"আন-নূর", ay:64, rev:"মাদানী"},
  {n:25, ar:"الفُرۡقَانِ", en:"Al-Furqaan", bn:"আল-ফুরকান", ay:77, rev:"মাক্কী"},
  {n:26, ar:"الشُّعَرَاءِ", en:"Ash-Shu'araa", bn:"আশ-শুআরা", ay:227, rev:"মাক্কী"},
  {n:27, ar:"النَّمۡلِ", en:"An-Naml", bn:"আন-নামল", ay:93, rev:"মাক্কী"},
  {n:28, ar:"القَصَصِ", en:"Al-Qasas", bn:"আল-কাসাস", ay:88, rev:"মাক্কী"},
  {n:29, ar:"العَنكَبُوتِ", en:"Al-Ankaboot", bn:"আল-আনকাবুত", ay:69, rev:"মাক্কী"},
  {n:30, ar:"الرُّومِ", en:"Ar-Room", bn:"আর-রূম", ay:60, rev:"মাক্কী"},
  {n:31, ar:"لُقۡمَانَ", en:"Luqman", bn:"লুকমান", ay:34, rev:"মাক্কী"},
  {n:32, ar:"السَّجۡدَةِ", en:"As-Sajda", bn:"আস-সাজদা", ay:30, rev:"মাক্কী"},
  {n:33, ar:"الأَحۡزَابِ", en:"Al-Ahzaab", bn:"আল-আহযাব", ay:73, rev:"মাদানী"},
  {n:34, ar:"سَبَإٍ", en:"Saba", bn:"সাবা", ay:54, rev:"মাক্কী"},
  {n:35, ar:"فَاطِرٍ", en:"Faatir", bn:"ফাতির", ay:45, rev:"মাক্কী"},
  {n:36, ar:"يسٓ", en:"Yaseen", bn:"ইয়াসিন", ay:83, rev:"মাক্কী"},
  {n:37, ar:"الصَّافَّاتِ", en:"As-Saaffaat", bn:"আস-সাফফাত", ay:182, rev:"মাক্কী"},
  {n:38, ar:"صٓ", en:"Saad", bn:"সাদ", ay:88, rev:"মাক্কী"},
  {n:39, ar:"الزُّمَرِ", en:"Az-Zumar", bn:"আয-যুমার", ay:75, rev:"মাক্কী"},
  {n:40, ar:"غَافِرٍ", en:"Ghafir", bn:"গাফির", ay:85, rev:"মাক্কী"},
  {n:41, ar:"فُصِّلَتۡ", en:"Fussilat", bn:"ফুসসিলাত", ay:54, rev:"মাক্কী"},
  {n:42, ar:"الشُّورَىٰ", en:"Ash-Shura", bn:"আশ-শূরা", ay:53, rev:"মাক্কী"},
  {n:43, ar:"الزُّخۡرُفِ", en:"Az-Zukhruf", bn:"আয-যুখরুফ", ay:89, rev:"মাক্কী"},
  {n:44, ar:"الدُّخَانِ", en:"Ad-Dukhaan", bn:"আদ-দুখান", ay:59, rev:"মাক্কী"},
  {n:45, ar:"الجَاثِيَةِ", en:"Al-Jaathiya", bn:"আল-জাসিয়া", ay:37, rev:"মাক্কী"},
  {n:46, ar:"الأَحۡقَافِ", en:"Al-Ahqaf", bn:"আল-আহকাফ", ay:35, rev:"মাক্কী"},
  {n:47, ar:"مُحَمَّدٍ", en:"Muhammad", bn:"মুহাম্মাদ", ay:38, rev:"মাদানী"},
  {n:48, ar:"الفَتۡحِ", en:"Al-Fath", bn:"আল-ফাতহ", ay:29, rev:"মাদানী"},
  {n:49, ar:"الحُجُرَاتِ", en:"Al-Hujuraat", bn:"আল-হুজুরাত", ay:18, rev:"মাদানী"},
  {n:50, ar:"قٓ", en:"Qaaf", bn:"কাফ", ay:45, rev:"মাক্কী"},
  {n:51, ar:"الذَّارِيَاتِ", en:"Adh-Dhaariyat", bn:"আয-যারিয়াত", ay:60, rev:"মাক্কী"},
  {n:52, ar:"الطُّورِ", en:"At-Tur", bn:"আত-তূর", ay:49, rev:"মাক্কী"},
  {n:53, ar:"النَّجۡمِ", en:"An-Najm", bn:"আন-নাজম", ay:62, rev:"মাক্কী"},
  {n:54, ar:"القَمَرِ", en:"Al-Qamar", bn:"আল-কামার", ay:55, rev:"মাক্কী"},
  {n:55, ar:"الرَّحۡمَٰن", en:"Ar-Rahmaan", bn:"আর-রাহমান", ay:78, rev:"মাদানী"},
  {n:56, ar:"الوَاقِعَةِ", en:"Al-Waaqia", bn:"আল-ওয়াকিয়া", ay:96, rev:"মাক্কী"},
  {n:57, ar:"الحَدِيدِ", en:"Al-Hadid", bn:"আল-হাদীদ", ay:29, rev:"মাদানী"},
  {n:58, ar:"المُجَادلَةِ", en:"Al-Mujaadila", bn:"আল-মুজাদালা", ay:22, rev:"মাদানী"},
  {n:59, ar:"الحَشۡرِ", en:"Al-Hashr", bn:"আল-হাশর", ay:24, rev:"মাদানী"},
  {n:60, ar:"المُمۡتَحنَةِ", en:"Al-Mumtahana", bn:"আল-মুমতাহিনা", ay:13, rev:"মাদানী"},
  {n:61, ar:"الصَّفِّ", en:"As-Saff", bn:"আস-সাফ", ay:14, rev:"মাদানী"},
  {n:62, ar:"الجُمُعَةِ", en:"Al-Jumu'a", bn:"আল-জুমুআ", ay:11, rev:"মাদানী"},
  {n:63, ar:"المُنَافِقُونَ", en:"Al-Munaafiqoon", bn:"আল-মুনাফিকুন", ay:11, rev:"মাদানী"},
  {n:64, ar:"التَّغَابُنِ", en:"At-Taghaabun", bn:"আত-তাগাবুন", ay:18, rev:"মাদানী"},
  {n:65, ar:"الطَّلَاقِ", en:"At-Talaaq", bn:"আত-তালাক", ay:12, rev:"মাদানী"},
  {n:66, ar:"التَّحۡرِيمِ", en:"At-Tahrim", bn:"আত-তাহরীম", ay:12, rev:"মাদানী"},
  {n:67, ar:"المُلۡكِ", en:"Al-Mulk", bn:"আল-মুলক", ay:30, rev:"মাক্কী"},
  {n:68, ar:"القَلَمِ", en:"Al-Qalam", bn:"আল-কলম", ay:52, rev:"মাক্কী"},
  {n:69, ar:"الحَاقَّةِ", en:"Al-Haaqqa", bn:"আল-হাক্কা", ay:52, rev:"মাক্কী"},
  {n:70, ar:"المَعَارِجِ", en:"Al-Ma'aarij", bn:"আল-মাআরিজ", ay:44, rev:"মাক্কী"},
  {n:71, ar:"نُوحٍ", en:"Nooh", bn:"নূহ", ay:28, rev:"মাক্কী"},
  {n:72, ar:"الجِنِّ", en:"Al-Jinn", bn:"আল-জিন", ay:28, rev:"মাক্কী"},
  {n:73, ar:"المُزَّمِّلِ", en:"Al-Muzzammil", bn:"আল-মুযযাম্মিল", ay:20, rev:"মাক্কী"},
  {n:74, ar:"المُدَّثِّرِ", en:"Al-Muddaththir", bn:"আল-মুদ্দাসসির", ay:56, rev:"মাক্কী"},
  {n:75, ar:"القِيَامَةِ", en:"Al-Qiyaama", bn:"আল-কিয়ামা", ay:40, rev:"মাক্কী"},
  {n:76, ar:"الإِنسَانِ", en:"Al-Insaan", bn:"আল-ইনসান", ay:31, rev:"মাদানী"},
  {n:77, ar:"المُرۡسَلَاتِ", en:"Al-Mursalaat", bn:"আল-মুরসালাত", ay:50, rev:"মাক্কী"},
  {n:78, ar:"النَّبَإِ", en:"An-Naba", bn:"আন-নাবা", ay:40, rev:"মাক্কী"},
  {n:79, ar:"النَّازِعَاتِ", en:"An-Naazi'aat", bn:"আন-নাযিয়াত", ay:46, rev:"মাক্কী"},
  {n:80, ar:"عَبَسَ", en:"Abasa", bn:"আবাসা", ay:42, rev:"মাক্কী"},
  {n:81, ar:"التَّكۡوِيرِ", en:"At-Takwir", bn:"আত-তাকভীর", ay:29, rev:"মাক্কী"},
  {n:82, ar:"الانفِطَارِ", en:"Al-Infitaar", bn:"আল-ইনফিতার", ay:19, rev:"মাক্কী"},
  {n:83, ar:"المُطَفِّفِينَ", en:"Al-Mutaffifin", bn:"আল-মুতাফফিফীন", ay:36, rev:"মাক্কী"},
  {n:84, ar:"الانشِقَاقِ", en:"Al-Inshiqaaq", bn:"আল-ইনশিকাক", ay:25, rev:"মাক্কী"},
  {n:85, ar:"البُرُوجِ", en:"Al-Burooj", bn:"আল-বুরূজ", ay:22, rev:"মাক্কী"},
  {n:86, ar:"الطَّارِقِ", en:"At-Taariq", bn:"আত-তারিক", ay:17, rev:"মাক্কী"},
  {n:87, ar:"الأَعۡلَىٰ", en:"Al-A'laa", bn:"আল-আলা", ay:19, rev:"মাক্কী"},
  {n:88, ar:"الغَاشِيَةِ", en:"Al-Ghaashiya", bn:"আল-গাশিয়া", ay:26, rev:"মাক্কী"},
  {n:89, ar:"الفَجۡرِ", en:"Al-Fajr", bn:"আল-ফাজর", ay:30, rev:"মাক্কী"},
  {n:90, ar:"البَلَدِ", en:"Al-Balad", bn:"আল-বালাদ", ay:20, rev:"মাক্কী"},
  {n:91, ar:"الشَّمۡسِ", en:"Ash-Shams", bn:"আশ-শামস", ay:15, rev:"মাক্কী"},
  {n:92, ar:"اللَّيۡلِ", en:"Al-Lail", bn:"আল-লাইল", ay:21, rev:"মাক্কী"},
  {n:93, ar:"الضُّحَىٰ", en:"Ad-Dhuhaa", bn:"আদ-দুহা", ay:11, rev:"মাক্কী"},
  {n:94, ar:"الشَّرۡحِ", en:"Ash-Sharh", bn:"আশ-শারহ", ay:8, rev:"মাক্কী"},
  {n:95, ar:"التِّينِ", en:"At-Tin", bn:"আত-তীন", ay:8, rev:"মাক্কী"},
  {n:96, ar:"العَلَقِ", en:"Al-Alaq", bn:"আল-আলাক", ay:19, rev:"মাক্কী"},
  {n:97, ar:"القَدۡرِ", en:"Al-Qadr", bn:"আল-কদর", ay:5, rev:"মাক্কী"},
  {n:98, ar:"البَيِّنَةِ", en:"Al-Bayyina", bn:"আল-বাইয়্যিনা", ay:8, rev:"মাদানী"},
  {n:99, ar:"الزَّلۡزَلَةِ", en:"Az-Zalzala", bn:"আয-যালযালা", ay:8, rev:"মাদানী"},
  {n:100, ar:"العَادِيَاتِ", en:"Al-Aadiyaat", bn:"আল-আদিয়াত", ay:11, rev:"মাক্কী"},
  {n:101, ar:"القَارِعَةِ", en:"Al-Qaari'a", bn:"আল-কারিয়া", ay:11, rev:"মাক্কী"},
  {n:102, ar:"التَّكَاثُرِ", en:"At-Takaathur", bn:"আত-তাকাসুর", ay:8, rev:"মাক্কী"},
  {n:103, ar:"العَصۡرِ", en:"Al-Asr", bn:"আল-আসর", ay:3, rev:"মাক্কী"},
  {n:104, ar:"الهُمَزَةِ", en:"Al-Humaza", bn:"আল-হুমাযা", ay:9, rev:"মাক্কী"},
  {n:105, ar:"الفِيلِ", en:"Al-Fil", bn:"আল-ফীল", ay:5, rev:"মাক্কী"},
  {n:106, ar:"قُرَيۡشٍ", en:"Quraish", bn:"কুরাইশ", ay:4, rev:"মাক্কী"},
  {n:107, ar:"المَاعُونِ", en:"Al-Maa'un", bn:"আল-মাউন", ay:7, rev:"মাক্কী"},
  {n:108, ar:"الكَوۡثَرِ", en:"Al-Kawthar", bn:"আল-কাউসার", ay:3, rev:"মাক্কী"},
  {n:109, ar:"الكَافِرُونَ", en:"Al-Kaafiroon", bn:"আল-কাফিরুন", ay:6, rev:"মাক্কী"},
  {n:110, ar:"النَّصۡرِ", en:"An-Nasr", bn:"আন-নাসর", ay:3, rev:"মাদানী"},
  {n:111, ar:"المَسَدِ", en:"Al-Masad", bn:"আল-মাসাদ", ay:5, rev:"মাক্কী"},
  {n:112, ar:"الإِخۡلَاصِ", en:"Al-Ikhlaas", bn:"আল-ইখলাস", ay:4, rev:"মাক্কী"},
  {n:113, ar:"الفَلَقِ", en:"Al-Falaq", bn:"আল-ফালাক", ay:5, rev:"মাক্কী"},
  {n:114, ar:"النَّاسِ", en:"An-Naas", bn:"আন-নাস", ay:6, rev:"মাক্কী"}
  ];
  /* প্রতিটি সূরার প্রচলিত বিকল্প বানান (Banglish ও অন্যান্য
     transliteration) — যাতে yeasin / yasin / iasin, kawsar, kalam,
     fateha-জাতীয় যেকোনো প্রচলিত বানানেই সঠিক সূরা পাওয়া যায়।
     (ব্যবহারকারীর নির্দেশে যোগ করা, ২০২৬-১২-০৫: screenshot-এ
     "yeasin" লিখে সূরা ইয়াসিন পাওয়া যাচ্ছিল না।) */
  var Q_ALIAS = {
    1:["fatiha","fateha","fatehah","fatihah","ফাতেহা"],
    2:["bakara","baqarah","bakarah","bokara","baqara"],
    3:["imran","aleimran","aliimran","emran","alimran"],
    4:["nisa","nesa","nisaa"],
    5:["mayeda","maida","mayida","maaida","মায়েদা"],
    6:["anam","anaam","anamh"],
    7:["araf","aaraf"],
    8:["anfal","anfalh"],
    9:["tawba","taoba","toba","tauba","towba","তওবা"],
    10:["younus","ionus","yunus"],
    11:["hood","হূদ"],
    12:["yousuf","yusof","isuf","yusuf"],
    13:["raad","rad"],
    14:["ebrahim","ibrahim","ইব্রাহীম"],
    15:["hezr","hijr"],
    16:["nahal","nahol","nahl"],
    17:["esra","isra","baniisrail","বনিইসরাইল"],
    18:["kahaf","কাহাফ"],
    19:["mariam","maryam","moriyam","মরিয়ম"],
    20:["taha","ত্বাহা","তোহা","toha"],
    21:["ambia","anbia","ambiya","anbiya"],
    22:["hazz","haj","হজ্জ","হজ"],
    23:["muminun","mumenun","mominun","muminoon"],
    24:["nur","noor","নূর"],
    25:["furkan","forkan","furqan"],
    26:["shuara","shuaraa"],
    27:["namal","naml"],
    28:["kasas","kacas","qasas"],
    29:["ankabot","ankabut"],
    30:["room","রুম"],
    31:["lukman","lokman","luqman"],
    32:["sajdah","sejda","sajda","সেজদা"],
    33:["ahjab","ahzab","ahazab"],
    34:["shaba"],
    35:["fatir"],
    36:["yasin","yeasin","yaseen","iasin","yacine","ইয়াসীন","য়াসিন","ইয়াছিন"],
    37:["soffat","saffat"],
    38:["sad","সোয়াদ","সাদ"],
    39:["jumar","zumar"],
    40:["ghafir","mumin","gafir"],
    41:["fusilat","fussilat","hamimsajda","হামিমসাজদা"],
    42:["sura","shura"],
    43:["jukhruf","zukhruf"],
    44:["dukkhan","dukhan","দোখান"],
    45:["jasiah","jasia","jathiya"],
    46:["ahkaf","ahqaf"],
    47:["mohammad","mohammed","muhammad","মোহাম্মদ"],
    48:["fatah","fateh","fath"],
    49:["hujrat","hujurat"],
    50:["kaf","ক্বাফ","qaf"],
    51:["jariyat","zariyat","dhariyat"],
    52:["toor","তূর","tur"],
    53:["najam","নজম","najm"],
    54:["kamar","komor","qamar"],
    55:["rohman","রহমান","rahman"],
    56:["wakia","waqiah","ওয়াক্বিয়া","waqia"],
    57:["hadeed","হাদিদ","hadid"],
    58:["mujadala","mujadalah"],
    59:["hasor","হাশর","hashr"],
    60:["mumtahana","mumtahina"],
    61:["soff","সফ","saff"],
    62:["jumua","juma","jumuah","জুমআ","জুমুয়া"],
    63:["munafiqun","munafekun","munafikun"],
    64:["tagabun","taghabun"],
    65:["talaq","তালাক","তালাক্ব","talak"],
    66:["tahreem","tahrim"],
    67:["muluk","মুলক"],
    68:["kalam","kolom","কলম","qalam"],
    69:["hakka","haqqa","হাক্কা"],
    70:["maariz","maarij","মাআরিজ"],
    71:["nooh","নূহ"],
    72:["jin","জিন","জ্বিন"],
    73:["mujjammel","muzzammel","muzzammil"],
    74:["mudassir","muddaththir","muddatthir"],
    75:["kiyama","qiyama","kiyamah","কেয়ামত","keyamat","qiyamah"],
    76:["ensan","ইনসান","dahr","দাহর","insan"],
    77:["mursalat"],
    78:["নাবা","naba"],
    79:["naziat","naaziat"],
    80:["abacha","abasa"],
    81:["takvir","takweer","তাকভীর"],
    82:["infetar","infitar"],
    83:["tatfif","mutaffefin","mutaffifin"],
    84:["inshikak","inshiqaq"],
    85:["burooj","বুরূজ","buruj"],
    86:["tarik","tarek","tariq"],
    87:["aala","ala"],
    88:["gashia","ghashiya","গাশিয়াহ"],
    89:["fazr","fojr","ফজর","fajr"],
    90:["balod","balad"],
    91:["shamsh","শামস","shams"],
    92:["layl","লাইল","lail"],
    93:["doha","দুহা","duha"],
    94:["inshirah","ইনশিরাহ","sharh"],
    95:["teen","ত্বীন","tin"],
    96:["alak","alaka","iqra","ইকরা","alaq"],
    97:["kadr","kodor","কদর","qadr"],
    98:["bayyinah","বাইয়্যেনা","bayyina"],
    99:["jaljala","zilzal","যিলযাল","zalzala"],
    100:["adiyat","aadiyat"],
    101:["karia","কারিয়া","qaria"],
    102:["takasur","তাকাসুর","takathur"],
    103:["asor","আসর","asr"],
    104:["humaja","humaza"],
    105:["feel","ফীল","fil"],
    106:["kuraish","কোরাইশ","quraysh","quraish"],
    107:["মাউন","maun"],
    108:["kawsar","kausar","কাওসার","কাউছার","kawthar"],
    109:["kafiroon","কাফেরুন","kafirun"],
    110:["nasar","নসর","nasr"],
    111:["lahab","লাহাব","masad"],
    112:["iklas","ইখলাছ","kulhu","কুলহু","ikhlaas"],
    113:["falak","ফালাক","ফালাক্ব","falaq"],
    114:["naas","নাস","nas"]
  };
  var Q_BN_DIG = ["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
  function qBn(x){ return String(x).replace(/[0-9]/g, function(d){ return Q_BN_DIG[+d]; }); }
  function qEsc(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function qNorm(s){
    return String(s || "").toLowerCase()
      .replace(/[০-৯]/g, function(d){ return String("০১২৩৪৫৬৭৮৯".indexOf(d)); })
      .replace(/য়/g, "য").replace(/ড়/g, "ড").replace(/ঢ়/g, "ঢ")
      .replace(/[\s\-_'’\.]/g, "");
  }
  /* Banglish বানানের জন্য আলগা রূপ: স্বরবর্ণ (a,e,i,o,u) বাদ দিয়ে
     শুধু ব্যঞ্জন-কাঠামো রাখা হয়, যাতে yaseen / yeasin / yasin /
     iasin — সবগুলোর কাঠামোই "ysn"-এর সঙ্গে মিলে যায়। */
  function qSkel(s){
    return qNorm(s).replace(/[aeiou]/g, "").replace(/(.)\1+/g, "$1");
  }
  /* দুটি ব্যঞ্জন-কাঠামোর মিল: হুবহু এক হলে, একটি অন্যটির শুরুতে
     থাকলে, অথবা দুটোই অন্তত ৩ অক্ষরের হলে একটিতে অন্যটি থাকলেও
     মিল ধরা হয় — ছোট কাঠামোর এলোপাতাড়ি মিল এড়াতে এই শর্ত। */
  function qSkelMatch(fsk, sk){
    if(!fsk || !sk || sk.length < 2 || fsk.length < 2) return false;
    if(sk === fsk) return true;
    if(sk.indexOf(fsk) === 0 || fsk.indexOf(sk) === 0) return true;
    if(fsk.length >= 3 && sk.length >= 3 && (sk.indexOf(fsk) >= 0 || fsk.indexOf(sk) >= 0)) return true;
    return false;
  }
  var qAudio = null, qPlayingEl = null, qBuilt = false;

  function qStopAyah(){
    if(qAudio){ try { qAudio.pause(); } catch(e){} qAudio = null; }
    if(qPlayingEl){ qPlayingEl.classList.remove("q-playing"); qPlayingEl = null; }
  }
  /* তিলাওয়াতের অডিও ডাউনলোড: প্রথমে blob হিসেবে এনে আসল
     ডাউনলোড দেওয়া হয়; তা না হলে সরাসরি অডিও লিংকটি খুলে
     দেওয়া হয় (সেখান থেকে সেভ করা যায়)। অডিও আসে একই
     Islamic Network CDN থেকে, যেখান থেকে তিলাওয়াত বাজে। */
  function qDownload(url, name, btn){
    var old = btn ? btn.textContent : null;
    if(btn){ btn.disabled = true; btn.textContent = "⬇ ডাউনলোড হচ্ছে…"; }
    function done(){ if(btn){ btn.disabled = false; if(old != null) btn.textContent = old; } }
    function direct(){
      var a = document.createElement("a");
      a.href = url; a.download = name; a.target = "_blank"; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove(); done();
    }
    try {
      fetch(url).then(function(r){ if(!r.ok) throw new Error("http " + r.status); return r.blob(); }).then(function(b){
        var u = URL.createObjectURL(b);
        var a = document.createElement("a");
        a.href = u; a.download = name;
        document.body.appendChild(a); a.click();
        setTimeout(function(){ try { URL.revokeObjectURL(u); } catch(e){} a.remove(); }, 4000);
        done();
      }).catch(direct);
    } catch(e){ direct(); }
  }
  function qFileName(s){ return String(s.en || "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }

  function qPlayAyah(globalNo, btn){
    qStopAyah();
    qAudio = new Audio("https://cdn.islamic.network/quran/audio/128/ar.alafasy/" + globalNo + ".mp3");
    var box = btn.closest(".q-ayah");
    if(box){ box.classList.add("q-playing"); qPlayingEl = box; }
    qAudio.addEventListener("ended", qStopAyah);
    qAudio.addEventListener("error", qStopAyah);
    var p = qAudio.play(); if(p && p.catch) p.catch(function(){ qStopAyah(); });
  }

  function qCardHTML(s){
    return '<button type="button" class="q-card" data-qsurah="' + s.n + '">'
      + '<span class="qn">' + qBn(s.n) + '</span>'
      + '<span class="qar" lang="ar" dir="rtl">' + qEsc(s.ar) + '</span>'
      + '<div class="qbn">সূরা ' + qEsc(s.bn) + '</div>'
      + '<div class="qmeta">' + qEsc(s.en) + ' · ' + qBn(s.ay) + ' আয়াত · ' + s.rev + '</div></button>';
  }

  function qRenderList(filter){
    var grid = document.getElementById("q-grid"); if(!grid) return;
    var f = qNorm(filter);
    var fsk = (f && /[a-z]/.test(f)) ? qSkel(f) : "";
    /* মিলের স্তর: ০ = নামে সরাসরি মিল, ১ = বিকল্প বানানে মিল,
       ২ = Banglish আলগা (ব্যঞ্জন-কাঠামো) মিল — ফলাফল স্তর
       অনুযায়ী সাজানো হয়, যাতে আসল সূরাটি সবার আগে আসে। */
    var scored = [];
    Q_SURAHS.forEach(function(s){
      if(!f){ scored.push({ s:s, tier:0 }); return; }
      if(qNorm(s.bn).indexOf(f) >= 0 || qNorm(s.en).indexOf(f) >= 0
        || qNorm(s.ar).indexOf(f) >= 0 || String(s.n) === f || qNorm("সূরা" + s.bn).indexOf(f) >= 0){ scored.push({ s:s, tier:0 }); return; }
      var al = Q_ALIAS[s.n] || [];
      for(var i = 0; i < al.length; i++){
        var a = qNorm(al[i]);
        if(a && (a.indexOf(f) >= 0 || (a.length >= 3 && f.indexOf(a) >= 0))){ scored.push({ s:s, tier:1 }); return; }
      }
      /* Banglish আলগা মিল: ব্যঞ্জন-কাঠামো মিললেই পাওয়া যাবে —
         yeasin/yasin/yaseen/iasin সবই সূরা ইয়াসিন আনে। */
      if(fsk && fsk.length >= 2 && f.length >= 3){
        if(qSkelMatch(fsk, qSkel(s.en))){ scored.push({ s:s, tier:2 }); return; }
        for(var j = 0; j < al.length; j++){
          if(qSkelMatch(fsk, qSkel(al[j]))){ scored.push({ s:s, tier:2 }); return; }
        }
      }
    });
    scored.sort(function(x, y){ return (x.tier - y.tier) || (x.s.n - y.s.n); });
    var list = scored.map(function(x){ return x.s; });
    grid.innerHTML = list.length ? list.map(qCardHTML).join("")
      : '<p class="note-txt">এই নামে কোনো সূরা পাওয়া যায়নি — অন্য নামে বা সূরার নম্বর লিখে চেষ্টা করো (যেমন: ইয়াসিন / Yasin, মূলক, 36)।</p>';
  }

  /* প্রতিটি সূরার প্রথম আয়াতের গ্লোবাল (পুরো কুরআনে) নম্বর —
     আয়াতভিত্তিক তিলাওয়াতের অডিও এই নম্বর দিয়েই চলে, তাই পাঠ
     লোড না হলেও তিলাওয়াত মোড সঙ্গে সঙ্গে কাজ করে। (যাচাই:
     মোট ৬২৩৬ আয়াত; সূরা ১১৩-র প্রথম আয়াত = ৬২২৬ — API-র
     উত্তরের সঙ্গে মিলিয়ে দেখা হয়েছে, ২০২৬-১২-০৫।) */
  var Q_START = {};
  (function(){ var acc = 1; Q_SURAHS.forEach(function(s){ Q_START[s.n] = acc; acc += s.ay; }); })();
  function qSurah(n){ var f = null; Q_SURAHS.forEach(function(x){ if(x.n === n) f = x; }); return f; }

  var qCur = null;        /* এখন খোলা সূরা */
  var qMode = null;       /* 'tilawat' | 'bangla' | 'arabic' */
  var qData = {};         /* n -> { ar:[পাঠ], bn:[পাঠ] } (যেকোনো একটি null হতে পারে) */
  var qLoadState = {};    /* n -> 'loading' | 'done' | 'failed' */
  var qLoading = {};      /* n -> চলমান Promise */

  /* নিজস্ব fetch — timeout-সহ, এবং শুধু নিচের দুটি সরাসরি
     গন্তব্যেই যায় (কোনো তৃতীয় পক্ষের মধ্যস্থতাকারী সার্ভার
     কখনোই নয়): AlQuran Cloud (মূল পাঠ) ও jsDelivr CDN
     (একই পাঠের মিরর)। index.html-এর fetchJsonTimeout-এর ওপর
     নির্ভর না করে এখানে আলাদা রাখা হলো, যাতে এই অংশটি
     কখনোই আটকে না যায়। */
  var Q_FETCH_HOSTS = ["api.alquran.cloud", "cdn.jsdelivr.net"];
  function qFetch(url, ms){
    try { if(Q_FETCH_HOSTS.indexOf(new URL(url).hostname) < 0) return Promise.reject(new Error("blocked host")); }
    catch(e){ return Promise.reject(e); }
    return new Promise(function(resolve, reject){
      var ctl = ("AbortController" in window) ? new AbortController() : null;
      var to = setTimeout(function(){ if(ctl){ try { ctl.abort(); } catch(e){} } reject(new Error("timeout")); }, ms || 25000);
      fetch(url, ctl ? { signal: ctl.signal } : {}).then(function(r){
        if(!r.ok) throw new Error("http " + r.status);
        return r.json();
      }).then(function(j){ clearTimeout(to); resolve(j); }).catch(function(e){ clearTimeout(to); reject(e); });
    });
  }
  function qFetchRetry(url, ms){
    return qFetch(url, ms).catch(function(){
      return new Promise(function(res){ setTimeout(res, 900); }).then(function(){ return qFetch(url, ms); });
    });
  }
  /* আয়াত আনার শক্ত পথ: প্রতিটি সংস্করণের (আরবি / বাংলা) জন্য
     দুটি আলাদা সোর্স একে একে চেষ্টা করা হয় —
       ১) AlQuran Cloud (api.alquran.cloud) — মূল সোর্স,
       ২) jsDelivr CDN-এর Quran API মিরর (fawazahmed0/quran-api) —
          এই পেজের KaTeX-ও একই CDN থেকে আসে, তাই কোনো নেটওয়ার্কে
          মূল সোর্স আটকে গেলেও মিরর থেকে আয়াত আসে।
     দুটোর একটিও না এলে শেষ চেষ্টা হিসেবে combined editions
     endpoint। যেকোনো একটি সংস্করণ এলেই তা রেখে দেওয়া হয় —
     অন্যটির জন্য পুরো পেজ আটকে থাকে না; ঘাটতি থাকলে state
     "partial" থাকে, যাতে মোড বদলালেই আবার চেষ্টা হয়। */
  function qTextsAlquran(r){
    var a = r && r.data && r.data.ayahs; if(!a || !a.length) return null;
    var o = []; for(var i = 0; i < a.length; i++) o.push(a[i].text);
    return o;
  }
  function qTextsCdn(r){
    var a = r && r.chapter; if(!a || !a.length) return null;
    var o = []; for(var i = 0; i < a.length; i++) o.push(a[i].text);
    return o;
  }
function qBanglaUchcharon(text){
 text=String(text||'').replace(/\)section\s*\d+\)/gi,'').replace(/[;,_=]/g,' ');
 return text.split(/(\s+|-)/).map(function(part){
  if(!part||/^\s+$/.test(part))return part; if(part==='-')return ' ';
  var w=part.toLowerCase().replace(/^lyyaaka$/,'iyyaaka').replace(/[^a-z']/g,''); if(!w)return '';
  var cons={b:'ব',t:'ত',d:'দ',r:'র',z:'য',s:'স',f:'ফ',k:'ক',q:'ক',l:'ল',m:'ম',n:'ন',h:'হ',j:'জ',g:'গ',p:'প',v:'ভ',w:'ওয়',y:'য়'};
  var clusters={kh:'খ',gh:'গ',sh:'শ',th:'ছ',dh:'য',zh:'ঝ'};
  var vowels={aa:['আ','া'],a:['আ','া'],ee:['ঈ','ী'],i:['ই','ি'],oo:['ঊ','ূ'],u:['উ','ু'],ai:['আই','াই'],ay:['আয়','ায়'],aw:['আও','াও'],au:['আউ','াউ'],e:['এ','ে'],o:['ও','ো']};
  var toks=[],i=0;
  while(i<w.length){
   var two=w.substr(i,2),three=w.substr(i,3);
   if(w[i]==="'"){toks.push({t:'ayn'});i++;continue;}
   if(clusters[two]){toks.push({t:'c',v:clusters[two]});i+=2;continue;}
   if(/^(aaa|aa|ee|oo|ai|ay|aw|au)/.test(w.substr(i))){var v=w.substr(i).match(/^(aaa|aa|ee|oo|ai|ay|aw|au)/)[1];toks.push({t:'v',v:v==='aaa'?'aa':v});i+=v.length;continue;}
   if('aiueo'.indexOf(w[i])>=0){toks.push({t:'v',v:w[i]});i++;continue;}
   if(cons[w[i]]){toks.push({t:'c',v:cons[w[i]],raw:w[i]});i++;continue;}
   i++;
  }
  toks=toks.filter(function(tok,idx){return !(tok.t==='v'&&idx>0&&toks[idx-1].t==='v');});
  var out='',prevC=false;
  for(var j=0;j<toks.length;j++){
   var tok=toks[j],next=toks[j+1];
   if(tok.t==='ayn'){
     if(next&&next.t==='v'){/* ayn sound carried by following vowel */}
     else out+='’';
     prevC=false;continue;
   }
   if(tok.t==='v'){
     var pair=vowels[tok.v]||['',''];
     if(prevC)out+=pair[1];else out+=(out&&tok.v==='a'?'আ':pair[0]);
     prevC=false;continue;
   }
   // consonant
   if(tok.raw==='y'&&j===0&&next&&next.t==='v'&&(next.v==='a'||next.v==='aa')){out+='ইয়';prevC=true;continue;}
   if(tok.raw==='w'&&j===0&&next&&next.t==='v'&&next.v==='a'){out+='ওয়';prevC=true;continue;}
   out+=(tok.raw==='y'&&j>0&&toks[j-1].raw==='y')?'য':tok.v;
   if(next&&next.t==='c'&&(tok.v===next.v||(tok.v==='স'&&(next.v==='ত'||next.v==='ম'))||(tok.v==='ক'&&next.v==='স')||(tok.v==='শ'&&next.v==='ত')))out+='্';
   prevC=true;
  }
  return out;
 }).join('').replace(/\s+/g,' ').trim();
}
  function qLoadEdition(n, which){
    var srcs = which === "ar" ? [
      { u: "https://api.alquran.cloud/v1/surah/" + n + "/quran-uthmani", f: qTextsAlquran },
      { u: "https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranuthmanihaf/" + n + ".json", f: qTextsCdn }
    ] : which === "tr" ? [
      { u: "https://api.alquran.cloud/v1/surah/" + n + "/en.transliteration", f: qTextsAlquran }
    ] : [
      { u: "https://api.alquran.cloud/v1/surah/" + n + "/bn.bengali", f: qTextsAlquran },
      { u: "https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ben-muhiuddinkhan/" + n + ".json", f: qTextsCdn }
    ];
    function attempt(k){
      if(k >= srcs.length) return Promise.resolve(null);
      return qFetchRetry(srcs[k].u, 15000).then(function(r){
        var t = srcs[k].f(r);
        return t || attempt(k + 1);
      }).catch(function(){ return attempt(k + 1); });
    }
    return attempt(0);
  }
  function qLoad(n){
    if(qData[n] && qData[n].ar && qData[n].bn && qData[n].tr) return Promise.resolve(qData[n]);
    if(qLoading[n]) return qLoading[n];
    qLoadState[n] = "loading";
    var prev = qData[n] || {};
    var arP = prev.ar ? Promise.resolve(prev.ar) : qLoadEdition(n, "ar");
    var bnP = prev.bn ? Promise.resolve(prev.bn) : qLoadEdition(n, "bn");
    var trP = prev.tr ? Promise.resolve(prev.tr) : qLoadEdition(n, "tr");
    var p = Promise.all([arP, bnP, trP]).then(function(rr){
      var ar = rr[0] || prev.ar || null, bn = rr[1] || prev.bn || null, tr = rr[2] || prev.tr || null;
      function finish(){
        if(ar || bn || tr) qData[n] = { ar: ar, bn: bn, tr: tr };
        qLoadState[n] = (ar && bn && tr) ? "done" : (ar || bn || tr) ? "partial" : "failed";
        delete qLoading[n];
        return qData[n] || { ar: null, bn: null, tr: null };
      }
      if(ar && bn && tr) return finish();
      return qFetchRetry("https://api.alquran.cloud/v1/surah/" + n + "/editions/quran-uthmani,bn.bengali,en.transliteration", 15000).then(function(res){
        var d = res && res.data;
        if(d && d[0] && d[1]){
          if(!tr && d[2]){ var t0 = []; for(var k = 0; k < d[2].ayahs.length; k++) t0.push(d[2].ayahs[k].text); if(t0.length) tr = t0; }
          if(!ar){ var a0 = []; for(var i = 0; i < d[0].ayahs.length; i++) a0.push(d[0].ayahs[i].text); if(a0.length) ar = a0; }
          if(!bn){ var b0 = []; for(var j = 0; j < d[1].ayahs.length; j++) b0.push(d[1].ayahs[j].text); if(b0.length) bn = b0; }
        }
        return finish();
      }).catch(function(){ return finish(); });
    });
    qLoading[n] = p;
    return p;
  }

  function qHeadHTML(s){
    return '<div class="q-head"><div class="qar-big" lang="ar" dir="rtl">' + qEsc(s.ar) + '</div>'
      + '<h3 style="margin:4px 0 2px">সূরা ' + qEsc(s.bn) + ' (' + qEsc(s.en) + ')</h3>'
      + '<p class="note-txt" style="margin:0">সূরা নম্বর ' + qBn(s.n) + ' · ' + qBn(s.ay) + ' আয়াত · ' + s.rev + '</p></div>';
  }
  var Q_MODES = [
    { id:"tilawat", icon:"🔊", t:"কুরআন তিলাওয়াত (আরবি)", s:"পুরো সূরার অডিও তিলাওয়াত — আয়াত ধরে ধরেও শুনতে পারো · মিশারি রশিদ আল-আফাসি" },
    { id:"bangla", icon:"📖", t:"বাংলায় পড়া", s:"উপরে আরবি আয়াত, নিচে বাংলা হরফে আরবি উচ্চারণ" },
    { id:"arabic", icon:"🕌", t:"আরবি পাঠ ও অর্থ", s:"প্রতিটি আয়াতের আরবি মূলপাঠ, নিচে তার বাংলা অর্থ" }
  ];
  function qTabsHTML(){
    return '<div class="q-tabs">' + Q_MODES.map(function(m){
      return '<button type="button" class="q-tab' + (qMode === m.id ? " on" : "") + '" data-qmode="' + m.id + '">' + m.icon + ' ' + m.t + '</button>';
    }).join("") + '</div>';
  }
  function qOptsHTML(){
    return '<p style="text-align:center;margin:10px 0 0"><b>কী করতে চাও বেছে নাও:</b></p><div class="q-opts">' + Q_MODES.map(function(m){
      return '<button type="button" class="q-opt" data-qmode="' + m.id + '"><span class="qi">' + m.icon + '</span><span><span class="qt">' + m.t + '</span><div class="qs">' + m.s + '</div></span></button>';
    }).join("") + '</div>';
  }
  function qRetryHTML(){
    return '<p class="note-txt" style="text-align:center;padding:14px 0 4px">আয়াত লোড করা যায়নি — সংযোগ ধীর হলে এমন হতে পারে।</p>'
      + '<p style="text-align:center;margin:0 0 10px"><button type="button" class="btn" data-qretry="1">🔄 আবার চেষ্টা করো</button></p>';
  }
  function qLoadingHTML(){
    return '<p class="note-txt" style="text-align:center;padding:16px 0">আয়াত লোড হচ্ছে…</p>';
  }

  function qRenderMode(){
    var rd = document.getElementById("q-reader"); if(!rd || !qCur) return;
    var s = qCur, n = s.n, d = qData[n], st = qLoadState[n];
    var out = qHeadHTML(s) + qTabsHTML();
    if(qMode === "tilawat"){
      var surahMp3 = "https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/" + n + ".mp3";
      out += '<audio class="q-audio" controls preload="none" src="' + surahMp3 + '"></audio>'
        + '<p class="note-txt" style="margin:0 0 6px">▶ পুরো সূরার তিলাওয়াত — মিশারি রশিদ আল-আফাসি · নিচে প্রতিটি আয়াতের বোতামে আলাদা করেও শুনতে পারো</p>'
        + '<p style="margin:2px 0 8px"><button type="button" class="btn" data-qdl="' + surahMp3 + '" data-qdlname="Tilawat-Surah-' + n + '-' + qFileName(s) + '.mp3">⬇ পুরো সূরার তিলাওয়াত ডাউনলোড করো (MP3)</button></p>';
      for(var i = 0; i < s.ay; i++){
        var g = Q_START[n] + i;
        var ayahMp3 = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/" + g + ".mp3";
        out += '<div class="q-ayah"><span class="qnum">' + qBn(i + 1) + '</span>'
          + (d && d.ar ? '<p class="q-ar" lang="ar" dir="rtl">' + qEsc(d.ar[i] || "") + '</p>' : '<p class="note-txt" style="margin:4px 0 0">' + (st === "failed" ? 'আরবি পাঠ লোড হয়নি — তবে তিলাওয়াত শুনতে পারো।' : 'আরবি পাঠ লোড হচ্ছে…') + '</p>')
          + '<button type="button" class="btn ghost q-play" data-qayah="' + g + '">🔊 এই আয়াতের তিলাওয়াত শোনো</button> '
          + '<button type="button" class="btn ghost q-play" data-qdl="' + ayahMp3 + '" data-qdlname="Tilawat-Surah-' + n + '-Ayah-' + (i + 1) + '.mp3">⬇ ডাউনলোড</button></div>';
      }
      if(st === "failed" || st === "partial") out += qRetryHTML();
    } else if(qMode === "bangla"){
      if(d && (d.ar || d.tr)){
        var blen = Math.max(d.ar ? d.ar.length : 0, d.tr ? d.tr.length : 0);
        for(var b = 0; b < blen; b++)
          out += '<div class="q-ayah"><span class="qnum">' + qBn(b + 1) + '</span>'
            + (d.ar ? '<p class="q-ar" lang="ar" dir="rtl">' + qEsc(d.ar[b] || "") + '</p>' : '')
            + (d.tr ? '<p class="q-bn"><b>উচ্চারণ:</b> ' + qEsc(qBanglaUchcharon(d.tr[b] || "")) + '</p>' : '<p class="note-txt">বাংলা উচ্চারণ লোড হচ্ছে…</p>')
            + '</div>';
        if(!(d.ar && d.tr)) out += qRetryHTML();
      } else if(st === "failed") out += qRetryHTML();
      else out += qLoadingHTML();
    } else if(qMode === "arabic"){
      if(d && (d.ar || d.bn)){
        var len = (d.ar || d.bn).length;
        for(var a = 0; a < len; a++){
          var g2 = Q_START[n] + a;
          out += '<div class="q-ayah"><span class="qnum">' + qBn(a + 1) + '</span>'
            + (d.ar ? '<p class="q-ar" lang="ar" dir="rtl">' + qEsc(d.ar[a] || "") + '</p>' : '')
            + (d.tr ? '<p class="q-bn"><b>উচ্চারণ:</b> ' + qEsc(qBanglaUchcharon(d.tr[a] || "")) + '</p>' : '')
            + (d.bn ? '<p class="q-bn"><b>অর্থ:</b> ' + qEsc(d.bn[a] || "") + '</p>' : '')
            + '<button type="button" class="btn ghost q-play" data-qayah="' + g2 + '">🔊 এই আয়াতের তিলাওয়াত শোনো</button> '
            + '<button type="button" class="btn ghost q-play" data-qdl="https://cdn.islamic.network/quran/audio/128/ar.alafasy/' + g2 + '.mp3" data-qdlname="Tilawat-Surah-' + n + '-Ayah-' + (a + 1) + '.mp3">⬇ ডাউনলোড</button></div>';
        }
        if(!(d.ar && d.bn)) out += '<p class="note-txt" style="text-align:center">একটি অংশ (আরবি/বাংলা) আসেনি — নিচের বোতামে আবার চেষ্টা করো।</p>' + qRetryHTML();
      } else if(st === "failed") out += qRetryHTML();
      else out += qLoadingHTML();
    }
    rd.innerHTML = out;
  }

  function qChoose(mode){
    if(!qCur) return;
    qMode = mode;
    qRenderMode();
    var rd = document.getElementById("q-reader");
    if(rd) rd.scrollIntoView({ behavior:"smooth", block:"start" });
    var n = qCur.n;
    if(qLoadState[n] !== "done"){
      qLoad(n).then(function(){ if(qCur && qCur.n === n) qRenderMode(); });
    }
  }

  function qOpenSurah(n){
    var s = qSurah(n);
    if(!s) return;
    qStopAyah();
    qCur = s; qMode = null;
    var rd = document.getElementById("q-reader"); if(!rd) return;
    rd.innerHTML = qHeadHTML(s) + qOptsHTML();
    rd.scrollIntoView({ behavior:"smooth", block:"start" });
    /* পেছনে আয়াত এনে রাখা হয় — অপশন বাছলেই যেন সঙ্গে সঙ্গে আসে */
    qLoad(n);
  }

  function renderQuran(){
    var root = document.getElementById("quran-root"); if(!root) return;
    if(qBuilt){ return; }
    qBuilt = true;
    root.innerHTML = '<div class="q-wrap"><div class="sec-head"><h2 data-i18n="quranCardT">📖 পবিত্র কুরআন — পড়ো ও তিলাওয়াত শুনো</h2>'
      + '<p>সব ১১৪টি সূরা একসাথে এখানে। সূরার নাম লিখলেই পেয়ে যাবে — বাংলা (ইয়াসিন), English (Yaseen), আরবি (يس) বা নম্বর (36) যেভাবেই লেখো। যেকোনো সূরায় ক্লিক করলেই প্রথমে ৩টি অপশন আসবে — <b>১) কুরআন তিলাওয়াত (আরবি)</b>, <b>২) বাংলায় পড়া</b>, <b>৩) আরবি পাঠ ও অর্থ</b> — যেটা চাও বেছে নাও।</p></div>'
      + '<input class="inp q-search" id="q-search" type="search" data-i18n-ph="quranSearchPh" placeholder="সূরার নাম লেখো — যেমন: ইয়াসিন / Yaseen / يس / 36" aria-label="সূরা খুঁজুন">'
      + '<div class="q-grid" id="q-grid"></div>'
      + '<div id="q-reader" style="margin-top:20px"></div>'
      + '<p class="note-txt" style="margin-top:14px">আরবি পাঠ: উসমানী লিপি · বাংলা উচ্চারণ: আরবি আয়াতের নিচে বাংলা হরফে · বাংলা অনুবাদ: AlQuran Cloud-এর bn.bengali সংস্করণ (না পেলে jsDelivr-এর Quran API মিরর থেকে মুহিউদ্দীন খানের অনুবাদ) · তিলাওয়াত: মিশারি রশিদ আল-আফাসি (Islamic Network) — তিলাওয়াত MP3 ডাউনলোডও করা যায় · আয়াত ও অডিও আনতে ইন্টারনেট সংযোগ লাগে।</p></div>';
    qRenderList("");
    var inp = document.getElementById("q-search");
    inp.addEventListener("input", function(){ qRenderList(inp.value); });
  }

  document.addEventListener("click", function(e){
    var nav = e.target.closest && e.target.closest('[data-view="quran"], [data-goto="quran"]');
    if(nav) renderQuran();
    var card = e.target.closest && e.target.closest("[data-qsurah]");
    if(card){ qOpenSurah(parseInt(card.getAttribute("data-qsurah"), 10)); return; }
    var mo = e.target.closest && e.target.closest("[data-qmode]");
    if(mo){ qChoose(mo.getAttribute("data-qmode")); return; }
    var rt = e.target.closest && e.target.closest("[data-qretry]");
    if(rt && qCur){ var rn = qCur.n; delete qLoading[rn]; qLoadState[rn] = "loading"; qRenderMode(); qLoad(rn).then(function(){ if(qCur && qCur.n === rn) qRenderMode(); }); return; }
    var dl = e.target.closest && e.target.closest("[data-qdl]");
    if(dl){ qDownload(dl.getAttribute("data-qdl"), dl.getAttribute("data-qdlname") || "tilawat.mp3", dl); return; }
    var pb = e.target.closest && e.target.closest("[data-qayah]");
    if(pb) qPlayAyah(parseInt(pb.getAttribute("data-qayah"), 10), pb);
  });
  window.renderQuran = renderQuran;
})();
