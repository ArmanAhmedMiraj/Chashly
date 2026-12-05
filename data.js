/* Chashly Round 1 mockup: all data below is hard-coded sample data.
   No network calls, no backend, no AI model is used in this version. */

const SAMPLE_FIELDS = {
  rangpur: {
    name: { bn: "রংপুর, মিঠাপুকুর", en: "Mithapukur, Rangpur" },
    soil: { ph: 6.2, sand: 38, clay: 22, silt: 40, oc: 1.1 },
    crop: "potato",
    areaDec: 60,
    temp: 24, humidity: 88,
  },
  jessore: {
    name: { bn: "যশোর, ঝিকরগাছা", en: "Jhikargacha, Jessore" },
    soil: { ph: 7.1, sand: 20, clay: 34, silt: 46, oc: 1.4 },
    crop: "tomato",
    areaDec: 40,
    temp: 27, humidity: 74,
  },
  mymensingh: {
    name: { bn: "ময়মনসিংহ, ত্রিশাল", en: "Trishal, Mymensingh" },
    soil: { ph: 5.8, sand: 30, clay: 28, silt: 42, oc: 1.8 },
    crop: "rice",
    areaDec: 120,
    temp: 27, humidity: 90,
  },
};

/* Next 24 hours, every 3 hours. */
const SAMPLE_FORECAST = {
  rangpur: [
    { h: "09:00", rain: 5, wind: 6, t: 24 },
    { h: "12:00", rain: 10, wind: 8, t: 28 },
    { h: "15:00", rain: 20, wind: 9, t: 29 },
    { h: "18:00", rain: 65, wind: 14, t: 26 },
    { h: "21:00", rain: 80, wind: 12, t: 24 },
    { h: "00:00", rain: 70, wind: 10, t: 23 },
    { h: "03:00", rain: 40, wind: 7, t: 22 },
    { h: "06:00", rain: 15, wind: 6, t: 22 },
  ],
  jessore: [
    { h: "09:00", rain: 0, wind: 7, t: 26 },
    { h: "12:00", rain: 5, wind: 9, t: 31 },
    { h: "15:00", rain: 5, wind: 10, t: 32 },
    { h: "18:00", rain: 10, wind: 9, t: 29 },
    { h: "21:00", rain: 10, wind: 6, t: 27 },
    { h: "00:00", rain: 15, wind: 5, t: 26 },
    { h: "03:00", rain: 15, wind: 5, t: 25 },
    { h: "06:00", rain: 20, wind: 6, t: 25 },
  ],
  mymensingh: [
    { h: "09:00", rain: 30, wind: 8, t: 26 },
    { h: "12:00", rain: 45, wind: 11, t: 28 },
    { h: "15:00", rain: 60, wind: 17, t: 27 },
    { h: "18:00", rain: 75, wind: 19, t: 26 },
    { h: "21:00", rain: 60, wind: 12, t: 25 },
    { h: "00:00", rain: 40, wind: 8, t: 25 },
    { h: "03:00", rain: 25, wind: 7, t: 24 },
    { h: "06:00", rain: 20, wind: 6, t: 24 },
  ],
};

/* Seven-day sample weather strip for the home screen. */
const SAMPLE_WEEK = {
  rangpur: [[24,28,"☁"],[22,27,"🌧"],[21,26,"🌧"],[22,29,"⛅"],[23,30,"☀"],[24,30,"☀"],[24,29,"⛅"]],
  jessore: [[26,32,"☀"],[26,33,"☀"],[27,33,"⛅"],[26,31,"⛅"],[25,30,"🌧"],[25,31,"⛅"],[26,32,"☀"]],
  mymensingh: [[24,28,"🌧"],[24,28,"🌧"],[24,29,"⛅"],[25,30,"⛅"],[25,31,"☀"],[25,31,"☀"],[24,30,"⛅"]],
};

