/* ============================================================
   অতিরিক্ত সুবিধা: গ্লোবাল সার্চ · কাউন্টডাউন ·
   GPA/যোগ্যতা চেকার · ডেডলাইন
   ------------------------------------------------------------
   ১) গ্লোবাল সার্চ: সব বিষয়, অধ্যায়, নোটের প্রশ্ন, ভর্তি/
      মেডিকেল প্রশ্নব্যাংক এবং বিগত বছরের আসল প্রশ্নপত্র
      (সালসহ — যেমন "medical 2024 question") একটিমাত্র সার্চ
      বক্সে খোঁজা যায়। ইনডেক্স তৈরি হয় প্রথমবার সার্চ
      বক্সে লিখলেই (lazy)।
   ২) কাউন্টডাউন: আসন্ন বড় পরীক্ষাগুলোর লাইভ কাউন্টডাউন।
   ৩) GPA ক্যালকুলেটর ও এলিজিবিলিটি চেকার: SSC/HSC GPA দিলেই
      কোন কোন বিশ্ববিদ্যালয়ে আবেদনের যোগ্য তা এক ক্লিকে —
      নিয়মগুলো এই সাইটেরই যাচাইকৃত ভর্তি-তথ্য (সার্কুলার) থেকে।
   ৪) ডেডলাইন: ভর্তির গুরুত্বপূর্ণ তারিখ কাছাকাছি এলে নোটিশ।
   (আগের অগ্রগতি-কার্ডটি ব্যবহারকারীর নির্দেশে বাদ দেওয়া
   হয়েছে — ওই কার্ড, অধ্যায়ের "পড়া শেষ" টগল ও স্কোর-রেকর্ড
   আর নেই।)
   ============================================================ */
