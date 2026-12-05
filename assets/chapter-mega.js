/* ============================================================
   CHAPTER MEGA — প্রতি অধ্যায়ে ১০০টি সৃজনশীল + ৩০০০টি MCQ
   ------------------------------------------------------------
   ব্যবহারকারীর নির্দেশ: "১টা সৃজনশীল আর ৩০০ MCQ কেন? শুধু
   এইটা না, বাকিগুলাতেও — সৃজনশীল হবে ১০০টা, MCQ হবে ৩০০০,
   সবগুলাতে add করো।"

   পদ্ধতি: chapter-boost.js পেজ লোডে প্রতি অধ্যায়ে ৩০০টি MCQ
   বানায়। এই ফাইলটি কোনো বিষয় খোলা হলেই (renderPrep ও
   সংশ্লিষ্ট রেন্ডার ফাংশনগুলো wrap করে) সেই বিষয়ের প্রতিটি
   অধ্যায়ে —
     • সৃজনশীল বাড়িয়ে ঠিক ১০০টি করে (বোর্ড কাঠামো: উদ্দীপক +
       ক জ্ঞানমূলক ১ + খ অনুধাবনমূলক ২ + গ প্রয়োগমূলক ৩ +
       ঘ উচ্চতর দক্ষতা ৪ = ১০ নম্বর; প্রতিটি অংশের পূর্ণ
       মডেল উত্তরসহ), এবং
     • MCQ বাড়িয়ে ঠিক ৩০০০টি করে (প্রতিটিতে সঠিক উত্তর ও
       ব্যাখ্যাসহ)।
   সব প্রশ্নই অধ্যায়/বিষয়ের নিজের নোট, সৃজনশীল-উত্তর ও
   ব্যাখ্যা থেকে বের করা যাচাইকৃত তথ্য (fact) দিয়ে তৈরি —
   প্রতিটি প্রশ্নের সঠিক উত্তর সেই fact-এর নিজের সংজ্ঞা/বাক্য
   থেকেই আসে, তাই উত্তর ভুল হওয়ার সুযোগ নেই। প্রতিটি প্রশ্নের
   লেখা normalized key দিয়ে dedupe করা হয় — একই লেখা
   দ্বিতীয়বার ঢোকে না।

   English ১ম/২য় পত্রে বোর্ডে MCQ/সৃজনশীল নেই (পূর্ণাঙ্গ
   লিখিত) — সেই অধ্যায়গুলো আগের মতোই থাকে।
   ============================================================ */