/* Plant Doctor sample cases. Each one is a pre-written result for the demo. */
const SAMPLE_DISEASES = [
  {
    id: "late-blight", crop: "potato", cropName: { bn: "আলু", en: "Potato" },
    name: { bn: "আলুর লেট ব্লাইট (পাতা ধসা রোগ)", en: "Potato late blight" },
    confidence: 93, severity: { bn: "মাঝারি থেকে তীব্র", en: "Moderate to severe" }, sevLevel: 3,
    leaf: { base: "#4f7a3a", spots: "#3b2a1a", ring: "#a8b86b" },
    cause: {
      bn: "ঠান্ডা, কুয়াশা ও ভেজা আবহাওয়ায় ছত্রাক খুব দ্রুত ছড়ায়। ২–৩ দিনে পুরো ক্ষেত নষ্ট হতে পারে।",
      en: "A fungus that spreads fast in cool, foggy, wet weather. A whole field can be lost in 2 to 3 days.",
    },
    signs: {
      bn: ["পাতায় পানি-ভেজা কালচে দাগ", "পাতার নিচে সাদা ছত্রাকের আবরণ", "কাণ্ডে কালো ক্ষত"],
      en: ["Dark, water-soaked spots on leaves", "White fungal fuzz under the leaf", "Black lesions on the stem"],
    },
    organic: {
      bn: ["আক্রান্ত পাতা ও গাছ তুলে পুড়িয়ে ফেলুন", "ক্ষেতের পানি জমতে দেবেন না", "গাছের মাঝে বাতাস চলাচলের জায়গা রাখুন"],
      en: ["Pull and burn infected leaves and plants", "Do not let water stand in the field", "Keep space between plants for airflow"],
    },
    chemical: {
      bn: ["অনুমোদিত ম্যানকোজেব বা মেটালক্সিল-যুক্ত ছত্রাকনাশক", "৭ দিন পর আবার স্প্রে", "লেবেলের মাত্রা মেনে চলুন"],
      en: ["An approved mancozeb or metalaxyl fungicide", "Repeat the spray after 7 days", "Follow the label dose exactly"],
    },
    expertRecommended: true,
    supplies: ["fungicide", "sprayer"],
  },
  {
    id: "rice-blast", crop: "rice", cropName: { bn: "ধান", en: "Rice" },
    name: { bn: "ধানের ব্লাস্ট রোগ", en: "Rice blast" },
    confidence: 89, severity: { bn: "মাঝারি", en: "Moderate" }, sevLevel: 2,
    leaf: { base: "#6b9a45", spots: "#7a6a4a", ring: "#c9c27a" },
    cause: {
      bn: "বেশি আর্দ্রতা, মেঘলা আকাশ ও অতিরিক্ত ইউরিয়ায় রোগ বাড়ে।",
      en: "Spreads with high humidity, cloudy days and too much urea.",
    },
    signs: {
      bn: ["পাতায় চোখের মতো ধূসর দাগ", "শিষের গোড়া কালো হয়ে ভেঙে পড়ে", "চারা শুকিয়ে যায়"],
      en: ["Eye-shaped grey spots on leaves", "Neck of the panicle turns black and breaks", "Seedlings wither"],
    },
    organic: {
      bn: ["ইউরিয়া সার কমিয়ে দিন", "জমিতে পানি ধরে রাখুন", "রোগমুক্ত বীজ ব্যবহার করুন"],
      en: ["Cut back on urea", "Keep water standing in the field", "Use disease-free seed"],
    },
    chemical: {
      bn: ["অনুমোদিত ট্রাইসাইক্লাজল-জাতীয় ছত্রাকনাশক", "শিষ বের হওয়ার আগে স্প্রে", "লেবেলের মাত্রা মেনে চলুন"],
      en: ["An approved tricyclazole-type fungicide", "Spray before the panicle emerges", "Follow the label dose exactly"],
    },
    expertRecommended: false,
    supplies: ["fungicide", "sprayer"],
  },
  {
    id: "tomato-early-blight", crop: "tomato", cropName: { bn: "টমেটো", en: "Tomato" },
    name: { bn: "টমেটোর আর্লি ব্লাইট", en: "Tomato early blight" },
    confidence: 91, severity: { bn: "হালকা থেকে মাঝারি", en: "Mild to moderate" }, sevLevel: 1,
    leaf: { base: "#5c8c3a", spots: "#5a3a1a", ring: "#d4b84a" },
    cause: {
      bn: "ঘন গাছ, ভেজা পাতা ও গরম আবহাওয়ায় ছত্রাক বাড়ে। নিচের পাতা আগে আক্রান্ত হয়।",
      en: "A fungus that grows on dense plants and wet leaves in warm weather. Lower leaves go first.",
    },
    signs: {
      bn: ["পাতায় বৃত্তাকার বাদামি দাগ", "দাগের চারপাশে হলুদ আভা", "নিচের পাতা ঝরে পড়ে"],
      en: ["Brown ringed spots on leaves", "Yellow halo around each spot", "Lower leaves drop"],
    },
    organic: {
      bn: ["নিচের আক্রান্ত পাতা ছেঁটে ফেলুন", "গাছের গোড়ায় পানি দিন, পাতায় নয়", "খড় বিছিয়ে মাটি ঢেকে দিন"],
      en: ["Trim infected lower leaves", "Water at the base, not on leaves", "Mulch the soil with straw"],
    },
    chemical: {
      bn: ["অনুমোদিত কপার-জাতীয় ছত্রাকনাশক", "১০ দিন পর আবার স্প্রে", "লেবেলের মাত্রা মেনে চলুন"],
      en: ["An approved copper-based fungicide", "Repeat the spray after 10 days", "Follow the label dose exactly"],
    },
    expertRecommended: false,
    supplies: ["fungicide", "sprayer"],
  },
];

