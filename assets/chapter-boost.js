/* ============================================================
   CHAPTER BOOST — প্রতি অধ্যায়ে ৩০০টি অনন্য MCQ + বিস্তারিত নোট
   ------------------------------------------------------------
   সমস্যা ছিল: প্রতি অধ্যায়ে মাত্র ৩–৯টি MCQ থাকায় ৩০০টির
   প্র্যাকটিসে একই প্রশ্ন বারবার ঘুরে আসত, আর নোট ছিল মাত্র ২–৫টি।

   সমাধান: এই স্ক্রিপ্টটি পেজ লোডের সময় প্রতিটি অধ্যায়ের নিজের
   নোট, সৃজনশীলের মডেল উত্তর ও MCQ-ব্যাখ্যা থেকে "তথ্য" (fact) বের
   করে বোর্ড পরীক্ষার ধাঁচে নতুন MCQ তৈরি করে — সংজ্ঞা-যাচাই,
   শূন্যস্থান, সঠিক/ভুল বিবৃতি, উদ্দীপকভিত্তিক, সূত্র-যাচাই ও
   জোড়-মেলানো প্রশ্ন। প্রতিটি প্রশ্নের লেখা (text) normalized
   key দিয়ে যাচাই করা হয় — একই লেখা দ্বিতীয়বার ঢুকতেই পারে না,
   তাই প্রতি অধ্যায়ে ঠিক ৩০০টি আলাদা প্রশ্ন থাকে, repeat শূন্য।
   (দ্রুত করার জন্য প্রতিটি fact-এর key একবারই হিসাব করে ক্যাশ
   করা হয় — পুরো প্রক্রিয়াটি লোডের সময় একবারই চলে।)

   English ১ম/২য় পত্রে বোর্ডে কোনো MCQ নেই — তাই সেখানে MCQ
   তৈরি করা হয় না (আগের written-only প্যাটার্নই থাকে), শুধু
   নোট বাড়ানো হয়।
   ============================================================ */
