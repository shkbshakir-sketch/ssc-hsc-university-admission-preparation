/* ============================================================
   ভর্তি English প্র্যাকটিসের বড় পুল (চতুর্দশ দফা, ২০২৬-১২-০৪)
   ------------------------------------------------------------
   আগে English বিষয়ে fill সোর্স ছিল না বলে প্রতি বিশ্ববিদ্যালয়ে
   English পুল ছিল মাত্র কয়েকটি প্রশ্ন। এই ফাইলের পুলটি হাতে-বাছাই
   শব্দভাণ্ডার ও ব্যাকরণ-নিয়ম থেকে তৈরি — প্রতিটি প্রশ্নের সঠিক
   উত্তর নিয়ম অনুযায়ী নির্ধারিত (টেবিলের মান থেকেই উত্তর আসে),
   তাই কোনো প্রশ্নের উত্তর ভুল হওয়ার সুযোগ নেই, এবং প্রতিটি
   প্রশ্নেই বাংলা ব্যাখ্যা থাকে। এগুলো প্র্যাকটিস প্রশ্ন — আসল
   বিগত-সালের প্রশ্ন বলে দাবি করা হয় না।
   ============================================================ */
var _ADM_ENG_CACHE = null;
function admEnglishGenPool(){
  if(_ADM_ENG_CACHE) return _ADM_ENG_CACHE;
  var out = [], seenQ = {};
  function pickN(arr, excl, n, seed){
    var res = [], used = {}, i, v;
    var start = Math.abs(seed) % arr.length, step = 1 + (Math.abs(seed) * 7) % 4;
    for(var k = 0; k < arr.length * 2 && res.length < n; k++){
      v = arr[(start + k * step) % arr.length];
      if(excl.indexOf(v) >= 0 || used[v]) continue;
      used[v] = 1; res.push(v);
    }
    for(i = 0; i < arr.length && res.length < n; i++){
      v = arr[i];
      if(excl.indexOf(v) < 0 && !used[v]){ used[v] = 1; res.push(v); }
    }
    return res;
  }
  function addQ(q, correct, distractors, exp){
    if(seenQ[q]) return;
    var all = [correct];
    distractors.forEach(function(d){ if(d !== correct && all.indexOf(d) < 0) all.push(d); });
    if(all.length < 4) return;
    all = all.slice(0, 4);
    var pos = (out.length * 7 + q.length) % 4, opts = [], di = 0;
    for(var i = 0; i < 4; i++){ opts.push(i === pos ? correct : all[1 + di++]); }
    seenQ[q] = 1;
    out.push({ q: q, opts: opts, ans: pos, exp: exp, s: "ইংরেজি" });
  }
  /* ---------- ১) শব্দভাণ্ডার: [শব্দ, synonym, antonym, বাংলা অর্থ] ---------- */
  var VOCAB = [
    ["Abandon","Forsake","Keep","পরিত্যাগ করা"],["Ability","Capability","Inability","সামর্থ্য"],
    ["Absent","Missing","Present","অনুপস্থিত"],["Absurd","Ridiculous","Sensible","অযৌক্তিক"],
    ["Accept","Receive","Refuse","গ্রহণ করা"],["Accurate","Exact","Wrong","নির্ভুল"],
    ["Active","Energetic","Lazy","সক্রিয়"],["Admire","Praise","Despise","প্রশংসা করা"],
    ["Admit","Confess","Deny","স্বীকার করা"],["Advance","Progress","Retreat","অগ্রগতি"],
    ["Afraid","Frightened","Brave","ভীত"],["Ancient","Antique","Modern","প্রাচীন"],
    ["Angry","Furious","Calm","রাগান্বিত"],["Annoy","Irritate","Please","বিরক্ত করা"],
    ["Arrive","Reach","Leave","পৌঁছানো"],["Attack","Assault","Defend","আক্রমণ করা"],
    ["Attract","Charm","Repel","আকর্ষণ করা"],["Awful","Terrible","Wonderful","ভয়ংকর"],
    ["Ban","Prohibit","Allow","নিষিদ্ধ করা"],["Bare","Naked","Covered","অনাবৃত"],
    ["Begin","Commence","Finish","শুরু করা"],["Believe","Trust","Doubt","বিশ্বাস করা"],
    ["Benefit","Advantage","Loss","সুবিধা"],["Brave","Courageous","Cowardly","সাহসী"],
    ["Brief","Short","Lengthy","সংক্ষিপ্ত"],["Bright","Shining","Dull","উজ্জ্বল"],
    ["Broad","Wide","Narrow","প্রশস্ত"],["Build","Construct","Destroy","নির্মাণ করা"],
    ["Busy","Occupied","Idle","ব্যস্ত"],["Calm","Peaceful","Excited","শান্ত"],
    ["Careful","Cautious","Careless","সতর্ক"],["Certain","Sure","Uncertain","নিশ্চিত"],
    ["Cheap","Inexpensive","Costly","সস্তা"],["Cheerful","Joyful","Gloomy","প্রফুল্ল"],
    ["Clean","Tidy","Dirty","পরিষ্কার"],["Clear","Obvious","Vague","স্পষ্ট"],
    ["Clever","Intelligent","Foolish","চতুর"],["Collect","Gather","Scatter","সংগ্রহ করা"],
    ["Common","Ordinary","Rare","সাধারণ"],["Complex","Complicated","Simple","জটিল"],
    ["Conceal","Hide","Reveal","লুকানো"],["Confident","Assured","Timid","আত্মবিশ্বাসী"],
    ["Connect","Join","Separate","সংযুক্ত করা"],["Consent","Agree","Disagree","সম্মতি দেওয়া"],
    ["Constant","Steady","Variable","অবিরাম"],["Continue","Proceed","Stop","চালিয়ে যাওয়া"],
    ["Convenient","Handy","Inconvenient","সুবিধাজনক"],["Correct","Right","Incorrect","সঠিক"],
    ["Cruel","Brutal","Kind","নিষ্ঠুর"],["Curious","Inquisitive","Indifferent","কৌতূহলী"],
    ["Damage","Harm","Repair","ক্ষতি করা"],["Danger","Risk","Safety","বিপদ"],
    ["Dark","Dim","Bright","অন্ধকার"],["Dead","Deceased","Alive","মৃত"],
    ["Decide","Determine","Hesitate","সিদ্ধান্ত নেওয়া"],["Deep","Profound","Shallow","গভীর"],
    ["Defend","Protect","Attack","রক্ষা করা"],["Delay","Postpone","Hasten","বিলম্ব করা"],
    ["Delicate","Fragile","Tough","কোমল"],["Delight","Joy","Sorrow","আনন্দ"],
    ["Demand","Require","Supply","দাবি করা"],["Dense","Thick","Thin","ঘন"],
    ["Destroy","Demolish","Create","ধ্বংস করা"],["Determined","Resolved","Hesitant","দৃঢ়প্রতিজ্ঞ"],
    ["Difficult","Hard","Easy","কঠিন"],["Discover","Find","Conceal","আবিষ্কার করা"],
    ["Honest","Sincere","Dishonest","সৎ"],["Humble","Modest","Proud","বিনয়ী"],
    ["Eager","Keen","Reluctant","আগ্রহী"],["Earn","Gain","Lose","উপার্জন করা"],
    ["Easy","Simple","Difficult","সহজ"],["Empty","Vacant","Full","খালি"],
    ["Enemy","Foe","Friend","শত্রু"],["Enormous","Huge","Tiny","বিশাল"],
    ["Essential","Necessary","Unnecessary","অপরিহার্য"],["Famous","Renowned","Unknown","বিখ্যাত"],
    ["Fertile","Productive","Barren","উর্বর"],["Fierce","Violent","Gentle","ভীষণ"],
    ["Flexible","Supple","Rigid","নমনীয়"],["Foolish","Silly","Wise","বোকা"],
    ["Forbid","Prohibit","Permit","নিষেধ করা"],["Foreign","Alien","Native","বিদেশি"],
    ["Fortunate","Lucky","Unfortunate","ভাগ্যবান"],["Frequent","Regular","Infrequent","ঘনঘন"],
    ["Fresh","New","Stale","তাজা"],["Generous","Liberal","Stingy","উদার"],
    ["Gentle","Mild","Rough","ভদ্র"],["Genuine","Real","Fake","খাঁটি"],
    ["Glad","Happy","Sad","খুশি"],["Gloomy","Dismal","Cheerful","বিষণ্ণ"],
    ["Greedy","Avaricious","Contented","লোভী"],["Guilty","Culpable","Innocent","দোষী"],
    ["Harsh","Rude","Polite","রূঢ়"],["Hatred","Dislike","Love","ঘৃণা"],
    ["Healthy","Sound","Sick","সুস্থ"],["Holy","Sacred","Unholy","পবিত্র"],
    ["Horrible","Dreadful","Pleasant","ভয়ানক"],["Idle","Inactive","Active","অলস"],
    ["Ignorant","Unaware","Learned","অজ্ঞ"],["Illegal","Unlawful","Legal","অবৈধ"],
    ["Immense","Vast","Tiny","বিপুল"],["Impatient","Restless","Patient","অধৈর্য"],
    ["Important","Significant","Trivial","গুরুত্বপূর্ণ"],["Include","Comprise","Exclude","অন্তর্ভুক্ত করা"],
    ["Increase","Raise","Decrease","বৃদ্ধি করা"],["Independent","Free","Dependent","স্বাধীন"],
    ["Inferior","Lower","Superior","নিকৃষ্ট"],["Innocent","Guiltless","Guilty","নির্দোষ"],
    ["Interesting","Fascinating","Boring","আকর্ষণীয়"],["Knowledge","Learning","Ignorance","জ্ঞান"],
    ["Jealous","Envious","Trusting","ঈর্ষান্বিত"],["Liberty","Freedom","Slavery","স্বাধীনতা"],
    ["Lie","Falsehood","Truth","মিথ্যা"],["Likely","Probable","Unlikely","সম্ভাব্য"],
    ["Liquid","Fluid","Solid","তরল"],["Logical","Reasonable","Illogical","যৌক্তিক"],
    ["Lonely","Solitary","Crowded","একাকী"],["Loose","Slack","Tight","ঢিলা"],
    ["Loud","Noisy","Soft","উচ্চশব্দবিশিষ্ট"],["Major","Main","Minor","প্রধান"],
    ["Maximum","Greatest","Minimum","সর্বোচ্চ"],["Meagre","Scanty","Plentiful","স্বল্প"],
    ["Mighty","Powerful","Weak","শক্তিশালী"],["Miserable","Wretched","Happy","দুঃখী"],
    ["Modest","Humble","Conceited","বিনয়ী"],["Moist","Damp","Dry","আর্দ্র"],
    ["Moral","Virtuous","Immoral","নৈতিক"],["Mortal","Perishable","Immortal","মরণশীল"],
    ["Mourn","Grieve","Rejoice","শোক করা"],["Mute","Silent","Talkative","নীরব"],
    ["Natural","Innate","Artificial","প্রাকৃতিক"],["Near","Close","Distant","কাছে"],
    ["Neglect","Disregard","Heed","অবহেলা করা"],["Neutral","Impartial","Biased","নিরপেক্ষ"],
    ["Noise","Clamour","Silence","কোলাহল"],["Normal","Usual","Abnormal","স্বাভাবিক"],
    ["Notorious","Infamous","Reputable","কুখ্যাত"],["Obedient","Submissive","Disobedient","বাধ্য"],
    ["Obtain","Get","Lose","অর্জন করা"],["Obvious","Evident","Obscure","সুস্পষ্ট"],
    ["Often","Frequently","Seldom","প্রায়ই"],["Opponent","Rival","Supporter","প্রতিপক্ষ"],
    ["Oppose","Resist","Support","বিরোধিতা করা"],["Optimistic","Hopeful","Pessimistic","আশাবাদী"],
    ["Oral","Verbal","Written","মৌখিক"],["Outcome","Result","Cause","ফলাফল"],
    ["Overcome","Conquer","Surrender","জয় করা"],["Painful","Aching","Painless","বেদনাদায়ক"],
    ["Pale","Colourless","Rosy","ফ্যাকাশে"],["Particular","Specific","General","নির্দিষ্ট"]
  ];
  var synPool = VOCAB.map(function(v){ return v[1]; });
  var antPool = VOCAB.map(function(v){ return v[2]; });
  var meanPool = VOCAB.map(function(v){ return v[3]; });
  VOCAB.forEach(function(v, i){
    var w = v[0], syn = v[1], ant = v[2], bn = v[3];
    addQ("What is the synonym of '" + w + "'?", syn, pickN(synPool, [syn, w, ant], 3, i * 3 + 1),
      "'" + w + "' শব্দের অর্থ '" + bn + "'। এর সমার্থক শব্দ (synonym) হলো '" + syn + "'।");
    addQ("Choose the correct synonym of '" + w + "':", syn, pickN(synPool, [syn, w, ant], 3, i * 5 + 2),
      "'" + w + "' অর্থ '" + bn + "' — তাই এর synonym '" + syn + "'।");
    addQ("What is the antonym of '" + w + "'?", ant, pickN(antPool, [ant, w, syn], 3, i * 7 + 3),
      "'" + w + "' অর্থ '" + bn + "'। এর বিপরীত শব্দ (antonym) হলো '" + ant + "'।");
    addQ("Choose the correct antonym of '" + w + "':", ant, pickN(antPool, [ant, w, syn], 3, i * 11 + 4),
      "'" + w + "'-এর বিপরীত অর্থ দেয় '" + ant + "'।");
    addQ("What is the meaning of '" + w + "'?", bn, pickN(meanPool, [bn], 3, i * 13 + 5),
      "ইংরেজি '" + w + "' শব্দের বাংলা অর্থ '" + bn + "'।");
  });
  /* ---------- ২) Verb-এর রূপ: [base, past, past participle, -ing] ---------- */
  var VERBS = [
    ["go","went","gone","going"],["write","wrote","written","writing"],["read","read","read","reading"],
    ["eat","ate","eaten","eating"],["drink","drank","drunk","drinking"],["sing","sang","sung","singing"],
    ["swim","swam","swum","swimming"],["begin","began","begun","beginning"],["break","broke","broken","breaking"],
    ["choose","chose","chosen","choosing"],["drive","drove","driven","driving"],["forget","forgot","forgotten","forgetting"],
    ["give","gave","given","giving"],["see","saw","seen","seeing"],["take","took","taken","taking"],
    ["speak","spoke","spoken","speaking"],["steal","stole","stolen","stealing"],["wear","wore","worn","wearing"],
    ["teach","taught","taught","teaching"],["buy","bought","bought","buying"],["bring","brought","brought","bringing"],
    ["catch","caught","caught","catching"],["think","thought","thought","thinking"],["fight","fought","fought","fighting"],
    ["find","found","found","finding"],["sell","sold","sold","selling"],["tell","told","told","telling"],
    ["say","said","said","saying"],["make","made","made","making"],["build","built","built","building"],
    ["send","sent","sent","sending"],["spend","spent","spent","spending"],["lose","lost","lost","losing"],
    ["win","won","won","winning"],["sit","sat","sat","sitting"],["stand","stood","stood","standing"],
    ["understand","understood","understood","understanding"],["grow","grew","grown","growing"],["know","knew","known","knowing"],
    ["throw","threw","thrown","throwing"],["draw","drew","drawn","drawing"],["fly","flew","flown","flying"],
    ["fall","fell","fallen","falling"],["feel","felt","felt","feeling"],["keep","kept","kept","keeping"],
    ["sleep","slept","slept","sleeping"],["leave","left","left","leaving"],["meet","met","met","meeting"],
    ["pay","paid","paid","paying"],["run","ran","run","running"],["come","came","come","coming"],
    ["become","became","become","becoming"],["cut","cut","cut","cutting"],["hit","hit","hit","hitting"],
    ["put","put","put","putting"],["set","set","set","setting"],["shut","shut","shut","shutting"],
    ["beat","beat","beaten","beating"],["bite","bit","bitten","biting"],["hide","hid","hidden","hiding"],
    ["ride","rode","ridden","riding"],["ring","rang","rung","ringing"],["rise","rose","risen","rising"],
    ["shake","shook","shaken","shaking"],["shine","shone","shone","shining"],["sink","sank","sunk","sinking"],
    ["tear","tore","torn","tearing"],["wake","woke","woken","waking"],["blow","blew","blown","blowing"],
    ["freeze","froze","frozen","freezing"],["forgive","forgave","forgiven","forgiving"],["lend","lent","lent","lending"],
    ["lead","led","led","leading"],["feed","fed","fed","feeding"],["hold","held","held","holding"],
    ["hear","heard","heard","hearing"],["mean","meant","meant","meaning"],["seek","sought","sought","seeking"],
    ["bear","bore","borne","bearing"],["strike","struck","struck","striking"],["stick","stuck","stuck","sticking"],
    ["dig","dug","dug","digging"],["bind","bound","bound","binding"],["deal","dealt","dealt","dealing"],
    ["dream","dreamt","dreamt","dreaming"],["learn","learnt","learnt","learning"],["burn","burnt","burnt","burning"],
    ["smell","smelt","smelt","smelling"],["spell","spelt","spelt","spelling"],["shoot","shot","shot","shooting"],
    ["weep","wept","wept","weeping"],["sweep","swept","swept","sweeping"],["die","died","died","dying"],
    ["tie","tied","tied","tying"],["play","played","played","playing"],["watch","watched","watched","watching"],
    ["wash","washed","washed","washing"],["study","studied","studied","studying"],["carry","carried","carried","carrying"],
    ["try","tried","tried","trying"],["fix","fixed","fixed","fixing"],["pass","passed","passed","passing"],
    ["help","helped","helped","helping"],["work","worked","worked","working"],["call","called","called","calling"],
    ["open","opened","opened","opening"],["close","closed","closed","closing"],["visit","visited","visited","visiting"],
    ["cook","cooked","cooked","cooking"],["paint","painted","painted","painting"],["clean","cleaned","cleaned","cleaning"]
  ];
  var pastPool = VERBS.map(function(v){ return v[1]; });
  var ppPool = VERBS.map(function(v){ return v[2]; });
  var ingPool = VERBS.map(function(v){ return v[3]; });
  function sForm(b){
    if(b === "go" || b === "do") return b + "es";
    if(/(s|x|z|ch|sh)$/.test(b)) return b + "es";
    if(/[^aeiou]y$/.test(b)) return b.slice(0, -1) + "ies";
    return b + "s";
  }
  VERBS.forEach(function(v, i){
    addQ("What is the past form of the verb '" + v[0] + "'?", v[1], pickN(pastPool, [v[1]], 3, i * 3 + 21),
      "'" + v[0] + "' একটি irregular verb — এর past form '" + v[1] + "' এবং past participle '" + v[2] + "'।");
    addQ("What is the past participle form of the verb '" + v[0] + "'?", v[2], pickN(ppPool, [v[2]], 3, i * 5 + 22),
      "'" + v[0] + "'-এর past participle form '" + v[2] + "' (past form: '" + v[1] + "')। Perfect tense ও passive voice-এ past participle বসে।");
    addQ("What is the '-ing' form of the verb '" + v[0] + "'?", v[3], pickN(ingPool, [v[3]], 3, i * 7 + 23),
      "'" + v[0] + "'-এর -ing form '" + v[3] + "' — continuous tense-এ এই form ব্যবহৃত হয়।");
    var sf = sForm(v[0]);
    var wrongS = [v[0], v[0] + "es" === sf ? v[0] + "s" : v[0] + "es", /[^aeiou]y$/.test(v[0]) ? v[0] + "s" : sf + "s"];
    addQ("What is the correct third-person singular (he/she) form of '" + v[0] + "' in the present simple tense?", sf, wrongS,
      "Present simple tense-এ subject third-person singular (he/she/it) হলে verb-এর সাথে -s/-es যোগ হয়: '" + v[0] + "' → '" + sf + "'।");
  });
  /* ---------- ৩) Tense-এর বাক্য: [base, past, pp, ing, object phrase] ---------- */
  var FVERBS = [
    ["write","wrote","written","writing","a letter"],["read","read","read","reading","the newspaper"],
    ["play","played","played","playing","football"],["watch","watched","watched","watching","television"],
    ["wash","washed","washed","washing","his clothes"],["visit","visited","visited","visiting","his village"],
    ["help","helped","helped","helping","the poor"],["call","called","called","calling","his friend"],
    ["open","opened","opened","opening","the door"],["close","closed","closed","closing","the window"],
    ["cook","cooked","cooked","cooking","rice"],["paint","painted","painted","painting","the wall"],
    ["clean","cleaned","cleaned","cleaning","the room"],["sing","sang","sung","singing","a song"],
    ["eat","ate","eaten","eating","rice and curry"],["drink","drank","drunk","drinking","water"],
    ["draw","drew","drawn","drawing","a picture"],["buy","bought","bought","buying","a pen"],
    ["sell","sold","sold","selling","his old books"],["make","made","made","making","a cake"],
    ["build","built","built","building","a bridge"],["teach","taught","taught","teaching","English"],
    ["catch","caught","caught","catching","fish"],["drive","drove","driven","driving","a car"],
    ["ride","rode","ridden","riding","a bicycle"],["grow","grew","grown","growing","vegetables"],
    ["take","took","taken","taking","medicine"],["give","gave","given","giving","a speech"],
    ["speak","spoke","spoken","speaking","the truth"],["tell","told","told","telling","a story"],
    ["see","saw","seen","seeing","the birds"],["hear","heard","heard","hearing","a noise"],
    ["meet","met","met","meeting","his friends"],["bring","brought","brought","bringing","good news"],
    ["send","sent","sent","sending","an email"],["spend","spent","spent","spending","money"],
    ["find","found","found","finding","the key"],["lose","lost","lost","losing","his keys"],
    ["win","won","won","winning","the prize"],["begin","began","begun","beginning","the work"],
    ["break","broke","broken","breaking","the glass"],["choose","chose","chosen","choosing","the best answer"],
    ["forget","forgot","forgotten","forgetting","the password"],["wear","wore","worn","wearing","a uniform"],
    ["stand","stood","stood","standing","at the gate"],["sit","sat","sat","sitting","under the tree"],
    ["run","ran","run","running","in the field"],["swim","swam","swum","swimming","in the pond"],
    ["fly","flew","flown","flying","a kite"]
  ];
  FVERBS.forEach(function(v){
    var base = v[0], past = v[1], pp = v[2], ing = v[3], obj = v[4], sf = sForm(base);
    addQ("Rahim ___ " + obj + " every day.", sf, [base, past, ing],
      "‘Every day’ present simple tense বোঝায়; subject 'Rahim' third-person singular বলে verb-এর সাথে -s/-es যোগ হয়: '" + sf + "'।");
    addQ("Rahim ___ " + obj + " yesterday.", past, [base, pp === past ? sf : pp, ing],
      "‘Yesterday’ past simple tense বোঝায় — verb-এর past form '" + past + "' বসবে।");
    addQ("Rahim is ___ " + obj + " now.", ing, [base, past, pp],
      "‘Now’ present continuous tense বোঝায় — is + verb-ing: '" + ing + "'।");
    addQ("Rahim has ___ " + obj + " already.", pp, past === pp ? [base, ing, sf] : [base, past, ing],
      "Present perfect tense-এ has + past participle বসে: '" + pp + "'।");
    addQ("The boys ___ " + obj + " every day.", base, [sf, past, ing],
      "Subject 'The boys' plural বলে present simple-এ verb-এর মূল form '" + base + "' বসে (কোনো -s যোগ হয় না)।");
    addQ("The boys have ___ " + obj + " already.", pp, past === pp ? [base, ing, sf] : [base, past, ing],
      "Plural subject-এর সাথে have + past participle: '" + pp + "'।");
    addQ("Rahim was ___ " + obj + " at that time.", ing, [base, past, pp],
      "Past continuous tense-এ was + verb-ing বসে: '" + ing + "'।");
    addQ("Rahim will ___ " + obj + " tomorrow.", base, [sf, past, ing],
      "Future simple tense-এ will + verb-এর মূল form '" + base + "' বসে।");
  });
  /* ---------- ৪) Appropriate preposition: [বাক্য, উত্তর, phrase] ---------- */
  var PREP = [
    ["He is afraid ___ snakes.","of","afraid of"],["She is good ___ English.","at","good at"],
    ["I am interested ___ music.","in","interested in"],["He is fond ___ playing cricket.","of","fond of"],
    ["She is proud ___ her success.","of","proud of"],["Are you aware ___ the danger?","of","aware of"],
    ["The jar is full ___ water.","of","full of"],["I am tired ___ waiting.","of","tired of"],
    ["He is capable ___ doing this work.","of","capable of"],["She is responsible ___ the mistake.","for","responsible for"],
    ["Cox's Bazar is famous ___ its long sea beach.","for","famous for"],["Are you ready ___ the examination?","for","ready for"],
    ["He was late ___ school.","for","late for"],["I am sorry ___ my mistake.","for","sorry for"],
    ["We are grateful ___ our teachers.","to","grateful to"],["Be kind ___ the poor.","to","kind to"],
    ["He is polite ___ everyone.","to","polite to"],["She is married ___ a doctor.","to","married to"],
    ["Your pen is similar ___ mine.","to","similar to"],["His handwriting is different ___ mine.","from","different from"],
    ["He is suffering ___ fever.","from","suffering from"],["She has recovered ___ her illness.","from","recovered from"],
    ["The guard prevented him ___ entering the room.","from","prevented from"],["Success depends ___ hard work.","on","depends on"],
    ["You can rely ___ me.","on","rely on"],["He insisted ___ going there.","on","insisted on"],
    ["I congratulate you ___ your success.","on","congratulate on"],["This book belongs ___ me.","to","belongs to"],
    ["Listen ___ your teacher carefully.","to","listen to"],["Look ___ the blackboard.","at","look at"],
    ["He is looking ___ his lost pen.","for","looking for"],["The mother looks ___ her child.","after","looks after"],
    ["Do not laugh ___ the poor.","at","laugh at"],["He smiled ___ me.","at","smiled at"],
    ["The train arrived ___ the station at 10 pm.","at","arrived at"],["He deals ___ rice.","in","deals in"],
    ["I am satisfied ___ your work.","with","satisfied with"],["She is busy ___ her homework.","with","busy with"],
    ["He is angry ___ me.","with","angry with"],["I am pleased ___ the result.","with","pleased with"],
    ["The team consists ___ eleven players.","of","consists of"],["The ring is made ___ gold.","of","made of"],
    ["He died ___ cholera.","of","died of"],["He was accused ___ theft.","of","accused of"],
    ["This picture reminds me ___ my childhood.","of","reminds of"],["Do not worry ___ your result.","about","worry about"],
    ["We talked ___ the problem for hours.","about","talked about"],["He succeeded ___ passing the exam.","in","succeeded in"],
    ["We believe ___ Allah.","in","believe in"],["Hard work results ___ success.","in","results in"],
    ["She participated ___ the competition.","in","participated in"],["He apologised ___ me for his behaviour.","to","apologised to"],
    ["We waited ___ the bus for an hour.","for","waited for"],["He applied ___ the post of assistant teacher.","for","applied for"],
    ["The police are searching ___ the thief.","for","searching for"],["Who will pay ___ the damage?","for","pay for"],
    ["He was blamed ___ the accident.","for","blamed for"],["He has been working here ___ 2019.","since","since (point of time)"],
    ["The cat is hiding ___ the table.","under","under"],["The bird flew ___ our heads.","over","over"],
    ["Divide the mangoes ___ the two brothers.","between","between (দুজনের মধ্যে)"],["He is popular ___ his students.","with","popular with"],
    ["She is junior ___ me.","to","junior to"],["He is senior ___ me by two years.","to","senior to"],
    ["This is preferable ___ that.","to","preferable to"],["He prefers tea ___ coffee.","to","prefers ... to"],
    ["I am used ___ getting up early.","to","used to"],["He is addicted ___ gambling.","to","addicted to"],
    ["She is confident ___ success.","of","confident of"],["He is jealous ___ his neighbour's success.","of","jealous of"],
    ["Beware ___ pickpockets.","of","beware of"],["He is ignorant ___ the facts.","of","ignorant of"],
    ["She is sure ___ her success.","of","sure of"],["The train is bound ___ Dhaka.","for","bound for"],
    ["He started ___ home at dawn.","for","started for"],["I am anxious ___ my mother's health.","about","anxious about"],
    ["He is ashamed ___ his conduct.","of","ashamed of"],["The man is true ___ his word.","to","true to"],
    ["He is devoted ___ his studies.","to","devoted to"],["She is attached ___ her family.","to","attached to"],
    ["The key ___ success is hard work.","to","the key to"],["He is known ___ me.","to","known to"],
    ["He is familiar ___ this machine.","with","familiar with"],["This song is familiar ___ me.","to","familiar to"],
    ["He deals ___ his customers politely.","with","deals with"],["Compare your answer ___ mine.","with","compare with"],
    ["He agreed ___ my proposal.","to","agreed to"],["The house is ___ fire.","on","on fire"],
    ["He went there ___ foot.","on","on foot"],["She came here ___ bus.","by","by bus"],
    ["The work was done ___ him.","by","done by"],["He has no appetite ___ food.","for","appetite for"],
    ["What is the time ___ your watch?","by","by your watch"],["He stood ___ me during the danger.","by","stood by"],
    ["The meeting will be held ___ Monday.","on","on (দিনের আগে)"],["He was born ___ 15 August.","on","on (তারিখের আগে)"],
    ["She is excellent ___ mathematics.","in","excellent in"],["He is weak ___ English.","in","weak in"],
    ["The boy is blind ___ one eye.","of","blind of"],["He is lame ___ one leg.","of","lame of"],
    ["She is dressed ___ a red saree.","in","dressed in"],["He is engaged ___ his studies.","in","engaged in"],
    ["I am obliged ___ you for your help.","to","obliged to"],["He is indebted ___ his friend.","to","indebted to"],
    ["The teacher is annoyed ___ the noise.","at","annoyed at"],["She was surprised ___ the news.","at","surprised at"],
    ["He is astonished ___ her behaviour.","at","astonished at"],["Aim ___ the bird.","at","aim at"],
    ["He knocked ___ the door.","at","knocked at"],["The dog barked ___ the stranger.","at","barked at"],
    ["She is indifferent ___ her health.","to","indifferent to"],["He is faithful ___ his master.","to","faithful to"],
    ["This book is useful ___ students.","to","useful to"],["He is harmful ___ health.","to","harmful to"],
    ["She is respectful ___ her elders.","to","respectful to"],["He is obedient ___ his parents.","to","obedient to"]
  ];
  var PREP_POOL = ["of","at","in","on","to","for","from","with","about","by","after","under","over","between","into","against"];
  PREP.forEach(function(p, i){
    addQ(p[0], p[1], pickN(PREP_POOL, [p[1]], 3, i * 3 + 31),
      "এখানে সঠিক preposition হবে '" + p[1] + "' — '" + p[2] + "' একটি fixed phrase/collocation, এই জুটিতেই ব্যবহৃত হয়।");
  });
  /* ---------- ৫) Idiom ও phrase: [idiom, অর্থ] ---------- */
  var IDIOMS = [
    ["A blessing in disguise","a hidden benefit"],["Break the ice","to start a conversation"],
    ["A piece of cake","something very easy"],["Once in a blue moon","very rarely"],
    ["Under the weather","feeling slightly ill"],["Spill the beans","to reveal a secret"],
    ["Costs an arm and a leg","very expensive"],["Hit the books","to start studying seriously"],
    ["Bite the bullet","to face something unpleasant with courage"],["The ball is in your court","it is your turn to take action"],
    ["Beat around the bush","to avoid saying what one means"],["By hook or by crook","by any means possible"],
    ["In black and white","in writing"],["At the eleventh hour","at the last moment"],
    ["Bag and baggage","with all belongings"],["Tooth and nail","with all one's strength"],
    ["Heart and soul","with full devotion"],["Ups and downs","rise and fall"],
    ["Ins and outs","full details"],["Null and void","invalid; of no effect"],
    ["Safe and sound","unharmed and safe"],["Part and parcel","an essential part"],
    ["A bolt from the blue","a sudden unexpected event"],["A man of letters","a learned man"],
    ["A man of straw","a man of no substance"],["At one's fingertips","completely known; ready at hand"],
    ["At a loss","confused; puzzled"],["At stake","in danger; at risk"],
    ["In cold blood","deliberately and cruelly"],["In the long run","in the end; eventually"],
    ["Out of the question","impossible"],["Out of question","beyond doubt"],
    ["To the letter","exactly; in every detail"],["By dint of","by means of"],
    ["In lieu of","instead of"],["In spite of","despite"],
    ["On account of","because of"],["For good","forever"],
    ["At random","aimlessly; without a fixed pattern"],["At length","in detail; at last"],
    ["By leaps and bounds","very rapidly"],["Rank and file","ordinary members"],
    ["To and fro","backwards and forwards"],["Through thick and thin","in all circumstances"],
    ["With a view to","with the intention of"],["Look forward to","to expect with pleasure"],
    ["Get rid of","to become free from"],["Make up one's mind","to decide"],
    ["Take into account","to consider"],["A red letter day","a memorable day"],
    ["A white elephant","a costly but useless possession"],["A snake in the grass","a hidden enemy"],
    ["An apple of discord","a cause of quarrel"],["A burning question","a much-discussed important issue"],
    ["A gala day","a day of festivity"],["A hard nut to crack","a difficult problem to solve"],
    ["A maiden speech","the first speech"],["An open secret","a secret known to all"],
    ["A storm in a teacup","a big fuss over a small matter"],["A fish out of water","in an uncomfortable situation"],
    ["A jack of all trades","a person who can do many kinds of work"],["At daggers drawn","in bitter enmity"],
    ["At sixes and sevens","in a state of disorder"],["Bird's eye view","a general view from above"],
    ["Black and blue","severely (beaten)"],["By fits and starts","irregularly"],
    ["Call to mind","to remember"],["Come to light","to become known"],
    ["Crocodile tears","insincere sorrow; false tears"],["Cut short","to bring to an end"],
    ["Fair and square","honest and fair"],["Far and wide","in all directions"],
    ["Flesh and blood","human nature"],["From hand to mouth","with just enough to survive"],
    ["Gift of the gab","the ability to speak fluently"],["Hard and fast","strict (rules)"],
    ["Hue and cry","a noisy protest; an outcry"],["In a nutshell","briefly; in short"],
    ["Kith and kin","relatives"],["Nip in the bud","to destroy at the very beginning"],
    ["Of late","recently"],["Pros and cons","advantages and disadvantages"],
    ["Read between the lines","to understand the hidden meaning"],["Red tape","official delay due to formalities"],
    ["Sum and substance","the main idea; the gist"],["Wear and tear","damage from normal use"],
    ["Weal and woe","joy and sorrow"],["Well and good","quite satisfactory"],
    ["In the wake of","following; as a result of"],["Loaves and fishes","material benefits"],
    ["Right and left","on all sides; everywhere"],["Between the devil and the deep sea","between two dangers"]
  ];
  var idiomMeanPool = IDIOMS.map(function(x){ return x[1]; });
  var idiomPool = IDIOMS.map(function(x){ return x[0]; });
  var idiomMeanCount = {};
  IDIOMS.forEach(function(x){ idiomMeanCount[x[1]] = (idiomMeanCount[x[1]] || 0) + 1; });
  IDIOMS.forEach(function(x, i){
    addQ("What is the meaning of the idiom '" + x[0] + "'?", x[1], pickN(idiomMeanPool, [x[1]], 3, i * 3 + 41),
      "'" + x[0] + "' একটি প্রচলিত idiom, যার অর্থ '" + x[1] + "'।");
    /* একই অর্থ একাধিক idiom-এর হলে উল্টো প্রশ্ন করা হয় না — যাতে দুটি সঠিক উত্তর না থাকে */
    if(idiomMeanCount[x[1]] === 1)
      addQ("Which idiom means '" + x[1] + "'?", x[0], pickN(idiomPool, [x[0]], 3, i * 5 + 42),
        "'" + x[1] + "' অর্থ বোঝাতে idiomটি হলো '" + x[0] + "'।");
  });
  /* ---------- ৬) One-word substitution: [সংজ্ঞা, শব্দ] ---------- */
  var ONEWORD = [
    ["A person who speaks many languages","Polyglot"],["One who can use both hands equally well","Ambidextrous"],
    ["A person who knows everything","Omniscient"],["One who is present everywhere","Omnipresent"],
    ["One who has unlimited power","Omnipotent"],["A life story written by oneself","Autobiography"],
    ["A life story written by another person","Biography"],["A person who loves his own country","Patriot"],
    ["One who hates mankind","Misanthrope"],["One who loves mankind","Philanthropist"],
    ["One who looks at the bright side of things","Optimist"],["One who looks at the dark side of things","Pessimist"],
    ["One who cannot read or write","Illiterate"],["One who is new to a subject or job","Novice"],
    ["An animal that eats only plants","Herbivore"],["An animal that eats only flesh","Carnivore"],
    ["An animal that eats both plants and flesh","Omnivore"],["A place where birds are kept","Aviary"],
    ["A place where bees are kept","Apiary"],["A place where fish are kept","Aquarium"],
    ["A place where orphans are brought up","Orphanage"],["A place where dead bodies are kept for identification","Morgue"],
    ["A building where aircraft are kept","Hangar"],["A place where weapons and ammunition are stored","Arsenal"],
    ["A collection of poems","Anthology"],["A book containing words and their meanings","Dictionary"],
    ["A book containing information on all subjects","Encyclopedia"],["The study of living things","Biology"],
    ["The study of plants","Botany"],["The study of animals","Zoology"],
    ["The study of the earth and its rocks","Geology"],["The study of stars and planets","Astronomy"],
    ["Government by the people","Democracy"],["Government by a king or queen","Monarchy"],
    ["Government by the rich","Plutocracy"],["Government by officials","Bureaucracy"],
    ["Words written on a tomb","Epitaph"],["A remedy for all diseases","Panacea"],
    ["That which cannot be heard","Inaudible"],["That which cannot be seen","Invisible"],
    ["That which cannot be read","Illegible"],["That which cannot be believed","Incredible"],
    ["That which cannot be avoided","Inevitable"],["That which cannot be conquered","Invincible"],
    ["That which cannot be corrected","Incorrigible"],["That which cannot be explained","Inexplicable"],
    ["That which cannot be imitated","Inimitable"],["That which cannot be satisfied","Insatiable"],
    ["One who is incapable of making mistakes","Infallible"],["A person who does not believe in God","Atheist"],
    ["A person who believes in God","Theist"],["One who doubts the existence of God","Agnostic"],
    ["A person who speaks two languages","Bilingual"],["Murder of a human being","Homicide"],
    ["Murder of one's own father","Patricide"],["Murder of one's own mother","Matricide"],
    ["The killing of oneself","Suicide"],["A person who is a hundred years old","Centenarian"],
    ["A disease which spreads by contact","Contagious"],["A disease affecting a large population at the same time","Epidemic"],
    ["One who journeys to a holy place","Pilgrim"],["A person who is a citizen of the world","Cosmopolitan"],
    ["A person who works only for money","Mercenary"],["One who lives by begging","Mendicant"],
    ["A speech delivered without previous preparation","Extempore"],["A person who eats too much","Glutton"],
    ["A person who is well known for bad qualities","Notorious"],["That which is fit to be eaten","Edible"],
    ["A place where medicines are prepared and sold","Dispensary"],["A place where milk and milk products are made and sold","Dairy"],
    ["The absence of government in a country","Anarchy"],["A government by a dictator","Dictatorship"],
    ["One who does a thing for pleasure, not professionally","Amateur"],["A person who travels on foot","Pedestrian"],
    ["A book published after the death of its author","Posthumous"],["One who is opposed to all change","Conservative"],
    ["A person who is an expert in the science of languages","Linguist"],["The art of beautiful handwriting","Calligraphy"]
  ];
  var owPool = ONEWORD.map(function(x){ return x[1]; });
  var owDefPool = ONEWORD.map(function(x){ return x[0]; });
  ONEWORD.forEach(function(x, i){
    addQ(x[0] + " — one word:", x[1], pickN(owPool, [x[1]], 3, i * 3 + 51),
      "'" + x[0] + "' — এর এক-শব্দের প্রকাশ (one-word substitution) হলো '" + x[1] + "'।");
    addQ("What does '" + x[1] + "' mean?", x[0], pickN(owDefPool, [x[0]], 3, i * 5 + 52),
      "'" + x[1] + "' শব্দের অর্থ: " + x[0].charAt(0).toLowerCase() + x[0].slice(1) + "।");
  });
  /* ---------- ৭) Plural form: [singular, plural] ---------- */
  var PLURALS = [
    ["phenomenon","phenomena"],["criterion","criteria"],["analysis","analyses"],["thesis","theses"],
    ["crisis","crises"],["bacterium","bacteria"],["datum","data"],["medium","media"],
    ["curriculum","curricula"],["syllabus","syllabi"],["focus","foci"],["index","indices"],
    ["appendix","appendices"],["child","children"],["man","men"],["woman","women"],
    ["foot","feet"],["tooth","teeth"],["goose","geese"],["mouse","mice"],
    ["ox","oxen"],["leaf","leaves"],["knife","knives"],["wolf","wolves"],
    ["life","lives"],["wife","wives"],["half","halves"],["shelf","shelves"],
    ["thief","thieves"],["potato","potatoes"],["hero","heroes"],["tomato","tomatoes"],
    ["echo","echoes"],["city","cities"],["baby","babies"],["story","stories"],
    ["day","days"],["key","keys"],["valley","valleys"],["church","churches"],
    ["box","boxes"],["class","classes"],["watch","watches"],["deer","deer"],
    ["sheep","sheep"],["fish","fish"],["species","species"],["series","series"],
    ["person","people"],["louse","lice"],["cactus","cacti"],["fungus","fungi"],
    ["nucleus","nuclei"],["stimulus","stimuli"],["memorandum","memoranda"],["oasis","oases"],
    ["diagnosis","diagnoses"],["hypothesis","hypotheses"],["vertex","vertices"],["matrix","matrices"],
    ["larva","larvae"],["formula","formulae"],["antenna","antennae"],["alumna","alumnae"],
    ["calf","calves"],["loaf","loaves"],["self","selves"],["elf","elves"],
    ["army","armies"],["lady","ladies"],["country","countries"],["fly","flies"],
    ["duty","duties"],["copy","copies"],["reply","replies"],["story","stories"],
    ["monkey","monkeys"],["donkey","donkeys"],["turkey","turkeys"],["chimney","chimneys"],
    ["chief","chiefs"],["roof","roofs"],["belief","beliefs"],["proof","proofs"],
    ["photo","photos"],["piano","pianos"],["studio","studios"],["radio","radios"],
    ["zoo","zoos"],["kangaroo","kangaroos"],["volcano","volcanoes"],["mango","mangoes"],
    ["cargo","cargoes"],["mosquito","mosquitoes"],["buffalo","buffaloes"],["negro","negroes"]
  ];
  var plPool = PLURALS.map(function(x){ return x[1]; });
  var sgPool = PLURALS.map(function(x){ return x[0]; });
  PLURALS.forEach(function(x, i){
    addQ("What is the plural form of '" + x[0] + "'?", x[1], pickN(plPool, [x[1]], 3, i * 3 + 61),
      "'" + x[0] + "'-এর plural form '" + x[1] + "'।");
    addQ("'" + x[1] + "' is the plural of —", x[0], pickN(sgPool, [x[0]], 3, i * 5 + 62),
      "'" + x[1] + "' হলো '" + x[0] + "'-এর plural form।");
  });
  /* ---------- ৮) সঠিক বানান (spelling) ---------- */
  var SPELL = [["occasion","a special event"],["necessary","needed; essential"],["separate","to divide; apart"],
    ["definitely","certainly"],["accommodate","to provide space for"],["embarrass","to make someone feel ashamed"],
    ["government","the ruling authority of a country"],["environment","the surroundings"],["committee","a group appointed for a task"],
    ["occurrence","an incident; something that happens"],["beginning","the start"],["successful","having achieved success"],
    ["business","trade; commerce"],["knowledge","awareness; learning"],["experience","practical contact with events"],
    ["conscience","the inner sense of right and wrong"],["convenient","easy to use; handy"],["tomorrow","the day after today"],
    ["February","the second month of the year"],["Wednesday","the fourth day of the week"],["professor","a senior university teacher"],
    ["restaurant","a place where meals are served"],["maintenance","the act of keeping something in good condition"],
    ["questionnaire","a set of written questions"],["rhythm","a regular pattern of beats"],["liaison","close connection; contact"],
    ["noticeable","easily seen"],["possession","ownership; something owned"],["privilege","a special right"],
    ["recommend","to suggest as worthy"],["secretary","an office assistant"],["superintendent","a person in charge"],
    ["threshold","the starting point"],["vacuum","completely empty space"],["withhold","to refuse to give"],
    ["pursue","to chase; to follow"],["millennium","a period of one thousand years"],["harassment","aggressive pressure or intimidation"],
    ["indispensable","absolutely necessary"],["perseverance","steady persistence"],["fluorescent","glowing under radiation"],
    ["hierarchy","a system of ranks"],["pneumonia","a serious lung disease"],["psychology","the study of the mind"],
    ["silhouette","a dark outline shape"],["bureaucracy","government by officials"],["calendar","a chart of days and months"],
    ["discipline","training to obey rules"],["exaggerate","to overstate"],["guarantee","a promise of quality"],
    ["humorous","funny; amusing"],["ignorance","lack of knowledge"],["jewellery","ornaments such as rings and necklaces"],
    ["kindergarten","a school for young children"],["laboratory","a room for scientific experiments"],
    ["magnificent","extremely beautiful; grand"],["neighbour","a person living nearby"],["opportunity","a favourable chance"],
    ["parliament","the supreme legislature"],["receipt","written proof of payment"],["schedule","a timetable"],
    ["technique","a method of doing something"],["umbrella","a canopy used against rain"],["village","a small rural settlement"],
    ["whisper","to speak very softly"]];
  function misspells(w){
    var res = [];
    function tryAdd(s){ if(s && s !== w && res.indexOf(s) < 0) res.push(s); }
    var i = Math.max(1, Math.floor(w.length / 3));
    tryAdd(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
    var vowels = "aeiou", vi = -1;
    for(var k = 1; k < w.length; k++){ if(vowels.indexOf(w[k]) >= 0){ vi = k; } }
    if(vi > 0) tryAdd(w.slice(0, vi) + w.slice(vi + 1));
    var j = Math.max(1, w.length - 3);
    tryAdd(w.slice(0, j) + w[j] + w.slice(j));
    tryAdd(w.replace("ie", "ei"));
    tryAdd(w.replace("ei", "ie"));
    tryAdd(w.replace("er", "or"));
    tryAdd(w.replace("ar", "er"));
    tryAdd(w.replace("able", "ible"));
    tryAdd(w.replace("ible", "able"));
    tryAdd(w.replace("ance", "ence"));
    tryAdd(w.replace("ence", "ance"));
    tryAdd(w.replace("ous", "us"));
    tryAdd(w.slice(0, 2) + (w[2] === "a" ? "e" : "a") + w.slice(3));
    return res;
  }
  SPELL.forEach(function(sw, i){
    var w = sw[0], ms = misspells(w);
    if(ms.length < 3) return;
    addQ("Which one is correctly spelt? (The word means: '" + sw[1] + "')", w, ms.slice(0, 3),
      "সঠিক বানান হলো '" + w + "'।");
    addQ("Which one is wrongly spelt? (The intended word means: '" + sw[1] + "')", ms[0], [w, ms[1], ms[3] || ms[2]],
      "ভুল বানানটি '" + ms[0] + "' — সঠিক বানান '" + w + "'।");
  });
  /* ---------- ৯) Degree of comparison: [positive, comparative, superlative] ---------- */
  var DEGREE = [
    ["tall","taller","tallest"],["short","shorter","shortest"],["long","longer","longest"],
    ["small","smaller","smallest"],["big","bigger","biggest"],["hot","hotter","hottest"],
    ["thin","thinner","thinnest"],["fat","fatter","fattest"],["happy","happier","happiest"],
    ["easy","easier","easiest"],["busy","busier","busiest"],["early","earlier","earliest"],
    ["good","better","best"],["bad","worse","worst"],["far","farther","farthest"],
    ["little","less","least"],["much","more","most"],["many","more","most"],
    ["beautiful","more beautiful","most beautiful"],["intelligent","more intelligent","most intelligent"],
    ["careful","more careful","most careful"],["difficult","more difficult","most difficult"],
    ["important","more important","most important"],["popular","more popular","most popular"],
    ["strong","stronger","strongest"],["weak","weaker","weakest"],["rich","richer","richest"],
    ["poor","poorer","poorest"],["young","younger","youngest"],["old","older","oldest"],
    ["cold","colder","coldest"],["fast","faster","fastest"],["slow","slower","slowest"],
    ["bright","brighter","brightest"],["dark","darker","darkest"],["high","higher","highest"],
    ["deep","deeper","deepest"],["wide","wider","widest"],["narrow","narrower","narrowest"],
    ["hard","harder","hardest"],["clean","cleaner","cleanest"],["heavy","heavier","heaviest"],
    ["quick","quicker","quickest"],["sweet","sweeter","sweetest"],["kind","kinder","kindest"]
  ];
  DEGREE.forEach(function(d){
    var pos = d[0], comp = d[1], sup = d[2];
    var compWrong = comp.indexOf("more ") === 0 ? [pos, sup, pos + "er"] : [pos, sup, "more " + pos];
    var supWrong = sup.indexOf("most ") === 0 ? [pos, comp, pos + "est"] : [pos, comp, "most " + pos];
    addQ("Choose the correct form of '" + pos + "': He is ___ than his elder brother.", comp, compWrong,
      "‘Than’ থাকলে comparative degree বসে — '" + pos + "'-এর comparative form '" + comp + "'।");
    addQ("Choose the correct form of '" + pos + "': He is the ___ student in the class.", sup, supWrong,
      "‘The’ + superlative degree — '" + pos + "'-এর superlative form '" + sup + "'।");
    addQ("Choose the correct form of '" + pos + "': She is ___ than any other girl in the village.", comp, compWrong,
      "‘Than any other’ গঠনে comparative degree ব্যবহৃত হয়: '" + comp + "'।");
  });
  /* ---------- ১০) Phrasal verb: [phrase, অর্থ] ---------- */
  var PHRASAL = [
    ["put off","postpone"],["put on","wear"],["put out","extinguish"],["take off","remove"],
    ["look into","investigate"],["look after","take care of"],["look for","search"],
    ["look over","examine"],["come round","recover"],["call off","cancel"],
    ["carry on","continue"],["carry out","execute; obey"],["get over","overcome"],
    ["give up","abandon"],["break down","stop working; collapse"],["break out","start suddenly"],
    ["break into","enter by force"],["bring about","cause"],["bring up","rear; raise"],
    ["come across","meet by chance"],["come by","obtain"],["fall out","quarrel"],
    ["go through","experience; pass"],["hand over","transfer"],["hold on","wait"],
    ["keep on","continue"],["make out","understand"],["pass away","die"],
    ["pass out","faint"],["pick out","choose"],["point out","indicate"],
    ["set out","start a journey"],["set up","establish"],["stand for","represent"],
    ["take over","assume control"],["take place","happen"],["turn down","reject; refuse"],
    ["turn into","become"],["turn out","prove to be"],["work out","solve"],
    ["account for","explain"],["abide by","obey; accept"],["bear with","tolerate"],
    ["call at","visit a place"],["call on","visit a person"],["call up","remember; telephone"],
    ["cut down","reduce"],["cut off","disconnect"],["do away with","abolish"],
    ["find out","discover"],["get along","be friendly"],["get away","escape"],
    ["get back","return"],["get off","leave a vehicle"],["get on","board a vehicle"],
    ["get through","pass; complete"],["give away","distribute free"],["give in","surrender"],
    ["give off","emit"],["go ahead","proceed"],["go off","explode"],
    ["grow up","become adult"],["hand in","submit"],["hold back","restrain"],
    ["hold up","delay"],["keep away","avoid"],["keep up","maintain"],
    ["lay off","dismiss workers"],["leave out","omit"],["let down","disappoint"],
    ["let out","release"],["live up to","fulfil expectations"],["look ahead","think of the future"],
    ["look back","recall the past"],["look down upon","despise"],["look up","search in a book"],
    ["look up to","respect"],["make up","invent; compensate"],["make up for","compensate"],
    ["mix up","confuse"],["pass on","transmit"],["pay back","repay"],
    ["pick up","lift; learn casually"],["pull down","demolish"],["pull through","survive a serious illness"],
    ["put aside","save for later"],["put away","store"],["put back","return to its place"],
    ["put forward","propose"],["put up with","tolerate"],["run across","meet by chance"],
    ["run after","chase"],["run away","flee"],["run into","meet unexpectedly"],
    ["run out of","exhaust the supply of"],["run over","knock down by a vehicle"],["see off","bid farewell"],
    ["see through","understand the true nature of"],["sell out","sell all"],["send for","summon"],
    ["set aside","reserve"],["set in","begin (season)"],["set off","start a journey"],
    ["settle down","become calm"],["settle for","accept less"],["show off","display proudly"],
    ["show up","appear"],["shut down","close permanently"],["sort out","resolve"],
    ["speak out","express openly"],["speak up","speak louder"],["speed up","accelerate"],
    ["spell out","explain in detail"],["stand by","support; be ready"],["stand out","be noticeable"],
    ["stay up","not go to bed"],["stick to","adhere to"],["sum up","summarise"],
    ["take after","resemble"],["take apart","dismantle"],["take away","remove"],
    ["take back","retract"],["take down","write down"],["take in","deceive"],
    ["take on","undertake"],["take out","extract"],["take up","start a hobby"],
    ["talk over","discuss"],["tear down","demolish"],["tell apart","distinguish"],
    ["tell off","scold"],["think over","consider carefully"],["think up","invent"],
    ["throw away","discard"],["throw out","expel"],["tie up","bind"],
    ["touch on","mention briefly"],["track down","find after searching"],["try on","test clothing"],
    ["try out","test"],["turn against","become hostile"],["turn away","refuse entry"],
    ["turn back","return"],["turn in","submit"],["turn off","switch off"],
    ["turn on","switch on"],["turn over","hand over"],["turn up","appear"],
    ["use up","consume completely"],["wake up","awaken"],["walk out","leave angrily"],
    ["warm up","prepare by exercise"],["wash away","carry away by water"],["watch out","be careful"],
    ["wear off","fade gradually"],["wear out","become unusable"],["wipe out","destroy completely"],
    ["work on","be engaged in"],["write down","record in writing"],["write off","cancel a debt"],
    ["stand up","rise to one's feet"],["sit down","take a seat"],["lie down","recline"],
    ["go on","continue"],["come out","be published; appear"],["come in","enter"],
    ["come back","return"],["go back","return"],["go away","leave"],
    ["go out","leave the house; be extinguished"],["come up","rise; be mentioned"],["come down","fall; decrease"],
    ["break up","come to an end; disperse"],["break off","stop suddenly"],["break in","interrupt"],
    ["bring out","publish"],["bring in","introduce; earn"],["bring down","reduce"],
    ["bring forward","present; propose"],["carry off","win; succeed"],["carry through","complete successfully"],
    ["catch up","reach the same level"],["check out","pay and leave; investigate"],["cheer up","become happier"],
    ["clear up","make tidy; solve"],["close down","stop operating permanently"],["come about","happen"],
    ["come along","accompany; progress"],["come forward","offer help"],["come off","succeed; take place"],
    ["come through","survive; succeed"],["count on","rely on"],["crop up","appear unexpectedly"],
    ["deal in","trade in"],["deal with","handle; be about"],["depend on","rely on"],
    ["die down","become weaker"],["die out","become extinct"],["dig up","find by digging; discover"],
    ["do up","fasten; decorate"],["draw up","prepare a document"],["dress up","wear formal clothes"],
    ["drop in","visit briefly"],["drop off","fall asleep; deliver"],["drop out","leave school early"],
    ["dry up","stop flowing"],["eat up","eat completely"],["end up","finally become"],
    ["face up to","accept and deal with"],["fall apart","break into pieces"],["fall back","retreat"],
    ["fall behind","fail to keep up"],["fall for","fall in love with; be deceived by"],["fall off","decrease"],
    ["fall through","fail to happen"],["feel like","want to"],["figure out","understand; solve"],
    ["fill in","complete a form"],["fill up","make full"],["find fault with","criticise"],
    ["finish off","complete; kill"],["fit in","be accepted"],["fix up","arrange; repair"],
    ["follow up","take further action"],["fool around","behave foolishly"],["frown upon","disapprove of"],
    ["gather up","collect"],["get about","move around; travel"],["get across","make understood"],
    ["get ahead","make progress"],["get at","reach; imply"],["get behind","fall behind schedule"],
    ["get down","record; depress"],["get down to","start doing seriously"],["get in","enter; arrive"],
    ["get into","become involved in"],["get out","leave; escape"],["get out of","avoid doing"],
    ["get round","persuade; overcome"],["get together","meet socially"],["get up","rise from bed"],
    ["give back","return something"],["give out","distribute; come to an end"],["give over","stop doing"],
    ["glance at","look quickly"],["go about","approach a task"],["go against","oppose"],
    ["go along with","agree with"],["go around","circulate; be enough"],["go by","pass (time)"],
    ["go down","decrease; set (sun)"],["go for","try to achieve; attack"],["go in","enter"],
    ["go into","investigate; enter"],["go out with","date"],["go over","review; examine"],
    ["go round","visit; be enough"],["go together","match; accompany"],["go under","fail; sink"],
    ["go up","increase; rise"],["go without","manage without"],["grow apart","become distant"],
    ["grow back","grow again"],["grow out of","stop doing as one grows"],["grow together","become closer"],
    ["hand back","return"],["hand down","pass to the next generation"],["hand out","distribute"],
    ["hang around","stay in a place"],["hang on","wait; hold tightly"],["hang out","spend time socially"],
    ["hang up","end a phone call"],["happen to","do by chance"],["head for","go towards"],
    ["head off","prevent; intercept"],["hear about","be told about"],["hear from","receive news from"],
    ["hear of","know of the existence of"],["hear out","listen completely"],["heat up","make hot"],
    ["help out","assist"],["hit back","retaliate"],["hit on","discover by chance"],
    ["hit out at","criticise strongly"],["hold against","resent"],["hold down","keep a job; restrain"],
    ["hold off","delay"],["hold onto","keep; grasp"],["hold out","resist; offer"],
    ["hold together","remain united"],["hook up","connect"],["hurry up","move faster"],
    ["identify with","relate to"],["impress on","emphasise to"],["improve on","do better than"],
    ["insist on","demand firmly"],["invite in","ask to enter"],["invite out","ask to go out"],
    ["iron out","resolve small problems"],["join in","participate"],["join up","enlist"],
    ["joke around","behave playfully"],["jot down","write quickly"],["jump at","accept eagerly"],
    ["jump in","interrupt; enter quickly"],["keep at","persist"],["keep back","withhold; stay back"],
    ["keep down","control; suppress"],["keep from","prevent; abstain"],["keep in","make stay inside"],
    ["keep off","avoid"],["keep out","not enter"],["keep out of","stay away from"],
    ["keep to","follow; adhere"],["keep up with","stay at the same level as"],["kick in","start to work"],
    ["kick off","begin"],["kick out","expel"],["kill off","destroy completely"],
    ["knock at","strike a door to gain entry"],["knock down","demolish; hit to the ground"],["knock off","stop work; steal"],
    ["knock out","make unconscious"],["knock over","cause to fall"],["know about","be familiar with"],
    ["laugh at","mock"],["launch into","start enthusiastically"],["lay aside","save; put aside"],
    ["lay down","state rules; surrender"],["lay into","attack violently"],["lay out","arrange; spend"],
    ["lead to","result in"],["lean on","depend on; pressure"],["leap at","accept eagerly"],
    ["leave aside","not consider"],["leave behind","forget to take; outrun"],["leave for","depart for"],
    ["leave off","stop"],["leave on","keep switched on"],["leave out of","not involve"],
    ["leave over","remain"],["leave up to","let someone decide"],["lend itself to","be suitable for"],
    ["let in","allow to enter"],["let off","excuse; fire (a gun)"],["let on","reveal a secret"],
    ["let out of","release from"],["let up","become less strong"],["level off","become steady"],
    ["lie ahead","be in the future"],["lie behind","be the real reason"],["lie in","be found in"],
    ["lie with","be the responsibility of"],["lift up","raise"],["light up","illuminate; become bright"],
    ["lighten up","relax"],["line up","form a queue"],["link up","connect; meet"],
    ["listen in","listen secretly"],["listen out for","listen carefully for"],["listen up","pay attention"],
    ["live by","follow principles"],["live down","make people forget"],["live for","consider most important"],
    ["live in","reside at one's workplace"],["live off","depend on for income"],["live on","continue to exist; eat as main food"],
    ["live out","spend the rest of life"],["live through","experience and survive"],["live together","share a home"],
    ["live with","accept a difficult situation"],["lock away","store safely"],["lock in","confine"],
    ["lock out","prevent from entering"],["lock up","secure by locking"],["log in","sign in to a system"],
    ["log off","sign out of a system"],["long for","desire greatly"],["look about","search around"],
    ["look ahead to","anticipate"],["look around","explore"],["look at","examine; consider"],
    ["look away","turn one's gaze"],["look back on","reflect on the past"],["look down","lower one's gaze"],
    ["look in","make a short visit"],
    ["look in on","visit briefly"],["look on","watch without helping"],
    ["look out","be careful"],["look out for","watch for; be alert for"],
    ["look round","turn to look; explore"],["look through","examine quickly"],["look to","rely on; expect"],
    ["look upon","regard as"],["loosen up","relax"],
    ["lose out","be disadvantaged"],["lose out on","miss an opportunity"],["lose track of","fail to follow"],
    ["make after","chase"],["make away with","steal"],["make for","move towards; contribute to"],
    ["make into","change into"],["make of","understand; think"],["make off","escape hurriedly"],
    ["make off with","steal"],["make over","transfer ownership"],
    ["make towards","move towards"],["make up of","compose"],
    ["make up to","compensate"],["map out","plan in detail"],["mark down","reduce the price"],
    ["mark off","separate by a line"],["mark out","indicate clearly"],["mark up","increase the price"],
    ["match up","correspond"],["match up to","reach the standard of"],["measure up","reach a standard"],
    ["measure up to","be good enough for"],["meet up","come together"],["meet up with","meet by arrangement"],
    ["meet with","receive; experience"],["melt away","disappear gradually"],["melt down","melt metal for reuse"],
    ["mess about","behave foolishly"],["mess around","waste time"],["mess up","spoil; make dirty"],
    ["mess with","deal with wrongly; interfere"],["miss out","fail to benefit"],["miss out on","fail to enjoy"],
    ["mix in","add and combine"],["mock up","make a model"],
    ["model on","base on"],["move along","progress"],["move away","leave a place"],
    ["move back","return to a place"],["move down","go to a lower level"],["move forward","make progress"],
    ["move in","start living in a place"],["move into","start living in"],["move off","start moving"],
    ["move on to","start the next thing"],["move out","leave a home"],["move over","make room"],
    ["move towards","approach"],["move up","be promoted"],["mow down","kill in large numbers"],
    ["muck up","spoil"],["muddle through","manage with difficulty"],["muddle up","confuse"],
    ["mug up","study hard"],["mull over","think carefully about"],["muscle in","force one's way in"],
    ["nail down","settle definitely"],["name after","give the same name as"],["narrow down","reduce the number of options"]
  ];
  var phrMeanPool = PHRASAL.map(function(x){ return x[1]; });
  var phrPool = PHRASAL.map(function(x){ return x[0]; });
  var phrMeanCount = {};
  PHRASAL.forEach(function(x){ phrMeanCount[x[1]] = (phrMeanCount[x[1]] || 0) + 1; });
  PHRASAL.forEach(function(x, i){
    addQ("What is the meaning of the phrasal verb '" + x[0] + "'?", x[1], pickN(phrMeanPool, [x[1]], 3, i * 3 + 71),
      "'" + x[0] + "' phrasal verb-টির অর্থ '" + x[1] + "'।");
    /* একই অর্থ একাধিক phrasal verb-এর হলে উল্টো প্রশ্ন করা হয় না — যাতে দুটি সঠিক উত্তর না থাকে */
    if(phrMeanCount[x[1]] === 1)
      addQ("Which phrasal verb means '" + x[1] + "'?", x[0], pickN(phrPool, [x[0]], 3, i * 5 + 72),
        "'" + x[1] + "' অর্থের phrasal verb হলো '" + x[0] + "'।");
  });
  /* ---------- ১১) Confusing words: [প্রশ্ন, সঠিক, [ভুল অপশন ×৩], ব্যাখ্যা] ---------- */
  var CONFUSE = [
    ["Smoking seriously ___ our health.","affects",["effects","affecting","effected"],"ক্রিয়াপদ হিসেবে 'affect' মানে প্রভাব ফেলা; 'effect' সাধারণত noun (ফল/প্রভাব)।"],
    ["The medicine had an immediate ___ on the patient.","effect",["affect","affects","effects"],"‘Had an effect on’ — এখানে noun দরকার, তাই 'effect'।"],
    ["He gave me a valuable piece of ___.","advice",["advise","advices","advises"],"‘Piece of advice’ — advice একটি uncountable noun; 'advise' হলো verb।"],
    ["The doctor ___ him to take rest.","advised",["advice","adviced","advise"],"বাক্যটি past tense-এ — verb 'advise'-এর past form 'advised'।"],
    ["Take a long ___ before answering.","breath",["breathe","breathing","breaths"],"‘Take a breath’ — এখানে noun 'breath'; 'breathe' হলো verb (শ্বাস নেওয়া)।"],
    ["Fish ___ through their gills.","breathe",["breath","breaths","breathing"],"এখানে verb দরকার — 'breathe' (শ্বাস নেওয়া); 'breath' noun।"],
    ["Do not ___ your pen.","lose",["loose","loss","lost"],"‘Lose’ verb — হারানো; 'loose' adjective (ঢিলা), 'loss' noun।"],
    ["The knot is too ___.","loose",["lose","losing","lost"],"এখানে adjective দরকার — 'loose' (ঢিলা); 'lose' verb।"],
    ["The ___ of the college is a kind man.","principal",["principle","principals","principles"],"প্রতিষ্ঠানের প্রধান ব্যক্তি বোঝাতে 'principal'; 'principle' মানে নীতি।"],
    ["He is a man of ___.","principle",["principal","principals","principled"],"নীতি বোঝাতে 'principle'; 'principal' মানে প্রধান।"],
    ["Please buy some pens and paper from the ___ shop.","stationery",["stationary","station","stationer"],"লেখার সামগ্রী বোঝাতে 'stationery'; 'stationary' মানে স্থির।"],
    ["The earth is not ___; it moves round the sun.","stationary",["stationery","station","stations"],"স্থির বোঝাতে 'stationary'; 'stationery' মানে লেখার সামগ্রী।"],
    ["He is older ___ his brother.","than",["then","to","from"],"Comparative degree-এর পরে 'than' বসে।"],
    ["First finish the work; ___ you may rest.","then",["than","them","when"],"‘তারপর’ বোঝাতে 'then'; 'than' তুলনায় ব্যবহৃত হয়।"],
    ["The students left ___ bags in the classroom.","their",["there","they're","theirs"],"মালিকানা বোঝাতে possessive 'their'; 'there' মানে সেখানে।"],
    ["___ is a library near our house.","There",["Their","They're","Theirs"],"স্থান/অস্তিত্ব বোঝাতে 'There'; 'Their' মানে তাদের।"],
    ["I am not sure ___ he will come.","whether",["weather","wether","wither"],"‘আসবে কি না’ — সন্দেহ বোঝাতে 'whether'; 'weather' মানে আবহাওয়া।"],
    ["The ___ is fine today.","weather",["whether","wether","weathers"],"আবহাওয়া বোঝাতে 'weather'; 'whether' মানে কি না।"],
    ["Children ___ school uniforms.","wear",["where","were","weary"],"পরিধান করা বোঝাতে verb 'wear'; 'where' মানে কোথায়।"],
    ["___ do you live?","Where",["Wear","Were","Weary"],"স্থান সম্পর্কে প্রশ্নে 'Where' বসে।"],
    ["Do not ___ your time.","waste",["waist","west","wasted"],"অপচয় করা বোঝাতে 'waste'; 'waist' মানে কোমর।"],
    ["He tied a belt round his ___.","waist",["waste","west","wastes"],"কোমর বোঝাতে 'waist'; 'waste' মানে অপচয়।"],
    ["The two countries signed a ___ treaty.","peace",["piece","peas","peice"],"শান্তি বোঝাতে 'peace'; 'piece' মানে টুকরো।"],
    ["Give me a ___ of paper.","piece",["peace","peas","peice"],"টুকরো বোঝাতে 'piece'; 'peace' মানে শান্তি।"],
    ["It is ___ hot today.","quite",["quiet","quit","quietly"],"‘বেশ/যথেষ্ট’ বোঝাতে 'quite'; 'quiet' মানে শান্ত/নীরব।"],
    ["Please be ___ in the library.","quiet",["quite","quit","quietly"],"নীরব থাকা বোঝাতে adjective 'quiet'; 'quite' মানে বেশ।"],
    ["Regular exercise will ___ your pain.","lessen",["lesson","lessened","lessons"],"কমানো বোঝাতে verb 'lessen'; 'lesson' মানে পাঠ।"],
    ["Learn your ___ regularly.","lesson",["lessen","lessons","lessoning"],"পাঠ বোঝাতে noun 'lesson'; 'lessen' verb (কমানো)।"],
    ["He needs ___ to start his business.","capital",["capitol","captain","capitals"],"মূলধন বোঝাতে 'capital'; 'capitol' হলো যুক্তরাষ্ট্রের সংসদ ভবন।"],
    ["The parliament building of the USA is called the ___.","Capitol",["Capital","Captain","Capitals"],"যুক্তরাষ্ট্রের সংসদ ভবনের নাম 'Capitol'; 'capital' মানে রাজধানী/মূলধন।"],
    ["She received a ___ for her beautiful dress.","compliment",["complement","complements","complimentary"],"প্রশংসা বোঝাতে 'compliment'; 'complement' মানে পরিপূরক।"],
    ["The sauce is a good ___ to the dish.","complement",["compliment","complimentary","compliments"],"পরিপূরক বোঝাতে 'complement'; 'compliment' মানে প্রশংসা।"],
    ["He keeps a ___ for his daily expenses.","diary",["dairy","dairies","daily"],"দিনলিপি বোঝাতে 'diary'; 'dairy' মানে দুগ্ধ খামার/দুগ্ধজাত।"],
    ["Milk, butter and cheese are ___ products.","dairy",["diary","daily","dairies"],"দুগ্ধজাত বোঝাতে 'dairy'; 'diary' মানে দিনলিপি।"],
    ["After dinner we had a delicious ___.","dessert",["desert","deserts","desert's"],"খাবারের শেষে মিষ্টি বোঝাতে 'dessert'; 'desert' মানে মরুভূমি।"],
    ["The Sahara is a vast ___.","desert",["dessert","desserts","desert's"],"মরুভূমি বোঝাতে 'desert'; 'dessert' মানে খাবার-শেষের মিষ্টি।"],
    ["___ raining heavily now.","It's",["Its","Its'","It"],"‘It is’-এর সংক্ষিপ্ত রূপ 'It's'; 'its' মানে তার (মালিকানা)।"],
    ["The dog wagged ___ tail.","its",["it's","its'","it"],"মালিকানা বোঝাতে 'its'; 'it's' মানে it is।"],
    ["He ___ the examination last year.","passed",["past","pass","passes"],"‘উত্তীর্ণ হওয়া/পার হওয়া’ verb-এর past form 'passed'; 'past' মানে অতীত।"],
    ["In the ___, people travelled on foot.","past",["passed","pass","passing"],"অতীত কাল বোঝাতে noun 'past'; 'passed' হলো verb-এর past form।"],
    ["He read the poem ___.","aloud",["allowed","loud","allowing"],"জোরে পড়া বোঝাতে 'aloud'; 'allowed' মানে অনুমতিপ্রাপ্ত।"],
    ["Smoking is not ___ in the classroom.","allowed",["aloud","allowing","loud"],"অনুমতি বোঝাতে 'allowed'; 'aloud' মানে উচ্চস্বরে।"],
    ["She sat ___ her mother.","beside",["besides","beside of","besides of"],"পাশে বোঝাতে 'beside'; 'besides' মানে তাছাড়া।"],
    ["___ English, he speaks Arabic.","Besides",["Beside","Beside of","Except of"],"‘তাছাড়া’ বোঝাতে 'Besides'; 'Beside' মানে পাশে।"],
    ["He is an ___ scholar.","eminent",["imminent","eminence","imminence"],"বিশিষ্ট বোঝাতে 'eminent'; 'imminent' মানে আসন্ন।"],
    ["Danger is ___.","imminent",["eminent","eminence","eminently"],"আসন্ন বোঝাতে 'imminent'; 'eminent' মানে বিশিষ্ট।"],
    ["Please give me some ___ to make bread.","flour",["floor","flower","floors"],"ময়দা বোঝাতে 'flour'; 'floor' মানে মেঝে।"],
    ["The baby is playing on the ___.","floor",["flour","flower","floors"],"মেঝে বোঝাতে 'floor'; 'flour' মানে ময়দা।"],
    ["I cannot ___ you properly.","hear",["here","hare","hears"],"শোনা বোঝাতে verb 'hear'; 'here' মানে এখানে।"],
    ["Come ___ at once.","here",["hear","hare","hears"],"এখানে বোঝাতে 'here'; 'hear' মানে শোনা।"],
    ["There is a ___ in his shirt.","hole",["whole","hollow","wholes"],"ছিদ্র বোঝাতে 'hole'; 'whole' মানে পুরো/সম্পূর্ণ।"],
    ["He ate the ___ cake.","whole",["hole","hollow","holes"],"সম্পূর্ণ বোঝাতে 'whole'; 'hole' মানে ছিদ্র।"],
    ["Seven days make a ___.","week",["weak","weaks","weaken"],"সপ্তাহ বোঝাতে 'week'; 'weak' মানে দুর্বল।"],
    ["The old man is too ___ to walk.","weak",["week","weaken","weekly"],"দুর্বল বোঝাতে 'weak'; 'week' মানে সপ্তাহ।"],
    ["He took the shortest ___ to the station.","route",["root","rout","roots"],"পথ বোঝাতে 'route'; 'root' মানে শিকড়।"],
    ["The ___ of the tree is deep in the soil.","root",["route","rout","routes"],"শিকড় বোঝাতে 'root'; 'route' মানে পথ।"],
    ["The ___ of the accident was horrible.","sight",["site","cite","sites"],"দৃশ্য বোঝাতে 'sight'; 'site' মানে স্থান/জায়গা।"],
    ["They selected a ___ for the new school.","site",["sight","cite","sights"],"জায়গা বোঝাতে 'site'; 'sight' মানে দৃশ্য।"]
  ];
  CONFUSE.forEach(function(c){ addQ(c[0], c[1], c[2], c[3]); });
  /* ---------- ১২) Subject–verb agreement ---------- */
  var SVA = [
    ["One of the boys ___ absent today.","was",["were","are","have"],"‘One of + plural noun’-এর পরে verb singular হয় — 'was'।"],
    ["Each of the students ___ a book.","has",["have","are","were"],"‘Each of’-এর পরে singular verb — 'has'।"],
    ["Neither of the two answers ___ correct.","is",["are","were","have"],"‘Neither of’-এর পরে singular verb — 'is'।"],
    ["The number of students in the class ___ fifty.","is",["are","were","have"],"‘The number of’ থাকলে verb singular — 'is'।"],
    ["A number of students ___ present yesterday.","were",["was","is","has"],"‘A number of’ মানে অনেক — verb plural: 'were'।"],
    ["The committee ___ submitted its report.","has",["have","are","were"],"Committee এখানে একক unit হিসেবে singular — 'has'।"],
    ["Bread and butter ___ our daily food.","is",["are","were","have"],"‘Bread and butter’ একটিমাত্র খাবার বোঝায় — singular verb 'is'।"],
    ["The horse and carriage ___ at the door.","is",["are","were","have"],"একটিমাত্র article 'The' থাকায় একটি যানই বোঝায় — singular 'is'।"],
    ["Two-thirds of the work ___ finished.","has been",["have been","are","were"],"‘Work’ uncountable noun — singular verb 'has been'।"],
    ["More than one student ___ failed.","has",["have","are","were"],"‘More than one’-এর পরে singular verb বসে — 'has'।"],
    ["Many a student ___ failed in the test.","has",["have","are","were"],"‘Many a’-এর পরে singular noun ও singular verb — 'has'।"],
    ["Neither Rahim nor his friends ___ present.","were",["was","is","has"],"Neither...nor-এ verb কাছের subject (friends, plural) অনুযায়ী — 'were'।"],
    ["Either he or I ___ to blame.","am",["is","are","was"],"Either...or-এ verb কাছের subject (I) অনুযায়ী — 'am'।"],
    ["The teacher, along with his students, ___ going on a picnic.","is",["are","were","have"],"‘Along with’ মূল subject বদলায় না — teacher singular বলে 'is'।"],
    ["Ten miles ___ a long distance.","is",["are","were","have"],"দূরত্ব/পরিমাণ একটি একক হিসেবে singular — 'is'।"],
    ["Fifty taka ___ not a big amount.","is",["are","were","have"],"টাকার পরিমাণ একক ধারণা — singular verb 'is'।"],
    ["The United States ___ a rich country.","is",["are","were","have"],"দেশের নাম plural আকারের হলেও singular — 'is'।"],
    ["Mathematics ___ my favourite subject.","is",["are","were","have"],"বিষয়ের নাম singular — 'is'।"],
    ["The news ___ very good.","is",["are","were","have"],"‘News’ আকারে plural হলেও singular noun — 'is'।"],
    ["Each boy and each girl ___ given a prize.","was",["were","are","have"],"‘Each’ যুক্ত থাকলে verb singular — 'was'।"],
    ["Slow and steady ___ the race.","wins",["win","winning","won"],"‘Slow and steady’ একজন ব্যক্তিকে বোঝায় — singular 'wins'।"],
    ["The quality of the mangoes ___ good.","is",["are","were","have"],"মূল subject 'quality' (singular) — 'is'।"],
    ["One of my friends ___ in Dhaka.","lives",["live","living","lived"],"‘One of’-এর পরে singular verb — 'lives'।"],
    ["The captain, along with all his players, ___ arrived.","has",["have","are","were"],"‘Along with’ থাকলে verb প্রথম subject (captain) অনুযায়ী — 'has'।"],
    ["Neither food nor water ___ available there.","was",["were","are","have"],"দুটি subject-ই singular — 'was'।"],
    ["Every student ___ to submit the assignment.","has",["have","are","were"],"‘Every’-এর পরে singular verb — 'has'।"],
    ["The Arabian Nights ___ an interesting book.","is",["are","were","have"],"বইয়ের নাম একটি — singular 'is'।"],
    ["A flock of birds ___ flying over the field.","is",["are","were","have"],"‘A flock of’ collective singular — 'is'।"],
    ["The majority of the students ___ in favour of the proposal.","are",["is","was","has"],"‘Majority of + plural noun’ হলে verb plural — 'are'।"],
    ["No news ___ good news.","is",["are","were","have"],"‘News’ singular — 'is'।"]
  ];
  SVA.forEach(function(c){ addQ(c[0], c[1], c[2], c[3]); });
  /* ---------- ১৩) Articles ---------- */
  var ART = [
    ["___ sun rises in the east.","The",["A","An","No article"],"সূর্য একটিমাত্র — নির্দিষ্ট বোঝাতে 'The' বসে।"],
    ["___ moon shines at night.","The",["A","An","No article"],"চাঁদ একটিমাত্র বস্তু — 'The' বসে।"],
    ["He is ___ honest man.","an",["a","the","No article"],"‘Honest’-এর h অনুচ্চারিত, শব্দটি vowel sound দিয়ে শুরু — 'an'।"],
    ["It took us ___ hour to reach there.","an",["a","the","No article"],"‘Hour’-এর h অনুচ্চারিত — vowel sound-এর আগে 'an' বসে।"],
    ["She is ___ M.A. in English.","an",["a","the","No article"],"‘M.A.’ উচ্চারণ 'em' — vowel sound দিয়ে শুরু বলে 'an'।"],
    ["She is ___ university student.","a",["an","the","No article"],"‘University’ উচ্চারণ 'yu' — consonant sound দিয়ে শুরু বলে 'a'।"],
    ["She is ___ honest girl.","an",["a","the","No article"],"‘Honest’-এর h অনুচ্চারিত — vowel sound-এর আগে 'an' বসে।"],
    ["He gave me ___ one-taka note.","a",["an","the","No article"],"‘One’ উচ্চারণ 'wan' — consonant sound-এর আগে 'a'।"],
    ["This is ___ unique opportunity.","a",["an","the","No article"],"‘Unique’ উচ্চারণ 'yu' — consonant sound বলে 'a'।"],
    ["He plays ___ piano well.","the",["a","an","No article"],"বাদ্যযন্ত্রের আগে সাধারণত 'the' বসে — 'the piano'।"],
    ["He plays ___ football every afternoon.","No article",["a","an","the"],"খেলার নামের আগে কোনো article বসে না।"],
    ["___ Mount Everest is the highest peak in the world.","No article",["A","An","The"],"পর্বতশৃঙ্গের একক নামের আগে article বসে না।"],
    ["___ man is mortal.","No article",["A","An","The"],"জাতি/সাধারণ অর্থে 'man'-এর আগে article বসে না।"],
    ["He is ___ best boy in the class.","the",["a","an","No article"],"Superlative degree-এর আগে 'the' বসে।"],
    ["Dhaka is ___ capital of Bangladesh.","the",["a","an","No article"],"একটিমাত্র পদ/রাজধানী নির্দিষ্ট বোঝাতে 'the'।"],
    ["___ cow is a useful animal.","The",["A","An","No article"],"জাতি বোঝাতে singular noun-এর আগে 'The' বসতে পারে — 'The cow'।"],
    ["He is ___ teacher in our school.","a",["an","the","No article"],"পেশা প্রথমবার অনির্দিষ্টভাবে বললে 'a' বসে।"],
    ["I saw ___ one-eyed man on the road.","a",["an","the","No article"],"‘One-eyed’ উচ্চারণ 'wan' — consonant sound বলে 'a'।"],
    ["She bought ___ umbrella yesterday.","an",["a","the","No article"],"‘Umbrella’ vowel sound দিয়ে শুরু — 'an'।"],
    ["He is ___ honourable person.","an",["a","the","No article"],"‘Honourable’-এর h অনুচ্চারিত — 'an'।"],
    ["The earth moves round ___ sun.","the",["a","an","No article"],"একটিমাত্র সূর্য — 'the'।"],
    ["___ Ganga is a holy river.","The",["A","An","No article"],"নদীর নামের আগে 'The' বসে।"],
    ["He reads ___ Quran every morning.","the",["a","an","No article"],"ধর্মগ্রন্থের নামের আগে 'the' বসে।"],
    ["___ tiger is a ferocious animal.","The",["A","An","No article"],"জাতি বোঝাতে 'The tiger'।"],
    ["He went to ___ school to meet the teacher.","the",["a","an","No article"],"প্রাথমিক উদ্দেশ্য ছাড়া অন্য কাজে গেলে 'the school' বসে।"],
    ["My father is ___ M.P.","an",["a","the","No article"],"‘M.P.’ উচ্চারণ 'em-pi' — vowel sound বলে 'an'।"],
    ["It is ___ historical place.","a",["an","the","No article"],"‘Historical’-এর h উচ্চারিত হয় — consonant sound বলে 'a'।"],
    ["He is ___ European.","a",["an","the","No article"],"‘European’ consonant sound ('yu') দিয়ে শুরু — 'a'।"]
  ];
  ART.forEach(function(c){ addQ(c[0], c[1], c[2], c[3]); });
  /* ---------- ১৪) Since / For (parameterized) ---------- */
  var SF_FRAMES = ["I have been living in Dhaka ___ ","She has been working in this office ___ ","They have known each other ___ ",
    "Rahim has been waiting here ___ ","We have not seen him ___ ","He has been suffering from fever ___ ",
    "The students have been preparing for the admission test ___ ","It has been raining ___ ",
    "My brother has been studying in this college ___ ","The shop has been closed ___ "];
  var SF_POINTS = ["2015","2018","2020","2022","Monday","last week","morning","last night","childhood","January","the age of five","last Friday"];
  var SF_DURS = ["two hours","three days","a week","five years","a long time","ten minutes","six months","many years","two weeks","half an hour","a month","four years"];
  SF_FRAMES.forEach(function(f){
    SF_POINTS.forEach(function(p){
      addQ(f + p + ".", "since", ["for","from","by"],
        "'" + p + "' একটি নির্দিষ্ট সময় (point of time) — present perfect/continuous tense-এ point of time-এর আগে 'since' বসে।");
    });
    SF_DURS.forEach(function(d){
      addQ(f + d + ".", "for", ["since","from","by"],
        "'" + d + "' একটি সময়কাল (period of time) — period of time-এর আগে 'for' বসে।");
    });
  });
  /* ---------- ১৫) Conditionals ---------- */
  var COND = [
    ["If you study hard, you ___ in the exam.","will succeed",["would succeed","would have succeeded","succeeded"],"সম্ভাব্য শর্ত (first conditional): if + present simple, main clause-এ will + verb।"],
    ["If he comes, I ___ with him.","will go",["would go","would have gone","went"],"First conditional — 'will go'।"],
    ["If it rains, the match ___ postponed.","will be",["would be","would have been","was"],"First conditional — 'will be'।"],
    ["If she invites me, I ___ her party.","will attend",["would attend","would have attended","attended"],"First conditional — 'will attend'।"],
    ["If they work hard, they ___ good results.","will get",["would get","would have got","got"],"First conditional — 'will get'।"],
    ["If I were a bird, I ___ in the sky.","would fly",["will fly","would have flown","flew"],"অবাস্তব কল্পনা (second conditional): if + past simple (were), main clause-এ would + verb।"],
    ["If I were rich, I ___ the poor.","would help",["will help","would have helped","helped"],"Second conditional — 'would help'।"],
    ["If he were here, he ___ the problem.","would solve",["will solve","would have solved","solved"],"Second conditional — 'would solve'।"],
    ["If I had a car, I ___ to the village.","would drive",["will drive","would have driven","drove"],"Second conditional — বর্তমানের অবাস্তব শর্তে 'would drive'।"],
    ["If she were the principal, she ___ the rules.","would change",["will change","would have changed","changed"],"Second conditional — 'would change'।"],
    ["If he had studied hard, he ___ the examination.","would have passed",["will pass","would pass","passed"],"অতীতের অপূর্ণ শর্ত (third conditional): if + past perfect, main clause-এ would have + past participle।"],
    ["If you had come earlier, you ___ the train.","would have caught",["will catch","would catch","caught"],"Third conditional — 'would have caught'।"],
    ["If I had known his address, I ___ him a letter.","would have written",["will write","would write","wrote"],"Third conditional — 'would have written'।"],
    ["If they had played well, they ___ the match.","would have won",["will win","would win","won"],"Third conditional — 'would have won'।"],
    ["If she had saved money, she ___ a house.","would have bought",["will buy","would buy","bought"],"Third conditional — 'would have bought'।"]
  ];
  COND.forEach(function(c){ addQ(c[0], c[1], c[2], c[3]); });
  /* ---------- ১৬) Tag questions ---------- */
  var TAGS = [
    ["He is a teacher, ___?","isn't he",["is he","isn't it","doesn't he"],"বাক্য positive হলে tag negative হয়; subject 'He' ও verb 'is' অনুযায়ী tag 'isn't he'।"],
    ["She can swim, ___?","can't she",["can she","can't it","doesn't she"],"Modal verb 'can'-এর tag 'can't she'।"],
    ["They went home, ___?","didn't they",["did they","weren't they","don't they"],"Past simple positive বাক্যের tag 'didn't they'।"],
    ["You are not busy, ___?","are you",["aren't you","isn't it","do you"],"বাক্য negative হলে tag positive হয় — 'are you'।"],
    ["He does not smoke, ___?","does he",["doesn't he","is he","did he"],"Negative বাক্যের tag positive — 'does he'।"],
    ["Let's go for a walk, ___?","shall we",["will we","shan't we","do we"],"‘Let's’ থাকলে tag হয় 'shall we'।"],
    ["Open the door, ___?","will you",["shall you","do you","isn't it"],"Imperative বাক্যের tag সাধারণত 'will you'।"],
    ["I am right, ___?","aren't I",["amn't I","isn't I","am I"],"‘I am’-এর tag-এ নিয়ম অনুযায়ী 'aren't I' ব্যবহৃত হয়।"],
    ["Nobody came, ___?","did they",["didn't they","did he","didn't anybody"],"‘Nobody’ negative ধারণা দেয়, তাই tag positive; subject হিসেবে 'they' — 'did they'।"],
    ["Everybody was present, ___?","weren't they",["wasn't he","weren't he","didn't they"],"‘Everybody’-এর tag-এ subject 'they' — 'weren't they'।"],
    ["She hardly visits us, ___?","does she",["doesn't she","is she","didn't she"],"‘Hardly’ negative অর্থ দেয় — tag positive 'does she'।"],
    ["He never tells a lie, ___?","does he",["doesn't he","is he","did he"],"‘Never’ থাকলে বাক্য negative ধরা হয় — tag 'does he'।"],
    ["There is a mosque here, ___?","isn't there",["isn't it","is there","doesn't it"],"‘There’-এর tag-এ 'there'-ই থাকে — 'isn't there'।"],
    ["The boy has finished, ___?","hasn't he",["has he","isn't he","didn't he"],"Present perfect-এর tag 'hasn't he'।"],
    ["You will help me, ___?","won't you",["will you","shan't you","don't you"],"‘Will’-এর negative tag 'won't you'।"],
    ["It is raining, ___?","isn't it",["is it","doesn't it","aren't it"],"Subject 'It' ও verb 'is' — tag 'isn't it'।"],
    ["They have not arrived, ___?","have they",["haven't they","did they","are they"],"Negative বাক্যের tag positive — 'have they'।"],
    ["He speaks English well, ___?","doesn't he",["does he","isn't he","didn't he"],"Present simple positive বাক্যের tag 'doesn't he'।"],
    ["We must obey the rules, ___?","mustn't we",["must we","don't we","aren't we"],"‘Must’-এর tag 'mustn't we'।"],
    ["She sang a song, ___?","didn't she",["did she","doesn't she","wasn't she"],"Past simple-এর tag 'didn't she'।"]
  ];
  TAGS.forEach(function(c){ addQ(c[0], c[1], c[2], c[3]); });
  /* ---------- ১৭) Voice change (frame verbs থেকে) ---------- */
  FVERBS.forEach(function(v){
    var past = v[1], pp = v[2], obj = v[4];
    var objCap = obj.charAt(0).toUpperCase() + obj.slice(1);
    var correct = objCap + " was " + pp + " by Rahim yesterday.";
    var d1 = objCap + " is " + pp + " by Rahim yesterday.";
    var d2 = past !== pp ? objCap + " was " + past + " by Rahim yesterday." : objCap + " was " + v[0] + " by Rahim yesterday.";
    var d3 = past !== pp ? objCap + " has been " + past + " by Rahim yesterday." : objCap + " have been " + pp + " by Rahim yesterday.";
    addQ("Choose the correct passive form of: 'Rahim " + past + " " + obj + " yesterday.'", correct, [d1, d2, d3],
      "Past simple-এর passive: object + was/were + past participle — '" + pp + "'। বাকি অপশনগুলোতে tense বা verb-form ভুল আছে।");
    var actCorrect = "Rahim " + past + " " + obj + " yesterday.";
    var a1 = "Rahim is " + v[3] + " " + obj + " yesterday.";
    var a2 = "Rahim has " + v[0] + " " + obj + " yesterday.";
    var a3 = "Rahim " + sForm(v[0]) + " " + obj + " yesterday.";
    addQ("Choose the correct active form of: '" + objCap + " was " + pp + " by Rahim yesterday.'", actCorrect, [a1, a2, a3],
      "Passive বাক্যটি past simple-এ আছে ('was + " + pp + "'), তাই active form-এ past simple '" + past + "' বসবে; 'yesterday' থাকায় present form চলবে না।");
  });
  /* ---------- ১৮) Narration (reported speech) ---------- */
  var NARR = [
    ["He said to me, 'I am busy now.' — Choose the correct indirect speech:","He told me that he was busy then.",["He told me that he is busy now.","He told me that I was busy then.","He said me that he was busy then."],"Reporting verb past হলে tense এক ধাপ পেছায় (am → was) এবং 'now' হয় 'then'; 'said to' indirect-এ 'told' হয়।"],
    ["She said, 'I will help you.' — Choose the correct indirect speech:","She said that she would help me.",["She said that she will help you.","She said that I would help her.","She told that she would help me."],"‘Will’ indirect speech-এ 'would' হয় এবং pronoun বক্তার অনুযায়ী বদলায়।"],
    ["Rahim said, 'I have finished my work.' — Choose the correct indirect speech:","Rahim said that he had finished his work.",["Rahim said that he has finished his work.","Rahim said that I had finished my work.","Rahim said that he finished his work yesterday."],"Present perfect indirect-এ past perfect হয় — 'had finished'।"],
    ["The teacher said to the students, 'Keep quiet.' — Choose the correct indirect speech:","The teacher ordered the students to keep quiet.",["The teacher ordered the students that keep quiet.","The teacher said the students to keep quiet.","The teacher ordered the students keep quiet."],"আদেশ বোঝাতে reporting verb 'ordered' + object + to-infinitive বসে।"],
    ["He said to me, 'Please help me.' — Choose the correct indirect speech:","He requested me to help him.",["He requested me that help him.","He said to me to help him.","He requested me please to help him."],"অনুরোধ বোঝাতে 'requested + object + to-infinitive' গঠন হয়।"],
    ["She said to him, 'Are you ill?' — Choose the correct indirect speech:","She asked him if he was ill.",["She asked him that was he ill.","She asked him if is he ill.","She said him if he was ill."],"Yes/no প্রশ্নের indirect-এ 'asked + if/whether' বসে এবং বাক্য statement-এর আকার নেয়।"],
    ["He said, 'What a beautiful bird it is!' — Choose the correct indirect speech:","He exclaimed with joy that it was a very beautiful bird.",["He exclaimed with joy that it is a very beautiful bird.","He said that what a beautiful bird it was.","He exclaimed that what a beautiful bird it is."],"বিস্ময়সূচক বাক্য indirect-এ 'exclaimed with joy that...' গঠনে যায় এবং tense পেছায়।"],
    ["The old man said to me, 'May Allah bless you.' — Choose the correct indirect speech:","The old man prayed that Allah might bless me.",["The old man prayed that Allah may bless me.","The old man said that may Allah bless you.","The old man prayed Allah bless me."],"ইচ্ছা/দোয়া প্রকাশক বাক্যে 'prayed that ... might' গঠন ব্যবহৃত হয়।"],
    ["He said to me, 'I shall go to Dhaka tomorrow.' — Choose the correct indirect speech:","He told me that he would go to Dhaka the next day.",["He told me that he shall go to Dhaka tomorrow.","He told me that I would go to Dhaka the next day.","He said me that he would go to Dhaka tomorrow."],"‘Shall’ → 'would' এবং 'tomorrow' → 'the next day' হয়।"],
    ["She said, 'I bought a book yesterday.' — Choose the correct indirect speech:","She said that she had bought a book the previous day.",["She said that she bought a book yesterday.","She said that I had bought a book the previous day.","She said that she has bought a book the previous day."],"Past simple indirect-এ past perfect হয়; 'yesterday' → 'the previous day'।"],
    ["He said to me, 'Do you know Rahim?' — Choose the correct indirect speech:","He asked me if I knew Rahim.",["He asked me that do I know Rahim.","He asked me if do I know Rahim.","He said me if I knew Rahim."],"Yes/no প্রশ্নে 'asked + if' বসে এবং verb statement আকারে (knew) থাকে।"],
    ["The captain said to the soldiers, 'March forward.' — Choose the correct indirect speech:","The captain ordered the soldiers to march forward.",["The captain ordered the soldiers that march forward.","The captain said the soldiers to march forward.","The captain ordered the soldiers march forward."],"সামরিক আদেশে 'ordered + object + to-infinitive'।"],
    ["She said to me, 'Thank you.' — Choose the correct indirect speech:","She thanked me.",["She said me thank you.","She told me that thank you.","She thanked to me."],"‘Thank you’ বাক্যের indirect রূপ সরাসরি 'thanked + object'।"],
    ["He said, 'Alas! I am undone.' — Choose the correct indirect speech:","He exclaimed with sorrow that he was undone.",["He exclaimed with sorrow that I am undone.","He said that alas he is undone.","He exclaimed sorrow that he is undone."],"দুঃখ প্রকাশে 'exclaimed with sorrow that...' এবং pronoun ও tense বদলায়।"],
    ["The teacher said, 'The earth moves round the sun.' — Choose the correct indirect speech:","The teacher said that the earth moves round the sun.",["The teacher said that the earth moved round the sun.","The teacher said that the earth had moved round the sun.","The teacher told that the earth moves round the sun."],"চিরন্তন সত্য (universal truth) indirect speech-এও tense বদলায় না — 'moves'-ই থাকে।"],
    ["He said to me, 'Wait here till I return.' — Choose the correct indirect speech:","He told me to wait there till he returned.",["He told me to wait here till I return.","He said me to wait there till he returned.","He told me that wait there till he returned."],"আদেশে 'told + object + to-infinitive'; 'here' → 'there' এবং 'return' → 'returned'।"]
  ];
  NARR.forEach(function(c){ addQ(c[0], c[1], c[2], c[3]); });
  /* ---------- ১৯) সঠিক বাক্য বাছাই ---------- */
  var CORRECT = [
    ["Choose the correct sentence (tense with 'yesterday'):","He returned from Dhaka yesterday.",["He has returned from Dhaka yesterday.","He has return from Dhaka yesterday.","He returns from Dhaka yesterday."],"‘Yesterday’ থাকলে past simple হয় — present perfect-এর সাথে yesterday বসে না।"],
    ["Choose the correct sentence ('senior'):","She is senior to me by two years.",["She is senior than me by two years.","She is more senior than me by two years.","She is senior from me by two years."],"‘Senior’-এর পরে than নয়, 'to' বসে।"],
    ["Choose the correct sentence ('prefer'):","I prefer tea to coffee.",["I prefer tea than coffee.","I prefer tea from coffee.","I prefer tea more than coffee."],"‘Prefer’-এর ক্ষেত্রে তুলনায় 'to' বসে, 'than' নয়।"],
    ["Choose the correct sentence ('accused'):","He was accused of theft.",["He was accused for theft.","He was accused from theft.","He was accused with theft."],"‘Accused’-এর পরে 'of' বসে — 'accused of'।"],
    ["Choose the correct sentence ('married'):","She is married to a teacher.",["She is married with a teacher.","She is married from a teacher.","She is married by a teacher."],"‘Married’-এর পরে 'to' বসে।"],
    ["Choose the correct sentence ('consist'):","The book consists of ten chapters.",["The book consists from ten chapters.","The book consists in ten chapters.","The book consists with ten chapters."],"গঠিত হওয়া বোঝাতে 'consists of' ব্যবহৃত হয়।"],
    ["Choose the correct sentence ('succeed'):","He succeeded in passing the test.",["He succeeded to pass the test.","He succeeded for passing the test.","He succeeded in pass the test."],"‘Succeed’-এর পরে 'in + verb-ing' বসে।"],
    ["Choose the correct sentence ('look forward to'):","I am looking forward to meeting you.",["I am looking forward to meet you.","I am looking forward meeting you.","I am looking forward for meeting you."],"‘Look forward to’-এর to হলো preposition — পরে verb-ing বসে।"],
    ["Choose the correct sentence ('addicted'):","He is addicted to smoking.",["He is addicted in smoking.","He is addicted for smoking.","He is addicted with smoking."],"‘Addicted’-এর পরে 'to' বসে।"],
    ["Choose the correct sentence ('insist'):","She insisted on going there.",["She insisted to go there.","She insisted for going there.","She insisted in go there."],"‘Insist’-এর পরে 'on + verb-ing' বসে।"],
    ["Choose the correct sentence ('prevent'):","He prevented me from going.",["He prevented me to go.","He prevented me for going.","He prevented me in going."],"‘Prevent’-এর গঠন: prevent + object + from + verb-ing।"],
    ["Choose the correct sentence ('cannot help'):","I could not help laughing.",["I could not help to laugh.","I could not help for laugh.","I could not help laughed."],"‘Cannot help’-এর পরে verb-ing বসে।"],
    ["Choose the correct sentence ('as if'):","He talks as if he were mad.",["He talks as if he was mad.","He talks as if he is mad.","He talks as if he mad."],"অবাস্তব ধারণায় 'as if'-এর পরে subjunctive 'were' বসে।"],
    ["Choose the correct sentence ('I wish'):","I wish I were a king.",["I wish I was a king.","I wish I am a king.","I wish I be a king."],"অপূর্ণ ইচ্ছায় 'I wish'-এর পরে 'were' বসে (সব subject-এর জন্যই)।"],
    ["Choose the correct sentence ('deny'):","He denied taking the money.",["He denied to take the money.","He denied for taking the money.","He denied took the money."],"‘Deny’-এর পরে verb-ing বসে।"],
    ["Choose the correct sentence ('avoid'):","She avoided meeting him.",["She avoided to meet him.","She avoided for meeting him.","She avoided met him."],"‘Avoid’-এর পরে verb-ing বসে।"],
    ["Choose the correct sentence ('enjoy'):","We enjoyed watching the match.",["We enjoyed to watch the match.","We enjoyed for watching the match.","We enjoyed watched the match."],"‘Enjoy’-এর পরে verb-ing বসে।"],
    ["Choose the correct sentence ('suggest'):","He suggested going for a walk.",["He suggested to go for a walk.","He suggested for go for a walk.","He suggested went for a walk."],"‘Suggest’-এর পরে verb-ing বসে (suggest + verb-ing)।"],
    ["Choose the correct sentence (causative 'make'):","The teacher made the students stand up.",["The teacher made the students to stand up.","The teacher made the students stood up.","The teacher made the students standing up."],"Causative 'make'-এর পরে object + মূল verb (bare infinitive) বসে।"],
    ["Choose the correct sentence ('let'):","Let him do the work.",["Let him to do the work.","Let him does the work.","Let him did the work."],"‘Let’-এর পরে object + bare infinitive বসে।"],
    ["Choose the correct sentence ('had better'):","You had better go now.",["You had better to go now.","You had better goes now.","You had better went now."],"‘Had better’-এর পরে bare infinitive বসে।"],
    ["Choose the correct sentence ('would rather'):","He would rather die than beg.",["He would rather to die than beg.","He would rather dies than beg.","He would rather died than beg."],"‘Would rather’-এর পরে bare infinitive বসে।"],
    ["Choose the correct sentence ('too ... to'):","She is too weak to walk.",["She is too weak for walk.","She is too weak than walk.","She is very weak to walk."],"গঠন: too + adjective + to-infinitive।"],
    ["Choose the correct sentence ('enough'):","He is strong enough to lift the box.",["He is enough strong to lift the box.","He is strong enough for lift the box.","He is too strong to lift the box."],"‘Enough’ adjective-এর পরে বসে: 'strong enough'।"],
    ["Choose the correct sentence ('the more ... the more'):","The more you read, the more you learn.",["The more you read, more you learn.","The more you read, the most you learn.","More you read, more you learn."],"সমান্তরাল তুলনায় গঠন: 'The + comparative ..., the + comparative ...'।"],
    ["Choose the correct sentence ('hardly'):","Hardly had I reached the station when the train left.",["Hardly had I reached the station than the train left.","Hardly I had reached the station when the train left.","Hardly had I reach the station when the train left."],"‘Hardly/Scarcely’-এর পরে 'when' বসে (than নয়), এবং বাক্যের শুরুতে inversion হয়।"],
    ["Choose the correct sentence ('no sooner'):","No sooner had he seen the police than he ran away.",["No sooner had he seen the police when he ran away.","No sooner he had seen the police than he ran away.","No sooner had he saw the police than he ran away."],"‘No sooner’-এর পরে 'than' বসে এবং 'had + past participle' গঠন হয়।"],
    ["Choose the correct sentence ('both ... and'):","He is both a singer and a dancer.",["He is both a singer but also a dancer.","He is both a singer as well as a dancer.","He both is a singer and a dancer."],"জুটি হলো 'both ... and'।"],
    ["Choose the correct sentence ('although'):","Although he is poor, he is honest.",["Although he is poor but he is honest.","Although he is poor yet he is honest too much.","Though he is poor but he is honest."],"‘Although’ থাকলে একই বাক্যে 'but' বসে না।"],
    ["Choose the correct sentence ('unless'):","Unless you work hard, you will fail.",["Unless you do not work hard, you will fail.","Unless you will work hard, you will fail.","Unless you works hard, you will fail."],"‘Unless’ নিজেই negative অর্থ দেয় (if not) — এরপরে আবার 'do not' বসে না।"]
  ];
  CORRECT.forEach(function(c){ addQ(c[0], c[1], c[2], c[3]); });
  _ADM_ENG_CACHE = out;
  return out;
}