/* Disease-risk rules (simple threshold rules for the mockup). */
const RISK_RULES = [
  { crop: "potato", disease: { bn: "লেট ব্লাইট", en: "Late blight" }, hum: 85, tmin: 10, tmax: 25 },
  { crop: "rice", disease: { bn: "ব্লাস্ট", en: "Blast" }, hum: 85, tmin: 22, tmax: 29 },
  { crop: "tomato", disease: { bn: "আর্লি ব্লাইট", en: "Early blight" }, hum: 75, tmin: 24, tmax: 32 },
];

/* Crop suitability: trapezoid (min, optMin, optMax, max) per factor. */
const CROPS = [
  { id: "rice",    name: { bn: "ধান", en: "Rice" },     ph: [4.5,5.5,7.0,8.0], temp: [18,24,30,35], rain: [900,1400,2400,3000], legume: false, family: "grass", months: 4 },
  { id: "potato",  name: { bn: "আলু", en: "Potato" },   ph: [4.5,5.5,6.5,7.5], temp: [8,15,22,28],  rain: [300,500,750,1200],  legume: false, family: "night", months: 3 },
  { id: "tomato",  name: { bn: "টমেটো", en: "Tomato" }, ph: [5.0,6.0,7.0,8.0], temp: [12,20,27,33], rain: [400,600,1200,1800], legume: false, family: "night", months: 4 },
  { id: "mustard", name: { bn: "সরিষা", en: "Mustard" },ph: [5.0,6.0,7.5,8.5], temp: [8,15,25,32],  rain: [250,400,800,1100],  legume: false, family: "brass", months: 3 },
  { id: "lentil",  name: { bn: "মসুর", en: "Lentil" },  ph: [5.5,6.0,7.5,8.5], temp: [8,14,24,30],  rain: [250,350,650,900],   legume: true,  family: "pulse", months: 4 },
  { id: "jute",    name: { bn: "পাট", en: "Jute" },     ph: [5.0,6.0,7.5,8.0], temp: [20,24,32,37], rain: [1000,1500,2200,2800],legume: false, family: "mallow", months: 4 },
  { id: "maize",   name: { bn: "ভুট্টা", en: "Maize" },  ph: [5.0,5.8,7.2,8.2], temp: [12,20,30,36], rain: [500,700,1200,1800], legume: false, family: "grass", months: 4 },
];