(function(){
  "use strict";
  function $(s, r){ return (r || document).querySelector(s); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]; }); }
  function toBn(n){ try { return window.toBn ? window.toBn(n) : String(n); } catch(e){ return String(n); } }

  /* ---------------- স্থায়ী সংরক্ষণ (localStorage) ---------------- */
  var LS_OK = false;
  try { localStorage.setItem("__sh_t", "1"); localStorage.removeItem("__sh_t"); LS_OK = true; } catch(e){ LS_OK = false; }
  function lsGet(k){ if(!LS_OK) return null; try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch(e){ return null; } }
  function lsSet(k, v){ if(!LS_OK) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }

  /* -------- পেজভিত্তিক প্র্যাকটিসের উত্তরও localStorage-এ --------
     PAGED তালিকা key দিয়ে deterministic (seeded) — তাই শুধু
     উত্তর ও পেজ নম্বর রাখলেই রিলোডের পর হুবহু ফিরে আসে। */
  var PAGED_SAVE = lsGet("shPrepPagedV1") || {};
  var pagedSaveTimer = null;
  function persistPaged(){
    try {
      if(typeof PAGED === "undefined") return;
      var out = {};
      Object.keys(PAGED).forEach(function(k){
        var st = PAGED[k];
        if(st && st.answers && Object.keys(st.answers).length) out[k] = { answers: st.answers, page: st.page || 1 };
      });
      lsSet("shPrepPagedV1", out);
    } catch(e) {}
  }
  function schedulePersistPaged(){ clearTimeout(pagedSaveTimer); pagedSaveTimer = setTimeout(persistPaged, 700); }
  function wrapPaged(){
    try {
      var orig = window.pagedState;
      if(typeof orig !== "function" || orig.__lsWrapped) return;
      var w = function(key, pool, limit){
        var isNew = !(typeof PAGED !== "undefined" && PAGED[key]);
        var st = orig.apply(this, arguments);
        try {
          if(isNew && PAGED_SAVE[key]){ st.answers = PAGED_SAVE[key].answers || {}; st.page = PAGED_SAVE[key].page || 1; }
        } catch(e) {}
        return st;
      };
      w.__lsWrapped = true;
      window.pagedState = w;
    } catch(e) {}
    document.addEventListener("click", function(e){ if(e.target && e.target.closest && e.target.closest(".optbtn, [data-pg], [data-pgjump]")) schedulePersistPaged(); }, true);
    window.addEventListener("beforeunload", persistPaged);
  }

  /* ---------------- গ্লোবাল সার্চ ----------------
     আগের সার্চ পুরো লেখাটি হুবহু মিলিয়ে খুঁজত — তাই
     "medical 2024 question"-এর মতো স্বাভাবিক খোঁজে "কিছু
     পাওয়া যায়নি" আসত। এখন সার্চ:
     (১) খোঁজকে শব্দে শব্দে ভাগ করে প্রতিটি শব্দ মিলিয়ে
         স্কোর দেয় (সব শব্দ না মিললেও কাছাকাছি ফল আসে),
     (২) English ↔ বাংলা প্রতিশব্দ দুই দিকেই মেলায়
         (medical = মেডিকেল, question = প্রশ্ন, paper =
         প্রশ্নপত্র, admission = ভর্তি…),
     (৩) বাংলা সংখ্যা (২০২৪) ইংরেজি সংখ্যায় (2024) বদলে
         সাল মেলায়,
     (৪) বিগত বছরের আসল প্রশ্নপত্র (REAL_PAPERS) ও সাইটের
         প্রধান অংশগুলোও ইনডেক্সে থাকে — তাই সালসহ খুঁজলে
         সেই সালের পেপার সবার আগে আসে, আর তাতে ক্লিক করলে
         ঠিক সেই সালের প্রশ্নপত্রের জায়গাটি খুলে যায়। */
  var IDX = null;
  var SYN = {
    medical: ["মেডিকেল", "mbbs", "bds"], mbbs: ["মেডিকেল", "medical"], bds: ["মেডিকেল", "medical"],
    question: ["প্রশ্ন", "প্রশ্নপত্র", "paper"], questions: ["প্রশ্ন", "প্রশ্নপত্র", "paper"],
    paper: ["প্রশ্নপত্র", "প্রশ্ন", "question"], papers: ["প্রশ্নপত্র", "প্রশ্ন", "question"],
    admission: ["ভর্তি", "admission"], university: ["বিশ্ববিদ্যালয়", "ভর্তি"], varsity: ["বিশ্ববিদ্যালয়", "ভর্তি"],
    quran: ["কুরআন", "কোরআন"], koran: ["কুরআন"], surah: ["সূরা"], tilawat: ["তিলাওয়াত"],
    routine: ["রুটিন", "সময়সূচি"], model: ["মডেল"], test: ["টেস্ট", "পরীক্ষা"], exam: ["পরীক্ষা", "টেস্ট"],
    practice: ["প্র্যাকটিস"], solver: ["সলভার"], solve: ["সলভার"],
    du: ["ঢাকা বিশ্ববিদ্যালয়"], buet: ["বুয়েট"], mcq: ["এমসিকিউ", "বহুনির্বাচনি"], cq: ["সৃজনশীল"],
    photosynthesis: ["সালোকসংশ্লেষণ"], respiration: ["শ্বসন"], newton: ["নিউটন"], ohm: ["ওহম"],
    gravity: ["মহাকর্ষ", "অভিকর্ষ"], velocity: ["বেগ"], acceleration: ["ত্বরণ"], force: ["বল"],
    energy: ["শক্তি"], atom: ["পরমাণু"], molecule: ["অণু"], cell: ["কোষ"], dna: ["ডিএনএ"],
    protein: ["প্রোটিন", "আমিষ"], enzyme: ["এনজাইম"], acid: ["এসিড", "অম্ল"], algebra: ["বীজগণিত"],
    geometry: ["জ্যামিতি"], trigonometry: ["ত্রিকোণমিতি"], calculus: ["ক্যালকুলাস"], logarithm: ["লগারিদম"],
    triangle: ["ত্রিভুজ"], circle: ["বৃত্ত"], angle: ["কোণ"], equation: ["সমীকরণ"], fraction: ["ভগ্নাংশ"],
    percentage: ["শতকরা"], profit: ["লাভ"], interest: ["সুদ", "মুনাফা"], constitution: ["সংবিধান"],
    liberation: ["মুক্তিযুদ্ধ"], ecosystem: ["বাস্তুতন্ত্র"], climate: ["জলবায়ু"], vitamin: ["ভিটামিন"],
    blood: ["রক্ত"], heart: ["হৃদপিণ্ড", "হৃৎপিণ্ড"], brain: ["মস্তিষ্ক"], light: ["আলো"], sound: ["শব্দ"],
    electricity: ["বিদ্যুৎ"], magnet: ["চুম্বক"], oxygen: ["অক্সিজেন"], hydrogen: ["হাইড্রোজেন"],
    carbon: ["কার্বন"], nitrogen: ["নাইট্রোজেন"], hormone: ["হরমোন"], bacteria: ["ব্যাকটেরিয়া"],
    virus: ["ভাইরাস"], earth: ["পৃথিবী"], moon: ["চাঁদ"], sun: ["সূর্য"], river: ["নদী"], capital: ["রাজধানী"],
    bangla: ["বাংলা"], english: ["ইংরেজি"], math: ["গণিত"], mathematics: ["গণিত"],
    physics: ["পদার্থবিজ্ঞান"],
    chemistry: ["রসায়ন"], biology: ["জীববিজ্ঞান"], ict: ["আইসিটি", "তথ্য ও যোগাযোগ প্রযুক্তি"],
    accounting: ["হিসাববিজ্ঞান"], finance: ["ফিন্যান্স", "অর্থায়ন"], economics: ["অর্থনীতি"],
    civics: ["পৌরনীতি"], logic: ["যুক্তিবিদ্যা"], history: ["ইতিহাস"], geography: ["ভূগোল"],
    dakhil: ["দাখিল"], alim: ["আলিম"], madrasa: ["মাদ্রাসা", "দাখিল", "আলিম"],
    hadis: ["হাদিস"], fiqh: ["ফিকহ"], arabic: ["আরবি"], statistics: ["পরিসংখ্যান"],
    agriculture: ["কৃষি"], sociology: ["সমাজবিজ্ঞান"], psychology: ["মনোবিজ্ঞান"]
  };
  var SYN_REV = {};
  Object.keys(SYN).forEach(function(k){ SYN[k].forEach(function(v){ (SYN_REV[v] = SYN_REV[v] || []).push(k); }); });
  function sNorm(x){
    return String(x == null ? "" : x).toLowerCase().replace(/[০-৯]/g, function(d){ return "০১২৩৪৫৬৭৮৯".indexOf(d); });
  }
  function sTokens(q){
    return sNorm(q).split(/[\s\-_,.।;:'"()\/\\]+/).filter(function(w){ return w.length > 0; });
  }
  function tokenVariants(tok){
    var out = [tok];
    (SYN[tok] || []).forEach(function(v){ if(out.indexOf(v) < 0) out.push(v); });
    (SYN_REV[tok] || []).forEach(function(v){ if(out.indexOf(v) < 0) out.push(v); });
    return out;
  }
  function buildIndex(){
    IDX = [];
    function push(e){ IDX.push(e); }
    /* প্রধান অংশগুলো */
    push({ type: "অংশ", text: "পবিত্র কুরআন — সব ১১৪ সূরা, আরবি পাঠ, বাংলা অর্থ ও তিলাওয়াত", kw: "quran koran surah tilawat কুরআন কোরআন সূরা তিলাওয়াত আরবি", view: "quran", rank: 1 });
    push({ type: "অংশ", text: "পরীক্ষার রুটিন — SSC, HSC ও ভর্তি", kw: "routine রুটিন সময়সূচি schedule ssc hsc exam", view: "routine", rank: 1 });
    push({ type: "অংশ", text: "মেডিকেল (MBBS/BDS) প্রস্তুতি — MCQ, বিগত বছরের প্রশ্ন ও মডেল টেস্ট", kw: "medical মেডিকেল mbbs bds admission ভর্তি question প্রশ্ন", view: "medical", rank: 1 });
    push({ type: "অংশ", text: "বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি — MCQ ও বিগত বছরের প্রশ্ন", kw: "admission university varsity ভর্তি বিশ্ববিদ্যালয় question প্রশ্ন du buet", view: "admission", rank: 1 });
    push({ type: "অংশ", text: "মডেল টেস্ট — Check Your Brain", kw: "model test exam মডেল টেস্ট পরীক্ষা mcq", view: "exam", rank: 1 });
    push({ type: "অংশ", text: "প্রশ্ন সলভার — যেকোনো প্রশ্নের বিস্তারিত উত্তর", kw: "solver সলভার question প্রশ্ন answer উত্তর solve", view: "solver", rank: 1 });
    push({ type: "অংশ", text: "প্র্যাকটিস — বোর্ড প্যাটার্নে সৃজনশীল ও MCQ", kw: "practice প্র্যাকটিস mcq cq board বোর্ড", view: "practice", rank: 1 });
    try {
      ["ssc", "hsc"].forEach(function(level){
        var D = DATA[level]; if(!D || !D.subjects) return;
        var lvlName = level === "ssc" ? "SSC এসএসসি দাখিল" : "HSC এইচএসসি আলিম";
        Object.keys(D.subjects).forEach(function(k){
          var s = D.subjects[k];
          push({ type: "বিষয়", text: s.name + " (" + (level === "ssc" ? "SSC" : "HSC") + ")", kw: lvlName, level: level, skey: k, ci: null, rank: 2 });
          (s.chapters || []).forEach(function(ch, ci){
            push({ type: "অধ্যায়", text: ch.title + " — " + s.name, kw: lvlName + " " + s.name, level: level, skey: k, ci: ci, rank: 3 });
            (ch.notes || []).forEach(function(n){
              if(n && n.q) push({ type: "নোট", text: n.q, kw: lvlName + " " + s.name + " প্রশ্ন question উত্তর answer", level: level, skey: k, ci: ci, rank: 4 });
            });
          });
        });
      });
      if(typeof ADMISSION_BANK !== "undefined") ADMISSION_BANK.forEach(function(q){
        if(q && q.q) push({ type: "ভর্তি MCQ", text: q.q, kw: "ভর্তি admission university বিশ্ববিদ্যালয় question প্রশ্ন mcq " + (q.u || "") + " " + (q.s || ""), level: "admission", skey: null, ci: null, rank: 4 });
      });
      if(typeof MEDICAL_BANK !== "undefined") MEDICAL_BANK.forEach(function(q){
        if(q && q.q) push({ type: "মেডিকেল MCQ", text: q.q, kw: "মেডিকেল medical mbbs bds ভর্তি admission question প্রশ্ন mcq " + (q.s || ""), level: "medical", skey: null, ci: null, rank: 4 });
      });
      /* বিগত বছরের আসল প্রশ্নপত্র — সালসহ খুঁজলেই যেন পাওয়া যায় */
      if(typeof REAL_PAPERS !== "undefined") REAL_PAPERS.forEach(function(pp){
        if(!pp || !pp.label) return;
        var yrs = pp.years && pp.years.length ? pp.years : (pp.year ? [pp.year] : []);
        var kindKw = pp.kind === "medical" ? "মেডিকেল medical mbbs bds ভর্তি admission"
          : (pp.kind === "admission" || pp.kind === "admission-du") ? "ভর্তি admission university বিশ্ববিদ্যালয়"
          : pp.kind === "ssc" ? "বোর্ড board ssc এসএসসি"
          : pp.kind === "hsc" ? "বোর্ড board hsc এইচএসসি"
          : (pp.kind === "dakhil" || pp.kind === "alim") ? "বোর্ড board madrasa মাদ্রাসা দাখিল আলিম"
          : "বোর্ড board";
        yrs.forEach(function(y){
          /* সরিয়ে দেওয়া ৪৭টি মাদ্রাসা সাল×বিষয় কম্বো গ্লোবাল সার্চের
             ফলাফল/সাজেশনেও আসবে না (index-এই ঢুকবে না)। */
          try {
            if(typeof isMadrasaGap === "function"){
              if(pp.kind === "dakhil" && isMadrasaGap("ssc", y, pp.skey)) return;
              if(pp.kind === "alim" && isMadrasaGap("hsc", y, pp.skey)) return;
            }
          } catch(e) {}
          push({ type: "আসল প্রশ্নপত্র", text: pp.label, kw: kindKw + " question paper প্রশ্ন প্রশ্নপত্র " + y + " " + (pp.uni || "") + " " + (pp.src || "") , paper: true, kind: pp.kind, year: y, skey: pp.skey || null, rank: 0 });
        });
      });
    } catch(e) { IDX = IDX || []; }
  }
  function gotoResult(r){
    try {
      if(r.paper){
        var y = String(r.year);
        if(r.kind === "medical"){
          if(typeof medState !== "undefined"){ medState.tab = "past"; medState.pastYear = y; medState.pastSubject = "সব"; }
          window.showView && showView("medical");
          if(typeof renderMedical === "function") renderMedical();
          var go = document.getElementById("med-past-go");
          if(go) go.click();
          return;
        }
        if(r.kind === "admission" || r.kind === "admission-du"){
          if(typeof admState !== "undefined"){ admState.tab = "past"; try { admState.pastYear = y; } catch(e2){} }
          window.showView && showView("admission");
          if(typeof renderAdmission === "function") renderAdmission();
          window.scrollTo && window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        var lvl = (r.kind === "hsc" || r.kind === "alim") ? "hsc" : "ssc";
        if(typeof prepState !== "undefined"){
          var pst = prepState[lvl];
          pst.mode = "past"; pst.pastYear = y;
          if(r.skey) pst.pastSubject = r.skey;
          if(r.kind === "dakhil" || r.kind === "alim") pst.group = "madrasa";
        }
        window.showView && showView(lvl);
        if(typeof renderPrep === "function") renderPrep(lvl);
        window.scrollTo && window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if(r.view){
        window.showView && showView(r.view);
        if(r.view === "quran" && typeof window.renderQuran === "function") window.renderQuran();
        window.scrollTo && window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if(r.level === "admission"){ window.showView && showView("admission"); return; }
      if(r.level === "medical"){ window.showView && showView("medical"); return; }
      var st = prepState[r.level];
      st.mode = "chapters"; st.subject = r.skey; st.chapter = (r.ci == null ? null : r.ci); st.tab = "notes"; st.cqPage = 1;
      if(window.__ensureSubject) window.__ensureSubject(r.level, r.skey);
      window.showView && showView(r.level);
      window.renderPrep && renderPrep(r.level);
      window.scrollTo && window.scrollTo({ top: 0, behavior: "smooth" });
    } catch(e) {}
  }
  function wireSearch(){
    var inp = document.getElementById("global-search");
    var box = document.getElementById("search-results");
    if(!inp || !box) return;
    inp.addEventListener("input", function(){
      var q = inp.value.trim();
      if(q.length < 2){ box.innerHTML = ""; return; }
      if(!IDX) buildIndex();
      var toks = sTokens(q);
      if(!toks.length){ box.innerHTML = ""; return; }
      var yearTok = null;
      toks.forEach(function(t){ if(/^(19|20)\d{2}$/.test(t)) yearTok = t; });
      var varSets = toks.map(tokenVariants);
      var scored = [];
      for(var i = 0; i < IDX.length; i++){
        var e = IDX[i];
        var hay = sNorm(e.text + " " + (e.kw || ""));
        var matched = 0, nonYearMatched = 0, nonYearTotal = 0, yearHit = false;
        for(var t = 0; t < toks.length; t++){
          var isYear = /^(19|20)\d{2}$/.test(toks[t]);
          if(!isYear) nonYearTotal++;
          var hit = false;
          if(isYear && e.paper){
            /* প্রশ্নপত্রের সাল মিলবে শুধু ওই পেপারের নিজের সালের
               সাথে — লেবেলে অন্য সালের লেখা (যেমন “২০২৪-২৫
               শিক্ষাবর্ষ” বা “২০২২, ২০২৩ ও ২০২৪ সালের সংকলন”)
               থাকলেই যেন ভুল সালের পেপার না আসে। */
            hit = String(e.year) === toks[t];
          } else {
            for(var v = 0; v < varSets[t].length; v++){ if(hay.indexOf(varSets[t][v]) >= 0){ hit = true; break; } }
          }
          if(hit){ matched++; if(isYear) yearHit = true; else nonYearMatched++; }
        }
        if(!matched) continue;
        /* সাল দেওয়া থাকলে: সেই সালের ফলই আগে; সাল না-মেলা
           ফল শুধু তখনই আসবে যখন বাকি সব শব্দ মিলেছে।
           প্রশ্নপত্র নির্দিষ্ট নথি — সালসহ খুঁজলে সাল ও বাকি
           সব শব্দ (যেমন medical) দুটোই মিলতে হবে, নইলে অন্য
           ক্যাটাগরির একই সালের পেপারে ফল ভরে যেত। */
        var ok;
        if(yearTok && e.paper) ok = yearHit && nonYearMatched === nonYearTotal && nonYearTotal > 0;
        else if(yearTok) ok = yearHit ? (matched >= Math.min(2, toks.length)) : (nonYearTotal > 0 && nonYearMatched === nonYearTotal && toks.length > 1);
        else ok = matched >= (toks.length <= 2 ? toks.length : toks.length - 1);
        if(!ok) continue;
        var score = matched * 10 + nonYearMatched * 5 - (e.rank || 4);
        if(yearTok && (e.paper ? yearHit : hay.indexOf(yearTok) >= 0)) score += 50;
        if(hay.indexOf(sNorm(q)) >= 0) score += 30;
        scored.push({ e: e, score: score });
      }
      scored.sort(function(a, b){ return b.score - a.score; });
      /* একই লেখার ফল একবারই — বহু-সালের সংকলন-পেপার সালপ্রতি
         আলাদা এন্ট্রি হলেও লেবেল একই (লেবেলেই সব সাল লেখা থাকে),
         তাই dedupe শুধু type+লেখা দিয়ে; সালসহ খুঁজলে ফিল্টারই
         ঠিক সালের এন্ট্রিটিকে রেখে দেয়। */
      var seenHit = {};
      var hits = [];
      for(var si = 0; si < scored.length && hits.length < 30; si++){
        var se = scored[si].e;
        var skey = se.type + "|" + se.text;
        if(seenHit[skey]) continue;
        seenHit[skey] = 1;
        hits.push(se);
      }
      if(!hits.length){ box.innerHTML = '<p class="note-txt" style="margin:8px 0 0">কিছু পাওয়া যায়নি — বানান বদলে বা ছোট শব্দ দিয়ে আবার চেষ্টা করো। যেমন: medical 2024 question, physics, ত্রিকোণমিতি।</p>'; return; }
      box.innerHTML = hits.map(function(h, i){
        return '<button class="chipbtn" style="display:block;width:100%;text-align:left;margin-top:6px" data-sr="' + i + '"><small>' + esc(h.type) + '</small><br/>' + esc(h.text.slice(0, 110)) + '</button>';
      }).join("");
      Array.prototype.forEach.call(box.querySelectorAll("[data-sr]"), function(b){
        b.addEventListener("click", function(){ gotoResult(hits[parseInt(b.getAttribute("data-sr"), 10)]); });
      });
    });
  }

  /* ---------------- কাউন্টডাউন টাইমার ---------------- */
  var CD_TARGETS = [
    { name: "মেডিকেল (MBBS/BDS) ভর্তি পরীক্ষা", at: "2026-12-18T10:00:00+06:00" },
    { name: "SSC পরীক্ষা ২০২৭ শুরু", at: "2027-03-14T10:00:00+06:00" },
    { name: "KUET ভর্তি পরীক্ষা", at: "2027-01-08T10:00:00+06:00" },
    { name: "CUET ভর্তি পরীক্ষা (সম্ভাব্য)", at: "2027-01-23T10:00:00+06:00" },
    { name: "RUET ভর্তি পরীক্ষা", at: "2027-01-28T10:00:00+06:00" },
    { name: "BUET ভর্তি পরীক্ষা", at: "2027-02-01T10:00:00+06:00" },
    { name: "GST গুচ্ছ ভর্তি পরীক্ষা শুরু", at: "2027-03-19T10:00:00+06:00" },
    { name: "HSC পরীক্ষা ২০২৭ শুরু", at: "2027-06-06T10:00:00+06:00" }
  ];
  var cdTimer = null;
  function cdRender(){
    var box = document.getElementById("cd-list");
    if(!box) { if(cdTimer) clearInterval(cdTimer); return; }
    var now = Date.now();
    var up = CD_TARGETS.map(function(t){ return { name: t.name, ms: new Date(t.at).getTime() - now }; }).filter(function(t){ return t.ms > 0; }).sort(function(a, b){ return a.ms - b.ms; }).slice(0, 4);
    if(!up.length){ box.innerHTML = '<p class="note-txt" style="margin:0">এই মৌসুমের সব বড় পরীক্ষা শেষ — নতুন তারিখ ঘোষণা হলে এখানে আপডেট হবে।</p>'; if(cdTimer) clearInterval(cdTimer); return; }
    box.innerHTML = up.map(function(t, i){
      var s = Math.floor(t.ms / 1000);
      var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      return '<p style="margin:0 0 6px;' + (i === 0 ? 'font-size:17px' : '') + '"><b>' + esc(t.name) + '</b> — আর <b>' + toBn(d) + ' দিন ' + toBn(h) + ' ঘণ্টা ' + toBn(m) + ' মিনিট ' + toBn(sec) + ' সেকেন্ড</b></p>';
    }).join("");
  }

  /* ---------------- GPA ক্যালকুলেটর + এলিজিবিলিটি চেকার ---------------- */
  function gpaNum(id){ var el = document.getElementById(id); if(!el) return null; var v = parseFloat(String(el.value).replace(/[০-৯]/g, function(d){ return "০১২৩৪৫৬৭৮৯".indexOf(d); })); return isNaN(v) ? null : v; }
  function checkEligibility(){
    var out = document.getElementById("gpa-results");
    if(!out) return;
    var ssc = gpaNum("gpa-ssc"), hsc = gpaNum("gpa-hsc"), grp = (document.getElementById("gpa-group") || {}).value || "sci";
    var hm = gpaNum("gpa-hmath"), phy = gpaNum("gpa-phy"), chem = gpaNum("gpa-chem"), bio = gpaNum("gpa-bio");
    if(ssc == null || hsc == null){ out.innerHTML = '<p class="note-txt" style="margin:8px 0 0">আগে SSC ও HSC-এর GPA দুটোই লিখো (০.০০ – ৫.০০)।</p>'; return; }
    if(ssc < 0 || ssc > 5 || hsc < 0 || hsc > 5){ out.innerHTML = '<p class="note-txt" style="margin:8px 0 0">GPA ০.০০ থেকে ৫.০০-এর মধ্যে হতে হবে।</p>'; return; }
    var tot = Math.round((ssc + hsc) * 100) / 100;
    function row(name, ok, why){
      return '<li style="margin-bottom:6px">' + (ok === true ? '✅' : ok === "cond" ? '🟡' : '❌') + ' <b>' + esc(name) + '</b> — ' + esc(why) + '</li>';
    }
    var rows = [];
    rows.push('<p style="margin:0 0 8px">তোমার মোট GPA: <b>' + toBn(tot.toFixed(2)) + '</b> (SSC ' + toBn(ssc.toFixed(2)) + ' + HSC ' + toBn(hsc.toFixed(2)) + ')</p>');
    /* DU — সাইটের যাচাইকৃত সার্কুলার-তথ্য অনুযায়ী */
    if(grp === "sci") rows.push(row("ঢাকা বিশ্ববিদ্যালয় (DU) — ক ইউনিট (বিজ্ঞান)", tot >= 8 && ssc >= 3.5 && hsc >= 3.5, "শর্ত: মোট ৮.০০, প্রতিটিতে ৩.৫০ — তোমার মোট " + tot.toFixed(2)));
    if(grp === "hum" || grp === "bus") rows.push(row("ঢাকা বিশ্ববিদ্যালয় (DU) — খ/গ ইউনিট", tot >= 7.5 && ssc >= 3 && hsc >= 3, "শর্ত: মোট ৭.৫০, প্রতিটিতে ৩.০০ — তোমার মোট " + tot.toFixed(2)));
    /* BUET */
    if(grp === "sci"){
      var buetBase = ssc >= 4 && hsc >= 5;
      var buetSubj = (hm != null && phy != null && chem != null) ? (hm >= 5 && phy >= 5 && chem >= 5) : null;
      rows.push(row("BUET", buetSubj == null ? (buetBase ? "cond" : false) : (buetBase && buetSubj), buetSubj == null ? "শর্ত: SSC ≥ ৪.০০, HSC = ৫.০০ এবং HSC-তে গণিত/পদার্থ/রসায়নে আলাদা GP ৫.০০ — বিষয়ভিত্তিক GP দিলে পুরোপুরি যাচাই হবে" : "শর্ত: SSC ≥ ৪.০০, HSC = ৫.০০, গণিত/পদার্থ/রসায়নে GP ৫.০০ করে"));
      /* CKRUET */
      var trio = (hm != null && phy != null && chem != null) ? (hm + phy + chem) : null;
      rows.push(row("প্রকৌশল গুচ্ছ CKRUET (CUET/KUET/RUET)", trio == null ? (ssc >= 4 ? "cond" : false) : (ssc >= 4 && trio >= 14), trio == null ? "শর্ত: SSC ≥ ৪.০০ এবং HSC-তে গণিত+পদার্থ+রসায়নের মোট GP ≥ ১৪.০০ (KUET-তে প্রতিটিতে ≥ ৪.০০সহ কঠোরতর) — বিষয়ভিত্তিক GP দিলে যাচাই হবে" : "গণিত+পদার্থ+রসায়নের মোট GP: " + trio.toFixed(2) + " (লাগবে ≥ ১৪.০০; KUET-তে আলাদা শর্তও আছে)"));
    }
    /* Medical */
    var medBio = bio != null ? bio >= 3.5 : null;
    rows.push(row("মেডিকেল (MBBS/BDS)", medBio == null ? (tot >= 8.5 && ssc >= 4 && hsc >= 4 ? "cond" : false) : (tot >= 8.5 && ssc >= 4 && hsc >= 4 && medBio), "শর্ত: মোট ৮.৫০, প্রতিটিতে ৪.০০, HSC জীববিজ্ঞানে ≥ ৩.৫০" + (medBio == null ? " — জীববিজ্ঞানের GP দিলে পুরোপুরি যাচাই হবে" : "")));
    /* GST */
    if(grp === "sci") rows.push(row("GST গুচ্ছ — A ইউনিট (বিজ্ঞান)", tot >= 8 && ssc >= 3.5 && hsc >= 3.5, "শর্ত: মোট ৮.০০, প্রতিটিতে ৩.৫০"));
    if(grp === "hum") rows.push(row("GST গুচ্ছ — B ইউনিট (মানবিক)", tot >= 6 && ssc >= 3 && hsc >= 3, "শর্ত: মোট ৬.০০, প্রতিটিতে ৩.০০"));
    if(grp === "bus") rows.push(row("GST গুচ্ছ — C ইউনিট (ব্যবসায়)", tot >= 6.5 && ssc >= 3 && hsc >= 3, "শর্ত: মোট ৬.৫০, প্রতিটিতে ৩.০০"));
    /* RU / JU / SUST / Agri */
    if(grp === "sci") rows.push(row("রাজশাহী বিশ্ববিদ্যালয় (RU) — বিজ্ঞান", tot >= 8 && ssc >= 3.5 && hsc >= 3.5, "শর্ত: মোট ৮.০০, প্রতিটিতে ৩.৫০"));
    else rows.push(row("রাজশাহী বিশ্ববিদ্যালয় (RU) — মানবিক/ব্যবসায়", tot >= 7 && ssc >= 3 && hsc >= 3, "শর্ত: মোট ৭.০০, প্রতিটিতে ৩.০০"));
    if(grp === "sci") rows.push(row("জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU) — বিজ্ঞান ইউনিটসমূহ", tot >= 8.5 && ssc >= 3.5 && hsc >= 3.5, "শর্ত: মোট ৮.৫০, প্রতিটিতে ৩.৫০ (D ইউনিটে ৯.০০ লাগতে পারে)"));
    else rows.push(row("জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU) — মানবিক/ব্যবসায়", tot >= 7.5, "শর্ত: মোট ৭.৫০"));
    rows.push(row("SUST — A/B ইউনিট", tot >= 6 && ssc >= 3 && hsc >= 3, "শর্ত: A ইউনিটে মোট ৬.৫০, B ইউনিটে ৬.০০, প্রতিটিতে ৩.০০"));
    if(grp === "sci") rows.push(row("কৃষি গুচ্ছ", tot >= 8.5 && ssc >= 4 && hsc >= 4, "শর্ত: মোট ৮.৫০, প্রতিটিতে ৪.০০; পদার্থ/রসায়ন/জীববিজ্ঞান/গণিতে পাস থাকতে হবে"));
    out.innerHTML = rows.join("") + '<ul style="margin:0;padding-left:4px;list-style:none">' + rows.slice(1).join("") + '</ul>' +
      '<p class="note-txt" style="margin:8px 0 0">নিয়মগুলো এই সাইটের ভর্তি-তথ্য অংশে দেওয়া সর্বশেষ সার্কুলার অনুযায়ী — আবেদনের আগে সংশ্লিষ্ট বিশ্ববিদ্যালয়ের অফিসিয়াল সার্কুলারে অবশ্যই মিলিয়ে নাও। 🟡 মানে: দেওয়া তথ্যে যাচাই অসম্পূর্ণ — বিষয়ভিত্তিক GP দিলে নিশ্চিত ফল পাবে।</p>';
    /* প্রথম <p> (মোট) আলাদা, বাকিগুলো <ul>-এ — উপরের rows[0] দ্বিগুণ এড়াতে: */
    out.innerHTML = rows[0] + '<ul style="margin:0;padding-left:4px;list-style:none">' + rows.slice(1).join("") + '</ul>' +
      '<p class="note-txt" style="margin:8px 0 0">নিয়মগুলো এই সাইটের ভর্তি-তথ্য অংশে দেওয়া সর্বশেষ সার্কুলার অনুযায়ী — আবেদনের আগে সংশ্লিষ্ট বিশ্ববিদ্যালয়ের অফিসিয়াল সার্কুলারে অবশ্যই মিলিয়ে নাও। 🟡 মানে: দেওয়া তথ্যে যাচাই অসম্পূর্ণ — বিষয়ভিত্তিক GP দিলে নিশ্চিত ফল পাবে।</p>';
  }

  /* ---------------- ডেডলাইন রিমাইন্ডার ---------------- */
  var DEADLINES = [
    { name: "BUET আবেদনের শেষ তারিখ", date: "2027-01-07" },
    { name: "RUET আবেদনের শেষ তারিখ", date: "2027-01-07" },
    { name: "KUET ভর্তি পরীক্ষা", date: "2027-01-08" },
    { name: "BUP ভর্তি পরীক্ষা", date: "2027-01-08" },
    { name: "CU আবেদনের শেষ তারিখ", date: "2027-01-10" },
    { name: "CUET ভর্তি পরীক্ষা (সম্ভাব্য)", date: "2027-01-23" },
    { name: "RUET ভর্তি পরীক্ষা", date: "2027-01-28" },
    { name: "CU ভর্তি পরীক্ষা শুরু", date: "2027-01-29" },
    { name: "BUTEX ভর্তি পরীক্ষা", date: "2027-01-29" },
    { name: "BUET ভর্তি পরীক্ষা", date: "2027-02-01" },
    { name: "KU ভর্তি পরীক্ষা", date: "2027-02-04" },
    { name: "MIST ভর্তি পরীক্ষা", date: "2027-02-05" },
    { name: "CoU ভর্তি পরীক্ষা", date: "2027-02-05" },
    { name: "GST ভর্তি পরীক্ষা শুরু", date: "2027-03-19" }
  ];
  function deadlineHTML(){
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var up = DEADLINES.map(function(d){
      var dt = new Date(d.date + "T00:00:00");
      return { name: d.name, days: Math.round((dt - today) / 86400000) };
    }).filter(function(d){ return d.days >= 0; }).sort(function(a, b){ return a.days - b.days; }).slice(0, 4);
    if(!up.length) return "";
    return '<h3 style="margin-bottom:6px">⏰ আসন্ন ভর্তি ডেডলাইন</h3>' +
      up.map(function(d){
        return '<p style="margin:0 0 4px">' + esc(d.name) + ' — ' + (d.days === 0 ? '<b>আজই!</b>' : 'আর মাত্র <b>' + toBn(d.days) + ' দিন</b>') + '</p>';
      }).join("") +
      '<p class="note-txt" style="margin:6px 0 0">তারিখগুলো এই সাইটের যাচাইকৃত ভর্তি তথ্য থেকে নেওয়া — আবেদনের আগে সংশ্লিষ্ট বিশ্ববিদ্যালয়ের অফিসিয়াল ওয়েবসাইটে মিলিয়ে নাও।</p>';
  }

  /* ---------------- DOM বসানো ---------------- */
  function mount(){
    var home = document.getElementById("view-home");
    if(home){
      var hero = $(".hero", home);
      var lastCard = hero;
      function addCard(id, html){
        if(document.getElementById(id)) return document.getElementById(id);
        var c = document.createElement("div");
        c.className = "card"; c.id = id; c.style.cssText = "margin-top:16px";
        c.innerHTML = html;
        lastCard.parentNode.insertBefore(c, lastCard.nextSibling);
        lastCard = c;
        return c;
      }
      if(hero){
        addCard("global-search-card", '<h3 style="margin-bottom:6px" data-i18n="searchT">🔎 সবকিছু খুঁজুন</h3>' +
          '<p class="note-txt" style="margin:0 0 8px">বিষয়, অধ্যায়, নোটের প্রশ্ন, ভর্তি/মেডিকেল MCQ কিংবা সালসহ বিগত বছরের প্রশ্নপত্র — যা খুঁজছো লিখলেই পেয়ে যাবে।</p>' +
          '<input id="global-search" type="search" aria-label="সবকিছু খুঁজুন — বিষয়, অধ্যায় বা প্রশ্ন লিখুন" placeholder="যেমন: medical 2024 question, ত্রিকোণমিতি, নিউটনের সূত্র, photosynthesis…" style="width:100%;padding:10px 12px;border:1px solid var(--line,#ccc);border-radius:8px;font-size:15px" />' +
          '<div id="search-results"></div>');
        wireSearch();
        addCard("countdown-card", '<h3 style="margin-bottom:6px" data-i18n="cdT">⏳ পরীক্ষার কাউন্টডাউন</h3><div id="cd-list"></div><p class="note-txt" style="margin:6px 0 0">তারিখগুলো এই সাইটের যাচাইকৃত রুটিন/ভর্তি তথ্য থেকে নেওয়া।</p>');
        cdRender();
        if(cdTimer) clearInterval(cdTimer);
        cdTimer = setInterval(cdRender, 1000);
        addCard("gpa-card", '<h3 style="margin-bottom:6px" data-i18n="gpaT">🎓 GPA ও ভর্তি-যোগ্যতা চেকার</h3>' +
          '<p class="note-txt" style="margin:0 0 10px">তোমার SSC ও HSC-এর GPA দাও — এক ক্লিকেই দেখো কোন কোন বিশ্ববিদ্যালয়ে (DU, BUET, মেডিকেল, GST, CKRUET…) আবেদন করার যোগ্য তুমি।</p>' +
          '<div class="row">' +
          '<div><label class="lbl" for="gpa-ssc">SSC GPA</label><input class="inp" id="gpa-ssc" type="number" min="0" max="5" step="0.01" placeholder="যেমন: 5.00" /></div>' +
          '<div><label class="lbl" for="gpa-hsc">HSC GPA</label><input class="inp" id="gpa-hsc" type="number" min="0" max="5" step="0.01" placeholder="যেমন: 4.83" /></div>' +
          '<div><label class="lbl" for="gpa-group">গ্রুপ</label><select class="inp" id="gpa-group"><option value="sci">বিজ্ঞান</option><option value="hum">মানবিক</option><option value="bus">ব্যবসায় শিক্ষা</option></select></div></div>' +
          '<div class="row" style="margin-top:10px">' +
          '<div><label class="lbl" for="gpa-hmath">HSC উচ্চতর গণিত GP (ঐচ্ছিক)</label><input class="inp" id="gpa-hmath" type="number" min="0" max="5" step="0.01" placeholder="5.00" /></div>' +
          '<div><label class="lbl" for="gpa-phy">HSC পদার্থবিজ্ঞান GP (ঐচ্ছিক)</label><input class="inp" id="gpa-phy" type="number" min="0" max="5" step="0.01" placeholder="5.00" /></div>' +
          '<div><label class="lbl" for="gpa-chem">HSC রসায়ন GP (ঐচ্ছিক)</label><input class="inp" id="gpa-chem" type="number" min="0" max="5" step="0.01" placeholder="5.00" /></div>' +
          '<div><label class="lbl" for="gpa-bio">HSC জীববিজ্ঞান GP (ঐচ্ছিক)</label><input class="inp" id="gpa-bio" type="number" min="0" max="5" step="0.01" placeholder="4.00" /></div></div>' +
          '<div style="margin-top:12px"><button type="button" class="btn" id="gpa-go" data-i18n="gpaGo">✅ যোগ্যতা যাচাই করো</button></div>' +
          '<div id="gpa-results" style="margin-top:10px"></div>');
        var gg = document.getElementById("gpa-go");
        if(gg) gg.addEventListener("click", checkEligibility);
        var dl = deadlineHTML();
        if(dl) addCard("deadline-box-home", dl);
      }
    }
    var adm = document.getElementById("view-admission");
    if(adm && !document.getElementById("deadline-box-adm")){
      var dl2 = deadlineHTML();
      if(dl2){
        var db2 = document.createElement("div");
        db2.className = "card"; db2.id = "deadline-box-adm"; db2.style.cssText = "margin-bottom:14px";
        db2.innerHTML = dl2;
        adm.insertBefore(db2, adm.firstChild);
      }
    }
    wrapPaged();
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  window.addEventListener("load", function(){ wrapPaged(); });
})();
