/* Chashly Round 1 mockup. Frontend only: runs entirely in the browser on sample data. */
"use strict";

const T = {
  skip:{bn:"মূল অংশে যান",en:"Skip to content"},
  nav_home:{bn:"আজকের মাঠ",en:"Today"},nav_doctor:{bn:"গাছের ডাক্তার",en:"Plant Doctor"},
  nav_spray:{bn:"স্প্রে করুন নাকি অপেক্ষা",en:"Spray or wait"},nav_risk:{bn:"রোগের সতর্কতা",en:"Disease alerts"},
  nav_suit:{bn:"কী চাষ করবেন",en:"What to grow"},nav_rot:{bn:"ফসল পর্যায়",en:"Crop rotation"},
  nav_irr:{bn:"সেচ পরিকল্পনা",en:"Irrigation plan"},nav_map:{bn:"মাঠের মানচিত্র",en:"Field map"},
  nav_mkt:{bn:"দোকান ও দাম",en:"Shops and prices"},nav_ask:{bn:"চাষলিকে জিজ্ঞেস করুন",en:"Ask Chashly"},nav_hist:{bn:"আমার স্ক্যান",en:"My scans"},
  mock_note:{bn:"প্রথম রাউন্ডের নমুনা। এখানের সব সংখ্যা ও ফলাফল উদাহরণ মাত্র।",en:"Round 1 mockup. Every number and result on this site is sample data."},
  field_label:{bn:"আমার জমি",en:"My field"},sample_chip:{bn:"নমুনা তথ্য",en:"Sample data"},
  home_h:{bn:"আজ আপনার জমির অবস্থা",en:"Your field today"},home_cta:{bn:"অসুস্থ গাছ দেখান",en:"Check a sick plant"},
  week_h:{bn:"আগামী ৭ দিন",en:"Next 7 days"},what_h:{bn:"চাষলি যা যা করে",en:"What Chashly does"},
  t1h:{bn:"ছবি দেখে রোগ চেনা",en:"Photo diagnosis"},t1p:{bn:"পাতার ছবি তুলুন। বাংলায় রোগের নাম ও চিকিৎসা পাবেন।",en:"Take a photo of a leaf and get the disease name and treatment in Bangla."},
  t2h:{bn:"স্প্রে করুন নাকি অপেক্ষা",en:"Spray or wait"},t2p:{bn:"বৃষ্টি ও বাতাসের পূর্বাভাস দেখে বলে দেয়, যাতে ওষুধ ধুয়ে না যায়।",en:"Uses the rain and wind forecast so you do not waste money on a spray that washes off."},
  t3h:{bn:"আগাম সতর্কতা",en:"Early alerts"},t3p:{bn:"আবহাওয়া দেখে ব্লাস্ট বা ব্লাইটের ঝুঁকি আগেই জানায়।",en:"Warns you when weather makes blast or blight likely, before you see leaves turn."},
  t4h:{bn:"মাটি ও ফসলের মিল",en:"Crop and soil fit"},t4p:{bn:"আপনার মাটি ও আবহাওয়ায় কোন ফসল ভালো হবে তা দেখায়।",en:"Matches your soil and weather to crops that will do well."},
  t5h:{bn:"সেচ পরিকল্পনা",en:"Irrigation plan"},t5p:{bn:"আজ পানি দিতে হবে কি না, আর কতটা, বলে দেয়।",en:"Tells you if you need to water today and how much."},
  t6h:{bn:"দোকান ও দাম",en:"Shops and prices"},t6p:{bn:"কাছের যে দোকানে দরকারি ওষুধ পাবেন তা খুঁজে দেয় এবং আজকের দাম দেখায়।",en:"Finds nearby shops that sell the treatment you need and shows today's prices."},
  doc_h:{bn:"গাছের ডাক্তার",en:"Plant Doctor"},doc_p:{bn:"ফসল বেছে নিন, একটি অসুস্থ পাতার পরিষ্কার ছবি দিন, তারপর ‘দেখুন’ চাপুন।",en:"Pick a crop, add a clear photo of one sick leaf, and press Check."},
  doc_s1:{bn:"ফসল",en:"Crop"},doc_s2:{bn:"ছবি",en:"Photo"},doc_drop:{bn:"ছবি তুলতে বা বেছে নিতে এখানে চাপুন",en:"Tap to take or choose a photo"},
  doc_or:{bn:"ছবি না থাকলে নমুনা পাতা বেছে নিন:",en:"No photo handy? Try a sample leaf:"},doc_check:{bn:"দেখুন",en:"Check"},
  doc_mock:{bn:"নমুনা: নিচের ফলাফল আগে থেকে লেখা। আসল রোগ-চেনার মডেল ১১ ডিসেম্বরের পর তৈরি হবে।",en:"Mockup: the result below is a pre-written sample case. The real diagnosis model is built after December 11."},
  doc_empty:{bn:"ফলাফল এখানে দেখা যাবে।",en:"Your result will appear here."},
  sp_h:{bn:"স্প্রে করুন নাকি অপেক্ষা",en:"Spray or wait"},sp_p:{bn:"স্প্রের পর প্রায় ৬ ঘণ্টা শুকনো আবহাওয়া ও কম বাতাস দরকার। এখানে আগামী ২৪ ঘণ্টা দেখা হয়েছে।",en:"A spray needs about 6 dry hours and light wind. This page checks the next 24 hours."},
  sp_tl:{bn:"আগামী ২৪ ঘণ্টা",en:"Next 24 hours"},sp_ok:{bn:"স্প্রে করা যাবে",en:"Good to spray"},sp_no:{bn:"বৃষ্টি বা বাতাস বেশি",en:"Rain or wind too high"},
  rk_h:{bn:"রোগের সতর্কতা",en:"Disease alerts"},rk_p:{bn:"স্লাইডার সরিয়ে দেখুন আবহাওয়া বদলালে প্রতিটি ফসলের ঝুঁকি কেমন হয়।",en:"Move the sliders to see how weather changes the risk for each crop."},
  rk_t:{bn:"তাপমাত্রা",en:"Temperature"},rk_hm:{bn:"আর্দ্রতা",en:"Humidity"},
  su_h:{bn:"কী চাষ করবেন",en:"What to grow"},su_p:{bn:"মাটি ও আবহাওয়া বদলান। ফসলগুলো মিল অনুযায়ী সাজানো হবে।",en:"Adjust your soil and weather. Crops are ranked by how well they fit."},
  su_temp:{bn:"গড় তাপমাত্রা",en:"Average temperature"},su_rain:{bn:"বছরে বৃষ্টি",en:"Yearly rain"},
  ro_h:{bn:"ফসল পর্যায়",en:"Crop rotation"},ro_p:{bn:"এখন যে ফসল চাষ করছেন তা বেছে নিন। চাষলি পরের তিন মৌসুমের পরামর্শ দেবে।",en:"Pick the crop you grow now. Chashly suggests the next three seasons."},
  ir_h:{bn:"সেচ পরিকল্পনা",en:"Irrigation plan"},ir_p:{bn:"মাটি যথেষ্ট শুকালে তবেই আজ সেচ দিন।",en:"Water today only if the soil has lost enough moisture."},
  ir_stage:{bn:"ফসলের অবস্থা",en:"Crop stage"},ir_s1:{bn:"চারা",en:"Young plant"},ir_s2:{bn:"দ্রুত বাড়ছে",en:"Growing fast"},ir_s3:{bn:"পাকার সময়",en:"Ripening"},
  ir_days:{bn:"শেষ সেচের পর কত দিন",en:"Days since last watering"},ir_chart:{bn:"শেষ সেচের পর মাটি থেকে হারানো পানি (মিমি)",en:"Soil water lost since last watering (mm)"},
  mp_h:{bn:"মাঠের মানচিত্র",en:"Field map"},mp_p:{bn:"জমির একটি অংশে চাপুন, আর্দ্রতা ও গাছের স্বাস্থ্য দেখুন। ছবিটি উদাহরণ।",en:"Tap a zone of the field to see its moisture and plant health. The picture is illustrative."},
  mk_h:{bn:"দোকান ও দাম",en:"Shops and prices"},mk_p:{bn:"আপনার জমির কাছের যে দোকানে দরকারি জিনিস পাওয়া যায়।",en:"Shops near your field that sell what you need."},mk_pr:{bn:"আজকের দাম (টাকা/কেজি)",en:"Today's prices (BDT per kg)"},
  as_h:{bn:"চাষলিকে জিজ্ঞেস করুন",en:"Ask Chashly"},as_p:{bn:"বাংলা বা ইংরেজিতে প্রশ্ন করুন। এই নমুনায় উত্তরগুলো আগে থেকে লেখা।",en:"Ask a farming question in Bangla or English. Sample replies only in this mockup."},as_send:{bn:"পাঠান",en:"Send"},
  hi_h:{bn:"আমার স্ক্যান",en:"My scans"},hi_p:{bn:"সংরক্ষিত ফলাফল শুধু এই ফোনেই থাকে।",en:"Your saved results stay on this phone only."},
  ex_h:{bn:"কৃষি কর্মকর্তাকে জিজ্ঞেস করুন",en:"Ask an agriculture officer"},ex_p:{bn:"আপনার স্ক্যান ও ছবি কর্মকর্তার কাছে যাবে।",en:"Your scan and photo would be shared with the officer."},
  ex_n:{bn:"আপনার নাম",en:"Your name"},ex_ph:{bn:"ফোন নম্বর",en:"Phone number"},ex_note:{bn:"কী নিয়ে চিন্তায় আছেন?",en:"What worries you?"},
  gps_btn:{bn:"আমার অবস্থান ব্যবহার করুন",en:"Use my location"},sms_btn:{bn:"এই সতর্কতা এসএমএসে পান",en:"Get these alerts by SMS"},
  draw_btn:{bn:"নিজের জমির সীমানা আঁকুন",en:"Draw my own field boundary"},sat_btn:{bn:"স্যাটেলাইট ছবি দেখুন",en:"Show satellite view"},
  sync_btn:{bn:"স্ক্যান অ্যাকাউন্টে জমা রাখুন",en:"Back up my scans to my account"},
  nb_pill:{bn:"এখনো তৈরি হয়নি",en:"Not built yet"},nb_ok:{bn:"বুঝেছি",en:"OK, understood"},
  nb_when:{bn:"এই অংশে ব্যাকএন্ড লাগে। নিয়ম অনুযায়ী ১১ ডিসেম্বর দুপুর ১২টার পর তা তৈরি হবে এবং বিল্ড রাউন্ডে চালু করা হবে।",en:"This part needs the backend, which the rules let us write from 11 December 12:00 PM. It will be deployed in the build round."},
  ex_mock:{bn:"নমুনা: কোথাও কিছু পাঠানো হয় না।",en:"Mockup: nothing is sent anywhere."},ex_cancel:{bn:"বাতিল",en:"Cancel"},ex_send:{bn:"অনুরোধ পাঠান",en:"Send request"},
};
const NB = {
  gps:{h:{bn:"অবস্থান শনাক্তকরণ",en:"Automatic location"},p:{bn:"আপনার জমির আবহাওয়া ও মাটির তথ্য আনতে ফোনের অবস্থান ব্যবহার করা হবে। এখন নমুনা জমি বেছে নিন।",en:"Chashly will use your phone location to fetch live weather and soil for your field. For now, pick one of the sample fields."}},
  sms:{h:{bn:"এসএমএস সতর্কতা",en:"SMS disease alerts"},p:{bn:"ঝুঁকি বাড়লে মোবাইলে বাংলা এসএমএস যাবে, ইন্টারনেট না থাকলেও।",en:"A Bangla SMS will be sent when risk rises, even without internet."}},
  draw:{h:{bn:"জমির সীমানা আঁকা",en:"Draw your field boundary"},p:{bn:"মানচিত্রে আঙুল দিয়ে জমির সীমানা এঁকে সত্যিকারের স্যাটেলাইট তথ্য থেকে অংশভিত্তিক স্বাস্থ্য দেখানো হবে।",en:"You will trace your field on a map and see zone health from real satellite data."}},
  sat:{h:{bn:"স্যাটেলাইট ছবি",en:"Satellite view"},p:{bn:"এখানকার ছবিটি উদাহরণ। সত্যিকারের স্যাটেলাইট ছবি পরে যুক্ত হবে।",en:"The picture here is an illustration. Real satellite imagery will be added later."}},
  sync:{h:{bn:"অ্যাকাউন্টে জমা রাখা",en:"Account backup"},p:{bn:"সাইন-ইন করে আপনার স্ক্যান অন্য ফোনেও দেখতে পারবেন। এখন স্ক্যান শুধু এই ফোনে থাকে।",en:"Sign in to see your scans on another phone. For now, scans stay on this phone only."}},
  expert:{h:{bn:"কর্মকর্তার কাছে পাঠানো",en:"Sending to an officer"},p:{bn:"আপনার অনুরোধ এখনো কোথাও পাঠানো হয়নি। এই সুবিধা বিল্ড রাউন্ডে চালু হবে।",en:"Your request was not sent anywhere. Officer handoff goes live in the build round."}},
  photo:{h:{bn:"ছবি বিশ্লেষণ",en:"Photo analysis"},p:{bn:"আপনার ছবিটি বিশ্লেষণ করা হয়নি। রোগ-চেনার এআই মডেল এখনো তৈরি হয়নি, তাই নিচে একটি নমুনা ফলাফল দেখানো হয়েছে।",en:"Your photo was not analysed. The disease-detection AI model is not built yet, so a sample result is shown."}},
  chat:{h:{bn:"বাংলা এআই সহকারী",en:"Bangla AI assistant"},p:{bn:"মুক্ত প্রশ্নের উত্তর দেওয়া এখনো তৈরি হয়নি। এখন শুধু নিচের নমুনা প্রশ্নগুলোর উত্তর পাবেন।",en:"Open-ended answers are not built yet. For now, only the sample questions below get a reply."}},
  dir:{h:{bn:"দোকানের দিকনির্দেশ",en:"Directions to the shop"},p:{bn:"মানচিত্রে রাস্তা দেখানো পরে যুক্ত হবে। এখনকার দোকানগুলো নমুনা।",en:"Route directions will be added later. The shops listed here are sample entries."}},
};
function openNB(k){const n=NB[k]; if(!n) return; $("#nb-h").textContent=L(n.h); $("#nb-p").textContent=L(n.p); $("#nb").showModal();}
const NBX = {
  radar:{h:{bn:"রাডারে স্ক্যান যোগ",en:"Share scans with the radar"},p:{bn:"রাজি হলে আপনার স্ক্যান নাম ছাড়া ইউনিয়নের গণনায় যোগ হবে। এখনো তৈরি হয়নি।",en:"If you agree, your scans will join the union count with no name. Not built yet."}},
  reply:{h:{bn:"উত্তর পাঠানো",en:"Replying to a farmer"},p:{bn:"কৃষককে উত্তর, ফোন বা এসএমএস পাঠানো এখনো তৈরি হয়নি।",en:"Replying, calling or sending an SMS to a farmer is not built yet."}},
};
Object.assign(NB, NBX);
const D = {   // dynamic strings
  safetyH:{bn:"নিরাপত্তা:",en:"Safety:"},safetyP:{bn:"ওষুধ ব্যবহারে লেবেলের মাত্রা মানুন, গ্লাভস ও মাস্ক পরুন, বাতাসের দিকে স্প্রে করবেন না, পানির উৎস থেকে দূরে থাকুন। অনিশ্চিত হলে কর্মকর্তাকে জিজ্ঞেস করুন।",en:"Follow the label dose, wear gloves and a mask, do not spray into the wind, and keep away from water. If unsure, ask an officer."},
  spNow:{bn:"এখনই স্প্রে করতে পারেন",en:"Spray now"},
  spAt:{bn:"অপেক্ষা করুন, স্প্রে করুন",en:"Wait, then spray at"},
  spNone:{bn:"আগামী ২৪ ঘণ্টায় স্প্রে করবেন না",en:"Do not spray in the next 24 hours"},
  spWhyNow:{bn:"এখন থেকে ৬ ঘণ্টা বৃষ্টি কম, বাতাসও ঠিক আছে।",en:"Next 6 hours are dry enough with light wind."},
  spWhyWait:{bn:"এখন বৃষ্টি বা বাতাস বেশি। ওষুধ ধুয়ে যেতে পারে।",en:"Rain or wind is too high right now. The spray could wash off."},
  spWhyNone:{bn:"পুরো সময়ে বৃষ্টি বা ঝোড়ো হাওয়ার সম্ভাবনা বেশি।",en:"Rain or strong wind is likely the whole time."},
  rain:{bn:"বৃষ্টি",en:"Rain"},spray:{bn:"স্প্রে",en:"Spray"},
  low:{bn:"কম ঝুঁকি",en:"Low risk"},mid:{bn:"মাঝারি ঝুঁকি",en:"Medium risk"},high:{bn:"বেশি ঝুঁকি",en:"High risk"},
  riskK:{bn:"রোগের ঝুঁকি",en:"Disease risk"},irrK:{bn:"আজকের সেচ",en:"Watering today"},sprayK:{bn:"স্প্রে",en:"Spray"},
  irrYes:{bn:"সেচ দিন",en:"Water today"},irrNo:{bn:"আজ সেচ লাগবে না",en:"No watering today"},
  confidence:{bn:"নিশ্চয়তা",en:"Confidence"},severity:{bn:"তীব্রতা",en:"Severity"},why:{bn:"কেন হয়",en:"Why it happens"},
  signs:{bn:"যা দেখে বুঝবেন",en:"What you see"},organic:{bn:"ঘরোয়া ও জৈব উপায়",en:"Natural steps"},chem:{bn:"ওষুধ (অনুমোদিত)",en:"Treatment"},
  sprayAdv:{bn:"স্প্রের সময়",en:"When to spray"},save:{bn:"স্ক্যান সংরক্ষণ করুন",en:"Save this scan"},saved:{bn:"সংরক্ষিত হয়েছে",en:"Saved"},
  expert:{bn:"কর্মকর্তাকে জিজ্ঞেস করুন",en:"Ask an officer"},shops:{bn:"কাছের দোকান দেখুন",en:"Find shops nearby"},
  analysing:{bn:"পাতা দেখা হচ্ছে…",en:"Looking at the leaf…"},
  pickPhoto:{bn:"আগে একটি ছবি বা নমুনা পাতা বেছে নিন।",en:"Add a photo or pick a sample leaf first."},
  expertAdv:{bn:"রোগ তীব্র হতে পারে। কৃষি কর্মকর্তাকে দেখানো ভালো।",en:"This can turn severe. It is worth showing an agriculture officer."},
  sample:{bn:"নমুনা ফলাফল",en:"Sample result"},
  noScans:{bn:"এখনো কোনো স্ক্যান নেই। গাছের ডাক্তারে গিয়ে একটি সংরক্ষণ করুন।",en:"No scans yet. Run Plant Doctor and save one."},
  fit:{bn:"মিল",en:"fit"},km:{bn:"কিমি",en:"km"},open:{bn:"খোলা",en:"Open"},closed:{bn:"বন্ধ",en:"Closed"},
  all:{bn:"সব",en:"All"},
  need:{fungicide:{bn:"ছত্রাকনাশক",en:"Fungicide"},sprayer:{bn:"স্প্রেয়ার",en:"Sprayer"},fertiliser:{bn:"সার",en:"Fertiliser"},seed:{bn:"বীজ",en:"Seed"},pump:{bn:"পাম্প",en:"Pump"},tools:{bn:"যন্ত্রপাতি",en:"Tools"},advice:{bn:"পরামর্শ",en:"Advice"}},
  unit:{bn:"টাকা",en:"BDT"},
  zA:{bn:"অংশ A",en:"Zone A"},zB:{bn:"অংশ B",en:"Zone B"},zC:{bn:"অংশ C",en:"Zone C"},
  moist:{bn:"মাটির আর্দ্রতা",en:"Soil moisture"},health:{bn:"গাছের স্বাস্থ্য",en:"Plant health"},
  good:{bn:"ভালো",en:"Good"},watch:{bn:"নজর রাখুন",en:"Keep watch"},dry:{bn:"শুকনো, সেচ দরকার",en:"Dry, needs water"},
  season:[{bn:"রবি (শীত)",en:"Rabi (winter)"},{bn:"খরিফ-১ (গ্রীষ্ম)",en:"Kharif-1 (summer)"},{bn:"খরিফ-২ (বর্ষা)",en:"Kharif-2 (monsoon)"}],
  legumeWhy:{bn:"ডালজাতীয় ফসল মাটিতে নাইট্রোজেন ফেরায়।",en:"A legume puts nitrogen back in the soil."},
  famWhy:{bn:"আগের ফসলের পরিবার বদলে রোগ কমে।",en:"Changing family cuts disease carry-over."},
  fitWhy:{bn:"আপনার মাটি ও আবহাওয়ায় ভালো মানায়।",en:"Fits your soil and weather well."},
  hello:{bn:"নমস্কার! আমি চাষলি। আপনার ফসল, রোগ, স্প্রে বা সেচ নিয়ে প্রশ্ন করুন।",en:"Hello, I'm Chashly. Ask me about your crop, disease, spraying or watering."},
  fallback:{bn:"এই প্রশ্নের উত্তর এখনো তৈরি হয়নি। এই নমুনায় শুধু কয়েকটি প্রশ্নের উত্তর আছে। নিচের প্রশ্নগুলো চেষ্টা করুন।",en:"Not built yet: this mockup only has a few sample answers. Try the questions below."},
  chipQ:[{bn:"আলুর পাতায় কালো দাগ",en:"Black spots on potato leaves"},{bn:"আজ স্প্রে করব?",en:"Should I spray today?"},{bn:"সেচ কখন দেব?",en:"When should I water?"}],
  sent:{bn:"অনুরোধ নেওয়া হয়েছে (নমুনা, কিছু পাঠানো হয়নি)",en:"Request noted (mockup, nothing was sent)"},
  forecastFor:{bn:"৯টা থেকে পরের ২৪ ঘণ্টা",en:"Next 24 hours from 09:00"},
  days:["শনি","রবি","সোম","মঙ্গল","বুধ","বৃহ","শুক্র"],daysEn:["Sat","Sun","Mon","Tue","Wed","Thu","Fri"],
};

