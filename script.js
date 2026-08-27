const clickSound = new Audio("click.mp3");
clickSound.volume = 0.7;

const questionSound = new Audio("savol.mp3");

const data = [
  {
    question: "Bolalarni zo'ravonlikdan himoya qilish sohasini tartibga soluvchi kamida ikkita normativ-huquqiy hujjatni ayting.",
    answer: "1) PF 256 (24.12.2025 yil)\n2) VM 48 (09.02.2026 yil)\n3) VM 440 (14.07.2025 yil)\n4) O'RQ 996 (14.11.2024 yil)"
  },
  {
    question: "Maslou piramidasi bo'yicha 5 ta asosiy ehtiyojlarni sanang?",
    answer: "1. Fiziologik\n2. Xavfsizlik\n3. Mehr-muhabbat\n4. Hurmat va e'tibor\n5. O'zini ro'yobga chiqarish"
  },
  {
    question: "Saxovat va ko'mak jamg'armasi mablag'larini MFY larga taqsimot qilinishida ushbu MFY dagi qaysi ko'rsatkichlar hisobga olingan holda taqsimot qilinadi?",
    answer: "1. Aholi soni\n2. NBSH lar soni\n3. Ijtimoiy reeytdagi oilalar soni"
  },
  {
    question: "Kichik hajmli ijtimoiy ko'mak markazlariga nechtagacha bola joylashtirilishi mumkin?",
    answer: "10 tagacha"
  },
  {
    question: "Ijtimoiy ish standarti bo'yicha ijtimoiy xodim bir yil mobaynida nechtagacha keys yuritishi mumkinligi belgilangan?",
    answer: "100 tagacha, zaruriy hollarda 130 tagacha"
  },
  {
    question: "\"Saxovat va ko'mak\" jamg'armasi hisobidan kommunal xarajatlar uchun BXMning necha barobarigacha yordam ajratiladi?",
    answer: "1-barobarigacha"
  },
  {
    question: "Ijtimoiy ish to'g'risida qonunning nechanchi moddalari 2027-yil 1-yanvardan kuchga kiradi?",
    answer: "22- va 30-moddalari"
  },
  {
    question: "Ijtimoiy ish to'g'risida qonun kuchga kirgan sana va raqami?",
    answer: "23.07.2026-yil № 1159"
  },
  {
    question: "Madad xizmatidan bepul foydalanish uchun fuqaro Bartel va Lauton shkalalari bo'yicha necha baldan past bo'lishi kerak?",
    answer: "62-baldan"
  },
  {
    question: "Davlat ta'minotidagi oilalarga necha kvt li quyosh paneli subsidiyasi asosida o'rnatib berilishi mumkin?",
    answer: "7–10 kvt"
  },
  {
    question: "Ijtimoiy ish to'g'risida qonun necha bob va necha moddadan iborat?",
    answer: "8-bob, 48 moddadan"
  },
  {
    question: "Ijtimoiy yetimlik nima?",
    answer: "Bolani ota-onasi tirik bo'lishiga qaramay, ularning g'amxo'rligi va tarbiyasidan mahrum bo'lgan bolaning holati."
  },
  {
    question: "Davlat ta'minotidagi oilalarga foizsiz kredit shaklidagi summalar qancha miqdorgacha berilishi mumkin?",
    answer: "BXM 75 barobarigacha"
  },
  {
    question: "Madad uylaridagi fuqarolar uchun kuniga qancha miqdorda mablag' ajratiladi (2026-yilda)?",
    answer: "BXM ning 53 % miqdorida"
  },
  {
    question: "PQ 171 (08.05.2025-yil) nima haqida?",
    answer: "Faol hayotga qadam dasturi haqida"
  },
  {
    question: "Ijtimoiy himoya va ijtimoiy ish bir-biridan farqi nimada?",
    answer: "Ijtimoiy himoya: bu Davlatning ijtimoiy siyosati va tizimi. Ijtimoiy ish: bu ijtimoiy xodimning kasbiy faoliyati"
  },
  {
    question: "Ijtimoiy ish to'g'risida qonunning 6-bobi nima haqida?",
    answer: "Ijtimoiy xodimlar haqida"
  },
  {
    question: "Oila da ta'limga kirish imkoniyatini yetishmasligi qaysi hatar guruhiga mos keladi?",
    answer: "Iqtisodiy hatarlar guruhiga"
  },
  {
    question: "5-ta hatar guruhlarini sanang?",
    answer: "Iqtisodiy, tibbiy, oilaviy, jamiyatga adaptatsiya va tashqi hatarlar"
  },
  {
    question: "Ijtimoiy himoya milliy agentligi Farg'ona viloyat boshqarmasi rahbari kim (FIO to'liq)?",
    answer: "Islomov Saidfarrux Jamshidxon o'g'li"
  },
  {
    question: "Oilaga kirish bo'yicha metodikaga asosan to'rtinchi qadam nima?",
    answer: "Munosabatlarni kuzatish"
  },
  {
    question: "Aylada ijtimoiy yetimlikning mavjudligi qaysi hatar guruhiga mos keladi?",
    answer: "Oilaviy hatarlar guruhiga"
  },
  {
    question: "Ijtimoiy himoya milliy agentligi rahbari kim (FIO to'liq)?",
    answer: "Olloyorov Mansurbek Polvonovich"
  },
  {
    question: "Ijtimoiy ish standarti qachon qabul qilingan va standart raqami?",
    answer: "O'zMST 549:2025"
  },
  {
    question: "Ijtimoiy ish to'g'risida qonunda belgilangan ijtimoiy ishning prinsiplarini ayting.",
    answer: "Qonuniylik, inson huquqlarini hurmat qilish, ijtimoiy mutanosiblik, professionallik va tizimlilik."
  },
  {
    question: "Diskriminatsiya nima?",
    answer: "Shaxsni muayyan belgisi sababli kamsitish"
  },
  {
    question: "PF-258 bo'yicha nogironligi bo'lgan shaxslarni bandligini ta'minlash bo'yicha qanday dastur ko'zda tutilgan (dastur nomi)?",
    answer: "Teng imkon-inklyuziv bandlik"
  },
  {
    question: "Multidissiplinar jamoa nima?",
    answer: "Turli soha mutaxassislaridan iborat guruh."
  },
  {
    question: "Saxovat va ko'mak jamg'armasi mablag'laridan foydalanish qaysi me'yoriy hujjat bilan tartibga solingan (VM)?",
    answer: "Vazirlar Mahkamasining 23.07.2025-yildagi 462-sonli qarori"
  },
  {
    question: "Nogironligi bo'lgan shaxsga kun davomida qarab turish, parvarishlash, ijtimoiylashtirish va reabilitatsiya tadbirlarini amalga oshirishga qaratilgan ijtimoiy xizmat bu?",
    answer: "Yangi kun xizmati"
  }
];