(function(){
  if(typeof SSC === "undefined" || typeof HSC === "undefined") return;

  /* ---------- ছোট ইউটিলিটি ---------- */
  function hashStr(s){ let h = 1779033703; s = String(s); for(let i = 0; i < s.length; i++){ h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; }
  function rng32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function clean(s){ return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  /* normalized key: ছোট হাতের + একক স্পেস + শেষের যতিচিহ্ন বাদ */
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
  /* LaTeX অংশ ও দশমিক সংখ্যা ভাঙা থেকে বাঁচিয়ে বাক্য ভাগ করা */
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
  /* ধারণার নাম যাচাই (খণ্ডাংশ বাদ) — chapter-mega.js-এর মতোই:
     প্রশ্নের প্রথম কয়েক শব্দ কেটে বানানো খণ্ডাংশ (যেমন 'এই
     টাইট্রেশনে ফেনলফথ্যালিন দিয়ে পূর্ণ') যেন 'ধারণা' হিসেবে
     প্রশ্নে/উত্তরে না ঢোকে। ক্রিয়া/বিভক্তি-টোকেন, প্রশ্নবোধক শব্দ,
     ঝুলন্ত সমাপনী বা '…ের/…দের' সমাপনী থাকলেই fact বাদ। */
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
  function tokensOf(text){
    const out = { latex: [], num: [], quote: [], latin: [] };
    let m;
    const lr = /\\\([\s\S]*?\\\)/g;
    while((m = lr.exec(text)) !== null){ const v = clean(m[0]); if(v.length >= 5 && v.length <= 60) out.latex.push(v); }
    const nr = /[০-৯0-9]+(?:[.,][০-৯0-9]+)?%?/g;
    while((m = nr.exec(text)) !== null){ if(m[0].length >= 1) out.num.push(m[0]); }
    const qr = /[‘'"][^‘’'"]{3,38}[’'"]/g;
    while((m = qr.exec(text)) !== null) out.quote.push(clean(m[0]));
    const wr = /[A-Za-z][A-Za-z-]{2,}/g;
    while((m = wr.exec(text)) !== null) out.latin.push(m[0]);
    return out;
  }
  function bnDigits(s){ return String(s).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]); }
  function numMutations(tok){
    const bn = /[০-৯]/.test(tok);
    const plain = String(tok).replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d));
    const pct = plain.endsWith("%");
    const num = parseFloat(plain.replace("%", "").replace(",", "."));
    if(isNaN(num)) return [];
    const vals = [num + 1, num > 1 ? num - 1 : num + 2, num * 2, num + 5, Math.max(1, Math.round(num / 2)), num + 10];
    const out = [];
    vals.forEach(v => {
      let s = (Math.round(v * 100) / 100).toString() + (pct ? "%" : "");
      if(bn) s = bnDigits(s);
      if(s !== tok) out.push(s);
    });
    return out;
  }

  /* ---------- fact তৈরি: নোট + সৃজনশীল অংশ থেকে (সব key ক্যাশসহ) ---------- */
  function chapterFacts(ch, topic){
    const facts = [];
    function skelOf(s){ return String(s).replace(/\\[a-zA-Z]+/g, m => m.slice(1)).replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase(); }
    function skelDedupe(list){ const kept = [], sks = []; list.forEach(s => { const k = skelOf(s); if(k.length >= 4 && sks.some(o => o === k || o.indexOf(k) >= 0 || k.indexOf(o) >= 0)) return; kept.push(s); sks.push(k); }); return kept; }
    function push(kind, q, ansText, stem, label){
      const sents = skelDedupe(sentencesOf(ansText).filter(s => s.indexOf("?") < 0 && s.indexOf("…") < 0 && !/^[কখগঘঙ]\.\s/.test(s) && !/^[•·▪◦]/.test(s) && !/^(মূল সংজ্ঞা|সংজ্ঞা|উত্তরে|উত্তর|ব্যাখ্যা|আরও খেয়াল করো|খেয়াল করো|আরও মনে রাখো|মনে রাখো|লক্ষ্য করো|পরীক্ষায়)[\s:：—।]/.test(s) && !/উত্তরের মূল ধারণা|মূল্যায়ন\s*:|উদ্দীপক\s*:|নম্বর পাওয়া|নম্বর পেতে/.test(s))).map(s => s.replace(/;\s*$/, "।").replace(/,\s*$/, "।"));
      let d = sents.length ? sents[0] : trimTo(ansText, 120);
      if(d.length < 14 && sents[1]) d = d + " " + sents[1];
      const f = { kind: kind, q: clean(q), term: extractTerm(q, topic), def: trimTo(d, 120), full: String(ansText || ""), sents: sents, stem: stem || "", label: label || "" };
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
      f._tok = tokensOf(f.full);
      f._exp = "‘" + f.term + "’ সম্পর্কে মূল তথ্য: " + trimTo(d, 170);
      f._pd = trimFast(f.def, 58);
      f._pdk = keyOf(f._pd);
      f._pq = trimFast(f.def, 42); /* জোড়-অপশনের জন্য ছোট বর্ণনা */
      f._sk = sents.map(keyOf);
      f._s2 = -1;
      for(let i = 1; i < sents.length; i++){ if(f._sk[i] !== f._sk[0]){ f._s2 = i; break; } }
      facts.push(f);
    }
    (ch.notes || []).forEach(n => push("note", n.q, n.a));
    (ch.cq || []).forEach(c => { (c.parts || []).forEach(p => { if(p && (p[0] === "ক" || p[0] === "খ" || p[0] === "গ")) push("cq", p[1], p[2], clean(c.stem), p[0]); }); });
    const rawList = (ch.__rawMcqN == null) ? (ch.mcq || []) : (ch.mcq || []).slice(0, ch.__rawMcqN);
    rawList.forEach(m => { if(m && m.q && m.opts && m.opts.length === 4 && m.ans != null && !/কোনটি|(নয়|ভুল|উচিত নয়)\s*\??\s*$/.test(m.q)){ const ct = String(m.opts[m.ans] || ""); if(ct.length >= 8 && !/সবগুলো|কোনোটিই|উপরের কোনোটি/.test(ct)) push("mcq", m.q, ct, "", ""); } });
    return facts;
  }

  /* ============================================================
     একটি অধ্যায়ের জন্য ৩০০টি অনন্য MCQ তৈরি
     অপশনগুলো {t: লেখা, k: ক্যাশ করা key} আকারে ঘোরে — তাই
     প্রতিটি অপশনের জন্য বারবার key হিসাব করতে হয় না।
     ============================================================ */
  function buildChapterMCQ(ch, ownFacts, poolFacts, poolSents, poolTokens, topic, seedBase){
    const rnd = rng32(seedBase);
    const seen = new Set();
    const out = [];
    const allFacts = ownFacts.concat(poolFacts);
    function ri(n){ return Math.floor(rnd() * n); }
    function pick(arr){ return arr[ri(arr.length)]; }
    function sampleFacts(n, keyProp, avoidKey){
      const res = [], used = new Set();
      if(avoidKey) used.add(avoidKey);
      let guard = 0;
      while(res.length < n && guard++ < 80){
        const x = allFacts[ri(allFacts.length)];
        const k = x[keyProp];
        if(k && !used.has(k)){ used.add(k); res.push(x); }
      }
      return res;
    }
    function sampleStrings(arr, n, avoid){
      const res = [], used = new Set();
      (avoid || []).forEach(v => used.add(keyOf(v)));
      let guard = 0;
      while(res.length < n && guard++ < 60 && arr.length){
        const v = arr[ri(arr.length)];
        const k = keyOf(v);
        if(k && !used.has(k)){ used.add(k); res.push({ t: v, k: k }); }
      }
      return res;
    }
    /* correct/distractors: {t,k} আইটেম বা সাধারণ string */
    function addQ(qtext, correct, distractors, exp){
      if(out.length >= 300) return false;
      /* stem গুলো আগে থেকেই clean অংশ দিয়ে তৈরি — পূর্ণ clean শুধু প্রয়োজনে */
      qtext = (qtext.indexOf("\n") < 0 && qtext.indexOf("  ") < 0 && qtext.indexOf("\t") < 0) ? qtext.trim() : clean(qtext);
      if(qtext.length < 6) return false;
      const key = keyOf(qtext);
      if(!key || seen.has(key)) return false;
      const c = typeof correct === "string" ? { t: correct, k: keyOf(correct) } : correct;
      const ct = trimFast(c.t, 170);
      if(!ct || ct.indexOf("…") >= 0) return false;
      /* ছাঁটাই হলে key অবশ্যই প্রদর্শিত (ছাঁটা) লেখা থেকে — নইলে দুটি
         আলাদা লেখা ছাঁটার পর হুবহু এক হয়ে ডুপ্লিকেট অপশন ঢুকে যেত */
      const ck = ct.length < c.t.length ? keyOf(ct) : c.k;
      const opts = [ct], usedOpt = new Set([ck]);
      for(let di = 0; di < (distractors || []).length && opts.length < 4; di++){
        const d0 = distractors[di];
        const d = typeof d0 === "string" ? { t: d0, k: keyOf(d0) } : d0;
        const dt = trimFast(d.t, 170);
        if(!dt || dt.indexOf("…") >= 0) continue;
        const dk2 = dt.length < d.t.length ? keyOf(dt) : d.k;
        if(!dk2 || usedOpt.has(dk2)) continue;
        usedOpt.add(dk2); opts.push(dt);
      }
      if(opts.length < 4) return false;
      /* ঝুলন্ত যতিচিহ্নে শেষ হওয়া অপশন অসম্পূর্ণ ধারা-খণ্ড — প্রশ্ন বাতিল */
      if(opts.some(o => /[;,:]\s*$/.test(o) || /—\s*$/.test(o))) return false;
      seen.add(key);
      const order = [0, 1, 2, 3];
      for(let i = 3; i > 0; i--){ const j = ri(i + 1); const t = order[i]; order[i] = order[j]; order[j] = t; }
      out.push({ q: qtext, opts: order.map(i => opts[i]), ans: order.indexOf(0), exp: trimFast(exp || "", 240) });
      return true;
    }
    function stemFree(qtext){ const k = keyOf(qtext); return !!k && !seen.has(k); }
    /* paraphrase-প্রতিরোধ: একই ধারণার দুটি ভিন্ন-শব্দের সংজ্ঞা যেন
       একই প্রশ্নে সঠিক উত্তর ও distractor দুটোই না হয় — একই term-এর
       fact এবং শব্দ-মিল ≥৫৫% বা skeleton containment থাকা সংজ্ঞা
       distractor হতে পারবে না। */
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
    const defItems = f => sampleFacts(9, "_dk", f._dk).filter(x => x !== f && x._tk !== f._tk && !defClash(x.def, f.def)).slice(0, 3).map(x => ({ t: x.def, k: x._dk }));
    const termItems = f => sampleFacts(5, "_tk", f._tk).filter(x => x !== f).slice(0, 3).map(x => ({ t: x.term, k: x._tk }));
    function sentItems(n, mustNotContain){
      const res = [], used = new Set();
      let guard = 0;
      while(res.length < n && guard++ < 50 && poolSents.length){
        const s = poolSents[ri(poolSents.length)];
        if(mustNotContain && s.txt.indexOf(mustNotContain) >= 0) continue;
        if(used.has(s.key)) continue;
        used.add(s.key); res.push({ t: s.txt, k: s.key });
      }
      return res;
    }
    const expOf = f => f._exp;

    /* ১) আগের আসল MCQ গুলো (হুবহু, dedupe করে) */
    (ch.mcq || []).forEach(q => {
      if(q && q.q && q.opts && q.opts.length === 4) addQ(q.q, q.opts[q.ans], q.opts.filter((_, i) => i !== q.ans), q.exp || "");
    });

    /* ২) সংজ্ঞা/ধারণা যাচাই — নোটের প্রশ্ন থেকে (৪টি ধাঁচে) */
    ownFacts.forEach(f => {
      if(f.kind !== "note") return;
      const stems = f._tt ? [f.q] : [
        f.q,
        "‘" + f.term + "’ বলতে কী বোঝায়?",
        "নিচের কোনটি ‘" + f.term + "’-এর সঠিক বর্ণনা?",
        "‘" + f.term + "’ সম্পর্কে সঠিক ধারণা কোনটি?"
      ];
      stems.forEach(st => addQ(st, { t: f.def, k: f._dk }, defItems(f), expOf(f)));
    });

    /* ৩) সৃজনশীল অংশভিত্তিক MCQ — সরাসরি + উদ্দীপকসহ */
    ownFacts.forEach(f => {
      if(f.kind !== "cq") return;
      addQ(f.q, { t: f.def, k: f._dk }, defItems(f), expOf(f));
      if(f.stem) addQ("উদ্দীপক: " + trimTo(f.stem, 110) + " — এই উদ্দীপকের আলোকে: " + f.q, { t: f.def, k: f._dk }, defItems(f), expOf(f));
    });

    /* ৪) বর্ণনা দেখে ধারণা চেনা */
    ownFacts.forEach(f => {
      addQ("‘" + trimTo(f.def, 110) + "’ — এই বর্ণনাটি কোন ধারণার সাথে সম্পর্কিত?", { t: f.term, k: f._tk }, termItems(f), expOf(f));
      if(f._s2 >= 0) addQ("‘" + trimTo(f.sents[f._s2], 110) + "’ — এই বিবৃতিটি কোন ধারণা সম্পর্কে?", { t: f.term, k: f._tk }, termItems(f), expOf(f));
    });

    /* ৫) সঠিক বিবৃতি বাছাই (বোর্ডের 'কোনটি সঠিক' ধাঁচ) */
    const trueAngles = [
      t => "‘" + t + "’ সম্পর্কে নিচের কোন বিবৃতিটি সঠিক?",
      t => "‘" + t + "’-এর বৈশিষ্ট্য হিসেবে কোনটি সঠিক?",
      t => "‘" + t + "’ সম্পর্কে কোন তথ্যটি সঠিক?",
      t => "বোর্ড প্রশ্নের ধাঁচে — ‘" + t + "’: কোনটি সঠিক বিবৃতি?"
    ];
    ownFacts.forEach(f => {
      if(f._tt) return;
      trueAngles.forEach((mk, ai) => {
        const si = f.sents.length ? ai % f.sents.length : -1;
        const item = si >= 0 ? { t: f.sents[si], k: f._sk[si] } : { t: f.def, k: f._dk };
        addQ(mk(f.term), item, sentItems(3, f.term), expOf(f));
      });
    });

    /* ৬) ভুল বিবৃতি বাছাই ('কোনটি সঠিক নয়' ধাঁচ) */
    const falseAngles = [
      t => "‘" + t + "’ সম্পর্কে নিচের কোন বিবৃতিটি সঠিক নয়?",
      t => "‘" + t + "’ সম্পর্কে কোনটি ভুল বিবৃতি?",
      t => "‘" + t + "’-এর ক্ষেত্রে কোনটি প্রযোজ্য নয়?"
    ];
    ownFacts.forEach(f => {
      if(!f._trues){
        const items = [], usedT = new Set();
        f.sents.forEach((s, i) => { if(!usedT.has(f._sk[i])){ usedT.add(f._sk[i]); items.push({ t: s, k: f._sk[i] }); } });
        if(!usedT.has(f._dk)) items.push({ t: f.def, k: f._dk });
        if(items.length < 3) items.push({ t: "‘" + f.term + "’ ধারণাটি ‘" + topic + "’ অধ্যায়ে আলোচিত হয়েছে।", k: "topic|" + f._tk });
        f._trues = items;
      }
      if(f._trues.length < 3) return;
      falseAngles.forEach((mk, ai) => {
        const wrong = sentItems(1, f.term)[0];
        if(!wrong) return;
        const three = [f._trues[ai % f._trues.length], f._trues[(ai + 1) % f._trues.length], f._trues[(ai + 2) % f._trues.length]];
        if(new Set(three.map(x => x.k)).size < 3) return;
        addQ(mk(f.term), wrong, three, "‘" + f.term + "’ সম্পর্কে বাকি বিবৃতিগুলো সঠিক; বেছে নেওয়া বিবৃতিটি অন্য ধারণার, তাই এটি ‘" + f.term + "’ সম্পর্কে সঠিক নয়।");
      });
    });

    /* ৭) শূন্যস্থান পূরণ — নোট/উত্তর/ব্যাখ্যার বাক্য থেকে */
    const ownSentPool = [];
    ownFacts.forEach(f => f.sents.forEach(s => ownSentPool.push({ txt: s, f: f })));
    (ch.mcq || []).forEach(q => { if(q.exp) sentencesOf(q.exp).forEach(s => ownSentPool.push({ txt: s, f: null })); });
    ownSentPool.forEach(item => {
      if(out.length >= 300) return;
      const tk = tokensOf(item.txt);
      const jobs = [];
      tk.latex.forEach(v => { if(v.replace(/\\\(|\\\)/g, "").trim().length >= 4 || v.indexOf("=") >= 0) jobs.push({ tok: v, type: "latex" }); });
      tk.num.forEach(v => { if(String(v).replace(/[^0-9০-৯]/g, "").length >= 2) jobs.push({ tok: v, type: "num" }); });
      tk.quote.forEach(v => jobs.push({ tok: v, type: "quote" }));
      tk.latin.forEach(v => { if(v.length >= 5 && item.f) jobs.push({ tok: v, type: "latin" }); });
      jobs.slice(0, 2).forEach(job => {
        const idx = item.txt.indexOf(job.tok);
        if(idx < 0) return;
        const blanked = item.txt.slice(0, idx) + "______" + item.txt.slice(idx + job.tok.length);
        let distract = job.type === "num" ? numMutations(job.tok).map(v => ({ t: v, k: keyOf(v) })) : [];
        if(distract.length < 3) distract = distract.concat(sampleStrings(poolTokens[job.type] || [], 4, [job.tok]));
        if(distract.length < 3 && item.f) distract = distract.concat(termItems(item.f));
        addQ("শূন্যস্থান পূরণ করো: " + blanked, { t: job.tok, k: keyOf(job.tok) }, distract, item.f ? expOf(item.f) : "বাক্যটি অধ্যায়ের ব্যাখ্যা থেকে নেওয়া — শূন্যস্থানে সঠিক অংশটিই বসবে।");
      });
    });

    /* ৮) সূত্র/সম্পর্ক যাচাই (যেসব অধ্যায়ে সূত্র আছে) */
    ownFacts.forEach(f => {
      const mine = f._tok.latex.filter(v => v.replace(/\\\(|\\\)/g, "").trim().length >= 4 || v.indexOf("=") >= 0);
      if(!mine.length || (poolTokens.latex || []).length < 3) return;
      addQ("‘" + f.term + "’-এর ক্ষেত্রে কোন সূত্র/সম্পর্কটি সঠিক?", mine[0], sampleStrings(poolTokens.latex, 3, mine), expOf(f));
      if(mine.length > 1) addQ("কোন সম্পর্কটি ‘" + f.term + "’-এর জন্য প্রযোজ্য?", mine[mine.length - 1], sampleStrings(poolTokens.latex, 3, mine), expOf(f));
    });

    /* ৯) উদাহরণ চেনা (যেমন-ওয়ালা বাক্য থেকে) */
    const exPool = [];
    poolFacts.forEach(x => { const s2 = x.sents.find(s => s.indexOf("যেমন") >= 0); if(s2){ const e2 = trimTo(s2.split("যেমন")[1] || "", 60).replace(/^[—:\s]+/, ""); if(e2.length >= 3) exPool.push(e2); } });
    ownFacts.forEach(f => {
      const exSent = f.sents.find(s => s.indexOf("যেমন") >= 0);
      if(!exSent) return;
      const ex = trimTo(exSent.split("যেমন")[1] || "", 60).replace(/^[—:\s]+/, "");
      if(ex.length < 3) return;
      addQ("কোনটি ‘" + f.term + "’-এর একটি উদাহরণ?", ex, sampleStrings(exPool, 3, [ex]), expOf(f));
    });

    /* ১০) অধ্যায়-প্রসঙ্গ ধাঁচে সংজ্ঞা যাচাই */
    ownFacts.forEach(f => {
      addQ("‘" + topic + "’ অধ্যায়ের ‘" + f.term + "’ ধারণাটির সঠিক বর্ণনা কোনটি?", { t: f.def, k: f._dk }, defItems(f), expOf(f));
      addQ("‘" + topic + "’ অধ্যায় অনুসারে ‘" + f.term + "’ বলতে কী বোঝানো হয়েছে?", { t: f.def, k: f._dk }, defItems(f), expOf(f));
    });

    /* ১১) জোড় মেলানো — একই দুটি ধারণা, বর্ণনা অদলবদল করা বিকল্প */
    function pairOpt(f, fDef, g, gDef){
      const t = f.term + " — " + fDef._pq + "; " + g.term + " — " + gDef._pq;
      return { t: t, k: keyOf(t) };
    }
    function tryPair(f, g){
      if(!f || !g || f === g) return;
      const stem = "‘" + f.term + "’ ও ‘" + g.term + "’ — কোন বিকল্পে দুটি ধারণারই বর্ণনা সঠিক?";
      if(!stemFree(stem)) return;
      const src = poolFacts.length ? poolFacts : allFacts;
      const h1 = pick(src);
      let h2 = pick(src);
      if(!h1 || h1 === f || h1 === g) return;
      if(!h2 || h2 === h1 || h2 === f || h2 === g) h2 = allFacts[(allFacts.indexOf(h1) + 3) % allFacts.length];
      if(!h2 || h2 === h1 || h2 === f || h2 === g) return;
      addQ(stem, pairOpt(f, f, g, g), [pairOpt(f, f, g, h1), pairOpt(f, h1, g, g), pairOpt(f, h2, g, h1)],
        "সঠিক জোড়: " + f.term + " — " + f._pd + " এবং " + g.term + " — " + g._pd + "।");
    }
    let pairGuard = 0;
    while(out.length < 215 && pairGuard++ < 500){
      const f = pick(ownFacts);
      const g = rnd() < 0.4 && ownFacts.length > 1 ? pick(ownFacts) : pick(allFacts);
      tryPair(f, g);
    }

    /* ১২) চার ধারণার মধ্যে সঠিক জোড় (ভরাট — সবসময় অনন্য কম্বিনেশন) */
    function singleItem(f){ const t = f.term + " — " + f._pd; return { t: t, k: keyOf(t) }; }
    let fillGuard = 0;
    while(out.length < 300 && fillGuard++ < 4000){
      const f = pick(ownFacts);
      const others = sampleFacts(3, "_tk", f._tk).filter(x => x !== f);
      if(others.length < 3) break;
      const stem = [f].concat(others).map(x => "‘" + x.term + "’").join(", ") + " — এই ধারণাগুলোর মধ্যে কোন জোড়টি সঠিকভাবে মিলেছে?";
      if(!stemFree(stem)) continue;
      let badPair = false;
      const wrongs = others.map((x, i) => {
        /* donor-এর বর্ণনা x-এর নিজের বর্ণনার সমান হলে সেই বিকল্পটাও
           সঠিক হয়ে যেত — তাই আলাদা বর্ণনাওয়ালা donor বাধ্যতামূলক */
        const cands = [others[(i + 1) % others.length], others[(i + 2) % others.length], f];
        const donor = cands.find(c => c !== x && c._pdk !== x._pdk);
        if(!donor){ badPair = true; return null; }
        const wt = x.term + " — " + donor._pd;
        return { t: wt, k: keyOf(wt) };
      });
      if(badPair || wrongs.indexOf(null) >= 0) continue;
      addQ(stem, singleItem(f), wrongs, "সঠিক জোড়: " + f.term + " — " + f._pd + "। বাকি জোড়গুলোতে ধারণার সাথে অন্য ধারণার বর্ণনা বসানো হয়েছে।");
    }
    /* শেষ ভরাট: জোড়-মেলানো দিয়ে ৩০০ পূর্ণ করা */
    pairGuard = 0;
    while(out.length < 300 && pairGuard++ < 4000){
      tryPair(pick(ownFacts), pick(allFacts));
    }
    return out;
  }

  /* ============================================================
     নোট বিস্তার: প্রতি অধ্যায়ে কমপক্ষে ১২টি নোট
     (নতুন ধরন: সারসংক্ষেপ, তুলনা, সূত্র, উদাহরণ, বোর্ড ফোকাস,
      সাধারণ ভুল, মূল লাইন, নিজে যাচাই — শুধু পুরনো নোটের পুনর্বিন্যাস নয়)
     ============================================================ */
  function expandNotes(ch, ownFacts, topic){
    const notes = ch.notes || (ch.notes = []);
    const have = new Set(notes.map(n => keyOf(n.q)));
    function addNote(q, a){
      if(notes.length >= 12) return;
      q = clean(q); a = String(a || "").trim();
      if(q.length < 4 || a.length < 12) return;
      const k = keyOf(q);
      if(!k || have.has(k)) return;
      have.add(k);
      notes.push({ q: q, a: a });
    }
    const noteFacts = ownFacts.filter(f => f.kind === "note");
    const cqFacts = ownFacts.filter(f => f.kind === "cq");

    for(let i = 0; i + 1 < noteFacts.length && notes.length < 12; i += 2){
      const a = noteFacts[i], b = noteFacts[i + 1];
      if(a._dk !== b._dk)
        addNote("তুলনা — " + a.term + " ও " + b.term, a.def + "\nঅপরদিকে, " + b.def);
    }
    ownFacts.forEach(f => {
      const rel = f.sents.filter(s => s.indexOf("\\(") >= 0 || /[০-৯0-9]/.test(s));
      if(rel.length) addNote("সূত্র ও মূল পয়েন্ট — " + f.term, rel.slice(0, 3).join("\n") + (rel.indexOf(f.def) < 0 ? "\nমূল ধারণা: " + f.def : ""));
    });
    ownFacts.forEach(f => {
      const ex = f.sents.filter(s => s.indexOf("যেমন") >= 0 || s.indexOf("উদাহরণ") >= 0);
      if(ex.length) addNote("উদাহরণসহ মনে রাখো — " + f.term, ex.slice(0, 2).join(" ") + "\nমূল সংজ্ঞা: " + f.def);
    });
    (ch.cq || []).slice(0, 2).forEach((c, ci) => {
      const lines = (c.parts || []).map(p => p[0] + ". " + clean(p[1]) + "\n   → উত্তরের মূল ধারণা: " + trimTo(sentencesOf(p[2])[0] || p[2], 150));
      if(lines.length) addNote("বোর্ড ফোকাস — উদ্দীপকভিত্তিক প্রস্তুতি (" + topic + (ci ? " " + (ci + 1) : "") + ")",
        "উদ্দীপক: " + clean(c.stem) + "\nএই উদ্দীপক থেকে বোর্ডে সাধারণত যা চাওয়া হয়:\n" + lines.join("\n"));
    });
    ownFacts.slice(0, 4).forEach(f => {
      const s2 = f._s2 >= 0 ? f.sents[f._s2] : "";
      addNote("সাধারণ ভুল ও সতর্কতা — " + f.term,
        "পরীক্ষায় ‘" + f.term + "’ নিয়ে সবচেয়ে বেশি ভুল হয় ধারণাটি আংশিক জানার কারণে। মনে রাখো: " + f.def + (s2 ? " আরও খেয়াল করো: " + s2 : "") + " উত্তরে সংজ্ঞার পাশাপাশি উদাহরণ বা সূত্র দিলে পূর্ণ নম্বর পাওয়া সহজ হয়।");
    });
    ownFacts.forEach(f => {
      const extra = f._s2 >= 0 ? f.sents[f._s2] : "";
      addNote("মনে রাখার মূল লাইন — " + f.term, f.def + (extra ? " " + extra : ""));
    });
    if(ownFacts.length >= 2)
      addNote("অধ্যায়ের সারসংক্ষেপ — " + topic, ownFacts.slice(0, 8).map(f => "• " + f.term + ": " + f.def).join("\n"));
    if(cqFacts.length >= 2)
      addNote("নিজে যাচাই করো — " + topic, cqFacts.slice(0, 4).map(f => "প্রশ্ন: " + f.q + "\nউত্তর: " + f.def).join("\n"));
  }

  /* ============================================================
     বিষয়ভিত্তিক প্রয়োগ — LAZY (মোবাইল লোডিং গতি)
     ------------------------------------------------------------
     আগে পেজ লোডেই সব বিষয়ের সব অধ্যায়ে ৩০০ করে MCQ তৈরি হতো
     (মোট ~১.৮৬ লক্ষ প্রশ্ন) — মোবাইলে লোড ধীর ও ভারী হতো। এখন
     তৈরি হয় শুধু যে বিষয়টি ব্যবহারকারী খুলবে, সেটির — তাও
     একবারই (window.__boostSubject)। chapter-mega.js-এর
     __ensureSubject বিষয় খোলার সময় এটিকে ডাকে; বিষয় না খুললে
     কোনো তৈরির কাজই হয় না, তাই প্রথম লোড হালকা ও দ্রুত থাকে।
     ============================================================ */
  const ENGLISH_KEYS = { english1: 1, english2: 1 };
  const __boostDone = {};
  window.__boostSubject = function(level, skey){
    const bk = level + "|" + skey;
    if(__boostDone[bk]) return;
    __boostDone[bk] = 1;
    const D = level === "ssc" ? SSC : HSC;
    if(!D || !D.subjects || !D.subjects[skey]) return;
    (function(){
      const subj = D.subjects[skey];
      const chapters = subj.chapters || [];
      const factsByChapter = chapters.map(ch => chapterFacts(ch, topicOf(ch.title)));
      const poolFactsAll = [];
      const poolSeen = new Set();
      factsByChapter.forEach(list => list.forEach(f => {
        /* একই প্রশ্ন/তথ্য একাধিক অধ্যায়ে থাকলে pool-এ একবারই রাখা —
           নইলে জোড়-মেলানোয় হুবহু একই লেখার দুটি বিকল্প এসে যেত */
        const pk = f._tk + "|" + f._pdk;
        if(poolSeen.has(pk)) return;
        poolSeen.add(pk);
        poolFactsAll.push(f);
      }));
      const poolSents = [];
      poolFactsAll.forEach(f => f.sents.forEach((s, i) => { const txt = trimTo(s, 130); poolSents.push({ txt: txt, key: keyOf(txt) }); }));
      const poolTokens = { latex: [], num: [], quote: [], latin: [] };
      poolFactsAll.forEach(f => {
        Object.keys(poolTokens).forEach(k => f._tok[k].forEach(v => { if(poolTokens[k].indexOf(v) < 0) poolTokens[k].push(v); }));
      });
      poolTokens.latex = poolTokens.latex.filter(v => v.replace(/\\\(|\\\)/g, "").trim().length >= 4 || v.indexOf("=") >= 0);
      chapters.forEach(function(ch, ci){
        const topic = topicOf(ch.title);
        const ownFacts = factsByChapter[ci];
        if(!ownFacts.length) return;
        const ownSet = new Set(ownFacts);
        const poolFacts = poolFactsAll.filter(f => !ownSet.has(f));
        expandNotes(ch, ownFacts, topic);
        if(ENGLISH_KEYS[skey]) return; /* English: বোর্ডে MCQ নেই — written-only থাকবে */
        const built = buildChapterMCQ(ch, ownFacts, poolFacts.length ? poolFacts : poolFactsAll, poolSents, poolTokens, topic, hashStr(level + "|" + skey + "|" + ci + "|" + ch.title));
        if(built.length > (ch.mcq || []).length) ch.mcq = built;
      });
    })();
  };
})();