let lang = localStorage.getItem("chashly-lang") || "bn";
let fieldId = "rangpur";
let docCrop = "potato", docSample = null, docPhoto = false, lastCase = null;
const L = (o) => (o && o[lang]) || "";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const F = () => SAMPLE_FIELDS[fieldId];

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2600); }

/* ---------- leaf drawing for sample photos ---------- */
function leafSVG(d, seed = 1) {
  let spots = "";
  const rnd = (i) => { const x = Math.sin(seed * 97 + i * 13.7) * 10000; return x - Math.floor(x); };
  for (let i = 0; i < 9; i++) {
    const cx = 60 + (rnd(i) - .5) * 52, cy = 62 + (rnd(i + 20) - .5) * 70, r = 3 + rnd(i + 40) * 6;
    spots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 2.5).toFixed(1)}" fill="${d.leaf.ring}" opacity=".8"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${d.leaf.spots}" opacity=".9"/>`;
  }
  return `<svg viewBox="0 0 120 120" role="img" aria-label="${L(d.name)}"><rect width="120" height="120" fill="#cfd9bd"/><path d="M60 8c26 8 42 30 36 58-5 24-24 44-36 46C48 110 29 90 24 66 18 38 34 16 60 8z" fill="${d.leaf.base}"/><path d="M60 14v96M60 44l20-14M60 66l24-16M60 44L40 30M60 66L36 52" stroke="#2c5a2a" stroke-width="2" fill="none" opacity=".7"/>${spots}</svg>`;
}

/* ---------- i18n ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-bn]").forEach((el) => { const t = el.dataset[lang]; if (t) el.textContent = t; });
  $$(".lang-bn").forEach((b) => b.classList.toggle("on", lang === "bn"));
  $$(".lang-en").forEach((b) => b.classList.toggle("on", lang === "en"));
  $("#as-in").placeholder = lang === "bn" ? "যেমন: আলুর পাতায় কালো দাগ" : "e.g. Black spots on potato leaves";
  const sel = $("#field"); const cur = sel.value || fieldId;
  sel.innerHTML = Object.entries(SAMPLE_FIELDS).map(([k, v]) => `<option value="${k}">${L(v.name)}</option>`).join("");
  sel.value = cur;
  renderAll();
  document.title = lang === "bn" ? "চাষলি · বাংলা গাছের ডাক্তার ও খামার-সহকারী" : "Chashly · Bangla plant doctor and farm advisor";
}

/* ---------- routing ---------- */
function route() {
  const id = (location.hash || "#landing").slice(1);
  const isLanding = id === "landing" || ["how", "all", "officer"].includes(id);
  document.body.classList.toggle("is-landing", isLanding);
  if (isLanding) {
    if (id !== "landing") { const t = document.getElementById(id); if (t) setTimeout(() => t.scrollIntoView(), 0); } else window.scrollTo(0, 0);
    return;
  }
  const view = $("#v-" + id) ? id : "home";
  $$(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + view));
  $$("#nav a, .tabbar a").forEach((a) => a.classList.toggle("on", a.dataset.view === view));
  closeDrawer(); window.scrollTo(0, 0);
}
function closeDrawer() { $("#side").classList.remove("open"); $("#scrim").classList.remove("on"); $("#menu").setAttribute("aria-expanded", "false"); }
function openDrawer() { $("#side").classList.add("open"); $("#scrim").classList.add("on"); $("#menu").setAttribute("aria-expanded", "true"); }

/* ---------- spray logic ---------- */
function sprayOk(slots, i) {
  const a = slots[i], b = slots[i + 1] || a;
  return a.rain < 30 && b.rain < 30 && a.wind < 15 && b.wind < 15;
}
function sprayVerdict() {
  const s = SAMPLE_FORECAST[fieldId];
  if (sprayOk(s, 0)) return { cls: "", title: L(D.spNow), why: L(D.spWhyNow), at: 0 };
  for (let i = 1; i < s.length; i++) if (sprayOk(s, i)) return { cls: "wait", title: `${L(D.spAt)} ${s[i].h}`, why: L(D.spWhyWait), at: i };
  return { cls: "stop", title: L(D.spNone), why: L(D.spWhyNone), at: -1 };
}
function renderSpray() {
  const v = sprayVerdict(), s = SAMPLE_FORECAST[fieldId];
  $("#sp-verdict").className = "card verdict big " + v.cls;
  $("#sp-verdict").innerHTML = `<div class="k">${L(D.forecastFor)}</div><div class="v">${v.title}</div><div>${v.why}</div>`;
  $("#sp-timeline").innerHTML = s.map((x, i) => {
    const ok = sprayOk(s, i);
    return `<div class="slot ${ok ? "ok" : "no"}"><b>${x.h}</b><div class="bar" title="${x.rain}%"><i style="height:${Math.max(x.rain, 4)}%"></i></div>${x.rain}%<br><small>${x.wind} km/h</small></div>`;
  }).join("");
  return v;
}

/* ---------- risk ---------- */
function riskLevel(rule, t, h) {
  let n = 0; if (h >= rule.hum) n++; if (t >= rule.tmin && t <= rule.tmax) n++;
  return n === 2 ? "high" : n === 1 ? "mid" : "low";
}
function renderRisk() {
  const t = +$("#rk-t").value, h = +$("#rk-h").value;
  $("#rk-tv").textContent = t + "°C"; $("#rk-hv").textContent = h + "%";
  $("#rk-cards").innerHTML = RISK_RULES.map((r) => {
    const lv = riskLevel(r, t, h), c = CROPS.find((x) => x.id === r.crop);
    return `<article class="card rk-c"><span class="pill ${lv}">${L(D[lv])}</span><h3>${L(c.name)}: ${L(r.disease)}</h3><p class="small">${lang === "bn" ? `আর্দ্রতা ${r.hum}% এর বেশি এবং তাপমাত্রা ${r.tmin}–${r.tmax}°C হলে ঝুঁকি বাড়ে।` : `Risk rises with humidity above ${r.hum}% and temperature ${r.tmin} to ${r.tmax}°C.`}</p></article>`;
  }).join("");
}
function homeRisk() {
  const f = F(), r = RISK_RULES.find((x) => x.crop === f.crop), lv = riskLevel(r, f.temp, f.humidity), c = CROPS.find((x) => x.id === f.crop);
  return { lv, r, c };
}

/* ---------- suitability ---------- */
function trap(v, [a, b, c, d]) { if (v <= a || v >= d) return 0; if (v >= b && v <= c) return 1; return v < b ? (v - a) / (b - a) : (d - v) / (d - c); }
function fitScore(c, ph, t, rain) { return (trap(ph, c.ph) + trap(t, c.temp) + trap(rain, c.rain)) / 3; }
function renderSuit() {
  const ph = $("#su-ph").value / 10, t = +$("#su-t").value, r = +$("#su-r").value;
  $("#su-phv").textContent = ph.toFixed(1); $("#su-tv").textContent = t + "°C"; $("#su-rv").textContent = r + " mm";
  const rows = CROPS.map((c) => ({ c, s: fitScore(c, ph, t, r) })).sort((a, b) => b.s - a.s);
  $("#su-list").innerHTML = rows.map(({ c, s }) => `<div class="bar-row"><b>${L(c.name)}</b><div class="meter"><i style="width:${Math.round(s * 100)}%"></i></div><span>${Math.round(s * 100)}% ${L(D.fit)}</span></div>`).join("");
}

/* ---------- rotation ---------- */
function planRotation(startId) {
  const f = F(), ph = f.soil.ph, t = f.temp, rain = 1800;
  let prev = CROPS.find((c) => c.id === startId), out = [];
  for (let i = 0; i < 3; i++) {
    const cand = CROPS.filter((c) => c.family !== prev.family && !out.some((o) => o.c.id === c.id))
      .map((c) => ({ c, s: fitScore(c, ph, t, rain) * 0.6 + (c.legume && !prev.legume ? 0.3 : 0) + 0.1 }))
      .sort((a, b) => b.s - a.s)[0];
    out.push({ c: cand.c, why: cand.c.legume ? L(D.legumeWhy) : L(D.famWhy) }); prev = cand.c;
  }
  return out;
}
function renderRotation() {
  const sel = $("#ro-crops").dataset.sel || F().crop;
  $("#ro-crops").innerHTML = CROPS.map((c) => `<button type="button" class="${c.id === sel ? "on" : ""}" data-c="${c.id}">${L(c.name)}</button>`).join("");
  $("#ro-plan").innerHTML = planRotation(sel).map((p, i) => `<article class="card plan"><div class="n">${L(D.season[i])}</div><h3>${L(p.c.name)}</h3><p>${p.why}</p><p class="small">${L(D.fitWhy)}</p></article>`).join("");
}

/* ---------- irrigation ---------- */
function irrigation() {
  const f = F(), kc = +$("#ir-stage").value, days = +$("#ir-d").value, et0 = 4.2;
  const taw = 90 + f.soil.clay * 0.9, raw = taw * 0.5;
  const rainEff = fieldId === "mymensingh" ? 3 : 1, daily = [];
  let dep = 0;
  for (let i = 1; i <= Math.max(days, 1); i++) { dep += et0 * kc - (i === 1 ? rainEff : 0); dep = Math.max(dep, 0); daily.push(+dep.toFixed(1)); }
  return { dep: daily.at(-1) || 0, raw: +raw.toFixed(0), daily, need: dep >= raw * 0.8 };
}
function renderIrr() {
  const d = +$("#ir-d").value; $("#ir-dv").textContent = d;
  const r = irrigation();
  $("#ir-verdict").className = "card verdict big " + (r.need ? "wait" : "");
  $("#ir-verdict").innerHTML = `<div class="k">${L(D.irrK)}</div><div class="v">${r.need ? L(D.irrYes) + ": " + Math.round(r.dep) + " mm" : L(D.irrNo)}</div><div>${lang === "bn" ? `মাটি থেকে ${r.dep.toFixed(0)} মিমি পানি হারিয়েছে। সেচের সীমা প্রায় ${r.raw} মিমি।` : `The soil has lost ${r.dep.toFixed(0)} mm. The watering threshold is about ${r.raw} mm.`}</div>`;
  const max = Math.max(r.raw, ...r.daily, 1);
  $("#ir-bars").innerHTML = r.daily.map((v, i) => `<div><i class="${v >= r.raw * .8 ? "over" : ""}" style="height:${(v / max) * 100}%"></i>${v}</div>`).join("") || "";
}

/* ---------- map ---------- */
const ZONES = {
  A: { m: 62, h: "good", cls: "" },
  B: { m: 31, h: "dry", cls: "stop" },
  C: { m: 48, h: "watch", cls: "wait" },
};
function renderZone(z = "B") {
  $$("#zones path").forEach((p) => p.classList.toggle("sel", p.dataset.z === z));
  const o = ZONES[z];
  $("#zone-info").innerHTML = `<h3>${L(D["z" + z])}</h3><div class="bar-row"><span>${L(D.moist)}</span><div class="meter"><i style="width:${o.m}%"></i></div><b>${o.m}%</b></div><p><span class="pill ${o.h === "good" ? "low" : o.h === "dry" ? "high" : "mid"}">${L(D.health)}: ${L(D[o.h])}</span></p><p class="small">${lang === "bn" ? "রঙ বদলালে গাছের স্বাস্থ্য বদলেছে। সবুজ ভালো, হলুদ নজর রাখার মতো।" : "Colour shows plant health. Green is good, yellow needs watching."}</p>`;
}

/* ---------- market ---------- */
let mkNeed = "all";
function renderMarket() {
  const needs = ["all", "fungicide", "sprayer", "fertiliser", "seed", "pump"];
  $("#mk-filter").innerHTML = needs.map((n) => `<button type="button" class="${n === mkNeed ? "on" : ""}" data-n="${n}">${n === "all" ? L(D.all) : L(D.need[n])}</button>`).join("");
  const shops = SAMPLE_SHOPS.filter((s) => mkNeed === "all" || s.sells.includes(mkNeed)).sort((a, b) => a.km - b.km);
  $("#mk-shops").innerHTML = shops.map((s) => `<div class="shop"><div class="si"><b>${L(s.name)}</b><div class="tags">${s.sells.map((x) => `<span class="tag">${L(D.need[x])}</span>`).join("")}</div><div class="small muted">${s.hours} · ${s.open ? L(D.open) : L(D.closed)}</div></div><div class="sr"><b>${s.km} ${L(D.km)}</b><button type="button" class="btn ghost sm" data-nb="dir">${lang === "bn" ? "দিকনির্দেশ" : "Directions"}</button></div></div>`).join("");
  $("#mk-prices").innerHTML = SAMPLE_PRICES.map((p) => `<div class="price"><span>${L(p.crop)}</span><b class="${p.trend > 0 ? "up" : p.trend < 0 ? "dn" : ""}">${p.price} ${p.trend > 0 ? "▲" : p.trend < 0 ? "▼" : "–"}</b></div>`).join("");
}

/* ---------- plant doctor ---------- */
function renderDoctorInputs() {
  $("#doc-crops").innerHTML = ["potato", "rice", "tomato"].map((id) => `<button type="button" class="${id === docCrop ? "on" : ""}" data-c="${id}">${L(CROPS.find((c) => c.id === id).name)}</button>`).join("");
  $("#samples").innerHTML = SAMPLE_DISEASES.map((d, i) => `<button type="button" class="${docSample === d.id ? "on" : ""}" data-d="${d.id}" aria-label="${L(d.cropName)}">${leafSVG(d, i + 2)}${L(d.cropName)}</button>`).join("");
}
function showResult(d) {
  lastCase = d;
  const v = sprayVerdict();
  const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  $("#result").innerHTML = `${docPhoto ? `<div class="banner">${L(NB.photo.p)}</div>` : ""}
    <div class="res-head">${leafSVG(d, 5)}<div><span class="pill mid">${L(D.sample)}</span><h2>${L(d.name)}</h2>
      <div class="small">${L(D.confidence)} ${d.confidence}%</div><div class="conf"><i style="width:${d.confidence}%"></i></div>
      <div>${L(D.severity)}: <b>${L(d.severity)}</b></div></div></div>
    <div class="cols">
      <section><h3>${L(D.why)}</h3><p>${L(d.cause)}</p><h3>${L(D.signs)}</h3>${li(d.signs[lang])}</section>
      <section><h3>${L(D.organic)}</h3>${li(d.organic[lang])}<h3>${L(D.chem)}</h3>${li(d.chemical[lang])}</section>
    </div>
    <div class="safety"><b>${L(D.safetyH)}</b> ${L(D.safetyP)}</div>
    <div class="card verdict ${v.cls}" style="padding:12px 16px"><div class="k">${L(D.sprayAdv)}</div><div class="v" style="font-size:1.25rem">${v.title}</div><div class="small">${v.why}</div></div>
    ${d.expertRecommended ? `<p class="small warn">${L(D.expertAdv)}</p>` : ""}
    <div class="row"><button class="btn" id="r-save" type="button">${L(D.save)}</button><button class="btn alt" id="r-expert" type="button">${L(D.expert)}</button><a class="btn ghost" id="r-shops" href="#market">${L(D.shops)}</a></div>`;
  if (innerWidth <= 860) setTimeout(() => $("#result").scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  $("#r-save").onclick = () => saveScan(d);
  $("#r-expert").onclick = () => $("#expert").showModal();
  $("#r-shops").onclick = () => { mkNeed = d.supplies[0]; renderMarket(); };
}
function runCheck() {
  if (!docSample && !docPhoto) { toast(L(D.pickPhoto)); return; }
  const pick = docSample ? SAMPLE_DISEASES.find((d) => d.id === docSample) : SAMPLE_DISEASES.find((d) => d.crop === docCrop);
  $("#result").innerHTML = `<div class="empty"><div><p>${L(D.analysing)}</p><div class="progress"><i id="pg"></i></div></div></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => { const p = $("#pg"); if (p) p.style.width = "100%"; }));
  setTimeout(() => showResult(pick), 1400);
}
function saveScan(d) {
  try {
    const list = JSON.parse(localStorage.getItem("chashly-scans") || "[]");
    list.unshift({ id: d.id, t: Date.now(), field: fieldId });
    localStorage.setItem("chashly-scans", JSON.stringify(list.slice(0, 30)));
  } catch (e) { /* storage unavailable */ }
  toast(L(D.saved));
}
function renderHistory() {
  let list = []; try { list = JSON.parse(localStorage.getItem("chashly-scans") || "[]"); } catch (e) {}
  if (!list.length) { $("#hi-list").innerHTML = `<div class="card">${L(D.noScans)}</div>`; return; }
  $("#hi-list").innerHTML = list.map((s) => {
    const d = SAMPLE_DISEASES.find((x) => x.id === s.id); if (!d) return "";
    const dt = new Date(s.t).toLocaleString(lang === "bn" ? "bn-BD" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
    return `<div class="hi">${leafSVG(d, 5)}<div><b>${L(d.name)}</b><span class="small">${dt} · ${L(SAMPLE_FIELDS[s.field].name)}</span></div></div>`;
  }).join("");
}

/* ---------- assistant ---------- */
function addMsg(txt, me) { const m = document.createElement("div"); m.className = "m" + (me ? " me" : ""); m.textContent = txt; $("#msgs").append(m); $("#msgs").scrollTop = 1e6; }
function answer(q) {
  const s = q.toLowerCase();
  const hit = SAMPLE_QA.find((x) => x.keys.some((k) => s.includes(k.toLowerCase())));
  return hit ? hit[lang] : L(D.fallback);
}
function renderChat() {
  $("#msgs").innerHTML = ""; addMsg(L(D.hello), false);
  $("#as-chips").innerHTML = D.chipQ.map((q, i) => `<button type="button" data-q="${i}">${q[lang]}</button>`).join("");
}
function ask(q) { if (!q.trim()) return; addMsg(q, true); const known = SAMPLE_QA.some((x) => x.keys.some((k) => q.toLowerCase().includes(k.toLowerCase()))); setTimeout(() => { addMsg(answer(q), false); if (!known) openNB("chat"); }, 450); }

/* ---------- home ---------- */
function renderHome() {
  const f = F(), v = sprayVerdict(), { lv, r, c } = homeRisk(), ir = irrigation();
  $("#home-sub").textContent = L(f.name) + " · " + L(c.name) + " · " + f.areaDec + (lang === "bn" ? " শতক" : " decimal");
  $("#home-spray").className = "card verdict " + v.cls;
  $("#home-spray").innerHTML = `<div class="k">${L(D.sprayK)}</div><div class="v">${v.title}</div><a href="#spray">${L(T.nav_spray)} →</a>`;
  $("#home-risk").innerHTML = `<div class="k">${L(D.riskK)}</div><div class="v">${L(c.name)}: ${L(r.disease)}</div><div><span class="pill ${lv}">${L(D[lv])}</span></div><a href="#risk">${L(T.nav_risk)} →</a>`;
  $("#home-irr").innerHTML = `<div class="k">${L(D.irrK)}</div><div class="v">${ir.need ? L(D.irrYes) : L(D.irrNo)}</div><a href="#irrigation">${L(T.nav_irr)} →</a>`;
  $("#week").innerHTML = SAMPLE_WEEK[fieldId].map(([a, b, ic], i) => `<div class="day"><b>${lang === "bn" ? D.days[i] : D.daysEn[i]}</b><div class="ic2">${ic}</div><span>${a}° / ${b}°</span></div>`).join("");
}

function renderAll() {
  renderHome(); renderSpray(); renderRisk(); renderSuit(); renderRotation(); renderIrr(); renderZone($("#zones .sel")?.dataset.z || "B");
  renderMarket(); renderChat(); renderHistory(); renderDoctorInputs(); renderNav(); renderLanding(); renderHomeAlerts(); renderSoil(); renderWeather(); renderHazards(); renderSat(); renderRadar(); renderConsole(); renderOfficer(); if (!lastCase) renderEmpty();
  if (lastCase) showResult(lastCase);
}

/* ---------- events ---------- */
function init() {
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-nb]"); if (b) openNB(b.dataset.nb); });
  $$(".lang-bn").forEach((b) => b.onclick = () => { lang = "bn"; localStorage.setItem("chashly-lang", lang); applyLang(); });
  $$(".lang-en").forEach((b) => b.onclick = () => { lang = "en"; localStorage.setItem("chashly-lang", lang); applyLang(); });
  $("#more").onclick = openDrawer; $("#scrim").onclick = closeDrawer;
  $("#field").onchange = (e) => {
    fieldId = e.target.value; const f = F(); docCrop = f.crop;
    $("#ro-crops").dataset.sel = f.crop; $("#rk-t").value = f.temp; $("#rk-h").value = f.humidity;
    $("#su-ph").value = Math.round(f.soil.ph * 10); lastCase = null;
    renderEmpty();
    renderAll();
  };
  $("#menu").onclick = openDrawer;
  $("#doc-crops").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; docCrop = b.dataset.c; docSample = null; renderDoctorInputs(); };
  $("#samples").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; docSample = b.dataset.d; docCrop = SAMPLE_DISEASES.find((d) => d.id === docSample).crop; docPhoto = false; $("#preview").hidden = true; $("#drop-text").hidden = false; renderDoctorInputs(); };
  $("#photo").onchange = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const url = URL.createObjectURL(file);
    $("#preview").src = url; $("#preview").hidden = false; $("#drop-text").hidden = true; docPhoto = true; docSample = null; renderDoctorInputs();
  };
  $("#check").onclick = runCheck;
  ["#rk-t", "#rk-h"].forEach((s) => $(s).oninput = renderRisk);
  ["#su-ph", "#su-t", "#su-r"].forEach((s) => $(s).oninput = renderSuit);
  ["#ir-stage", "#ir-d"].forEach((s) => $(s).oninput = renderIrr);
  $("#ro-crops").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; $("#ro-crops").dataset.sel = b.dataset.c; renderRotation(); };
  $("#zones").onclick = (e) => { const p = e.target.closest("path"); if (p) renderZone(p.dataset.z); };
  $("#mk-filter").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; mkNeed = b.dataset.n; renderMarket(); };
  $("#as-form").onsubmit = (e) => { e.preventDefault(); const i = $("#as-in"); ask(i.value); i.value = ""; };
  $("#as-chips").onclick = (e) => { const b = e.target.closest("button"); if (b) ask(D.chipQ[+b.dataset.q][lang]); };
  $("#expert").addEventListener("close", () => { if ($("#expert").returnValue === "ok") { $("#expert-form").reset(); setTimeout(() => openNB("expert"), 50); } $("#expert").returnValue = ""; });
  window.addEventListener("hashchange", () => { route(); if (location.hash === "#history") renderHistory(); });
  $("#ro-crops").dataset.sel = F().crop; $("#rk-t").value = F().temp; $("#rk-h").value = F().humidity;
  applyLang(); route();
}