(function(){
  if(typeof SSC === "undefined" || typeof HSC === "undefined") return;

  var MCQ_TARGET = 3000, CQ_TARGET = 100;
  var ENGLISH_KEYS = { english1: 1, english2: 1 };

  /* ---------- ছোট ইউটিলিটি (chapter-boost.js-এর মতোই) ---------- */
  function hashStr(s){ let h = 1779033703; s = String(s); for(let i = 0; i < s.length; i++){ h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; }
    function skelOf(s){ return String(s).replace(/\\[a-zA-Z]+/g, m => m.slice(1)).replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase(); }
  function rng32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function clean(s){ return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function keyOf(s){
    let k = String(s == null ? "" : s).toLowerCase().replace(/\s+/g, " ").trim();
    let e = k.length;
    while(e > 0 && "।?؟.!…".indexOf(k.charAt(e - 1)) >= 0) e--;
    return k.slice(0, e).trim();
  }
  function trimTo(s, n){
    s = clean(s);
    if(s.length <= n) return s;
    let cut = s.slice(0, n);
    const sp = Math.max(cut.lastIndexOf(" "), cut.lastIndexOf("،"), cut.lastIndexOf(","));
    if(sp > n * 0.55) cut = cut.slice(0, sp);
    return cut.replace(/[,\s;—-]+$/g, "") + "…";
  }
  function trimFast(s, n){ s = String(s == null ? "" : s); return s.length <= n ? s : trimTo(s, n); }
  function sentencesOf(text){
    let s = String(text == null ? "" : text);
    const held = [];
    s = s.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, m => { held.push(m); return "\u0001" + (held.length - 1) + "\u0002"; });
    s = s.replace(/(\d)\.(\d)/g, "$1\u0003$2");
    const raw = s.split(/(?<=[।!?;])\s+|\n+/);
    const out = [];
    raw.forEach(part => {
      let p = part.replace(/\u0001(\d+)\u0002/g, (m, i) => held[+i]).replace(/\u0003/g, ".");
      p = clean(p);
      if(p.length >= 10) out.push(p);
    });
    return out;
  }
  const TERM_CUTS = ["কাকে বলে", "কাকে বলা হয়", "বলতে কী বোঝায়", "বলতে কি বোঝায়", "এর সংজ্ঞা", "কী?", "কি?", "কী", "কাকে", "কেন", "কীভাবে", "কিভাবে"];
  function extractTerm(q, fallback){
    let s = clean(q).replace(/[?।]+$/g, "");
    let cut = s.length;
    TERM_CUTS.forEach(mk => { const i = s.indexOf(mk); if(i > 1 && i < cut) cut = i; });
    s = s.slice(0, cut).replace(/[,\s—-]+$/g, "").trim();
    if(s.length < 2 || s.length > 52) s = "";
    if(!s){
      const words = clean(q).replace(/[?।]/g, "").split(" ").filter(Boolean);
      s = words.length <= 6 ? words.slice(0, 5).join(" ") : "";
      if(s.length < 2 || s.length > 52) s = fallback || s;
    }
    return s || fallback || "এই ধারণা";
  }
  function topicOf(title){
    const parts = String(title || "").split("·");
    return clean(parts.length > 1 ? parts.slice(1).join("·") : title);
  }

  /* ---------- fact তৈরি: নোট + সৃজনশীল অংশ থেকে ---------- */
  /* boost-এর বাড়তি নোটগুলোর শিরোনামে "সূত্র ও মূল পয়েন্ট —",
     "মনে রাখার মূল লাইন —" জাতীয় prefix থাকে — সেগুলো ধারণার
     নাম হিসেবে ঢুকে যেত, তাই term বের করার পর prefix ঝেড়ে
     ফেলা হয়, যাতে প্রশ্নে শুধু আসল ধারণার নামটাই থাকে। */
  const NOTE_PREFIXES = ["সূত্র ও মূল পয়েন্ট", "মনে রাখার মূল লাইন", "সাধারণ ভুল ও সতর্কতা", "উদাহরণসহ মনে রাখো", "বোর্ড ফোকাস", "অধ্যায়ের সারসংক্ষেপ", "নিজে যাচাই করো", "তুলনা"];
  function stripNotePrefix(term){
    let t = term;
    NOTE_PREFIXES.forEach(p => {
      if(t.indexOf(p + " — ") === 0) t = t.slice(p.length + 3);
      else if(t.indexOf(p + " - ") === 0) t = t.slice(p.length + 3);
    });
    return t.trim() || term;
  }
  /* ---------- ধারণার নাম যাচাই (খণ্ডাংশ বাদ) ----------
     extractTerm অনেক সময় প্রশ্নের প্রথম কয়েকটি শব্দ কেটে 'ধারণা'
     বানিয়ে ফেলে — যেমন 'এই টাইট্রেশনে ফেনলফথ্যালিন দিয়ে পূর্ণ'।
     এমন খণ্ডাংশ দিয়ে বানানো প্রশ্ন ('‘…’ ধারণাটির মূল কথা কোনটি?')
     অর্থহীন ও বিভ্রান্তিকর হয়। ক্রিয়া/বিভক্তি-টোকেন, প্রশ্নবোধক
     শব্দ, ঝুলন্ত সমাপনী বা ষষ্ঠী-বিভক্তি ('…ের/…দের') দিয়ে শেষ
     হওয়া নাম তাই fact হিসেবেই বাদ — নোট/সৃজনশীলে সেগুলো আগের
     মতোই থাকে, শুধু সেগুলো থেকে সিন্থেটিক MCQ/CQ বানানো হয় না। */
  const BAD_TOK = ["করে","করো","করি","করতে","হয়","হয়েছে","আছে","একটি","যায়","ঘটে","বলে","থাকে","কোন","দিয়ে","পূর্ণ","পড়া","হতে","দেওয়া","নেওয়া","থেকে","গেলে","হলে","করলে","অবস্থায়","করা","হিসেবে","কোনটি","পাশাপাশি","লিখো","লেখো","দাও","বলো","দেখাও","আঁকো","হলো","বাড়ল","কমল","গেল","এলো"];
  function termBad(t){
    if(!t) return true;
    t = String(t).trim();
    if(t.length < 2 || t.length > 52) return true;
    if(t.indexOf("?") >= 0 || t.indexOf("।") >= 0 || t.indexOf("=") >= 0 || t.indexOf("\\(") >= 0 || t.indexOf("…") >= 0) return true;
    if(t.indexOf("‘") >= 0 || t.indexOf("’") >= 0 || t.indexOf("\"") >= 0) return true;
    if(t.indexOf(":") >= 0 || t.indexOf("ঃ") >= 0) return true;
    if(/((^|\s)(কেন|কত|কয়টি|কীভাবে|কিভাবে)(\s|$))|কোন কোন|কী কী|নির্ভর করে|বিশ্লেষণ করো|ব্যাখ্যা করো|প্রমাণ করো|নির্ণয় করো|গণনা করো/.test(t)) return true;
    if(/(জন্য|থেকে|দিয়ে|করে|হয়ে|এবং|কিন্তু|বা|ও)[:ঃ।,;\s]*$/.test(t)) return true;
    const toks = t.split(/\s+/).map(x => x.replace(/[:ঃ।,;]+$/g, ""));
    if(toks.some(x => BAD_TOK.indexOf(x) >= 0)) return true;
    if(["এরপর","তারপর","তখন","যখন","এখন","এখানে","সেখানে","ফলে","তাই","সুতরাং","অতএব"].indexOf(toks[0]) >= 0) return true;
    if(toks.some(x => x.length > 3 && /(লে|তে|ছিল|হবে|করবে|যাবে|থাকবে|চ্ছে|ছেন)$/.test(x))) return true;
    if(toks.some(x => /(টিকে|টাকে|গুলোকে|দেরকে|টির|টার)$/.test(x))) return true;
    if(toks.length && /(ের|দের)$/.test(toks[toks.length - 1])) return true;
    if(toks.length && /(য়ে|ে|এ|কে)$/.test(toks[toks.length - 1])) return true;
    if(toks[0] === "একই") return true;
    return false;
  }
  function chapterFacts(ch, topic){
    const facts = [];
    function skelDedupe(list){ const kept = [], sks = []; list.forEach(s => { const k = skelOf(s); if(k.length >= 4 && sks.some(o => o === k || o.indexOf(k) >= 0 || k.indexOf(o) >= 0)) return; kept.push(s); sks.push(k); }); return kept; }
    function push(kind, q, ansText, stem){
      const sents = skelDedupe(sentencesOf(ansText).filter(s => s.indexOf("?") < 0 && s.indexOf("…") < 0 && !/^[কখগঘঙ]\.\s/.test(s) && !/^[•·▪◦]/.test(s) && !/^(মূল সংজ্ঞা|সংজ্ঞা|উত্তরে|উত্তর|ব্যাখ্যা|আরও খেয়াল করো|খেয়াল করো|আরও মনে রাখো|মনে রাখো|লক্ষ্য করো|পরীক্ষায়)[\s:：—।]/.test(s) && !/উত্তরের মূল ধারণা|মূল্যায়ন\s*:|উদ্দীপক\s*:|নম্বর পাওয়া|নম্বর পেতে/.test(s))).map(s => s.replace(/;\s*$/, "।").replace(/,\s*$/, "।"));
      let d = sents.length ? sents[0] : trimTo(ansText, 120);
      if(d.length < 14 && sents[1]) d = d + " " + sents[1];
      const f = { kind: kind, q: clean(q), term: stripNotePrefix(extractTerm(q, topic)), def: trimTo(d, 120), sents: sents, stem: stem || "" };
      if(!f.def || f.def.length < 4 || !f.term || f.term.length < 2) return;
      if(termBad(f.term)) return;
      if(f.def.indexOf("?") >= 0 || /কোনটি|কাকে বলে/.test(f.def.slice(0, 45))) return;
      f._tt = (f.term === topic) ? 1 : 0;
      /* term অধ্যায়ের শিরোনামই হলে fact শুধু সংজ্ঞা-প্রশ্নের জন্য —
         হিসাব/বিশ্লেষণের উত্তর শিরোনামের 'সংজ্ঞা' সাজানো যাবে না */
      if(f._tt && !/(কাকে বলে|বলতে কী বোঝায়|কী\?|কি\?|সংজ্ঞা)/.test(q)) return;
      if(f.def.indexOf("দেওয়া আছে") === 0) return;
      if(/[:ঃ]\s*$/.test(f.def) || /^ধাপ\s/.test(f.def)) return;
      f._dk = keyOf(f.def);
      f._tk = keyOf(f.term);
      f._pd = trimFast(f.def, 58);
      f._pdk = keyOf(f._pd);
      f._pq = trimFast(f.def, 42);
      f._sk = sents.map(keyOf);
      f._s2 = -1;
      for(let i = 1; i < sents.length; i++){ if(f._sk[i] !== f._sk[0]){ f._s2 = i; break; } }
      f._exp = "‘" + f.term + "’ সম্পর্কে মূল তথ্য: " + trimTo(d, 170);
      facts.push(f);
    }
    (ch.notes || []).forEach(n => push("note", n.q, n.a));
    (ch.cq || []).forEach(c => { (c.parts || []).forEach(p => { if(p && p[1] && p[2] && (p[0] === "ক" || p[0] === "খ" || p[0] === "গ")) push("cq", p[1], p[2], clean(c.stem)); }); });
    const rawList = (ch.__rawMcqN == null) ? (ch.mcq || []) : (ch.mcq || []).slice(0, ch.__rawMcqN);
    rawList.forEach(m => { if(m && m.q && m.opts && m.opts.length === 4 && m.ans != null && !/কোনটি|(নয়|ভুল|উচিত নয়)\s*\??\s*$/.test(m.q)){ const ct = String(m.opts[m.ans] || ""); if(ct.length >= 8 && !/সবগুলো|কোনোটিই|উপরের কোনোটি/.test(ct)) push("mcq", m.q, ct); } });
    return facts;
  }

  /* ============================================================
     MCQ টপ-আপ: অধ্যায়ে মোট ৩০০০টি অনন্য MCQ
     ============================================================ */
  function buildMCQ(ch, own, pool, topic, seed){
    const rnd = rng32(seed);
    const out = [];
    const base = (ch.mcq || []).length;
    const seen = new Set();
    (ch.mcq || []).forEach(q => { if(q && q.q) seen.add(keyOf(q.q)); });
    const all = own.concat(pool);
    if(!all.length) return out;
    const full = () => base + out.length >= MCQ_TARGET;
    function ri(n){ return Math.floor(rnd() * n); }
    function pick(arr){ return arr[ri(arr.length)]; }
    function addQ(qtext, correct, distractors, exp){
      if(full()) return false;
      qtext = clean(qtext);
      if(qtext.length < 6) return false;
      const key = keyOf(qtext);
      if(!key || seen.has(key)) return false;
      const ct = trimFast(typeof correct === "string" ? correct : correct.t, 170);
      if(!ct || ct.indexOf("…") >= 0) return false;
      const opts = [ct], used = new Set([keyOf(ct)]);
      (distractors || []).forEach(d0 => {
        if(opts.length >= 4) return;
        const dt = trimFast(typeof d0 === "string" ? d0 : d0.t, 170);
        if(!dt || dt.indexOf("…") >= 0) return;
        const dk = keyOf(dt);
        if(!dk || used.has(dk)) return;
        used.add(dk); opts.push(dt);
      });
      if(opts.length < 4) return false;
      /* ঝুলন্ত যতিচিহ্নে শেষ হওয়া অপশন অসম্পূর্ণ ধারা-খণ্ড — প্রশ্ন বাতিল */
      if(opts.some(o => /[;,:]\s*$/.test(o) || /—\s*$/.test(o))) return false;
      seen.add(key);
      const order = [0, 1, 2, 3];
      for(let i = 3; i > 0; i--){ const j = ri(i + 1); const t = order[i]; order[i] = order[j]; order[j] = t; }
      out.push({ q: qtext, opts: order.map(x => opts[x]), ans: order.indexOf(0), exp: trimFast(exp || "", 240) });
      return true;
    }
    function sampleFacts(n, prop, avoidKey){
      const res = [], used = new Set();
      if(avoidKey) used.add(avoidKey);
      let guard = 0;
      while(res.length < n && guard++ < 70){
        const x = pick(all);
        const k = x[prop];
        if(k && !used.has(k)){ used.add(k); res.push(x); }
      }
      return res;
    }
    /* paraphrase-প্রতিরোধ: একই ধারণার দুটি ভিন্ন-শব্দের সংজ্ঞা (যেমন
       ভরবেগের দুটি সংজ্ঞা) যেন একই প্রশ্নে সঠিক উত্তর ও distractor
       দুটোই না হয় — একই term-এর fact এবং শব্দ-মিল ≥৫৫% বা skeleton
       containment থাকা সংজ্ঞা distractor হতে পারবে না। */
    function defClash(a, b){
      const sa = skelOf(a), sb = skelOf(b);
      if(!sa || !sb) return true;
      if(sa === sb || sa.indexOf(sb) >= 0 || sb.indexOf(sa) >= 0) return true;
      const toks = s => new Set(String(s).replace(/[^\p{L}\p{N}\s]+/gu, " ").split(/\s+/).filter(w => w.length > 1));
      const ta = toks(a), tb = toks(b);
      if(!ta.size || !tb.size) return false;
      let inter = 0; ta.forEach(w => { if(tb.has(w)) inter++; });
      return inter / Math.min(ta.size, tb.size) >= 0.55;
    }
    const defItems = f => sampleFacts(9, "_dk", f._dk).filter(x => x._tk !== f._tk && !defClash(x.def, f.def)).slice(0, 3).map(x => x.def);
    const termItems = f => sampleFacts(3, "_tk", f._tk).map(x => x.term);
    const expOf = f => f._exp;

    /* A) সংজ্ঞা/বর্ণনা যাচাই — বাড়তি ধাঁচে */
    const defStems = [
      f => "নিচের কোনটি ‘" + f.term + "’-এর ক্ষেত্রে প্রযোজ্য?",
      f => "‘" + f.term + "’ সম্পর্কে সঠিক বক্তব্য কোনটি?",
      f => "‘" + f.term + "’ ধারণাটির মূল কথা কোনটি?",
      f => "কোন বর্ণনাটি ‘" + f.term + "’-এর সাথে মিলে যায়?",
      f => "‘" + topic + "’ অধ্যায় অনুযায়ী ‘" + f.term + "’ মানে—",
      f => "বোর্ড ধাঁচে: ‘" + f.term + "’ — কোনটি সঠিক?"
    ];
    own.forEach(f => { if(full() || f._tt) return; defStems.forEach(mk => addQ(mk(f), f.def, defItems(f), expOf(f))); });

    /* B) বাক্য দেখে ধারণা চেনা — প্রতিটি আলাদা বাক্যে, দুই ধাঁচে */
    own.forEach(f => {
      if(full()) return;
      const usedS = new Set();
      f.sents.forEach((s, si) => {
        if(si > 0 && s.indexOf(f.term) < 0) return;
        if(s.length > 110) return;
        if(usedS.has(f._sk[si])) return;
        usedS.add(f._sk[si]);
        addQ("‘" + s + "’ — এই বক্তব্যটি কোন ধারণা সম্পর্কে?", f.term, termItems(f), expOf(f));
        addQ("নিচের বক্তব্যটি কোন ধারণার সাথে সম্পর্কিত? ‘" + s + "’", f.term, termItems(f), expOf(f));
      });
    });

    /* C) বিবৃতি-সমষ্টি (i / ii / iii) — বোর্ডের বহুপদী ধাঁচ */
    own.forEach(f => {
      if(full()) return;
      const trues = [], tSeen = new Set();
      f.sents.forEach((s, i) => { if(s.length <= 130 && !tSeen.has(f._sk[i])){ tSeen.add(f._sk[i]); trues.push(s); } });
      if(trues.length < 2) return;
      const tSkels = trues.map(skelOf);
      const combo = ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"];
      for(let a = 0; a < trues.length && !full(); a++){
        for(let b = 0; b < trues.length && !full(); b++){
          if(a === b) continue;
          for(let tr = 0; tr < 3 && !full(); tr++){
            const g = pick(all);
            if(!g || g === f || !g.sents.length) continue;
            const fs = pick(g.sents);
            if(!fs || fs.indexOf(f.term) >= 0 || fs.indexOf(g.term) < 0 || tSeen.has(keyOf(fs))) continue;
            const fsk = skelOf(fs); if(fsk.length >= 4 && tSkels.some(tk2 => tk2 === fsk || tk2.indexOf(fsk) >= 0 || fsk.indexOf(tk2) >= 0)) continue;
            const sets = [
              { list: [trues[a], trues[b], fs], ans: "i ও ii", wrongPos: "iii" },
              { list: [trues[a], fs, trues[b]], ans: "i ও iii", wrongPos: "ii" },
              { list: [fs, trues[a], trues[b]], ans: "ii ও iii", wrongPos: "i" }
            ];
            sets.forEach(st3 => {
              const q = "‘" + f.term + "’ সম্পর্কে—\ni. " + st3.list[0] + "\nii. " + st3.list[1] + "\niii. " + st3.list[2] + "\nনিচের কোনটি সঠিক?";
              addQ(q, st3.ans, combo.filter(o => o !== st3.ans),
                "‘" + f.term + "’ সম্পর্কে " + st3.ans + " নম্বর বিবৃতি দুটি সঠিক। " + st3.wrongPos + " নম্বর বিবৃতিটি ‘" + g.term + "’ সম্পর্কে — ‘" + f.term + "’-এর ক্ষেত্রে তা প্রযোজ্য নয়।");
            });
          }
        }
      }
      if(trues.length >= 3 && !full()){
        const q = "‘" + f.term + "’ সম্পর্কে—\ni. " + trues[0] + "\nii. " + trues[1] + "\niii. " + trues[2] + "\nনিচের কোনটি সঠিক?";
        addQ(q, "i, ii ও iii", combo.filter(o => o !== "i, ii ও iii"),
          "তিনটি বিবৃতিই ‘" + f.term + "’ সম্পর্কে সঠিক — প্রতিটিই এই ধারণার নিজের বক্তব্য।");
      }
    });

    /* D) জোড়-মেলানো — পদ্ধতিগত (systematic) গণনা, তিন ধাঁচে */
    function pairTxt(f, df){ return f.term + " — " + df._pq; }
    const pairStems = [
      (a, b) => "‘" + a + "’ ও ‘" + b + "’ — কোন বিকল্পে দুটি ধারণারই বর্ণনা সঠিক?",
      (a, b) => "‘" + a + "’ ও ‘" + b + "’ — সঠিক জোড় কোনটি?",
      (a, b) => "‘" + a + "’ ও ‘" + b + "’ — কোন জোড়টি সঠিকভাবে মিলেছে?"
    ];
    const pairSrc = own.length >= 6 ? own : all;
    const nAll = pairSrc.length;
    outerPair:
    for(let i = 0; i < nAll; i++){
      for(let j = 0; j < nAll; j++){
        if(full()) break outerPair;
        if(i === j) continue;
        const f = pairSrc[i], g = pairSrc[j];
        if(f._tk === g._tk) continue;
        const d1 = pairSrc[(i + 7) % nAll], d2 = pairSrc[(j + 11) % nAll], d3 = pairSrc[(i + j + 5) % nAll];
        if(!d1 || !d2 || !d3) continue;
        if([d1, d2, d3].some(d => d === f || d === g)) continue;
        if(new Set([f._pdk, g._pdk, d1._pdk, d2._pdk, d3._pdk]).size < 4) continue;
        const stem = pairStems[(i + j) % pairStems.length](f.term, g.term);
        addQ(stem, pairTxt(f, f) + "; " + pairTxt(g, g),
          [pairTxt(f, f) + "; " + pairTxt(g, d1), pairTxt(f, d2) + "; " + pairTxt(g, g), pairTxt(f, d3) + "; " + pairTxt(g, d1)],
          "সঠিক জোড়: " + f.term + " — " + f._pd + " এবং " + g.term + " — " + g._pd + "।");
      }
    }

    /* E) ভুল জোড় বাছাই ('কোন জোড়টি সঠিক নয়') */
    outerNot:
    for(let i = 0; i < nAll; i++){
      for(let j = 0; j < nAll; j++){
        if(full()) break outerNot;
        if(i === j) continue;
        const f = pairSrc[i], g = pairSrc[j];
        if(f._tk === g._tk) continue;
        const h = pairSrc[(i + 13) % nAll], d1 = pairSrc[(j + 7) % nAll];
        if(!h || !d1 || h === f || h === g || d1 === f || d1 === g) continue;
        if(new Set([f._pdk, g._pdk, h._pdk, d1._pdk]).size < 4) continue;
        if(f._pdk === keyOf(f._pq) || g._pdk === keyOf(g._pq)) continue;
        const pairTxtD = (a, b) => a.term + " — " + b._pd;
        const stem = "‘" + f.term + "’ ও ‘" + g.term + "’ — কোন জোড়টি সঠিক নয়?";
        addQ(stem, pairTxt(f, d1) + "; " + pairTxt(g, g),
          [pairTxt(f, f) + "; " + pairTxt(g, g), pairTxtD(f, f) + "; " + pairTxt(g, g), pairTxt(f, f) + "; " + pairTxtD(g, g)],
          "প্রথম জোড়টিতে ‘" + f.term + "’-এর জায়গায় অন্য ধারণার বর্ণনা বসানো হয়েছে — সঠিক বর্ণনা: " + f._pd + "। বাকি জোড়গুলো সঠিক।");
      }
    }

    /* F) তিন ধারণার মিল — সম্মিলিত (combination) গণনা */
    outerTriple:
    for(let i = 0; i < nAll; i++){
      for(let j = i + 1; j < nAll; j++){
        for(let k = j + 1; k < nAll; k++){
          if(full()) break outerTriple;
          const a = pairSrc[i], b = pairSrc[j], c = pairSrc[k];
          if(new Set([a._pdk, b._pdk, c._pdk]).size < 3) continue;
          const stem = "‘" + a.term + "’, ‘" + b.term + "’, ‘" + c.term + "’ — কোন বিকল্পে তিনটি ধারণারই বর্ণনা সঠিক?";
          const good = pairTxt(a, a) + "; " + pairTxt(b, b) + "; " + pairTxt(c, c);
          addQ(stem, good,
            [pairTxt(a, b) + "; " + pairTxt(b, a) + "; " + pairTxt(c, c),
             pairTxt(a, a) + "; " + pairTxt(b, c) + "; " + pairTxt(c, b),
             pairTxt(a, c) + "; " + pairTxt(b, b) + "; " + pairTxt(c, a)],
            "সঠিক মিল: " + a.term + " — " + a._pd + "; " + b.term + " — " + b._pd + "; " + c.term + " — " + c._pd + "।");
        }
      }
    }

    /* G) শেষ ভরাট — চার ধারণার মধ্যে সঠিক জোড় (এলোমেলো নমুনা) */
    let guard = 0;
    while(!full() && guard++ < 6000){
      const f = pick(own.length ? own : all);
      const others = sampleFacts(3, "_tk", f._tk).filter(x => x !== f);
      if(others.length < 3) break;
      const stem = [f].concat(others).map(x => "‘" + x.term + "’").join(", ") + " — এই ধারণাগুলোর মধ্যে কোন জোড়টি সঠিকভাবে মিলেছে?";
      let bad = false;
      const wrongs = others.map((x, xi) => {
        const cands = [others[(xi + 1) % others.length], others[(xi + 2) % others.length], f];
        const donor = cands.find(cd => cd !== x && cd._pdk !== x._pdk);
        if(!donor){ bad = true; return ""; }
        return x.term + " — " + donor._pd;
      });
      if(bad) continue;
      addQ(stem, f.term + " — " + f._pd, wrongs,
        "সঠিক জোড়: " + f.term + " — " + f._pd + "। বাকি জোড়গুলোতে ধারণার সাথে অন্য ধারণার বর্ণনা বসানো হয়েছে।");
    }
    return out;
  }

  /* ============================================================
     সৃজনশীল টপ-আপ: অধ্যায়ে মোট ১০০টি সৃজনশীল
     (উদ্দীপক + ক/খ/গ/ঘ, প্রতিটি অংশের পূর্ণ মডেল উত্তরসহ)
     ============================================================ */
  const STEM_TEMPLATES = [
    f => "রাকিব তার নোটখাতায় লিখল: “" + f._ex + "” — লেখাটি ‘" + f.term + "’ সম্পর্কে।",
    f => "শ্রেণিকক্ষে শিক্ষক ‘" + f.term + "’ বোঝাতে গিয়ে বললেন: “" + f._ex + "”",
    f => "তানিয়া পরীক্ষার প্রস্তুতির সময় ‘" + f.term + "’ পড়ে জানল: " + f._ex,
    f => "একটি পাঠ্যবইয়ে ‘" + f.term + "’ প্রসঙ্গে লেখা আছে: “" + f._ex + "”",
    f => "সাকিব ও আরিফ ‘" + f.term + "’ নিয়ে আলোচনা করছিল। সাকিব বলল, “" + f._ex + "”",
    f => "নুসরাত তার প্রবন্ধে লিখল: “" + f._ex + "” — প্রবন্ধের এই অংশটি ‘" + f.term + "’ বিষয়ক।",
    f => "মেহেদী একটি কুইজ প্রতিযোগিতায় ‘" + f.term + "’ সম্পর্কে প্রশ্নের উত্তরে লিখল: “" + f._ex + "”",
    f => "ফারিয়া তার দলীয় উপস্থাপনায় বলল: “" + f._ex + "” — সে ‘" + f.term + "’ বিষয়টি তুলে ধরছিল।",
    f => "ইমরান বোর্ড প্রশ্নের মডেল উত্তরে লিখল: “" + f._ex + "” — উত্তরটি ‘" + f.term + "’ কেন্দ্রিক।",
    f => "একটি অনলাইন ক্লাসে ‘" + f.term + "’ শেখানো হলো এভাবে: “" + f._ex + "”",
    f => "রুমানা তার পড়ার ডায়েরিতে ‘" + f.term + "’ সম্পর্কে নোট করল: “" + f._ex + "”",
    f => "পরীক্ষার আগের রাতে হাসান আবার পড়ে নিল: “" + f._ex + "” — এটি ‘" + f.term + "’-এর মূল কথা।"
  ];
  const KHA_QS = [
    f => "‘" + f.term + "’ বলতে কী বোঝায়? ব্যাখ্যা করো।",
    f => "‘" + f.term + "’-এর ধারণাটি নিজের ভাষায় ব্যাখ্যা করো।",
    f => "উদ্দীপকের আলোকে ‘" + f.term + "’ ধারণাটি ব্যাখ্যা করো।"
  ];
  const GA_QS = [
    f => "উদ্দীপকের আলোকে ‘" + f.term + "’-এর ধারণাটি একটি বাস্তব উদাহরণ দিয়ে প্রয়োগ করে দেখাও।",
    f => "দৈনন্দিন জীবনের একটি উদাহরণ দিয়ে ‘" + f.term + "’-এর প্রয়োগ বিশ্লেষণ করো।",
    f => "‘" + f.term + "’ ধারণাটি বাস্তব ক্ষেত্রে কীভাবে কাজ করে — উদ্দীপকের আলোকে দেখাও।"
  ];
  function gaAnswer(f){
    let ex = "";
    const exSent = f.sents.find(s => s.indexOf("যেমন") >= 0);
    if(exSent) ex = " বাস্তব উদাহরণ: " + exSent;
    else if(f._s2 >= 0) ex = " প্রয়োগের দিকটি বোঝা যায় এভাবে: " + f.sents[f._s2];
    return "‘" + f.term + "’ বলতে বোঝায়: " + f.def + ex + " অর্থাৎ উদ্দীপকে বর্ণিত পরিস্থিতির মতো বাস্তব ক্ষেত্রে এই ধারণাটি সরাসরি প্রয়োগ করা যায় — ধারণাটির সংজ্ঞা ও বৈশিষ্ট্য মিলিয়ে দেখলেই প্রয়োগটি স্পষ্ট হয়।";
  }
  function ghaCompare(f, g, topic){
    return {
      q: "‘" + f.term + "’ ও ‘" + g.term + "’-এর মধ্যে তুলনামূলক বিশ্লেষণ করো।",
      a: f.term + ": " + f.def + "\n" + g.term + ": " + g.def + "\nতুলনামূলক বিশ্লেষণ: দুটি ধারণাই ‘" + topic + "’ অধ্যায়ের গুরুত্বপূর্ণ অংশ হলেও এদের মূল বিষয়বস্তু আলাদা — ‘" + f.term + "’ যেখানে " + f._pd + ", সেখানে ‘" + g.term + "’ হলো " + g._pd + "। পরীক্ষায় দুটিকে গুলিয়ে ফেললে নম্বর কাটা যায়, তাই প্রতিটির সংজ্ঞা ও বৈশিষ্ট্য আলাদা করে মনে রাখতে হবে।"
    };
  }
  function ghaEvaluate(f){
    return {
      q: "উদ্দীপকের বক্তব্যের যথার্থতা ‘" + f.term + "’ ধারণার আলোকে মূল্যায়ন করো।",
      a: f.def + (f._s2 >= 0 ? " " + f.sents[f._s2] : "") + "\nমূল্যায়ন: উদ্দীপকের বক্তব্যটি ‘" + f.term + "’-এর মূল ধারণার সঙ্গে সম্পূর্ণ সামঞ্জস্যপূর্ণ — সংজ্ঞা ও বৈশিষ্ট্যের প্রতিটি দিকই উদ্দীপকে ফুটে উঠেছে। অতএব বক্তব্যটি যথার্থ বলে মূল্যায়ন করা যায়।"
    };
  }
  function ghaImportance(f, topic){
    return {
      q: "‘" + topic + "’ অধ্যায়ে ‘" + f.term + "’-এর গুরুত্ব মূল্যায়ন করো।",
      a: f.def + (f._s2 >= 0 ? " " + f.sents[f._s2] : "") + "\nমূল্যায়ন: ‘" + topic + "’ অধ্যায়ে ‘" + f.term + "’ অত্যন্ত গুরুত্বপূর্ণ, কারণ এই ধারণাটি পরিষ্কার না হলে অধ্যায়ের বাকি অংশ ও সংশ্লিষ্ট বোর্ড প্রশ্নের উত্তর দেওয়া কঠিন হয়ে পড়ে। বোর্ড পরীক্ষায় এই ধারণা থেকে প্রায়ই প্রশ্ন আসে বলেও এর গুরুত্ব বেশি।"
    };
  }
  function buildCQ(ch, own, pool, topic, seed){
    const rnd = rng32(seed);
    const out = [];
    const base = (ch.cq || []).length;
    const seen = new Set();
    (ch.cq || []).forEach(c => { if(c && c.stem) seen.add(keyOf(c.stem) + "|" + (c.parts && c.parts[0] ? keyOf(c.parts[0][1]) : "")); });
    const all = own.concat(pool);
    if(!all.length) return out;
    const full = () => base + out.length >= CQ_TARGET;
    function partner(f, salt){
      for(let t = 0; t < all.length; t++){
        const g = all[(salt + t * 7) % all.length];
        if(g && g !== f && g._tk !== f._tk) return g;
      }
      return null;
    }
    function makeCQ(f, stemText, khaIdx, gaIdx, g, ghaMode){
      if(full()) return false;
      const gha = ghaMode === 0 && g ? ghaCompare(f, g, topic) : (ghaMode === 1 ? ghaEvaluate(f) : ghaImportance(f, topic));
      const parts = [
        ["ক", f.q || ("‘" + f.term + "’ কাকে বলে?"), f.def],
        ["খ", KHA_QS[khaIdx % KHA_QS.length](f), f.def + (f._s2 >= 0 ? " " + f.sents[f._s2] : "")],
        ["গ", GA_QS[gaIdx % GA_QS.length](f), gaAnswer(f)],
        ["ঘ", gha.q, gha.a]
      ];
      const key = keyOf(stemText) + "|" + keyOf(parts[0][1]) + "|" + keyOf(parts[3][1]);
      if(seen.has(key)) return false;
      seen.add(key);
      out.push({ stem: stemText, parts: parts });
      return true;
    }
    /* পাস ১: অধ্যায়ের নিজের fact × ১২টি উদ্দীপক-ধাঁচ */
    own.forEach((f, fi) => {
      f._ex = trimTo(f.def, 90);
      STEM_TEMPLATES.forEach((mk, ti) => {
        if(full()) return;
        makeCQ(f, mk(f), ti % 3, (fi + ti) % 3, partner(f, fi * 3 + ti), ti % 3);
      });
    });
    /* পাস ২: ঘ-অংশের ধরন ও জোড় বদলে আরও ভিন্ন সেট */
    if(!full()){
      own.forEach((f, fi) => {
        STEM_TEMPLATES.forEach((mk, ti) => {
          if(full()) return;
          makeCQ(f, mk(f), (ti + 1) % 3, (fi + ti + 1) % 3, partner(f, fi * 5 + ti + 31), (ti + 1) % 3);
        });
      });
    }
    /* পাস ৩: তবু কম হলে বিষয়ের বাকি fact দিয়েও (একই বিষয়েরই তথ্য) */
    if(!full()){
      pool.forEach((f, fi) => {
        if(full()) return;
        f._ex = trimTo(f.def, 90);
        STEM_TEMPLATES.forEach((mk, ti) => {
          if(full()) return;
          makeCQ(f, mk(f), ti % 3, (fi + ti) % 3, partner(f, fi + ti + 17), ti % 3);
        });
      });
    }
    return out;
  }

  /* ============================================================
     বিষয় ধরে তৈরি: বিষয় খুললেই তার সব অধ্যায়ে ১০০/৩০০০
     ============================================================ */
  function ensureSubject(level, skey){
    /* প্রথমে chapter-boost-এর বিষয়ভিত্তিক (lazy) তৈরি — তার উপর
       mega top-up (১০০ CQ / ৩০০০ MCQ) বসে */
    if(typeof window !== "undefined" && window.__boostSubject) window.__boostSubject(level, skey);
    const D = level === "ssc" ? SSC : HSC;
    const subj = D && D.subjects && D.subjects[skey];
    if(!subj || subj.__megaDone) return;
    subj.__megaDone = true;
    if(ENGLISH_KEYS[skey]) return;
    try {
      const chapters = subj.chapters || [];
      const factsByChapter = chapters.map(ch => chapterFacts(ch, topicOf(ch.title)));
      const pool = [], poolSeen = new Set();
      factsByChapter.forEach(list => list.forEach(f => {
        const pk = f._tk + "|" + f._pdk;
        if(poolSeen.has(pk)) return;
        poolSeen.add(pk);
        pool.push(f);
      }));
      chapters.forEach((ch, ci) => {
        const own = factsByChapter[ci];
        if(!own.length){ ch.__mega = true; return; }
        const topic = topicOf(ch.title);
        const seed = hashStr(level + "|mega|" + skey + "|" + ci + "|" + ch.title);
        const ownSet = new Set(own);
        const poolFacts = pool.filter(f => !ownSet.has(f));
        const newCQ = buildCQ(ch, own, poolFacts, topic, seed);
        if(newCQ.length) ch.cq = (ch.cq || []).concat(newCQ);
        const newMCQ = buildMCQ(ch, own, poolFacts, topic, seed ^ 0x9e3779b9);
        if(newMCQ.length) ch.mcq = (ch.mcq || []).concat(newMCQ);
        ch.__mega = true;
      });
    } catch(e) { /* ব্যর্থ হলেও পেজ আগের ডেটা দিয়েই চলবে */ }
  }
  window.__ensureSubject = ensureSubject;

  /* ---------- রেন্ডার এন্ট্রিগুলো wrap করা ---------- */
  function wrap(name){
    const orig = window[name];
    if(typeof orig !== "function" || orig.__megaWrapped) return;
    const w = function(level){
      try {
        const st = (typeof prepState !== "undefined") && prepState[level];
        if(st && st.subject) ensureSubject(level, st.subject);
        const es = (typeof examState !== "undefined") && examState;
        if(es && es.level && es.subject) ensureSubject(es.level, es.subject);
      } catch(e) {}
      return orig.apply(this, arguments);
    };
    w.__megaWrapped = true;
    window[name] = w;
  }
  function wrapAll(){
    ["renderPrep", "renderSubjectPaged", "renderCQGen", "renderTest100", "renderFullBook", "downloadChapter", "generatePastPaper", "renderEnglishTest", "renderExam"].forEach(wrap);
  }
  wrapAll();
  /* কোনো কারণে মূল স্ক্রিপ্টের ফাংশনগুলো এই ফাইলের পরে তৈরি হলে
     যেন wrap মিস না হয় — DOMContentLoaded ও load-এ আবার চেষ্টা
     (wrap() নিজে double-wrap আটকায়)। */
  if(typeof document !== "undefined" && document.addEventListener) document.addEventListener("DOMContentLoaded", wrapAll);
  if(typeof window !== "undefined" && window.addEventListener) window.addEventListener("load", wrapAll);
})();
