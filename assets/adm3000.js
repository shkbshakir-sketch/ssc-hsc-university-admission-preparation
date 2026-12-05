/* ============================================================
   ADM3000 — ভর্তি ও মেডিকেল: প্রতি বিষয়ে আসল ৩০০০টি MCQ
   ------------------------------------------------------------
   সমস্যা ছিল: admPoolFor পেজ লোডের সময় (chapter-mega লোড হওয়ার
   আগেই) ছোট পুল হিসাব করে ADM_POOL_CACHE / PAGED-এ জমিয়ে রাখত —
   ফলে প্রতিটি ইউনিট-বিষয়ে মাত্র ৬১–২৪৭টি প্রশ্ন দেখাত, শুধু
   English-এ ৩০০০ হতো। মেডিকেলেও মোট ছিল মাত্র ৫৮টি।

   সমাধান (এই ফাইল, সব স্ক্রিপ্টের শেষে লোড হয়):
   ১) লোডের সময়কার পুরনো ছোট ক্যাশ (ADM_POOL_CACHE,
      ADM_UNIT_POOL_CACHE, PAGED-এর adm/med এন্ট্রি) মুছে ফেলা।
   ২) admPoolFor নতুন করে লেখা: বিশ্ববিদ্যালয়ের নিজস্ব প্রশ্ন +
      সাধারণ ভর্তি ব্যাংক + অধ্যায়-ব্যাংকের কাঁচা MCQ দিয়ে সিড
      পুল বানিয়ে, কম থাকলে বিষয়ের নিজের নোট/সৃজনশীল-উত্তর থেকে
      বের করা যাচাইকৃত তথ্য (fact) দিয়ে বোর্ড-ধাঁচের নতুন প্রশ্ন
      (সংজ্ঞা-যাচাই, বাক্য→ধারণা, i/ii/iii বিবৃতি, জোড়-মেলানো,
      ভুল-জোড়) তৈরি করে ঠিক ৩০০০টি পর্যন্ত ভরা হয় — প্রতিটি
      প্রশ্নে সঠিক উত্তর ও ব্যাখ্যাসহ, লেখা দিয়ে dedupe করা,
      তাই একই প্রশ্ন দুবার আসে না। chapter-mega-র ভারী অধ্যায়-
      ভিত্তিক তৈরি এখানে লাগে না — শুধু যে বিষয়টি খোলা হয়
      সেটির পুলই তৈরি হয় (lazy) ও ক্যাশ থাকে, তাই মোবাইলে
      দ্রুত ও স্মুথ চলে।
   ৩) medFiltered-ও একইভাবে: প্রতিটি মেডিকেল বিষয়ে ৩০০০টি,
      আর বিষয়-ট্যাবে আসল সংখ্যা দেখায়।
   ৪) মোবাইলে হ্যামবার্গার (☰) মেনু: ছোট স্ক্রিনে নেভিগেশন
      একটি বোতামে ভাঁজ হয়ে থাকে, ট্যাপ করলে খোলে।
   ============================================================ */