/* =====================================================================
   Final design additions: navigation, landing page and extra pages
   All data below is sample data for the Round 1 mockup.
   ===================================================================== */
const GROUPS = [
  { q: { bn: "আজ কী করব?", en: "What do I do today?" }, items: [
    ["home", "home", { bn: "আজকের সারাংশ", en: "Today" }, { bn: "স্প্রে, রোগ, সেচ এক নজরে", en: "Spray, disease, watering at a glance" }],
    ["spray", "rain", { bn: "স্প্রে না অপেক্ষা", en: "Spray or wait" }, { bn: "২৪ ঘণ্টার বৃষ্টি-বাতাস", en: "24 hours of rain and wind" }],
    ["risk", "alert", { bn: "রোগের সতর্কতা", en: "Disease alerts" }, { bn: "আবহাওয়া থেকে ঝুঁকি", en: "Risk from weather" }],
    ["hazards", "river", { bn: "দুর্যোগ ও নদী", en: "Hazards and rivers" }, { bn: "বন্যা, ঝড়, উজানের খবর", en: "Flood, storm, upstream news" }] ] },
  { q: { bn: "গাছের কী হয়েছে?", en: "What is wrong with my plant?" }, items: [
    ["doctor", "scan", { bn: "গাছের ডাক্তার", en: "Plant Doctor" }, { bn: "ছবি থেকে রোগ", en: "Disease from a photo" }],
    ["history", "list", { bn: "আমার স্ক্যান", en: "My scans" }, { bn: "আগের সব ফল", en: "All earlier results" }],
    ["radar", "radar", { bn: "রোগ রাডার", en: "Disease Radar" }, { bn: "আশপাশে রোগ", en: "Disease nearby" }] ] },
  { q: { bn: "আমার জমি কেমন?", en: "How is my field?" }, items: [
    ["map", "map", { bn: "ম্যাপ ও সীমানা", en: "Map and boundary" }, { bn: "জমি আঁকুন, মাপ জানুন", en: "Draw it, get its size" }],
    ["soil", "soil", { bn: "মাটি", en: "Soil" }, { bn: "গঠন, pH, কতটা নিশ্চিত", en: "Texture, pH, how sure" }],
    ["satellite", "sat", { bn: "উপগ্রহের চোখে", en: "Satellite view" }, { bn: "সবুজভাব, আর্দ্রতা", en: "Greenness, moisture" }],
    ["weather", "sun", { bn: "আবহাওয়া", en: "Weather" }, { bn: "৪৮ ঘণ্টা থেকে মৌসুম", en: "48 hours to a season" }] ] },
  { q: { bn: "কী লাগাব, কবে পানি?", en: "What to plant, when to water?" }, items: [
    ["suit", "sprout", { bn: "কোন ফসল মানাবে", en: "What to grow" }, { bn: "মাটি ও আবহাওয়া মিলিয়ে", en: "From soil and weather" }],
    ["rotation", "rotate", { bn: "পরের মৌসুম", en: "Next seasons" }, { bn: "ফসল ঘোরানোর পরিকল্পনা", en: "Crop rotation plan" }],
    ["irrigation", "drop", { bn: "সেচ", en: "Irrigation" }, { bn: "আজ পানি লাগবে কি না", en: "Do I water today?" }] ] },
  { q: { bn: "কোথায় পাব, কাকে বলব?", en: "Where to buy, who to ask?" }, items: [
    ["market", "shop", { bn: "দোকান ও দাম", en: "Shops and prices" }, { bn: "কাছের দোকান, বাজারদর", en: "Nearby shops, prices" }],
    ["assistant", "chat", { bn: "চাষলিকে জিজ্ঞেস", en: "Ask Chashly" }, { bn: "বাংলায় প্রশ্ন, উৎসসহ উত্তর", en: "Ask in Bangla, answers with sources" }],
    ["officer", "user", { bn: "কৃষি অফিসার", en: "Agriculture officer" }, { bn: "ছবি পাঠান, উত্তর পান", en: "Send a photo, get a reply" }] ] },
];
const ic = (n, c = "ic") => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

