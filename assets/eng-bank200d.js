/* ============================================================
   ENG-BANK-200D — ⭐ Most Important সেট
   (SSC ও HSC, English 1st ও 2nd Paper)। এই ফাইল eng-bank200c.js-এর
   পরে লোড হয়। বোর্ড পরীক্ষায় বছরের পর বছর বারবার আসা writing
   topic গুলোকে প্রতিটি ধরনে ⭐ Most Important হিসেবে চিহ্নিত
   (imp = 1) করা হয়। Writing Bank-এ ⭐ বাটনে ক্লিক করলেই শুধু এই
   important আইটেমগুলো দেখা যায়, প্রতিটি important প্রশ্নে ⭐
   ব্যাজ থাকে, আর প্র্যাকটিস পেপার / পূর্ণাঙ্গ টেস্ট / মডেল টেস্টে
   engPick প্রায় ৭০% ক্ষেত্রে এই important পুল থেকে প্রশ্ন বাছে —
   যাতে বারবার-আসা topic-এর প্রশ্ন বেশি অনুশীলন হয়।
   ============================================================ */
(function(){
"use strict";
if(typeof ENGPAPER_DATA === "undefined") return;

/* Paragraph ও Composition — দুটোরই common topic তালিকা এক */
var IMP_TOPIC = [
/tree plantation/i, /deforestation/i, /global warming/i, /environment pollution/i,
/water pollution/i, /air pollution/i, /sound pollution/i, /arsenic/i,
/drug addiction/i, /price hike/i, /traffic jam/i, /load shedding/i,
/population problem|population explosion/i, /illiteracy/i, /flood in bangladesh/i,
/climate change/i, /corruption/i, /child labour/i, /early marriage/i, /dowry/i,
/unemployment/i, /smoking/i, /food adulteration/i, /eve teasing/i, /terrorism/i,
/street accident|road accident/i, /reading books/i, /importance of education/i,
/female education|education for girls|education of women/i, /importance of english/i,
/learning computer|importance of computer|uses of computer/i,
/mobile phone/i, /internet/i, /social media/i, /facebook/i,
/science in everyday life|wonders of modern science|modern science/i,
/book fair/i, /village fair/i, /aim in life/i, /my hobby/i, /daily life/i,
/rainy day/i, /winter morning/i, /duties of a student|student life/i,
/value of time/i, /physical exercise/i, /early rising|morning walk/i,
/liberation war/i, /mother language day/i, /victory day/i, /independence day/i,
/digital bangladesh/i, /dengue/i, /padma bridge/i, /metro rail/i,
/honesty/i, /patriotism/i, /discipline/i, /punctuality/i, /perseverance/i,
/newspaper/i, /journey by train/i, /journey by boat/i, /rivers of bangladesh/i,
/natural calamities/i, /earthquake/i, /cyclone/i, /river erosion/i,
/co-?education/i, /technical education/i, /student politics/i, /games and sports/i,
/my favourite teacher/i, /my best friend/i, /my mother/i, /my father/i,
/school library/i, /village market/i, /railway station/i, /life of a farmer/i,
/childhood memories/i, /memorable day/i, /covid|corona/i, /artificial intelligence/i,
/online education/i, /women empowerment/i, /greenhouse/i, /superstition/i, /hartal/i
];
var IMP_STORY = [
/thirsty crow/i, /honest woodcutter/i, /lion and the mouse/i, /unity is strength/i,
/slow and steady|hare and the tortoise|tortoise and the hare/i, /grapes are sour/i,
/fox without a tail/i, /friend in need/i, /honesty is the best policy/i,
/robert bruce/i, /bayazid/i, /sheikh saadi/i, /cap seller/i, /believes a liar/i,
/grasp all/i, /greedy dog/i, /ant and the dove/i, /wind and the sun/i,
/fox and the stork/i, /wolf in sheep/i, /two cats and a monkey/i, /golden goose/i,
/belling the cat/i, /fox and the crow/i, /town mouse and the country mouse/i,
/ant and the grasshopper/i, /king midas/i, /clever fox and the foolish goat/i,
/where there is a will/i, /miser and his gold/i, /androcles/i, /pied piper/i,
/ugly duckling/i, /emperor's new clothes/i, /two goats/i, /astrologer/i,
/milkmaid/i, /hidden treasure/i, /bee and the dove/i, /honest (shopkeeper|rickshaw|tea)/i,
/wooden bowl/i, /three dolls|clever judge/i, /devotion to his (mother|teacher)/i,
/learned man and the boatman/i, /king and the (wise|faithful)/i, /happy prince/i
];
var IMP_DIALOGUE = [
/doctor and (a )?patient|patient and (a )?doctor/i, /tree plantation/i, /smoking/i,
/drug/i, /early rising/i, /mobile phone/i, /preparation for|exam preparation/i,
/bookseller|bookshop|book fair/i, /bank account/i, /honesty/i,
/female education|girls' education|education of girls/i, /choosing a career|career/i,
/punctuality/i, /newspaper/i, /computer/i, /load shedding/i, /historical place/i,
/freedom fighter/i, /reading books/i, /climate change|global warming/i,
/environment pollution|water pollution|air pollution/i, /dowry/i, /illiteracy/i,
/population/i, /admission/i, /librarian|library/i, /traffic (jam|rules)/i,
/improve.*english|english speaking|weakness in english/i, /price hike/i,
/corruption/i, /flood/i, /aim in life/i, /hobby/i, /illiteracy/i, /save money|saving money/i
];
var IMP_LETTER = [
/testimonial/i, /leave of absence|leave for|leave in advance/i, /hostel/i,
/tube-?well/i, /relief (goods|materials|for the flood)/i, /price hike/i,
/load shedding/i, /(condition|repair) of (the )?road|roads? in your/i,
/(public )?library/i, /canteen/i, /computer club|common room|language club/i,
/congratulat/i, /invit/i, /thanking|thank you|thank him|thank her/i,
/picnic/i, /book fair/i, /admission/i, /seat in the (hostel|college)/i,
/transfer certificate/i, /study tour|educational tour/i, /marriage ceremony/i,
/birthday/i, /(importance of )?reading books/i, /aim in life/i,
/describe.*(your (village|hometown|school|college)|a (recent )?(visit|journey|picnic))/i,
/sufferings? (of|due to|caused)/i, /editor/i, /blood donation/i,
/annual (sports|prize)/i, /science exhibition|debat/i, /coaching|private tuition/i,
/results? (of|in) the (ssc|hsc|examination)/i, /preparation for the (coming )?(ssc|hsc|exam)/i,
/newspaper/i, /tree plantation/i, /dengue/i, /waterlogging/i, /traffic jam/i
];
var IMP_EMAIL = [
/congratulat/i, /invit/i, /thank/i, /admission/i, /condolence/i, /birthday/i,
/preparation for/i, /blood donation/i, /book(s|ing)? (fair|hotel|ticket)/i,
/result|success in the examination/i, /requesting|request for/i,
/inform.*(about|that)|about (your|the) (plan|preparation|visit|result)/i,
/picnic|study tour|visit your village/i, /coaching/i, /newspaper/i,
/describing|describe/i, /illness|recovery/i, /marriage/i
];
var IMP_GRAPH = [
/literacy/i, /population/i, /mobile (phone )?users/i, /internet users/i,
/number of students|students of|students in/i, /temperature/i, /rainfall/i,
/transport/i, /(family|monthly) (income|expenditure)|spends (his|her|its)/i,
/export/i, /road accidents/i, /pass rate|examination result|result of/i,
/books (sold|read)|book fair/i, /daily time|time.*(spend|activities)/i,
/rice production|production of/i, /occupation/i, /favourite (subject|game)/i,
/sources of (income|water)/i, /age groups/i, /electricity/i, /trees planted/i
];
var IMP_REPORT = [
/road accident/i, /price hike|price spiral|price of (onion|edible oil|rice)|onion price/i,
/garment factory|factory.*fire|fire.*factory/i, /flood/i, /dengue/i,
/book fair/i, /science fair|science exhibition|science project/i, /traffic jam/i,
/load shedding/i, /waterlogging/i, /cyclone|nor'wester|tornado/i,
/tree plantation/i, /blood donation/i, /fire (incident|in a|guts|devours|at)/i,
/heat wave|cold wave/i, /mother language day/i, /victory day|independence day/i,
/pahela boishakh/i, /metro rail/i, /train accident|launch (accident|capsize)|boat (capsize|race)/i,
/gas crisis|water crisis/i, /price/i, /cultural (programme|week|competition)/i,
/annual sports|prize-giving/i, /eid rush|holiday rush|home rush/i,
/adulterat/i, /drug/i, /bridge|flyover/i, /textbook/i, /health camp|eye camp/i
];
var IMP_CV = [
/Assistant Teacher/i, /Lecturer in English/i, /Lecturer in (Bangla|Mathematics|ICT)/i,
/Computer Operator/i, /Bank Officer|Junior Officer|Cashier/i, /Office Assistant/i,
/Staff Nurse/i, /Accounts Officer/i, /Primary School Teacher|Head Teacher/i,
/Data Entry Operator/i, /Lecturer in/i, /Marketing Executive/i, /Receptionist/i,
/Sales Representative/i, /Librarian/i, /Pharmacist/i
];
var IMP_NOTICE = [
/annual examination/i, /test examination|pre-test|model test/i, /admission/i,
/form fill-up/i, /annual sports/i, /return library books|library books/i,
/Eid-ul-Fitr|Eid-ul-Adha/i, /study tour/i, /magazine/i, /certificate|testimonial/i,
/Victory Day|Independence Day/i, /examination routine|half-yearly examination/i,
/farewell/i, /textbook/i, /holiday/i, /vacation/i, /picnic/i,
/parents' meeting|guardians' meeting/i, /science exhibition/i, /blood donation/i,
/admit card/i, /registration/i, /identity card/i, /result/i
];
function tagImp(pool, res){
  (pool || []).forEach(function(it){
    if(!it || it.imp) return;
    var s = String(it.h || "") + " " + String(it.a || "").slice(0, 90);
    for(var i = 0; i < res.length; i++){ if(res[i].test(s)){ it.imp = 1; break; } }
  });
}
var counts = {};
["ssc","hsc"].forEach(function(lvl){
  var d1 = ENGPAPER_DATA[lvl + ":english1"], d2 = ENGPAPER_DATA[lvl + ":english2"];
  if(!d1 || !d2) return;
  var w = d1.writing || {}, cp = d2.composition || {};
  tagImp(w.paragraph, IMP_TOPIC); tagImp(cp.paragraph, IMP_TOPIC);
  tagImp(cp.composition, IMP_TOPIC);
  tagImp(w.story, IMP_STORY); tagImp(w.graph, IMP_GRAPH);
  tagImp(w.email, IMP_EMAIL); tagImp(w.dialogue, IMP_DIALOGUE);
  var isReport = function(it){ return /reporter/i.test(String((it && it.h) || "")); };
  var isCV = function(it){ return /CV with a cover letter/i.test(String((it && it.h) || "")); };
  var isNotice = function(it){ return /write a notice/i.test(String((it && it.h) || "")); };
  (cp.letter || []).forEach(function(it){
    if(isReport(it)) tagImp([it], IMP_REPORT);
    else if(isCV(it)) tagImp([it], IMP_CV);
    else if(isNotice(it)) tagImp([it], IMP_NOTICE);
    else tagImp([it], IMP_LETTER);
  });
  tagImp(w.letter, IMP_LETTER);
  if(lvl === "ssc"){
    var all = [].concat(w.paragraph || [], w.story || [], w.graph || [], w.email || [], w.dialogue || [], w.letter || [], cp.composition || [], cp.letter || []);
    counts.total = all.filter(function(it){ return it.imp; }).length;
    counts.report = (cp.letter || []).filter(function(it){ return it.imp && isReport(it); }).length;
    counts.cv = (cp.letter || []).filter(function(it){ return it.imp && isCV(it); }).length;
    counts.notice = (cp.letter || []).filter(function(it){ return it.imp && isNotice(it); }).length;
    counts.para = (w.paragraph || []).filter(function(it){ return it.imp; }).length;
    counts.story = (w.story || []).filter(function(it){ return it.imp; }).length;
  }
});
try { console.log("eng-bank200d loaded: ⭐ Most Important tagged (SSC) = " + JSON.stringify(counts)); } catch(e){}
})();