(function(){
  "use strict";
  if(typeof DATA === "undefined" || typeof ADMISSION_BANK === "undefined") return;

  /* ---------------- ছোট ইউটিলিটি ---------------- */
  function hashStr(s){ let h = 1779033703; s = String(s); for(let i = 0; i < s.length; i++){ h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; }
  function skelOf(s){ return String(s).replace(/\\[a-zA-Z]+/g, function(m){ return m.slice(1); }).replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase(); }
  function rng32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function clean(s){ return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function keyOf(s){ return String(s == null ? "" : s).replace(/\s+/g, " ").trim().toLowerCase(); }
  function trimTo(s, n){ s = clean(s); if(s.length <= n) return s; let cut = s.slice(0, n); const sp = Math.max(cut.lastIndexOf(" "), cut.lastIndexOf("،"), cut.lastIndexOf(",")); if(sp > n * 0.55) cut = cut.slice(0, sp); return cut.replace(/[,\s;—-]+$/g, "") + "…"; }
  function toBnSafe(n){ try { return typeof toBn === "function" ? toBn(n) : String(n); } catch(e){ return String(n); } }
  function dedupe(list){ const seen = new Set(), out = []; (list || []).forEach(q => { if(!q || !q.q) return; const k = keyOf(q.q); if(!k || seen.has(k)) return; seen.add(k); out.push(q); }); return out; }

  var FILL = (typeof ADM_FILL_KEYS !== "undefined" && ADM_FILL_KEYS) || {
    "বাংলা": [["ssc","bangla1"],["ssc","bangla2"],["hsc","bangla1"],["hsc","bangla2"]],
    "সাধারণ জ্ঞান": [["ssc","bgs"],["ssc","history"],["hsc","civics1"],["hsc","civics2"],["hsc","history1"],["hsc","history2"]],
    "গণিত": [["ssc","math"],["ssc","hmath"],["hsc","hmath"],["hsc","hmath2"]],
    "পদার্থবিজ্ঞান": [["ssc","physics"],["hsc","physics"],["hsc","physics2"]],
    "রসায়ন": [["ssc","chemistry"],["hsc","chemistry"],["hsc","chemistry2"]],
    "জীববিজ্ঞান": [["ssc","biology"],["hsc","biology"],["hsc","biology2"]],
    "ICT": [["ssc","ict"],["hsc","ict"]],
    "হিসাববিজ্ঞান": [["hsc","accounting1"],["hsc","accounting2"],["ssc","accounting"]],
    "ব্যবসায় সংগঠন ও ব্যবস্থাপনা": [["hsc","borg1"],["hsc","borg2"],["ssc","business"]],
    "ফিন্যান্স ও ব্যাংকিং": [["hsc","finance1"],["hsc","finance2"],["ssc","finance"]],
    "মার্কেটিং": [["hsc","marketing1"],["hsc","marketing2"]]
  };
  var TARGET = 3000;

  /* ---------------- fact তৈরি (কাঁচা নোট/সৃজনশীল থেকে) ---------------- */
  function sentencesOf(text){
    let s = String(text == null ? "" : text);
    const held = [];
    s = s.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, m => { held.push(m); return "\u0001" + (held.length - 1) + "\u0002"; });
    s = s.replace(/(\d)\.(\d)/g, "$1\u0003$2");
    const out = [];
    /* ';' দিয়ে ভাগ করা হয় না — সেমিকোলন বাক্যের ভেতরের যতিচিহ্ন,
       সেখানে কাটলে ধারা-খণ্ড (clause) 'বাক্য' হয়ে MCQ-তে চলে যায়। */
    s.split(/(?<=[।!?])\s+|\n+/).forEach(part => {
      let p = part.replace(/\u0001(\d+)\u0002/g, (m, i) => held[+i]).replace(/\u0003/g, ".");
      p = clean(p);
      if(p.length >= 10) out.push(p);
    });
    return out;
  }
  var TERM_CUTS = ["কাকে বলে","কাকে বলা হয়","বলতে কী বোঝায়","বলতে কি বোঝায়","এর সংজ্ঞা","কী?","কি?","কী","কাকে","কেন","কীভাবে","কিভাবে"];
  var DEF_MARKERS = ["কাকে বলে","কাকে বলা হয়","বলতে কী বোঝায়","বলতে কি বোঝায়","এর সংজ্ঞা","কী?","কি?"];
  var IMPERATIVES = ["বিশ্লেষণ করো","ব্যাখ্যা করো","প্রমাণ করো","দেখাও যে","দেখাও","গণনা করো","নির্ণয় করো","আলোচনা করো","বর্ণনা করো","তুলনা করো","মন্তব্য করো","উল্লেখ করো","প্রকাশ করো","লেখো","লিখো","আঁকো","দাও","বলো"];
  function extractTerm(q, fallback){
    let raw = clean(q);
    /* আগাম যাচাই: সংজ্ঞা-চিহ্ন না থাকলে আদেশমূলক/পরিমাণ/কোনটি-ধাঁচের
       প্রশ্ন থেকে কোনো পথেই 'ধারণা' বানানো যাবে না (নিচের কাটা অংশ
       খালি না হলেও) — নইলে প্রশ্নের খণ্ডাংশই উত্তর হয়ে যায়। */
    var hasDef0 = DEF_MARKERS.some(mk => raw.indexOf(mk) >= 0);
    if(!hasDef0 && (IMPERATIVES.some(mk => raw.indexOf(mk) >= 0)
        || /(^|\s)(কত|কয়টি|কয়টা)(\s|$|[?।])/.test(raw)
        || /^(কোনটি|কোন)\s/.test(raw)
        || raw.indexOf("কোনটি") >= 0
        || /(নয়|ভুল|উচিত নয়)\s*\??\s*$/.test(raw))) return "";
    let s = raw.replace(/[?।]+$/g, "");
    let cut = s.length, cutMark = "";
    TERM_CUTS.forEach(mk => { const i = s.indexOf(mk); if(i > 1 && i < cut){ cut = i; cutMark = mk; } });
    s = s.slice(0, cut).replace(/[,\s—-]+$/g, "").trim();
    /* 'কেন/কীভাবে' দিয়ে কাটলে আগের অংশটা প্রায়ই পুরো একটি বাক্যাংশ
       ('আলো লঘু মাধ্যম থেকে ঘন মাধ্যমে গেলে অভিলম্বের দিকে') — ৪
       শব্দের বেশি হলে সেটি ধারণার নাম নয়, বাদ। */
    if((cutMark === "কেন" || cutMark === "কীভাবে" || cutMark === "কিভাবে") && s.split(/\s+/).length > 4) s = "";
    if(s.length < 2 || s.length > 52) s = "";
    if(!s){
      /* সংজ্ঞা-চিহ্ন ছাড়া আদেশমূলক প্রশ্ন (গ/ঘ ধাঁচের 'বিশ্লেষণ করো',
         'প্রমাণ করো'), পরিমাণ-জিজ্ঞাসা ('কত উচ্চতায় উঠবে?') বা
         'কোনটি…' ধাঁচের প্রশ্ন থেকে প্রথম কয়েকটি শব্দ কেটে 'ধারণা'
         বানালে ভাঙা খণ্ডই (যেমন 'NaCl পানিতে দ্রবীভূত অবস্থায়
         তড়িৎ') সঠিক উত্তর হয়ে যেত — এসব প্রশ্ন fact হিসেবে বাদ। */
      var hasDef = DEF_MARKERS.some(mk => raw.indexOf(mk) >= 0);
      var imperative = IMPERATIVES.some(mk => raw.indexOf(mk) >= 0);
      var quantity = /(^|\s)কত(\s|$)/.test(raw);
      var whichQ = /^(কোনটি|কোন)\s/.test(raw);
      if(!hasDef && (imperative || quantity || whichQ)) return "";
      const w = raw.replace(/[?।]/g, "").split(" ").filter(Boolean); s = w.length <= 6 ? w.slice(0, 5).join(" ") : ""; if(s.length < 2 || s.length > 52) s = fallback || s;
    }
    return s || fallback || "এই ধারণা";
  }
  var NOTE_PREFIXES = ["সূত্র ও মূল পয়েন্ট","মনে রাখার মূল লাইন","সাধারণ ভুল ও সতর্কতা","উদাহরণসহ মনে রাখো","বোর্ড ফোকাস","অধ্যায়ের সারসংক্ষেপ","নিজে যাচাই করো","তুলনা"];
  function stripPrefix(term){
    let t = term;
    NOTE_PREFIXES.forEach(p => { if(t.indexOf(p + " — ") === 0) t = t.slice(p.length + 3); else if(t.indexOf(p + " - ") === 0) t = t.slice(p.length + 3); });
    return t.trim() || term;
  }
  function factsFor(keys){
    var facts = [], seenF = new Set();
    (keys || []).forEach(pair => {
      var lv = pair[0], k = pair[1];
      var subj = DATA[lv] && DATA[lv].subjects && DATA[lv].subjects[k];
      if(!subj) return;
      (subj.chapters || []).forEach(ch => {
        var topic = clean(String(ch.title || "").split("·").slice(1).join("·") || ch.title || "");
          function skelDedupe(list){ var kept = [], sks = []; list.forEach(function(s){ var k = skelOf(s); if(k.length >= 4){ for(var i = 0; i < sks.length; i++){ if(sks[i] === k || sks[i].indexOf(k) >= 0 || k.indexOf(sks[i]) >= 0) return; } } kept.push(s); sks.push(k); }); return kept; }
        function push(q, ansText){
          /* উদ্দীপক-নির্ভর প্রশ্নের উত্তর উদ্দীপক ছাড়া অর্থহীন — পুরো
             fact-টাই বাদ (MCQ-তে উদ্দীপক দেখানো হয় না)। */
          if(String(q).indexOf("উদ্দীপক") >= 0) return;
          var rawSents = skelDedupe(sentencesOf(ansText).filter(s => s.indexOf("?") < 0 && s.indexOf("…") < 0 && !/^[কখগঘঙ]\.\s/.test(s) && !/^[•·▪◦]/.test(s) && !/^(মূল সংজ্ঞা|সংজ্ঞা|উত্তরে|উত্তর|ব্যাখ্যা|আরও খেয়াল করো|খেয়াল করো|আরও মনে রাখো|মনে রাখো|লক্ষ্য করো|পরীক্ষায়)[\s:：—।]/.test(s) && !/উত্তরের মূল ধারণা|মূল্যায়ন\s*:|উদ্দীপক\s*:|নম্বর পাওয়া|নম্বর পেতে/.test(s)));
          /* যেসব বাক্য অন্য অংশের রেফারেন্স দেয় ('ক অংশ থেকে পাই…')
             সেগুলো স্বয়ংসম্পূর্ণ উত্তর নয়; '(খ অংশ)' জাতীয় বন্ধনী-
             রেফারেন্স বাক্য থেকে মুছে দেওয়া হয়, তবু রেফারেন্স থেকে
             গেলে বাক্যটাই বাদ। আর 'দেওয়া আছে' দিয়ে শুরু হওয়া বাক্য
             শুধু প্রদত্ত উপাত্ত আবার বলে — ফলাফল থাকে না, সেটাও বাদ।
             'অতএব' দিয়ে শুরু হওয়া সিদ্ধান্ত-বাক্য (আসল ফলাফল) থাকলে
             সেটাই উত্তর; নইলে পূর্ণ বাক্য জোড়া দিয়ে উত্তর বানানো
             হয় যাতে উত্তর মাঝবাক্যে কেটে '…' দিয়ে শেষ না হয়। */
          var sents = rawSents.map(sn => sn.replace(/\s*\((ক|খ|গ|ঘ)\s*অংশ\)/g, "").replace(/\s+/g, " ").trim().replace(/;\s*$/, "।").replace(/,\s*$/, "।"))
            .filter(sn => sn.indexOf("উদ্দীপক") < 0
            && !/(অংশ থেকে|অংশে পাই|অংশ অনুযায়ী|(ক|খ|গ|ঘ)\s*অংশ)/.test(sn)
            && sn.slice(0, 16).indexOf("দেওয়া আছে") < 0);
          if(!sents.length && rawSents.length) return;
          var concl = null;
          sents.forEach(sn => { if(sn.indexOf("অতএব") === 0) concl = sn; });
          var d;
          if(concl) d = concl.length > 330 ? trimTo(concl, 330) : concl;
          else if(sents.length){
            /* একটি পূর্ণ বাক্য যত লম্বাই হোক (৩৩০ অক্ষর পর্যন্ত) পুরোটা
               রাখা হয় — মাঝখানে কেটে '…' দিলে উত্তর অসম্পূর্ণ থাকে।
               পরের বাক্য যোগ হয় শুধু মোট দৈর্ঘ্য সীমার মধ্যে থাকলে। */
            d = sents[0];
            for(var si = 1; si < sents.length && d.length < 140 && (d.length + 1 + sents[si].length) <= 330; si++) d = d + " " + sents[si];
            if(d.length > 330) d = trimTo(d, 330);
          } else d = trimTo(ansText, 190);
          var term = stripPrefix(extractTerm(q, topic));
          /* শেষ যাচাই: 'ধারণা' যেন প্রশ্নের খণ্ডাংশ না হয় — প্রশ্নবোধক
             শব্দ, আদেশ-ক্রিয়া, গণিত-খণ্ড বা ঝুলন্ত সমাপনী থাকলেই বাদ।
             শব্দ-টোকেন যাচাই: 'সরণ একটি' বা '…নির্ণয় করে তারটি' জাতীয়
             খণ্ডে ক্রিয়া/নির্ধারক টোকেন (করে, হয়, আছে, একটি) থাকে —
             কোনো সত্যিকারের ধারণার নামে এসব টোকেন থাকে না। */
          if(term && (/((^|\s)(কেন|কত|কয়টি|কীভাবে|কিভাবে)(\s|$))|কোন কোন|কী কী|নির্ভর করে|বিশ্লেষণ করো|ব্যাখ্যা করো|প্রমাণ করো|নির্ণয় করো|গণনা করো/.test(term)
            || term.indexOf("\\(") >= 0 || term.indexOf("‘") >= 0 || term.indexOf("’") >= 0
            || /(জন্য|থেকে|দিয়ে|করে|হয়ে|এবং|কিন্তু|বা|ও)$/.test(term))) term = "";
          if(term){
            var toks = term.split(/\s+/).map(t => t.replace(/[:ঃ।,;]+$/g, ""));
            var BAD_TOK = ["করে","করো","করি","হয়","হয়েছে","আছে","একটি","যায়","ঘটে","বলে","থাকে","কোন","দিয়ে","পূর্ণ","পড়া","করতে","হতে","দেওয়া","নেওয়া","থেকে","গেলে","হলে","করলে","অবস্থায়","করা","হিসেবে","কোনটি","পাশাপাশি","লিখো","লেখো","দাও","বলো","দেখাও","আঁকো","হলো","বাড়ল","কমল","গেল","এলো"];
            if(toks.some(t => BAD_TOK.indexOf(t) >= 0)) term = "";
            /* প্রশ্নচিহ্ন/দাঁড়ি থাকলে তা ধারণা নয় (বিষয়-শিরোনামের
               আবর্জনা); শেষ শব্দ ষষ্ঠী-বিভক্তি ('…ের/…দের') দিয়ে শেষ
               হলে তা অসম্পূর্ণ খণ্ড — পরের প্রধান শব্দটাই নেই।
               '=' চিহ্ন থাকলে তা মান-বসানো অঙ্কের সেটআপ ('u = 5 m/s,
               a = 2 m/s² হলে v ='), ধারণা নয়; ':' দিয়ে শেষ হলেও তা
               বর্ণনামূলক খণ্ড ('ধাপে ধাপে ব্যাখ্যা করি:')। */
            if(term.indexOf("?") >= 0 || term.indexOf("।") >= 0) term = "";
            else if(term.indexOf("=") >= 0 || /[:ঃ]/.test(term)) term = "";
            else if(/(টির|টার)(\s|$)/.test(term)) term = "";
            else if(toks.length && /(ের|দের)$/.test(toks[toks.length - 1])) term = "";
            /* শেষ শব্দ সপ্তমী/কর্ম বিভক্তিতে শেষ হলে ('একই সময়ে
               অ্যানোডে', 'সাবান তৈরির প্রক্রিয়াকে') তা ধারণার নাম নয় —
               প্রশ্নের মাঝখান থেকে কাটা খণ্ডাংশ; 'একই' দিয়ে শুরু হলেও তাই। */
            if(term && toks.length && /(য়ে|ে|এ|কে)$/.test(toks[toks.length - 1])) term = "";
            if(term && toks[0] === "একই") term = "";
          }
          if(term){
            var tk2 = term.split(/\s+/);
            if(["এরপর","তারপর","তখন","যখন","এখন","এখানে","সেখানে","ফলে","তাই","সুতরাং","অতএব"].indexOf(tk2[0]) >= 0) term = "";
            else if(tk2.some(function(x){ return x.length > 3 && /(লে|তে|ছিল|হবে|করবে|যাবে|থাকবে|চ্ছে|ছেন)$/.test(x); })) term = "";
            else if(tk2.some(function(x){ return /(টিকে|টাকে|গুলোকে|দেরকে)$/.test(x); })) term = "";
          }
          /* কেটে-দেওয়া ('…' দিয়ে শেষ) উত্তর কোনো fact-ই হবে না। */
          if(d && /…$/.test(d)) return;
          /* উত্তর নিজেই প্রশ্ন হলে ('…কোনটি?') তা দিয়ে অপশন বানানো যায় না */
          if(d && (d.indexOf("?") >= 0 || /কোনটি|কাকে বলে/.test(d.slice(0, 45)))) return;
          if(d && d.indexOf("দেওয়া আছে") === 0) return;
          if(d && (/[:ঃ]\s*$/.test(d) || /^ধাপ\s/.test(d))) return;
          if(!d || d.length < 4 || !term || term.length < 2) return;
          /* term অধ্যায়ের শিরোনামই হয়ে গেলে (fallback) factটি শুধু
             তখনই থাকবে যখন মূল প্রশ্নটি সত্যিকারের সংজ্ঞা-জিজ্ঞাসা —
             নইলে হিসাব/বিশ্লেষণের উত্তর অধ্যায়ের নামের 'সংজ্ঞা' সেজে
             জোড়-প্রশ্নে অমিল জোড় তৈরি করে। */
          if(term === topic && !DEF_MARKERS.some(mk => String(q).indexOf(mk) >= 0)) return;
          var fk = keyOf(term) + "|" + keyOf(d.slice(0, 58));
          if(seenF.has(fk)) return;
          seenF.add(fk);
          /* জোড়-মেলানো প্রশ্নের জন্য পূর্ণ-বাক্যের সংক্ষিপ্ত বর্ণনা:
             প্রথম পূর্ণ বাক্যটি ১০০ অক্ষরের মধ্যে হলে সেটাই _ps;
             না হলে এই fact জোড়-প্রশ্নে ব্যবহার হবে না — খণ্ডিত
             অংশবিশেষ ('…' দিয়ে কাটা) যেন কোনো অপশন না হয়। */
          var firstSent = (concl || (sents.length ? sents[0] : "")).replace(/;\s*$/, "।");
          /* ব্যাখ্যায় কখনো trimTo নয় — লম্বা হলে পুরো উত্তর না দিয়ে
             প্রথম পূর্ণ বাক্যটিই দেওয়া হয়, যাতে ব্যাখ্যা মাঝপথে
             '…' দিয়ে কেটে না যায়। */
          var expBody = d.length <= 280 ? d : firstSent;
          /* খণ্ড-সংজ্ঞা যাচাই: কর্তা-ছাড়া ক্রিয়া-খণ্ড ('ভিন্ন বস্তুতে
             কাজ করে') বা ২ শব্দের উত্তর ('চৌম্বক ক্ষেত্র') কোনো
             ধারণার 'বর্ণনা/মূল কথা' হতে পারে না — এমন fact সংজ্ঞা-
             যাচাই/জোড় টেমপ্লেটে যাবে না (_frag), আর 'বর্ণনা' হিসেবে
             ব্যবহৃত প্রথম বাক্যটির অন্তত ৫টি শব্দ থাকতে হবে। */
          var dToks = d.replace(/[।!?]+$/g, "").split(/\s+/).filter(Boolean);
          var fragDef = dToks.length < 3 || (dToks.length < 6 && /(করে|হয়|আছে|থাকে|যায়|ঘটে|বলে|পারে|দেয়|নেয়|রাখে|পড়ে|চলে|ধরে)$/.test(dToks[dToks.length - 1] || ""));
          var fsToks = firstSent ? firstSent.replace(/[।!?]+$/g, "").split(/\s+/).filter(Boolean) : [];
          var fsOk = !!firstSent && fsToks.length >= 5 && !fragDef;
          facts.push({ term: term, topic: topic, _q: q, _tt: (term === topic) ? 1 : 0, _frag: fragDef ? 1 : 0, def: d, sents: sents, _dk: keyOf(d), _tk: keyOf(term),
            _pd: fragDef ? "" : trimTo(d, 80), _pq: fragDef ? "" : trimTo(d, 64),
            _ps: (fsOk && firstSent.length <= 90) ? firstSent : "",
            _pt: (fsOk && firstSent.length <= 70) ? firstSent : "",
            _exp: "মূল তথ্য: " + expBody + " — এই তথ্যের ভিত্তিতেই ‘" + term + "’ উত্তরটি সঠিক; বাকি অপশনগুলো অন্য ধারণার সংজ্ঞা/বর্ণনা, এই তথ্যের সঙ্গে মেলে না।" });
        }
        (ch.notes || []).forEach(n => { if(n && n.q && n.a) push(n.q, n.a); });
        (ch.cq || []).forEach(c => { (c.parts || []).forEach(pt => { if(pt && pt[1] && pt[2] && (pt[0] === "ক" || pt[0] === "খ" || pt[0] === "গ")) push(pt[1], pt[2]); }); });
        /* raw MCQ থেকে fact: শুধু সঠিক অপশনের লেখাটি 'উত্তর' হিসেবে —
           ব্যাখ্যা কখনো নয় (ব্যাখ্যা মূল প্রশ্নের প্রসঙ্গ ধরে লেখা,
           নতুন স্টেমে বসালে মেলে না)। */
        var rawMcq2 = (ch.__rawMcqN == null) ? (ch.mcq || []) : (ch.mcq || []).slice(0, ch.__rawMcqN);
        rawMcq2.forEach(m => { if(m && m.q && m.opts && m.opts.length === 4 && m.ans != null){ var ct = String(m.opts[m.ans] || ""); if(ct.length >= 8 && !/সবগুলো|কোনোটিই|উপরের কোনোটি/.test(ct)) push(m.q, ct); } });
      });
    });
    return facts.slice(0, 700);
  }

  /* ---------------- fact দিয়ে ৩০০০ পর্যন্ত তৈরি ---------------- */
  function generate(subject, facts, seedCount, seen){
    var rnd = rng32(hashStr("adm3000|" + subject));
    var out = [];
    var all = facts;
    if(all.length < 8) return out;
    var full = function(){ return seedCount + out.length >= TARGET; };
    function ri(n){ return Math.floor(rnd() * n); }
    function pick(arr){ return arr[ri(arr.length)]; }
    function addQ(qtext, correct, distractors, exp){
      if(full()) return false;
      qtext = clean(qtext);
      if(qtext.length < 6) return false;
      var key = keyOf(qtext);
      if(!key || seen.has(key)) return false;
      var ct = trimTo(String(correct == null ? "" : correct), 340);
      if(!ct || /…$/.test(ct)) return false;
      var opts = [ct], used = new Set([keyOf(ct)]);
      (distractors || []).forEach(d0 => {
        if(opts.length >= 4) return;
        var dt = trimTo(String(d0 == null ? "" : d0), 340);
        if(!dt || /…$/.test(dt)) return;
        var dk = keyOf(dt);
        if(!dk || used.has(dk)) return;
        used.add(dk); opts.push(dt);
      });
      if(opts.length < 4) return false;
      var expT = trimTo(exp || "", 330);
      /* চূড়ান্ত সুরক্ষা: ব্যাখ্যা বা কোনো অপশনের কোথাও '…' থাকলেই
         পুরো প্রশ্ন বাতিল — assembled ব্যাখ্যায় খণ্ডাংশ (_pd জাতীয়)
         ঢুকে গেলেও তা ব্যবহারকারীর কাছে পৌঁছাবে না। */
      if(expT.indexOf("…") >= 0) return false;
      if(opts.some(o => o.indexOf("…") >= 0)) return false;
      /* ঝুলন্ত যতিচিহ্নে শেষ হওয়া অপশন (যেমন '…তাপ উৎপাদী (দহন);')
         অসম্পূর্ণ ধারা-খণ্ড — সঠিক হোক বা ভুল-অপশন, পুরো প্রশ্ন বাতিল। */
      if(opts.some(o => /[;,:]\s*$/.test(o) || /—\s*$/.test(o))) return false;
      seen.add(key);
      var order = [0,1,2,3];
      for(var i = 3; i > 0; i--){ var j = ri(i + 1); var t = order[i]; order[i] = order[j]; order[j] = t; }
      out.push({ q: qtext, opts: order.map(x => opts[x]), ans: order.indexOf(0), exp: expT, s: subject });
      return true;
    }
    function sampleFacts(n, prop, avoidKey){
      var res = [], used = new Set();
      if(avoidKey) used.add(avoidKey);
      var guard = 0;
      while(res.length < n && guard++ < 70){
        var x = pick(all), k = x[prop];
        if(k && !used.has(k)){ used.add(k); res.push(x); }
      }
      return res;
    }
    /* paraphrase-প্রতিরোধ: একই ধারণার দুটি ভিন্ন-শব্দের সংজ্ঞা (যেমন
       ভরবেগের দুটি সংজ্ঞা) যেন একই প্রশ্নে সঠিক উত্তর ও distractor
       দুটোই না হয় — একই term-এর fact এবং শব্দ-মিল ≥৫৫% বা skeleton
       containment থাকা সংজ্ঞা distractor হতে পারবে না। */
    function defClashThr(a, b, thr){
      var sa = skelOf(a), sb = skelOf(b);
      if(!sa || !sb) return true;
      if(sa === sb || sa.indexOf(sb) >= 0 || sb.indexOf(sa) >= 0) return true;
      var toks = function(s){ return new Set(String(s).replace(/[^\p{L}\p{N}\s]+/gu, " ").split(/\s+/).filter(function(w){ return w.length > 1; })); };
      var ta = toks(a), tb = toks(b);
      if(!ta.size || !tb.size) return false;
      var inter = 0; ta.forEach(function(w){ if(tb.has(w)) inter++; });
      return inter / Math.min(ta.size, tb.size) >= thr;
    }
    function defClash(a, b){ return defClashThr(a, b, 0.75); }
    /* tiered distractor বাছাই: প্রথমে কঠোর (শব্দ-মিল <০.৬), তারপর
       ০.৮, শেষে শুধু exact/containment ব্লক — যাতে fact-কম বিষয়েও
       (রসায়ন, ICT) প্রতিটি fact ৩টি distractor পায়, কিন্তু হুবহু বা
       প্রায়-হুবহু paraphrase কখনোই distractor হয় না। */
    var defDistractorFacts = function(f){
      var tiers = [0.6, 0.8, 1.01], best = [];
      for(var ti = 0; ti < tiers.length; ti++){
        var res = [], usedK = new Set([f._dk]);
        var idx = all.map(function(x, i){ return i; });
        for(var i = idx.length - 1; i > 0; i--){ var j = ri(i + 1); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
        for(var n = 0; n < idx.length && res.length < 3; n++){
          var x = all[idx[n]];
          if(!x || x === f || x._tk === f._tk || !x.def || usedK.has(x._dk)) continue;
          if(defClashThr(x.def, f.def, tiers[ti])) continue;
          usedK.add(x._dk); res.push(x);
        }
        if(res.length > best.length) best = res;
        if(res.length >= 3) return res;
      }
      return best;
    };
    var defItems = f => defDistractorFacts(f).map(x => x.def);
    /* সংজ্ঞা-ফর্মের ব্যাখ্যা: কোন distractor কোন ধারণার বর্ণনা, তা
       নাম ধরে বলা হয় — যাতে শিক্ষার্থী বোঝে বাকি অপশন কেন ভুল। */
    var defExp = (f, gs) => "‘" + f.term + "’-এর সঠিক বর্ণনা: " + f.def + " বাকি তিনটি অপশন ‘" + gs[0].term + "’, ‘" + gs[1].term + "’ ও ‘" + gs[2].term + "’ ধারণার বর্ণনা — সেগুলো ‘" + f.term + "’-কে বোঝায় না, তাই ভুল।";
    var stmtExp = (f, s) => { var sup = (f.sents || []).filter(x => x && x !== s && keyOf(x) !== keyOf(f.def))[0] || (keyOf(f.def) !== keyOf(s) ? f.def : ""); return "বক্তব্যটি ‘" + f.term + "’ সম্পর্কেই" + (sup ? " — এই ধারণার আরেকটি মূল বক্তব্য: " + sup : "") + " বাকি অপশনগুলো অন্য ধারণা — এই বক্তব্যে সেগুলোর কোনোটির সংজ্ঞা বা বৈশিষ্ট্য বলা হয়নি।"; };
    var descExp = f => { var sup = (keyOf(f.def) !== keyOf(f._ps)) ? f.def : ((f.sents || [])[1] || f.def); return "বর্ণনাটি ‘" + f.term + "’-এরই — সমর্থনে এই ধারণার মূল বক্তব্য: " + sup + " বাকি অপশনের ধারণাগুলোর বর্ণনা এর থেকে আলাদা, তাই সেগুলো নয়।"; };
    var blankExp = (f, s) => "মূল বাক্যটি হলো: ‘" + s + "’ — তাই শূন্যস্থানে ‘" + f.term + "’ বসবে।";
    var termItems = f => sampleFacts(3, "_tk", f._tk).map(x => x.term);

    /* A) সংজ্ঞা-যাচাই */
    var defStems = [
      f => "নিচের কোনটি ‘" + f.term + "’-এর ক্ষেত্রে প্রযোজ্য?",
      f => "‘" + f.term + "’ সম্পর্কে সঠিক বক্তব্য কোনটি?",
      f => "‘" + f.term + "’ ধারণাটির মূল কথা কোনটি?",
      f => "কোন বর্ণনাটি ‘" + f.term + "’-এর সাথে মিলে যায়?",
      f => "ভর্তি-ধাঁচে: ‘" + f.term + "’ মানে—",
      f => "বোর্ড ধাঁচে: ‘" + f.term + "’ — কোনটি সঠিক?",
      f => "‘" + f.term + "’ বলতে কী বোঝায়?",
      f => "নিচের কোন বর্ণনাটি ‘" + f.term + "’ সম্পর্কে সঠিক?",
      f => "‘" + f.term + "’-এর সঠিক পরিচয় কোনটি?",
      f => "‘" + f.term + "’-এর যথাযথ বর্ণনা কোনটি?",
      f => "নিচের কোনটি ‘" + f.term + "’ সম্পর্কে যথার্থ বক্তব্য?",
      f => "‘" + f.term + "’ ধারণাটি বোঝাতে কোন বক্তব্যটি প্রযোজ্য?",
      f => "সঠিক সংজ্ঞা কোনটি? (‘" + f.term + "’)",
      f => "‘" + f.term + "’ সম্পর্কে নির্ভুল বক্তব্য কোনটি?",
      f => "‘" + f.term + "’ কাকে বলে?",
      f => "‘" + f.term + "’-এর সংজ্ঞা কোনটি?",
      f => "নিচের কোনটি ‘" + f.term + "’ ধারণার সঠিক ব্যাখ্যা?",
      f => "‘" + f.term + "’ সম্পর্কে কোন তথ্যটি সঠিক?",
      f => "পরীক্ষায় আসা প্রশ্ন: ‘" + f.term + "’ — সঠিক উত্তর কোনটি?",
      f => "‘" + f.term + "’ বিষয়টির মূল বক্তব্য কোনটি?",
      f => "‘" + f.term + "’ বলতে নিচের কোনটিকে বোঝায়?",
      f => "নিচের কোন বর্ণনাটি ‘" + f.term + "’-এর জন্য প্রযোজ্য?",
      f => "‘" + f.term + "’ সম্পর্কে সঠিক ধারণা কোনটি?",
      f => "‘" + f.term + "’ — এই ধারণার যথার্থ পরিচিতি কোনটি?",
      f => "নিচের কোনটি ‘" + f.term + "’-এর ক্ষেত্রে সত্য?",
      f => "‘" + f.term + "’ মানে নিচের কোনটি?"
    ];
    all.forEach(f => { if(full() || f._tt || f._frag) return; var gs = defDistractorFacts(f); if(gs.length < 3) return; var exp = defExp(f, gs); defStems.forEach(mk => addQ(mk(f), f.def, gs.map(x => x.def), exp)); });
    /* M) মূল প্রশ্নই স্টেম — নোট/সৃজনশীল অংশের সংজ্ঞামূলক প্রশ্ন
       হুবহু ব্যবহার করা হয়; সঠিক অপশন উত্তরের মূল বাক্য */
    all.forEach(f => {
      if(full() || f._tt || f._frag || !f._q) return;
      var q0 = String(f._q).trim();
      if(q0.length < 8 || q0.length > 130) return;
      if(!/(কাকে বলে|বলতে কী বোঝায়|বোঝায়\?|কী\?|কি\?)/.test(q0)) return;
      var gs = defDistractorFacts(f); if(gs.length < 3) return;
      addQ(q0, f.def, gs.map(x => x.def), defExp(f, gs));
    });
    /* B) বাক্য দেখে ধারণা চেনা */
    all.forEach(f => {
      if(full()) return;
      var usedS = new Set();
      f.sents.forEach((s, si) => {
        if(si > 0 && s.indexOf(f.term) < 0) return;
        var sk = keyOf(s);
        if(usedS.has(sk)) return;
        usedS.add(sk);
        /* শুধু পূর্ণ বাক্যই উদ্ধৃত হয় — লম্বা বাক্য কেটে '…' দেওয়া হয় না */
        if(s.length > 150) return;
        addQ("‘" + s + "’ — এই বক্তব্যটি কোন ধারণা সম্পর্কে?", f.term, termItems(f), stmtExp(f, s));
        addQ("নিচের বক্তব্যটি কোন ধারণার সাথে সম্পর্কিত? ‘" + s + "’", f.term, termItems(f), stmtExp(f, s));
        addQ("উদ্ধৃত বক্তব্য: ‘" + s + "’ — এটি কোন ধারণার বক্তব্য?", f.term, termItems(f), stmtExp(f, s));
        addQ("‘" + s + "’ — বক্তব্যটি নিচের কোন ধারণার সঙ্গে সংশ্লিষ্ট?", f.term, termItems(f), stmtExp(f, s));
        addQ("‘" + s + "’ — উক্তিটি কোন ধারণা সম্পর্কে?", f.term, termItems(f), stmtExp(f, s));
        addQ("নিচের উক্তিটি লক্ষ করো: ‘" + s + "’ — এটি কোন ধারণার বক্তব্য?", f.term, termItems(f), stmtExp(f, s));
      });
    });
    /* C) বিবৃতি-সমষ্টি (i / ii / iii) */
    var combo = ["i ও ii","i ও iii","ii ও iii","i, ii ও iii"];
    all.forEach(f => {
      if(full()) return;
      var trues = [], tSeen = new Set();
      /* বিবৃতি হিসেবে শুধু পূর্ণ ও সংক্ষিপ্ত (≤১৩০ অক্ষর) বাক্য —
         লম্বা বাক্য কেটে মাঝবাক্যে '…' দিয়ে শেষ করা হয় না */
      f.sents.forEach(s => { var sk = keyOf(s); if(!tSeen.has(sk) && s.length <= 200){ tSeen.add(sk); trues.push(s); } });
      if(trues.length < 2) return;
      var tSkels = trues.map(skelOf);
      var made = 0;
      for(var a = 0; a < trues.length && made < 24 && !full(); a++){
        for(var b = 0; b < trues.length && made < 24 && !full(); b++){
          if(a === b) continue;
          var g = pick(all);
          if(!g || g === f || !g.sents.length) continue;
          var gShort = g.sents.filter(x => x.length <= 200);
          /* ভুল বিবৃতির উৎস হিসেবে g-এর সংজ্ঞা-বাক্যও (def) চলবে —
             তাতে বাক্য-কম fact-ও (যেমন রসায়নের অনেক fact) combo
             ফর্মে অংশ নিতে পারে; শর্ত একই: বাক্যে g-এর term থাকতে
             হবে ও f-এর term থাকা যাবে না। */
          if(g.def && g.def.length <= 200 && gShort.indexOf(g.def) < 0) gShort.push(g.def);
          if(!gShort.length) continue;
          var fs = pick(gShort);
          if(!fs || fs.indexOf(f.term) >= 0 || fs.indexOf(g.term) < 0 || tSeen.has(keyOf(fs))) continue;
          var fsk = skelOf(fs); if(fsk.length >= 4){ var clash = false; tSkels.forEach(function(tk2){ if(tk2 === fsk || tk2.indexOf(fsk) >= 0 || fsk.indexOf(tk2) >= 0) clash = true; }); if(clash) continue; }
          var sets = [
            { list: [trues[a], trues[b], fs], ans: "i ও ii", wrongPos: "iii" },
            { list: [trues[a], fs, trues[b]], ans: "i ও iii", wrongPos: "ii" },
            { list: [fs, trues[a], trues[b]], ans: "ii ও iii", wrongPos: "i" }
          ];
          sets.forEach(st3 => {
            if(made >= 10) return;
            var q = "‘" + f.term + "’ সম্পর্কে—\ni. " + st3.list[0] + "\nii. " + st3.list[1] + "\niii. " + st3.list[2] + "\nনিচের কোনটি সঠিক?";
            if(addQ(q, st3.ans, combo.filter(o => o !== st3.ans),
              "‘" + f.term + "’ সম্পর্কে " + st3.ans + " নম্বর বিবৃতি দুটি সঠিক। " + st3.wrongPos + " নম্বর বিবৃতিটি ‘" + g.term + "’ সম্পর্কে — ‘" + f.term + "’-এর ক্ষেত্রে তা প্রযোজ্য নয়।")) made++;
          });
        }
      }
      if(trues.length >= 3 && !full()){
        var q3 = "‘" + f.term + "’ সম্পর্কে—\ni. " + trues[0] + "\nii. " + trues[1] + "\niii. " + trues[2] + "\nনিচের কোনটি সঠিক?";
        addQ(q3, "i, ii ও iii", combo.filter(o => o !== "i, ii ও iii"),
          "তিনটি বিবৃতিই ‘" + f.term + "’ সম্পর্কে সঠিক — প্রতিটিই এই ধারণার নিজের বক্তব্য।");
      }
    });
    /* D) জোড়-মেলানো (systematic) */
    function pairTxt(f, df){ return f.term + " — " + df._ps; }
    function pairTxtT(f, df){ return f.term + " — " + df._pt; }
    var pairStems = [
      (a, b) => "‘" + a + "’ ও ‘" + b + "’ — কোন বিকল্পে দুটি ধারণারই বর্ণনা সঠিক?",
      (a, b) => "‘" + a + "’ ও ‘" + b + "’ — সঠিক জোড় কোনটি?",
      (a, b) => "‘" + a + "’ ও ‘" + b + "’ — কোন জোড়টি সঠিকভাবে মিলেছে?",
      (a, b) => "‘" + a + "’ ও ‘" + b + "’ — কোন বিকল্পে জোড়টি নির্ভুলভাবে মিলেছে?"
    ];
    var nAll = all.length;
    var topicCount = {};
    all.forEach(x => { if(x.topic) topicCount[x.topic] = (topicCount[x.topic] || 0) + 1; });
    function sameTopic(a, b){ return true; }
    outerPair:
    for(var i = 0; i < nAll; i++){
      for(var j = 0; j < nAll; j++){
        if(full()) break outerPair;
        if(i === j) continue;
        var f = all[i], g = all[j];
        if(f._tk === g._tk) continue;
        if(!sameTopic(f, g)) continue;
        var d1 = all[(i + 7) % nAll], d2 = all[(j + 11) % nAll], d3 = all[(i + j + 5) % nAll];
        if(!d1 || !d2 || !d3) continue;
        if([d1, d2, d3].some(d => d === f || d === g)) continue;
        if(!f._ps || !g._ps || !d1._ps || !d2._ps || !d3._ps) continue;
        if(new Set([keyOf(f._pd), keyOf(g._pd), keyOf(d1._pd), keyOf(d2._pd), keyOf(d3._pd)]).size < 4) continue;
        addQ(pairStems[(i + j) % pairStems.length](f.term, g.term), pairTxt(f, f) + "; " + pairTxt(g, g),
          [pairTxt(f, f) + "; " + pairTxt(g, d1), pairTxt(f, d2) + "; " + pairTxt(g, g), pairTxt(f, d3) + "; " + pairTxt(g, d1)],
          "সঠিক জোড়: " + pairTxt(f, f) + " এবং " + pairTxt(g, g));
      }
    }
    /* E) ভুল জোড় বাছাই */
    outerNot:
    for(var i2 = 0; i2 < nAll; i2++){
      for(var j2 = 0; j2 < nAll; j2++){
        if(full()) break outerNot;
        if(i2 === j2) continue;
        var f2 = all[i2], g2 = all[j2];
        if(f2._tk === g2._tk) continue;
        if(!sameTopic(f2, g2)) continue;
        var h = all[(i2 + 13) % nAll], e1 = all[(j2 + 7) % nAll];
        if(!h || !e1 || h === f2 || h === g2 || e1 === f2 || e1 === g2) continue;
        if(!f2._ps || !g2._ps || !h._ps || !e1._ps) continue;
        if(!f2._pt || !g2._pt || keyOf(f2._pt) === keyOf(f2._ps) || keyOf(g2._pt) === keyOf(g2._ps)) continue;
        if(new Set([keyOf(f2._pd), keyOf(g2._pd), keyOf(h._pd), keyOf(e1._pd)]).size < 4) continue;
        addQ("‘" + f2.term + "’ ও ‘" + g2.term + "’ — কোন জোড়টি সঠিক নয়?", pairTxt(f2, e1) + "; " + pairTxt(g2, g2),
          [pairTxt(f2, f2) + "; " + pairTxt(g2, g2), pairTxtT(f2, f2) + "; " + pairTxt(g2, g2), pairTxt(f2, f2) + "; " + pairTxtT(g2, g2)],
          "প্রথম জোড়টিতে ‘" + f2.term + "’-এর জায়গায় অন্য ধারণার বর্ণনা বসানো হয়েছে — সঠিক বর্ণনা: " + f2._ps + " বাকি জোড়গুলো সঠিক।");
      }
    }
    /* F) তিন ধারণার মিল */
    var tripleGuard = 0;
    outerTriple:
    for(var a3 = 0; a3 < nAll; a3++){
      for(var b3 = a3 + 1; b3 < nAll; b3++){
        for(var c3 = b3 + 1; c3 < nAll; c3++){
          if(full() || ++tripleGuard > 600000) break outerTriple;
          var x = all[a3], y = all[b3], z = all[c3];
          if(!x._pt || !y._pt || !z._pt) continue;
          if(!sameTopic(x, y) || !sameTopic(x, z)) continue;
          if(new Set([keyOf(x._pd), keyOf(y._pd), keyOf(z._pd)]).size < 3) continue;
          addQ("‘" + x.term + "’, ‘" + y.term + "’, ‘" + z.term + "’ — কোন বিকল্পে তিনটি ধারণারই বর্ণনা সঠিক?",
            pairTxtT(x, x) + "; " + pairTxtT(y, y) + "; " + pairTxtT(z, z),
            [pairTxtT(x, y) + "; " + pairTxtT(y, x) + "; " + pairTxtT(z, z),
             pairTxtT(x, x) + "; " + pairTxtT(y, z) + "; " + pairTxtT(z, y),
             pairTxtT(x, z) + "; " + pairTxtT(y, y) + "; " + pairTxtT(z, x)],
            "সঠিক মিল: " + pairTxtT(x, x) + "; " + pairTxtT(y, y) + "; " + pairTxtT(z, z));
        }
      }
    }
    /* L) 'বর্ণনা নয়' — নিজের তিনটি বর্ণনা-রূপের ভিড়ে অন্য ধারণার বর্ণনা */
    all.forEach(f => {
      if(full() || !f._ps || f._frag) return;
      var forms = [], fSeen = new Set();
      [f.def, f._ps, (f.sents && f.sents[1]) || ""].forEach(x => { if(x && !fSeen.has(keyOf(x))){ fSeen.add(keyOf(x)); forms.push(x); } });
      if(forms.length < 3) return;
      var e1 = pick(all);
      if(!e1 || e1 === f || !e1.def || fSeen.has(keyOf(e1.def))) return;
      var sk = skelOf(e1.def);
      var clash = false;
      forms.forEach(x => { var xk = skelOf(x); if(xk === sk || xk.indexOf(sk) >= 0 || sk.indexOf(xk) >= 0) clash = true; });
      if(clash) return;
      addQ("নিচের কোনটি ‘" + f.term + "’-এর বর্ণনা নয়?", e1.def, forms,
        "‘" + e1.term + "’-এর বর্ণনাটি ‘" + f.term + "’-এর নয় — বাকি তিনটি বর্ণনাই ‘" + f.term + "’ সম্পর্কে।");
    });
    /* J) বর্ণনা দেখে ধারণা চেনা — পূর্ণ বর্ণনা প্রশ্নে, ধারণা উত্তরে */
    all.forEach(f => {
      if(full() || !f._ps) return;
      addQ("নিচের বর্ণনাটি কোন ধারণা সম্পর্কে? ‘" + f._ps + "’", f.term, termItems(f), descExp(f));
      addQ("বর্ণনা: ‘" + f._ps + "’ — ধারণাটি কোনটি?", f.term, termItems(f), descExp(f));
      addQ("‘" + f._ps + "’ — এই বর্ণনাটি কোন ধারণাকে নির্দেশ করে?", f.term, termItems(f), descExp(f));
      addQ("নিচের বর্ণনাটি লক্ষ করো: ‘" + f._ps + "’ — এটি কোন ধারণা?", f.term, termItems(f), descExp(f));
      if(full()) return;
      addQ("‘" + f._ps + "’ — এই বর্ণনাটি কোন ধারণার সাথে মিলে যায়?", f.term, termItems(f), descExp(f));
    });
    /* K) সংক্ষিপ্ত বর্ণনা-যাচাই — _ps (প্রথম পূর্ণ বাক্য) সঠিক অপশন,
       বাকিগুলো অন্য ধারণার _ps; সংজ্ঞা-ফর্মের (A) চেয়ে আলাদা স্টেম ও
       আলাদা অপশন-সেট, তাই dedupe-এ আটকায় না — কম-fact বিষয়েও
       (যেমন রসায়ন) পুল ৩০০০ পর্যন্ত পৌঁছাতে সাহায্য করে। */
    var psDistractorFacts = f => sampleFacts(16, "_ps", f._ps).filter(x => x._tk !== f._tk && !defClash(x._ps, f._ps)).slice(0, 3);
    all.forEach(f => {
      if(full() || f._tt || f._frag || !f._ps) return;
      var gs = psDistractorFacts(f);
      if(gs.length < 3) return;
      var ds = gs.map(x => x._ps);
      var exp = "‘" + f.term + "’-এর সংক্ষিপ্ত বর্ণনা হলো: " + f._ps + " বাকি বর্ণনাগুলো ‘" + gs[0].term + "’, ‘" + gs[1].term + "’ ও ‘" + gs[2].term + "’ ধারণার — সেগুলো ‘" + f.term + "’-কে বোঝায় না।";
      addQ("‘" + f.term + "’-এর সংক্ষিপ্ত বর্ণনা কোনটি?", f._ps, ds, exp);
      if(full()) return;
      addQ("নিচের কোন বর্ণনাটি ‘" + f.term + "’-কে সবচেয়ে ঠিকভাবে তুলে ধরে?", f._ps, ds, exp);
    });
    /* H) 'সঠিক নয়' — নিজের তিনটি সত্য বক্তব্যের ভিড়ে অন্য ধারণার বক্তব্য */
    all.forEach(f => {
      if(full()) return;
      var ownStmts = [], osSeen = new Set();
      [f.def].concat(f.sents || []).forEach(s => { var k = keyOf(s); if(s && s.length <= 150 && !osSeen.has(k)){ osSeen.add(k); ownStmts.push(s); } });
      if(ownStmts.length < 3) return;
      sampleFacts(2, "_dk", f._dk).forEach(g0 => {
        if(full() || !g0 || g0 === f || !g0._ps || g0._frag) return;
        addQ("‘" + f.term + "’ সম্পর্কে সঠিক নয় কোনটি?", g0.def, ownStmts.slice(0, 3),
          "‘" + g0._ps + "’ — এই বক্তব্যটি ‘" + f.term + "’ সম্পর্কে নয়; বাকি তিনটি বক্তব্যই ‘" + f.term + "’ প্রসঙ্গে সঠিক।");
      });
    });
    /* I) শূন্যস্থান — বাক্যে ধারণার নাম লুকিয়ে কোন ধারণা বসবে */
    all.forEach(f => {
      if(full()) return;
      (f.sents || []).forEach(s => {
        if(full() || !s || s.length > 150) return;
        var idx = s.indexOf(f.term);
        if(idx < 0) return;
        var blanked = s.slice(0, idx) + "______" + s.slice(idx + f.term.length);
        if(blanked === s) return;
        addQ("‘" + blanked + "’ — শূন্যস্থানে কোন ধারণাটি বসবে?", f.term, termItems(f), blankExp(f, s));
        addQ("‘" + blanked + "’ — এখানে শূন্যস্থানে কী বসবে?", f.term, termItems(f), blankExp(f, s));
        addQ("‘" + blanked + "’ — শূন্যস্থানে উপযুক্ত ধারণা কোনটি?", f.term, termItems(f), blankExp(f, s));
      });
    });
    return out;
  }

  /* ---------------- সিড + টপ-আপ ---------------- */
  function rawFillMCQ(subject, doBoost){
    if(subject === "ইংরেজি"){
      try { if(typeof admEnglishGenPool === "function") return admEnglishGenPool().slice(); } catch(e){}
      return [];
    }
    var keys = FILL[subject]; if(!keys) return [];
    /* বুস্টের আগে প্রতিটি অধ্যায়ের কাঁচা (হাতে-লেখা) MCQ-সংখ্যা
       চিহ্নিত রাখা হয় — factsFor যেন জেনারেট করা প্রশ্ন থেকে fact
       না বানায় (সেখান থেকেই জোড়-প্রশ্নের মিশ্র 'ধারণা' ঢুকত)। */
    keys.forEach(pair => {
      var sj = DATA[pair[0]] && DATA[pair[0]].subjects && DATA[pair[0]].subjects[pair[1]];
      if(!sj) return;
      (sj.chapters || []).forEach(ch => { if(ch.__rawMcqN == null) ch.__rawMcqN = (ch.mcq || []).length; });
    });
    /* অধ্যায়-পুল আগে টপ-আপ (প্রতি অধ্যায়ে ৩০০) — নইলে সিডে শুধু
       হাতে-লেখা অল্প কয়েকটি MCQ থাকে, আর ICT-র মতো কম-অধ্যায়ের
       বিষয় ৩০০০ পর্যন্ত পৌঁছাতে পারে না। */
    if(doBoost) keys.forEach(pair => { try { if(typeof window !== "undefined" && window.__boostSubject) window.__boostSubject(pair[0], pair[1]); } catch(e){} });
    var out = [];
    keys.forEach(pair => {
      var subj = DATA[pair[0]] && DATA[pair[0]].subjects && DATA[pair[0]].subjects[pair[1]];
      if(!subj) return;
      (subj.chapters || []).forEach(ch => { (ch.mcq || []).forEach(q => { if(q && q.q && q.opts && q.opts.length === 4 && q.exp) out.push({ q: q.q, opts: q.opts, ans: q.ans, exp: q.exp, s: subject }); }); });
    });
    return out;
  }
  function topUp(subject, seed, keys){
    var base = dedupe((seed || []).filter(q => q && q.q && q.opts && q.opts.length === 4 && q.exp && String(q.exp).trim()));
    if(base.length >= TARGET) return base.slice(0, TARGET);
    if(subject === "ইংরেজি") return base.slice(0, TARGET);
    var seen = new Set(base.map(q => keyOf(q.q)));
    var facts = factsFor(keys || FILL[subject]);
    var gen = generate(subject, facts, base.length, seen);
    var out = base.concat(gen);
    /* RNG-retry: pair/triple/combo ফর্মের yield seed-ভেদে দুলতে থাকে —
       একই seen (dedupe) শেয়ার করে ভিন্ন seed-এ আবার generate করলে
       নতুন combination-এর প্রশ্ন পাওয়া যায়, পুরনো stem ফিরে আসে না।
       ঘাটতি থাকলেই শুধু retry, সর্বোচ্চ ৪ বার। */
    var att = 1;
    while(out.length < TARGET && att <= 4){
      var genR = generate(subject + "#" + att, facts, out.length, seen);
      if(!genR.length) break;
      out = out.concat(genR);
      att++;
    }
    if(out.length < TARGET){
      /* তবু কম থাকলে (ICT-র মতো কম-অধ্যায়ের বিষয়) অধ্যায়-পুল
         বুস্ট করে সিড বাড়িয়ে আরেকবার চেষ্টা — বুস্ট সবসময় নয়,
         শুধু ঘাটতি হলেই, যাতে পেজ ধীর না হয়। */
      var seed2 = rawFillMCQ(subject, true);
      var base2 = dedupe(base.concat(seed2).filter(q => q && q.q && q.opts && q.opts.length === 4 && q.exp && String(q.exp).trim()));
      if(base2.length > base.length){
        var seen2 = new Set(base2.map(q => keyOf(q.q)));
        var gen2 = generate(subject, facts, base2.length, seen2);
        out = base2.concat(gen2);
      }
    }
    if(out.length < TARGET){
      /* শেষ ধাপ: অধ্যায়গুলো mega টপ-আপ (প্রতি অধ্যায়ে পূর্ণ পুল)
         করে সেখান থেকে সিড নেওয়া — শুধু যেসব বিষয় এতেও কম থাকে
         (যেমন ICT) তাদের জন্যই, একবারই। */
      var keys3 = keys || FILL[subject] || [];
      keys3.forEach(pair => { try { if(typeof window !== "undefined" && window.__ensureSubject) window.__ensureSubject(pair[0], pair[1]); } catch(e){} });
      var coll = [];
      keys3.forEach(pair => {
        var sj = DATA[pair[0]] && DATA[pair[0]].subjects && DATA[pair[0]].subjects[pair[1]];
        if(!sj) return;
        (sj.chapters || []).forEach(ch => { (ch.mcq || []).forEach(q => { if(q && q.q && q.opts && q.opts.length === 4 && q.exp) coll.push({ q: q.q, opts: q.opts, ans: q.ans, exp: q.exp, s: subject }); }); });
      });
      var base3 = dedupe(base.concat(coll).filter(q => q && q.q && q.opts && q.opts.length === 4 && q.exp && String(q.exp).trim()));
      if(base3.length > base.length){
        var seen3 = new Set(base3.map(q => keyOf(q.q)));
        var gen3 = generate(subject, facts, base3.length, seen3);
        var out3 = base3.concat(gen3);
        if(out3.length > out.length) out = out3;
      }
    }
    return out.slice(0, TARGET);
  }

  /* ---------------- ১) পুরনো ছোট ক্যাশ মোছা ---------------- */
  try { if(typeof ADM_POOL_CACHE !== "undefined") Object.keys(ADM_POOL_CACHE).forEach(k => { delete ADM_POOL_CACHE[k]; }); } catch(e){}
  try { if(typeof ADM_UNIT_POOL_CACHE !== "undefined") Object.keys(ADM_UNIT_POOL_CACHE).forEach(k => { delete ADM_UNIT_POOL_CACHE[k]; }); } catch(e){}
  try { if(typeof PAGED !== "undefined") Object.keys(PAGED).forEach(k => { if(k.indexOf("adm|") === 0 || k.indexOf("med|") === 0 || k.indexOf("|adm|") >= 0) delete PAGED[k]; }); } catch(e){}

  /* ---------------- ২) admPoolFor: প্রতি বিষয়ে ঠিক ৩০০০ ---------------- */
  var admCache = {};
  function myAdmPoolFor(uni, subject){
    var single = !!(subject && subject !== "সব");
    if(single){
      var ck = (uni || "সব") + "|" + subject;
      if(admCache[ck]) return admCache[ck];
      var seed = [];
      var code = (uni && uni !== "সব" && typeof ADM_UNI_CODE !== "undefined") ? ADM_UNI_CODE[uni] : null;
      if(code && typeof UNI_BANK !== "undefined") seed = seed.concat(UNI_BANK.filter(q => q.u === code && q.s === subject));
      seed = seed.concat(ADMISSION_BANK.filter(q => q.s === subject));
      seed = seed.concat(rawFillMCQ(subject));
      var out = topUp(subject, seed, FILL[subject]);
      admCache[ck] = out;
      return out;
    }
    var ckAll = (uni || "সব") + "|সব";
    if(admCache[ckAll]) return admCache[ckAll];
    var subs = [];
    try { subs = admSubjectsFor(uni); } catch(e){}
    if(!subs || !subs.length) subs = Object.keys(FILL).concat(["ইংরেজি"]);
    /* ইউনিটের বিষয়গুলোও যেন বাদ না যায় */
    try {
      if(uni && uni !== "সব" && typeof admUnitsFor === "function"){
        admUnitsFor(uni).forEach(u => (u.subjects || []).forEach(s => { if(subs.indexOf(s) < 0) subs.push(s); }));
      }
    } catch(e){}
    var pool = [], seenAll = new Set();
    subs.forEach(s => {
      if(pool.length >= 5000) return;
      myAdmPoolFor(uni, s).forEach(q => {
        if(pool.length >= 5000) return;
        var k = keyOf(q.q);
        if(!k || seenAll.has(k)) return;
        seenAll.add(k); pool.push(q);
      });
    });
    admCache[ckAll] = pool;
    return pool;
  }
  try { window.admPoolFor = myAdmPoolFor; } catch(e){}
  try { admPoolFor = myAdmPoolFor; } catch(e){}

  /* ---------------- ৩) মেডিকেল: প্রতি বিষয়ে ৩০০০ + ট্যাবে সংখ্যা ---------------- */
  var MED_KEYS = { "জীববিজ্ঞান": FILL["জীববিজ্ঞান"], "রসায়ন": FILL["রসায়ন"], "পদার্থবিজ্ঞান": FILL["পদার্থবিজ্ঞান"], "সাধারণ জ্ঞান": FILL["সাধারণ জ্ঞান"], "ইংরেজি": null };
  var medCache = {};
  function medPool(subject){
    if(medCache[subject]) return medCache[subject];
    var seed = [];
    if(typeof MEDICAL_BANK !== "undefined") seed = seed.concat(MEDICAL_BANK.filter(q => q.s === subject));
    seed = seed.concat(ADMISSION_BANK.filter(q => q.s === subject));
    seed = seed.concat(rawFillMCQ(subject));
    var out = topUp(subject, seed, MED_KEYS[subject]);
    medCache[subject] = out;
    return out;
  }
  window.__medPool3000 = medPool;
  try {
    var origMedFiltered = window.medFiltered;
    if(typeof origMedFiltered === "function"){
      window.medFiltered = function(){
        try {
          if(typeof medState !== "undefined" && medState.subject && medState.subject !== "সব") return medPool(medState.subject);
          var all = [], seenM = new Set();
          (typeof MED_SUBJECTS !== "undefined" ? MED_SUBJECTS : Object.keys(MED_KEYS)).forEach(s => {
            medPool(s).forEach(q => { var k = keyOf(q.q); if(k && !seenM.has(k)){ seenM.add(k); all.push(q); } });
          });
          return all;
        } catch(e){ return origMedFiltered(); }
      };
      medFiltered = window.medFiltered;
    }
  } catch(e){}
  try {
    var origRenderMedical = window.renderMedical;
    if(typeof origRenderMedical === "function"){
      window.renderMedical = function(){
        var r = origRenderMedical.apply(this, arguments);
        try {
          if(typeof medState !== "undefined" && medState.tab === "mcq"){
            var root = document.getElementById("med-root");
            if(root) root.querySelectorAll("[data-msub]").forEach(b => {
              var s = b.getAttribute("data-msub");
              if(s && s !== "সব" && !b.getAttribute("data-counted")){
                b.setAttribute("data-counted", "1");
                b.textContent = b.textContent + " · " + toBnSafe(medPool(s).length) + "টি";
              }
            });
          }
        } catch(e){}
        return r;
      };
      renderMedical = window.renderMedical;
    }
  } catch(e){}

  /* ---------------- ৪) লাইভ আপডেট অটো-রিফ্রেশ ----------------
     পরীক্ষা শুরু হওয়ার সময়/নতুন নোটিশ এলে খোলা পেজেই যেন আপডেট
     চলে আসে: মূল লোডারের ৩০-মিনিটের চক্রের পাশাপাশি ট্যাবে ফিরলেই
     এবং প্রতি ১০ মিনিটে লাইভ ফিড আবার আনা হয়। পেজ লুকানো
     (hidden) থাকলে আনা হয় না — মোবাইলের ডেটা ও ব্যাটারি বাঁচে।
     প্রতি বছর নতুন সেশনের তারিখ/নোটিশও এই লাইভ ফিডেই আসে। */
  try {
    var lastLiveKick = 0;
    function kickLive(){
      var now = Date.now();
      if(now - lastLiveKick < 60 * 1000) return;
      lastLiveKick = now;
      try { if(typeof loadLiveUpdates === "function") loadLiveUpdates(); } catch(e){}
    }
    document.addEventListener("visibilitychange", function(){ if(!document.hidden) kickLive(); });
    setInterval(function(){ if(!document.hidden) kickLive(); }, 10 * 60 * 1000);
  } catch(e){}

  /* ---------------- ৫) মডেল টেস্ট টাইমার ----------------
     পরীক্ষা শুরুর ফর্মে "পরীক্ষার সময় (টাইমার)" সিলেক্ট যোগ হয়
     (সময় বাঁধা নেই / ১০ / ৩০ / ৬০ / ৯০ / ১২০ মিনিট)। পরীক্ষা
     চলাকালে উপরে কাউন্টডাউন বার থাকে; সময় শেষ হলে পরীক্ষা
     নিজে থেকেই জমা (auto-submit) হয়ে স্কোর দেখায়। */
  try {
    var origRenderExam = window.renderExam;
    if(typeof origRenderExam === "function" && typeof examState !== "undefined"){
      var exTimerInt = null;
      function fmtLeft(ms){
        var s = Math.max(0, Math.ceil(ms / 1000));
        var m = Math.floor(s / 60), ss = s % 60;
        return toBnSafe(m + ":" + (ss < 10 ? "0" : "") + ss);
      }
      function stopExTimer(){ if(exTimerInt){ clearInterval(exTimerInt); exTimerInt = null; } }
      function tickExTimer(){
        var bar = document.getElementById("exam-timer");
        if(!bar || typeof examState === "undefined" || !examState.__deadline){ stopExTimer(); return; }
        var left = examState.__deadline - Date.now();
        bar.textContent = left > 0 ? ("⏱ বাকি সময়: " + fmtLeft(left)) : "⏰ সময় শেষ — পরীক্ষা জমা হয়ে গেছে";
        if(left <= 0){
          stopExTimer();
          var sb = document.getElementById("ex-submit");
          if(sb && !examState.submitted) sb.click();
        }
      }
      function ensureTimerBar(){
        var root = document.getElementById("exam-root");
        if(!root || typeof examState === "undefined") return;
        var st = examState;
        /* ডেডলাইন একবারই বসে — পরীক্ষা চলাকালীন প্রতিটি উত্তরে ক্লিক
           করলে মূল কোড qs অ্যারেটি নতুন করে বানায়, তাই অ্যারের পরিচয়
           দিয়ে "নতুন পরীক্ষা" ধরলে টাইমার বারবার রিসেট হয়ে যেত।
           এখন ডেডলাইন শুধু তখনই আবার বসে যখন qs খালি (সেটআপ/আবার
           পরীক্ষা) থেকে পূর্ণ হয়, কিংবা জমা দেওয়া শেষ হয়। */
        if(!st.qs){ st.__deadline = 0; st.__armed = false; stopExTimer(); return; }
        if(st.submitted){ stopExTimer(); st.__deadline = 0; st.__armed = false; return; }
        if(!st.minutes){ stopExTimer(); return; }
        if(!st.__armed){ st.__deadline = Date.now() + st.minutes * 60 * 1000; st.__armed = true; }
        var bar = root.querySelector("#exam-timer");
        if(!bar){
          bar = document.createElement("div");
          bar.id = "exam-timer";
          bar.className = "scorebar on";
          bar.style.cssText = "position:sticky;top:64px;z-index:5;text-align:center;font-size:17px";
          var card = root.querySelector(".card");
          if(card) card.insertBefore(bar, card.firstChild);
          else root.insertBefore(bar, root.firstChild);
        }
        tickExTimer();
        if(!exTimerInt) exTimerInt = setInterval(tickExTimer, 1000);
      }
      /* ব্যাকগ্রাউন্ড ট্যাবে ব্রাউজার টাইমার থামিয়ে রাখতে পারে — তাই
         শিক্ষার্থী ট্যাবে ফিরলেই কিংবা পরীক্ষার অংশে যেকোনো ট্যাপ
         করলেই কাউন্টডাউন আসল (ঘড়ির) সময় অনুযায়ী তখনই হালনাগাদ
         হয়; সময় পেরিয়ে গিয়ে থাকলে তখনই auto-submit হয়। */
      document.addEventListener("visibilitychange", function(){ if(!document.hidden) tickExTimer(); });
      document.addEventListener("pointerdown", function(e){
        var r = document.getElementById("exam-root");
        if(r && e.target && r.contains(e.target)) tickExTimer();
      }, true);
      window.renderExam = function(){
        var r = origRenderExam.apply(this, arguments);
        try {
          var root = document.getElementById("exam-root");
          if(root){
            var startBtn = root.querySelector("#ex-start");
            if(startBtn && !root.querySelector("#ex-time")){
              if(examState.minutes == null) examState.minutes = 0;
              var wrap = document.createElement("div");
              var opts = [0, 10, 30, 60, 90, 120].map(function(m){
                return '<option value="' + m + '"' + (examState.minutes === m ? " selected" : "") + '>' +
                  (m === 0 ? "সময় বাঁধা নেই — নিজের গতিতে দাও" : toBnSafe(m) + " মিনিট") + "</option>";
              }).join("");
              wrap.innerHTML = '<label class="lbl" for="ex-time">পরীক্ষার সময় (টাইমার)</label><select class="inp" id="ex-time">' + opts + "</select>";
              var neg = root.querySelector("#ex-neg");
              var host = neg ? neg.closest("div") : null;
              if(host && host.parentNode) host.parentNode.insertBefore(wrap, host.nextSibling);
              else if(startBtn.parentNode) startBtn.parentNode.insertBefore(wrap, startBtn);
              wrap.querySelector("#ex-time").addEventListener("change", function(e){ examState.minutes = parseInt(e.target.value, 10) || 0; });
            }
            ensureTimerBar();
          }
        } catch(e){}
        return r;
      };
      renderExam = window.renderExam;
    }
  } catch(e){}

  /* ---------------- ৬) ভিউতে ঢুকলেই তাজা রেন্ডার ----------------
     মূল showView শুধু ভিউ দেখায়/লুকায় — রেন্ডার করে না। তাই পেজ
     লোডের সময় তৈরি (ছোট পুলের) ভর্তি/মেডিকেল/প্র্যাকটিস/পরীক্ষা
     DOM-ই থেকে যেত। এখন ওই ভিউগুলোতে ঢুকলেই আবার রেন্ডার হয় —
     প্রথমবার পুল তৈরি হয়ে ক্যাশ থাকে, পরের বারগুলোতে তাৎক্ষণিক। */
  try {
    var origShowView = window.showView;
    if(typeof origShowView === "function"){
      window.showView = function(name){
        var r = origShowView.apply(this, arguments);
        try {
          if(name === "admission" && typeof renderAdmission === "function") renderAdmission();
          else if(name === "medical" && typeof renderMedical === "function") renderMedical();
          else if(name === "practice" && typeof renderPractice === "function") renderPractice();
          else if(name === "exam" && typeof renderExam === "function") renderExam();
        } catch(e){}
        return r;
      };
      showView = window.showView;
    }
  } catch(e){}

  /* ---------------- ৮) প্র্যাকটিস ভিউয়ের মেডিকেল পুলও ৩০০০ ----------------
     practicePool("med", …) আগে সরাসরি কাঁচা MEDICAL_BANK (মোট ৫৮টি)
     ফেরত দিত — এখন medPool (প্রতি বিষয়ে ৩০০০) ব্যবহার করে। */
  try {
    if(typeof practicePool === "function"){
      var origPracticePool = practicePool;
      window.practicePool = function(level, subject){
        if(level === "med"){
          if(subject) return medPool(subject);
          var all = [], seenP = new Set();
          (typeof MED_SUBJECTS !== "undefined" ? MED_SUBJECTS : Object.keys(MED_KEYS)).forEach(function(s){
            medPool(s).forEach(function(q){ var k = keyOf(q.q); if(k && !seenP.has(k)){ seenP.add(k); all.push(q); } });
          });
          return all.slice(0, 5000);
        }
        return origPracticePool.apply(this, arguments);
      };
      practicePool = window.practicePool;
    }
  } catch(e){}

  /* ---------------- ৯) লুকানো ভিউগুলোর বিলম্বিত পুনঃরেন্ডার ----------------
     ভর্তি/মেডিকেল ভিউয়ের প্রথম DOM তৈরি হয় এই স্ক্রিপ্ট লোড হওয়ার
     আগেই (তখন পুল ছোট ছিল)। পেজ লোড শেষ হলে — প্রথম পেইন্ট আটকে না
     রেখে, ধাপে ধাপে — লুকিয়ে থাকা ভিউগুলো চূড়ান্ত পুল দিয়ে আবার
     রেন্ডার করা হয়, যাতে DOM-এর সংখ্যাগুলোই আসল সংখ্যা হয়। যে ভিউ
     স্ক্রিনে খোলা আছে সেটি ছোঁয়া হয় না (showView-র মোড়ক সেটি
     সামলায়)। */
  try {
    var refreshHiddenViews = function(){
      [["admission", "renderAdmission"], ["medical", "renderMedical"], ["practice", "renderPractice"]].forEach(function(job, idx){
        setTimeout(function(){
          var sec = document.getElementById("view-" + job[0]);
          if(sec && sec.classList.contains("on")) return;
          var fn = window[job[1]];
          if(typeof fn === "function"){ try { fn(); } catch(e){} }
        }, 700 + idx * 900);
      });
    };
    if(document.readyState === "complete") refreshHiddenViews();
    else window.addEventListener("load", refreshHiddenViews);
  } catch(e){}

  /* ---------------- ৭) মোবাইল হ্যামবার্গার মেনু ---------------- */
  try {
    var nav = document.getElementById("mainnav");
    if(nav && !nav.querySelector(".navtoggle")){
      var tg = document.createElement("button");
      tg.type = "button";
      tg.className = "navbtn navtoggle";
      tg.textContent = "☰ মেনু";
      tg.setAttribute("aria-label", "মেনু খোলো বা বন্ধ করো");
      tg.setAttribute("aria-expanded", "false");
      tg.addEventListener("click", function(e){
        if(e){ e.stopPropagation(); e.preventDefault(); }
        var open = nav.classList.toggle("open");
        tg.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.insertBefore(tg, nav.firstChild);
      nav.addEventListener("click", function(e){
        if(e.target && e.target.closest && e.target.closest("[data-view]")){
          nav.classList.remove("open");
          tg.setAttribute("aria-expanded", "false");
        }
      });
    }
  } catch(e){}
})();