function renderNav() {
  let h = GROUPS.map((g) => `<div class="ng">${L(g.q)}</div>` + g.items.map(([id, i, t]) => `<a href="#${id}" data-view="${id}">${ic(i)}<span>${L(t)}</span></a>`).join("")).join("");
  h += `<div class="ng">${lang === "bn" ? "আরও" : "More"}</div><a href="#console" data-view="console">${ic("inbox")}<span>${lang === "bn" ? "অফিসার কনসোল" : "Officer console"}</span></a><a href="#about" data-view="about">${ic("info")}<span>${lang === "bn" ? "তথ্য, উৎস ও গোপনীয়তা" : "Data, sources and privacy"}</span></a>`;
  $("#nav").innerHTML = h;
  const cur = (location.hash || "").slice(1);
  $$("#nav a, .tabbar a").forEach((a) => a.classList.toggle("on", a.dataset.view === cur));
}

const QUEUE = [
  { d: { bn: "লেট ব্লাইট, ৯১%", en: "Late blight, 91%" }, w: { bn: "কৃষক ১, ইউনিয়ন ক", en: "Farmer 1, Union A" }, s: { bn: "জরুরি", en: "Urgent" }, c: "#B8321F", th: "#5E9A4A", crop: "potato", note: { bn: "দুই দিনে দাগ দ্রুত বেড়েছে।", en: "Spots spread fast in two days." } },
  { d: { bn: "লেট ব্লাইট, ৮৪%", en: "Late blight, 84%" }, w: { bn: "কৃষক ২, ইউনিয়ন খ", en: "Farmer 2, Union B" }, s: { bn: "জরুরি", en: "Urgent" }, c: "#B8321F", th: "#6E8F48", crop: "potato", note: { bn: "কুয়াশার পর পাতা কালো হচ্ছে।", en: "Leaves turning black after fog." } },
  { d: { bn: "ব্লাস্ট, ৬২%", en: "Blast, 62%" }, w: { bn: "কৃষক ৩, ইউনিয়ন গ", en: "Farmer 3, Union C" }, s: { bn: "মাঝারি", en: "Medium" }, c: "#9A5B00", th: "#8A9A4A", crop: "rice", note: { bn: "শিষের গোড়ায় দাগ।", en: "Marks at the base of the panicle." } },
  { d: { bn: "ছবি অস্পষ্ট", en: "Photo unclear" }, w: { bn: "কৃষক ৪, ইউনিয়ন খ", en: "Farmer 4, Union B" }, s: { bn: "আবার ছবি", en: "Ask for new photo" }, c: "#3D5248", th: "#7A7A5A", crop: "tomato", note: { bn: "ছবি ঝাপসা, আবার তুলতে বলা হবে।", en: "Photo is blurry, a new one will be requested." } },
];
const qRow = (q, tag = "div", i = "") => `<${tag} class="q" ${i} style="--c:${q.c};--th:${q.th}"><span class="th"></span><span class="t"><b>${L(q.d)}</b><em>${L(q.w)}</em></span><span class="st">${L(q.s)}</span></${tag}>`;