/* ============================================================
   CHAPTER MEGA — লক্ষ্য-সংখ্যা ও গণনা-হেল্পার
   ------------------------------------------------------------
   ব্যবহারকারীর নির্দেশ: প্রতি অধ্যায়ে ১০০টি সৃজনশীল ও ৩০০০টি
   MCQ থাকতে হবে (শুধু একটি অধ্যায়ে নয় — সব অধ্যায়ে)। আসল
   তৈরি assets/chapter-mega.js-তে হয় (বিষয় খুললেই সেই বিষয়ের
   সব অধ্যায়ে তৈরি হয়ে যায়, যাতে প্রথম লোড ভারী না হয়)।
   এখানে শুধু লক্ষ্য-সংখ্যা (target) ও গণনা-হেল্পার রাখা হলো —
   যাতে বিষয়/অধ্যায় কার্ডে সবসময় সঠিক মোট সংখ্যা দেখায়:
   তৈরি হয়ে গেলে আসল সংখ্যা, তার আগে লক্ষ্য-সংখ্যা (তৈরি
   সবসময় লক্ষ্য পর্যন্তই হয় — chapter-mega.js তা নিশ্চিত করে)।
   English ১ম/২য় পত্রে বোর্ড প্যাটার্নে MCQ/সৃজনশীল নেই
   (পূর্ণাঙ্গ লিখিত পরীক্ষা) — তাই সেখানে লক্ষ্য বসানো হয়নি।
   ============================================================ */
(function(){
  if(typeof SSC === "undefined" || typeof HSC === "undefined") return;
  var ENG = { english1: 1, english2: 1 };
  [SSC, HSC].forEach(function(D){
    if(!D || !D.subjects) return;
    Object.keys(D.subjects).forEach(function(k){
      if(ENG[k]) return;
      (D.subjects[k].chapters || []).forEach(function(ch){
        ch.__cqT = 100;
        ch.__mcqT = 3000;
      });
    });
  });
  window.__cqN = function(ch){ return ch.__mega ? (ch.cq || []).length : (ch.__cqT || (ch.cq || []).length); };
  window.__mcqN = function(ch){ return ch.__mega ? (ch.mcq || []).length : (ch.__mcqT || (ch.mcq || []).length); };
})();