/* Nearby shops (fictional sample entries). */
const SAMPLE_SHOPS = [
  { name: { bn: "মা অ্যাগ্রো ভেটেরিনারি ও সার ঘর", en: "Maa Agro Fertiliser House" }, km: 1.2, sells: ["fungicide", "fertiliser", "sprayer"], hours: "08:00–20:00", open: true },
  { name: { bn: "কৃষক বন্ধু বীজ ভাণ্ডার", en: "Krishok Bondhu Seed Store" }, km: 2.4, sells: ["seed", "fertiliser"], hours: "09:00–19:00", open: true },
  { name: { bn: "সবুজ কীটনাশক ও যন্ত্রপাতি", en: "Shobuj Pesticide & Tools" }, km: 3.1, sells: ["fungicide", "sprayer", "tools"], hours: "08:30–18:30", open: true },
  { name: { bn: "উপজেলা কৃষি সম্প্রসারণ অফিস", en: "Upazila Agriculture Extension Office" }, km: 4.0, sells: ["advice", "seed"], hours: "09:00–15:00", open: false },
  { name: { bn: "রহমান এগ্রি সার্ভিস", en: "Rahman Agri Service" }, km: 5.6, sells: ["fungicide", "fertiliser", "seed"], hours: "08:00–21:00", open: true },
  { name: { bn: "নদী পাড় সেচ পাম্প সেন্টার", en: "Nodi Paar Irrigation Pump Centre" }, km: 7.2, sells: ["pump", "tools"], hours: "08:00–17:00", open: true },
];

/* Market prices, BDT per kg (sample). */
const SAMPLE_PRICES = [
  { crop: { bn: "আলু", en: "Potato" }, price: 32, trend: 1 },
  { crop: { bn: "টমেটো", en: "Tomato" }, price: 58, trend: -1 },
  { crop: { bn: "ধান (মোটা)", en: "Rice (coarse paddy)" }, price: 28, trend: 0 },
  { crop: { bn: "সরিষা", en: "Mustard" }, price: 95, trend: 1 },
  { crop: { bn: "মসুর ডাল", en: "Lentil" }, price: 130, trend: 0 },
];

/* Scripted assistant answers (keyword match, no AI model). */
const SAMPLE_QA = [
  { keys: ["blight", "ধসা", "লেট", "আলু", "potato"],
    bn: "আলুর পাতায় কালচে ভেজা দাগ দেখলে এটি লেট ব্লাইট হতে পারে। ‘গাছের ডাক্তার’ পাতায় ছবি দিয়ে নিশ্চিত হয়ে নিন। আজ রাতে বৃষ্টির সম্ভাবনা বেশি হলে স্প্রে আগামীকাল সকালে করুন।",
    en: "Dark, wet-looking spots on potato leaves can mean late blight. Check with Plant Doctor using a photo. If rain is likely tonight, spray tomorrow morning instead." },
  { keys: ["spray", "স্প্রে", "বৃষ্টি", "rain"],
    bn: "স্প্রের পর অন্তত ৬ ঘণ্টা বৃষ্টি না হলে ওষুধ ভালো কাজ করে। ‘স্প্রে করুন নাকি অপেক্ষা’ পাতায় আপনার এলাকার পূর্বাভাস দেখুন।",
    en: "A spray needs about 6 dry hours to work. Open Spray or wait to see the forecast for your area." },
  { keys: ["water", "irrigat", "সেচ", "পানি"],
    bn: "সেচের পরিমাণ নির্ভর করে মাটির আর্দ্রতা, গত কয়েক দিনের বৃষ্টি ও ফসলের বয়সের ওপর। ‘সেচ পরিকল্পনা’ পাতায় আজকের হিসাব দেখুন।",
    en: "Irrigation depends on soil moisture, recent rain and crop age. See today's figure on the Irrigation plan page." },
  { keys: ["rice", "ধান", "blast", "ব্লাস্ট"],
    bn: "ধানে চোখের মতো ধূসর দাগ দেখলে ব্লাস্ট রোগ হতে পারে। ইউরিয়া কমান এবং জমিতে পানি ধরে রাখুন।",
    en: "Eye-shaped grey spots on rice may be blast. Cut back urea and keep water in the field." },
  { keys: ["sell", "price", "দাম", "বিক্রি", "market", "বাজার"],
    bn: "বাজারদর পাতায় আজকের নমুনা দাম দেখুন। আলুর দাম এই সপ্তাহে কিছুটা বেড়েছে।",
    en: "See today's sample prices on the Market page. Potato prices rose a little this week." },
];