function renderLanding() {
  if ($("#qgrid")) $("#qgrid").innerHTML = GROUPS.map((g) => `<div class="qcol"><b>${L(g.q)}</b>${g.items.map(([id, i, t, d]) => `<a href="#${id}"><span class="sq">${ic(i, "ic sm")}</span><span><b>${L(t)}</b><span>${L(d)}</span></span></a>`).join("")}</div>`).join("");
  if ($("#l-queue")) $("#l-queue").innerHTML = QUEUE.map((q) => qRow(q)).join("");
}

function renderHomeAlerts() {
  const items = [
    ["hazards", "river", { bn: "নদীর পানি বাড়ছে (নমুনা)", en: "River level rising (sample)" }, { bn: "নিচু জমির ফসল সরান", en: "Move produce from low land" }, "#9A5B00"],
    ["radar", "radar", { bn: "পাশের ইউনিয়নে ৯টি ব্লাইট স্ক্যান (নমুনা)", en: "9 blight scans in the next union (sample)" }, { bn: "আজ সন্ধ্যায় জমি দেখুন", en: "Scout your field this evening" }, "#B8321F"],
    ["weather", "sun", { bn: "কাল সকালে কুয়াশা (নমুনা)", en: "Fog tomorrow morning (sample)" }, { bn: "সকালে স্প্রে এড়ান", en: "Avoid a morning spray" }, "#16613F"],
  ];
  $("#home-alerts").innerHTML = items.map(([id, i, t, d, c]) => `<a class="card hz" style="--c:${c};text-decoration:none;color:inherit" href="#${id}">${ic(i)}<span class="hz-t"><b>${L(t)}</b><span class="muted">${L(d)}</span></span></a>`).join("");
}