const menu = document.getElementById("menu");
const questionBox = document.getElementById("questionBox");
const answerBox = document.getElementById("answerBox");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const number = document.getElementById("number");

let current = 0;

for (let i = 0; i < data.length; i++) {
  let btn = document.createElement("button");
  btn.className = "btn";
  btn.innerHTML = i + 1;

  btn.onclick = function() {
    openQuestion(i);
    btn.classList.add("used");
  }

  menu.appendChild(btn);
}

function openQuestion(i) {
  try {
    clickSound.currentTime = 0;
    clickSound.play().catch(e => console.log(e));
  } catch(e) {}

  try {
    questionSound.currentTime = 0;
    questionSound.play().catch(e => console.log(e));
  } catch(e) {}

  current = i;
  number.innerHTML = "Savol № " + (i + 1);
  question.innerHTML = data[i].question;

  menu.style.display = "none";
  questionBox.style.display = "flex";
}

function showAnswer() {
  try { questionSound.pause(); } catch(e) {}
  questionBox.style.display = "none";
  answer.innerHTML = data[current].answer.replace(/\n/g, "<br>");
  answerBox.style.display = "flex";
}

function backMenu() {
  try { questionSound.pause(); } catch(e) {}
  questionBox.style.display = "none";
  answerBox.style.display = "none";

  menu.style.display = "grid";
}