function renderEmpty() {
  $("#result").innerHTML = `<div class="empty"><div><svg viewBox="0 0 120 120" width="110" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#E3EAD8"/><path d="M60 24c20 6 30 22 26 40-3 14-16 22-26 22S37 78 34 64c-4-18 6-34 26-40z" fill="#5E9A4A"/><path d="M60 34v46" stroke="#0C4129" stroke-width="3" fill="none"/></svg><p>${L(T.doc_empty)}</p></div></div>`;
}

function renderSoil() {
  const s = F().soil;
  const tex = s.clay > 30 ? (lang === "bn" ? "এঁটেল দোআঁশ" : "Clay loam") : s.silt > 38 ? (lang === "bn" ? "পলি দোআঁশ" : "Silty loam") : (lang === "bn" ? "দোআঁশ" : "Loam");
  $("#soil-main").innerHTML = `<div class="k muted">${lang === "bn" ? "মাটির ধরন" : "Soil type"}</div><div class="v" style="font-family:'Anek Bangla';font-size:2rem;font-weight:800">${tex}</div><p>pH <b>${s.ph}</b> · ${lang === "bn" ? "জৈব কার্বন" : "organic carbon"} <b>${s.oc}%</b></p><span class="pill mid">${lang === "bn" ? "আনুমানিক, ভরসা মাঝারি" : "Estimate, medium confidence"}</span>`;
  const row = (n, v) => `<div class="bar-row"><span>${n}</span><div class="meter"><i style="width:${v}%"></i></div><b>${v}%</b></div>`;
  $("#soil-bars").innerHTML = `<h3>${lang === "bn" ? "গঠন" : "Texture"}</h3>${row(lang === "bn" ? "বালি" : "Sand", s.sand)}${row(lang === "bn" ? "পলি" : "Silt", s.silt)}${row(lang === "bn" ? "কাদা" : "Clay", s.clay)}`;
  $("#soil-note").innerHTML = `<h3>${lang === "bn" ? "এর মানে" : "What it means"}</h3><p>${s.clay > 30 ? (lang === "bn" ? "পানি ধরে রাখে ভালো, কিন্তু জল জমলে ক্ষতি হতে পারে।" : "Holds water well, but can waterlog.") : (lang === "bn" ? "নিষ্কাশন ভালো, তবে সেচ বেশি লাগতে পারে।" : "Drains well, but may need more watering.")}</p><p class="small muted">${lang === "bn" ? "নমুনা তথ্য। সত্যিকারের বৈশ্বিক মাটির তথ্য পরে যুক্ত হবে।" : "Sample data. Real global soil data is added later."}</p>`;
}

let wxTab = "48h";
function renderWeather() {
  const tabs = [["48h", { bn: "৪৮ ঘণ্টা", en: "48 hours" }], ["7d", { bn: "৭ দিন", en: "7 days" }], ["season", { bn: "মৌসুমের ধারা", en: "Seasonal pattern" }]];
  $("#wx-tabs").innerHTML = tabs.map(([k, t]) => `<button type="button" class="${wxTab === k ? "on" : ""}" data-k="${k}">${L(t)}</button>`).join("");
  const f = SAMPLE_FORECAST[fieldId];
  let body = "";
  if (wxTab === "48h") {
    body = `<h3>${lang === "bn" ? "বৃষ্টির সম্ভাবনা (%)" : "Chance of rain (%)"}</h3><div class="bars">${f.map((x) => `<div><i style="height:${Math.max(x.rain, 3)}%"></i>${x.h}<small>${x.rain}%</small></div>`).join("")}</div><p class="small muted">${lang === "bn" ? "নমুনা: ৩ ঘণ্টা পরপর, শুরু সকাল ৯টা।" : "Sample: every 3 hours from 09:00."}</p>`;
  } else if (wxTab === "7d") {
    body = `<div class="week">${SAMPLE_WEEK[fieldId].map(([a, b, i], k) => `<div class="day"><b>${lang === "bn" ? D.days[k] : D.daysEn[k]}</b><div class="ic2">${i}</div><span>${a}° / ${b}°</span></div>`).join("")}</div>`;
  } else {
    const m = [8, 12, 40, 110, 260, 420, 520, 480, 330, 150, 30, 6]; const mon = lang === "bn" ? ["জা","ফে","মা","এ","মে","জু","জু","আ","সে","অ","ন","ডি"] : ["J","F","M","A","M","J","J","A","S","O","N","D"];
    body = `<h3>${lang === "bn" ? "মাসে গড় বৃষ্টি (মিমি), নমুনা" : "Average rain by month (mm), sample"}</h3><div class="bars">${m.map((v, i) => `<div><i style="height:${(v / 520) * 100}%"></i>${mon[i]}<small>${v}</small></div>`).join("")}</div>`;
  }
  $("#wx-body").innerHTML = body;
}

function renderHazards() {
  const items = [
    ["river", { bn: "নদীর পানি বিপদসীমার কাছে", en: "River level near danger mark" }, { bn: "তিস্তা অববাহিকা · নমুনা", en: "Teesta basin · sample" }, "#9A5B00"],
    ["rain", { bn: "পরের ৩ দিন ভারী বৃষ্টি", en: "Heavy rain for the next 3 days" }, { bn: "উত্তরাঞ্চল · নমুনা", en: "Northern region · sample" }, "#B8321F"],
    ["sun", { bn: "তাপপ্রবাহের পূর্বাভাস নেই", en: "No heat wave expected" }, { bn: "সারা দেশ · নমুনা", en: "Nationwide · sample" }, "#16613F"],
  ];
  $("#hz-list").innerHTML = items.map(([i, t, d, c]) => `<div class="hz" style="--c:${c}">${ic(i)}<div><b>${L(t)}</b><br><span class="muted">${L(d)}</span></div></div>`).join("");
}

function renderSat() {
  const z = [["A", 74, 62], ["B", 41, 31], ["C", 58, 48]];
  $("#sat-cards").innerHTML = z.map(([n, g, m]) => `<article class="card"><h3>${L(D["z" + n])}</h3><div class="bar-row"><span>${lang === "bn" ? "সবুজভাব" : "Greenness"}</span><div class="meter"><i style="width:${g}%"></i></div><b>${g}%</b></div><div class="bar-row"><span>${lang === "bn" ? "আর্দ্রতা" : "Moisture"}</span><div class="meter"><i style="width:${m}%"></i></div><b>${m}%</b></div><span class="pill ${g > 65 ? "low" : g > 50 ? "mid" : "high"}">${g > 65 ? L(D.good) : g > 50 ? L(D.watch) : L(D.dry)}</span><p class="small muted" style="margin-top:8px">${lang === "bn" ? "উপগ্রহে মাপা, নমুনা" : "Satellite-measured, sample"}</p></article>`).join("");
}

const UNIONS = [
  { id: "u1", d: "M0 0h190l30 170L0 190z", n: 1, name: { bn: "ইউনিয়ন ক", en: "Union A" } },
  { id: "u2", d: "M190 0h170l-20 160-120 10z", n: 4, name: { bn: "ইউনিয়ন খ", en: "Union B" } },
  { id: "u3", d: "M360 0h160v220l-180-60z", n: 1, name: { bn: "ইউনিয়ন গ", en: "Union C" } },
  { id: "u4", d: "M0 190l220-20 10 230H0z", n: 9, name: { bn: "ইউনিয়ন ঘ", en: "Union D" } },
  { id: "u5", d: "M220 170l120-10 180 60v180H230z", n: 4, name: { bn: "ইউনিয়ন ঙ", en: "Union E" } },
];
let radarSel = "u4";
function renderRadar() {
  const col = (n) => (n >= 8 ? "#C45242" : n >= 3 ? "#E8A495" : "#F6D9D2");
  $("#radar-map").innerHTML = UNIONS.map((u) => `<path data-u="${u.id}" class="${u.id === radarSel ? "sel" : ""}" d="${u.d}" fill="${col(u.n)}"/>`).join("") + `<circle cx="170" cy="300" r="14" fill="#0E7FA0" stroke="#fff" stroke-width="4"/><circle cx="170" cy="300" r="40" fill="none" stroke="#10291F" stroke-width="3" stroke-dasharray="8 6"/>`;
  const u = UNIONS.find((x) => x.id === radarSel);
  $("#radar-info").innerHTML = `<h3>${L(u.name)}</h3><p><b style="font-size:2rem;font-family:'Anek Bangla'">${u.n}</b> ${lang === "bn" ? "টি লেট ব্লাইট স্ক্যান, গত ৭ দিনে (নমুনা)" : "late blight scans in the last 7 days (sample)"}</p><span class="pill ${u.n >= 8 ? "high" : u.n >= 3 ? "mid" : "low"}">${u.n >= 8 ? L(D.high) : u.n >= 3 ? L(D.mid) : L(D.low)}</span><p class="small muted" style="margin-top:10px">${lang === "bn" ? "শুধু গণনা দেখানো হয়, কারো নাম বা জমি নয়। নীল বিন্দু আপনার জমি।" : "Only counts are shown, never names or fields. The blue dot is your field."}</p>`;
}

function renderOfficer() {
  $("#off-thread").innerHTML = `<h3>${lang === "bn" ? "নমুনা কথোপকথন" : "Sample conversation"}</h3><div class="msgs" style="min-height:0"><div class="m me">${lang === "bn" ? "আলুর পাতায় কালো দাগ, ছবি পাঠালাম।" : "Black spots on potato leaves, photo attached."}</div><div class="m">${lang === "bn" ? "লেট ব্লাইট মনে হচ্ছে। আজ সন্ধ্যার আগে স্প্রে করুন, লেবেলের মাত্রা মেনে।" : "This looks like late blight. Spray before this evening, following the label dose."}</div></div><span class="pill mid">${lang === "bn" ? "নমুনা, এখনো তৈরি হয়নি" : "Sample, not built yet"}</span>`;
}

let conSel = 0;
function renderConsole() {
  $("#con-queue").innerHTML = QUEUE.map((q, i) => qRow(q, "button", `type="button" data-i="${i}"`).replace('class="q"', `class="q ${i === conSel ? "sel" : ""}"`)).join("");
  const q = QUEUE[conSel], c = CROPS.find((x) => x.id === q.crop);
  $("#con-detail").innerHTML = `<h3>${L(q.d)}</h3><p class="muted">${L(q.w)} · ${L(c.name)}</p><p>${L(q.note)}</p><div class="row"><button type="button" class="btn amber" data-nb="reply">${lang === "bn" ? "উত্তর দিন" : "Reply"}</button><button type="button" class="btn ghost" data-nb="reply">${lang === "bn" ? "ফোন করুন" : "Call"}</button><button type="button" class="btn ghost" data-nb="reply">${lang === "bn" ? "ইউনিয়নে এসএমএস" : "SMS the union"}</button></div><p class="small muted" style="margin-top:12px">${lang === "bn" ? "নমুনা তালিকা। আসল কনসোল বিল্ড রাউন্ডে তৈরি হবে।" : "Sample queue. The real console is built in the build round."}</p>`;
}

/* extra events */
document.addEventListener("click", (e) => {
  const w = e.target.closest("#wx-tabs button"); if (w) { wxTab = w.dataset.k; renderWeather(); }
  const u = e.target.closest("#radar-map path"); if (u) { radarSel = u.dataset.u; renderRadar(); }
  const q = e.target.closest("#con-queue button"); if (q) { conSel = +q.dataset.i; renderConsole(); }
});

init();
