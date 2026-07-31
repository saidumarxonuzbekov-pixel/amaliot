import { useState, useEffect } from "react";

/* ───────────────── DATA ───────────────── */
const NAV = [
  { id: "home", label: { uz: "Bosh sahifa", ru: "Главная", en: "Home" } },
  { id: "about", label: { uz: "Biz haqimizda", ru: "О нас", en: "About" } },
  { id: "cars", label: { uz: "Moshinalar", ru: "Автомобили", en: "Cars" } },
  { id: "contact", label: { uz: "Aloqa", ru: "Контакты", en: "Contact" } },
];

const CAROUSEL = [
  {
    name: "Mercedes-AMG CLS 63",
    desc: {
      uz: "Sport sedan. 4.0L Bi-Turbo V8, 630 o.k., 0-100 km/s 3.4 s.",
      ru: "Спортивный седан. 4.0L Bi-Turbo V8, 630 л.с., 0-100 км/ч 3.4 с.",
      en: "Sport sedan. 4.0L Bi-Turbo V8, 630 hp, 0-100 km/h 3.4 s.",
    },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9a929RDVoDftqvURpAp4SHmDDHcdhNzVXpWbID-qdkg&s=10",
  },
  {
    name: "Mercedes-Benz G-Class",
    desc: {
      uz: "Afsonaviy SUV. Har qanday yo‘lda ishonchli.",
      ru: "Легендарный SUV. Надёжен на любой дороге.",
      en: "Legendary SUV. Reliable on any terrain.",
    },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb0TS4wHZ2Ja4YfJkRnbx9JzbI5-14Q5sLfPTh-iOgRg&s=10",
  },
  {
    name: "Mercedes-Maybach",
    desc: {
      uz: "Yuqori darajadagi hashamat va qulaylik.",
      ru: "Высший уровень роскоши и комфорта.",
      en: "Ultimate luxury and comfort.",
    },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2WuHvZZCujzJeMhK39MDyKBfimcUIhkbLGg8QkkdnTw&s=10",
  },
  {
    name: "Mercedes-Benz 300 SLR Uhlenhaut Coupé",
    desc: {
      uz: "Tarixiy yodgorlik. Dunyoning eng qimmat avtomobillaridan biri.",
      ru: "Исторический шедевр. Один из самых дорогих автомобилей мира.",
      en: "Historic masterpiece. One of the most expensive cars ever.",
    },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6kEm-QRODHYBYhRjQoxwAhtkWdBmVQLUu92EAIygbQQ&s=10",
  },
];

const CARS = [
  { id: 1, name: "S-Class", price: "780 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVLPaaeoDWaLQ5j3LqweE0V2KDHS8fA2F6ir3du1Rpuw&s=10", specs: ["3.0L Turbo I6 + Mild-Hybrid", "367 o.k.", "0-100: 5.1 s", "9G-TRONIC", "5 o‘rindiq"] },
  { id: 2, name: "E-Class", price: "540 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlg-YXPruQypS1-UbiB7FZBlEhADuVF07M_si0qh9Peg&s=10", specs: ["2.0L Turbo I4", "258 o.k.", "0-100: 6.4 s", "9G-TRONIC", "MBUX"] },
  { id: 3, name: "C-Class", price: "420 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnpNhU1UJ9GoQ45o-xgloL3ex6krXhVDpypL2oAXHXKQ&s=10", specs: ["2.0L Turbo", "204 o.k.", "0-100: 7.1 s", "9G-TRONIC", "5 o‘rindiq"] },
  { id: 4, name: "A-Class", price: "310 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEFdKUk8EiZ-Zv8RJKIh9M6BlwlMqPhW_Feh_nXGu08g&s=10", specs: ["1.3L Turbo", "163 o.k.", "0-100: 8.2 s", "7G-DCT", "5 o‘rindiq"] },
  { id: 5, name: "GLE", price: "690 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkUUKR_HM7BgITeNBSwIr_7RPV_QVBP-eOklOGZlJALA&s=10", specs: ["3.0L Turbo I6", "375 o.k.", "0-100: 6.0 s", "4MATIC", "5–7 o‘rindiq"] },
  { id: 6, name: "GLS", price: "820 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn2UIeEIB4fajfR8KF0d7LpgHz_TxERH_WAEsjROj1zg&s=10", specs: ["3.0L Turbo", "367 o.k.", "0-100: 6.2 s", "4MATIC", "7 o‘rindiq"] },
  { id: 7, name: "G-Class", price: "1 150 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0Xse8OVTD2Ed12pSpizSZUq-ug2-GNd-qmy0uEFrJLw&s=10", specs: ["4.0L V8", "421 o.k.", "0-100: 5.9 s", "4MATIC", "5 o‘rindiq"] },
  { id: 8, name: "GLC", price: "580 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUdSVh5TG1yhV8Gw7zj1TwCs-xt5ktCvAPyx-FNKIbXg&s=10", specs: ["2.0L Turbo", "258 o.k.", "0-100: 6.3 s", "4MATIC", "5 o‘rindiq"] },
  { id: 9, name: "CLA", price: "380 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIPe4Th_IVSEeNXbFzNCJeA2Y6xHwVIAXIo7Mgc56CZA&s=10", specs: ["1.3L Turbo", "163 o.k.", "0-100: 8.3 s", "7G-DCT", "5 o‘rindiq"] },
  { id: 10, name: "CLS", price: "720 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE7Qc_jHFRy8Ldiguf-APS85bn1KzBh5CYk6IuKLa7KA&s=10", specs: ["3.0L Turbo", "367 o.k.", "0-100: 5.1 s", "9G-TRONIC", "5 o‘rindiq"] },
  { id: 11, name: "AMG GT", price: "1 350 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0oO_OLArwRobRzLnWRqVjFMbDoUdzYfkAia1cH_AQMw&s=10", specs: ["4.0L Bi-Turbo V8", "585 o.k.", "0-100: 3.6 s", "AMG SPEEDSHIFT", "2 o‘rindiq"] },
  { id: 12, name: "SL", price: "980 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxtoNqPLLBA7xleCG2F5J5mDT8j8VUisshT20zD7LN6Q&s=10", specs: ["4.0L V8", "476 o.k.", "0-100: 4.1 s", "9G-TRONIC", "2+2"] },
  { id: 13, name: "Maybach S-Class", price: "1 680 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvwDjaJT5K2tL_-K0h2UErfU8fxJniXM1jhhNmIb7raQ&s=10", specs: ["4.0L V8", "503 o.k.", "0-100: 4.8 s", "9G-TRONIC", "4 o‘rindiq"] },
  { id: 14, name: "EQS", price: "890 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjyHj5LetDMB_9-lfevdqOkT26LnuYWxz1kNFTHaWIRg&s=10", specs: ["Elektr", "516 o.k.", "0-100: 4.3 s", "1-tezlik", "5 o‘rindiq"] },
  { id: 15, name: "EQE", price: "720 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnUsxPl89ArFC5yOPS0nLEKuZbKiymVHAw4FaeasYteQ&s=10", specs: ["Elektr", "292 o.k.", "0-100: 6.4 s", "1-tezlik", "5 o‘rindiq"] },
  { id: 16, name: "GLA", price: "410 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgxbOEsP1ZpZG6dcYR3gg8D6heKN7HZXe8Z5lnus0VGA&s=10", specs: ["1.3L Turbo", "163 o.k.", "0-100: 8.7 s", "7G-DCT", "5 o‘rindiq"] },
  { id: 17, name: "GLB", price: "460 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQreB8Yze3q71QhAJfj1r1pzoqNWyw8YLhnZYbIe2j7dQ&s=10", specs: ["1.3L Turbo", "163 o.k.", "0-100: 9.1 s", "7G-DCT", "5–7 o‘rindiq"] },
  { id: 18, name: "CLE", price: "550 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxPTiE0QtiuxZhOcreC8s_ZbGCpPwjENw0fmjJh90UlA&s=10", specs: ["2.0L Turbo", "258 o.k.", "0-100: 6.2 s", "9G-TRONIC", "4 o‘rindiq"] },
  { id: 19, name: "AMG One", price: "2 800 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvOBNFo7fxBfpszyG0ODjysZ7T0wG4Z7fazJ5QVgGSAw&s=10", specs: ["1.6L V6 Hybrid", "1063 o.k.", "0-100: 2.9 s", "AMG", "2 o‘rindiq"] },
  { id: 20, name: "300 SL Gullwing", price: "Kolleksiya", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1kcD4xcudLa0Q9c95GmRjf4yuBrw52wFBwewCXRC-qQ&s=10", specs: ["3.0L I6", "215 o.k.", "1954 yil", "Mexanik", "2 o‘rindiq"] },
  { id: 21, name: "AMG C 63", price: "890 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpZqOnkFL9RPuAOIXrHJJ9fS4J1gvxXTDfoHRHb5Gzog&s=10", specs: ["4.0L V8", "476 o.k.", "0-100: 4.0 s", "AMG SPEEDSHIFT", "5 o‘rindiq"] },
  { id: 22, name: "AMG E 63", price: "1 050 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm6zvYp89UOD-S91ppKGPC5JZXhC0Ya8SXImv5cSg1qw&s=10", specs: ["4.0L V8", "612 o.k.", "0-100: 3.4 s", "AMG", "5 o‘rindiq"] },
  { id: 23, name: "AMG GLE 63", price: "1 180 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL7mwOYdYRu_zvfS-MiO8mFa9QauF5K8SgATPU8j7uhA&s=10", specs: ["4.0L V8", "612 o.k.", "0-100: 3.8 s", "4MATIC+", "5 o‘rindiq"] },
  { id: 24, name: "AMG G 63", price: "1 450 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsbJp2YmUs7BnCiP-tb5-b_g159J98ndeijOv1nKGeKw&s=10", specs: ["4.0L V8", "585 o.k.", "0-100: 4.5 s", "4MATIC", "5 o‘rindiq"] },
  { id: 25, name: "EQC", price: "650 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs4CQLZylWY_8UjG5VLKgD8u93dL6GzeH12wvo7aKbqw&s=10", specs: ["Elektr", "408 o.k.", "0-100: 5.1 s", "1-tezlik", "5 o‘rindiq"] },
  { id: 26, name: "V-Class", price: "720 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE5JWso8KJMy9lUjOAMW_U1haoVthYWz3DbAAaBhQKwg&s=10", specs: ["2.0L Diesel", "239 o.k.", "0-100: 7.9 s", "9G-TRONIC", "7–8 o‘rindiq"] },
  { id: 27, name: "X-Class", price: "480 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwzxxjorInxbw_rDHjQKFRmU1WORwsdNQINrlbXAu4-g&s=10", specs: ["2.3L Diesel", "190 o.k.", "0-100: 10.5 s", "7G-TRONIC", "5 o‘rindiq"] },
  { id: 28, name: "AMG SL 63", price: "1 220 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWB5cqa68_nzV_cIUy2nwB-HS75Q4n4UPCrk28pBV5Dw&s=10", specs: ["4.0L V8", "585 o.k.", "0-100: 3.6 s", "AMG", "2+2"] },
  { id: 29, name: "Maybach GLS", price: "1 550 000 000 so'mdan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqjNWxchpuL_5MYEwZ2kQCxeaJSxWCHva6WVxwVHpWog&s", specs: ["4.0L V8", "557 o.k.", "0-100: 4.9 s", "4MATIC", "4–7 o‘rindiq"] },
  { id: 30, name: "Concept EQXX", price: "Kelajak", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzA_SjmtsyldB2N8hxRIAZ4g-iZwxysba_A_8UsAl1sg&s=10", specs: ["Elektr", "1000+ km", "Aerodinamika", "1-tezlik", "2 o‘rindiq"] },
];

const FEATURES = [
  {
    title: { uz: "Innovatsiya", ru: "Инновации", en: "Innovation" },
    desc: {
      uz: "Mercedes-Benz har doim texnologiyaning oldida yuradi. MBUX multimedia tizimi, sun’iy intellekt asosidagi ovozli boshqaruv, adaptiv kruiz-kontrol, avtomatik to‘xtash va 360° kamera kabi yechimlar haydovchiga maksimal qulaylik va xavfsizlikni ta’minlaydi. Har bir yangi modelda dasturiy ta’minot doimiy yangilanadi.",
      ru: "Mercedes-Benz всегда идёт впереди технологий. Система MBUX, голосовое управление на базе ИИ, адаптивный круиз-контроль, автоматическая парковка и камера 360° обеспечивают максимальный комфорт и безопасность. Программное обеспечение постоянно обновляется.",
      en: "Mercedes-Benz has always been at the forefront of technology. The MBUX system, AI-based voice control, adaptive cruise control, automatic parking and 360° camera deliver maximum comfort and safety. Software is continuously updated.",
    },
  },
  {
    title: { uz: "Xavfsizlik", ru: "Безопасность", en: "Safety" },
    desc: {
      uz: "Brend xavfsizlik sohasida ko‘p yillik tajribaga ega. Pre-Safe tizimi, faol tormozlash, chiziqni ushlab turish, o‘lik zona monitoringi va to‘qnashuvdan oldingi ogohlantirish kabi yechimlar avariya ehtimolini sezilarli darajada kamaytiradi. Mercedes-Benz har doim yo‘lovchilar hayotini birinchi o‘ringa qo‘yadi.",
      ru: "Бренд имеет многолетний опыт в области безопасности. Система Pre-Safe, активное торможение, удержание в полосе, мониторинг слепых зон и предупреждение о столкновении значительно снижают риск аварий. Mercedes-Benz всегда ставит жизнь пассажиров на первое место.",
      en: "The brand has decades of experience in safety. Pre-Safe, active braking, lane keeping, blind-spot monitoring and collision warning systems significantly reduce accident risk. Mercedes-Benz always puts passenger lives first.",
    },
  },
  {
    title: { uz: "Qulaylik", ru: "Комфорт", en: "Comfort" },
    desc: {
      uz: "Salon materiallari, o‘rindiqlar dizayni va akustika darajasi premium segmentning eng yuqori standartlariga javob beradi. Massaj funksiyali o‘rindiqlar, atmosfera yoritishi, ikki zonali iqlim-kontrol va shovqinni kamaytiruvchi oynalar har bir safarni tinch va yoqimli qiladi. Uzoq masofalarda ham charchoq sezilmaydi.",
      ru: "Материалы салона, дизайн сидений и акустика соответствуют самым высоким стандартам премиум-сегмента. Сиденья с массажем, атмосферная подсветка, двухзонный климат-контроль и шумоизолирующие стёкла делают каждую поездку спокойной и приятной.",
      en: "Interior materials, seat design and acoustics meet the highest premium standards. Massage seats, ambient lighting, dual-zone climate control and noise-reducing glass make every journey calm and enjoyable, even on long distances.",
    },
  },
  {
    title: { uz: "Kuch va samaradorlik", ru: "Мощность и эффективность", en: "Power & Efficiency" },
    desc: {
      uz: "Benzin, dizel, gibrid va to‘liq elektr dvigatellar qatori har qanday ehtiyojni qondiradi. AMG modellari sport ishtiyoqini uyg‘otadi, EQ seriyasi esa nol emissiya bilan kelajakni ochadi. Har bir dvigatel yuqori quvvatni yoqilg‘i tejamkorligi bilan uyg‘unlashtiradi.",
      ru: "Линейка бензиновых, дизельных, гибридных и полностью электрических двигателей удовлетворяет любые потребности. Модели AMG пробуждают спортивный дух, серия EQ открывает будущее с нулевыми выбросами. Каждый двигатель сочетает высокую мощность с экономичностью.",
      en: "The range of petrol, diesel, hybrid and fully electric engines meets every need. AMG models awaken the sporting spirit, while the EQ series opens the future with zero emissions. Every engine combines high power with efficiency.",
    },
  },
];

const STATS = [
  { val: "95+", lbl: { uz: "Yillik tajriba", ru: "Лет опыта", en: "Years of experience" } },
  { val: "190", lbl: { uz: "Davlatlarda mavjud", ru: "Стран присутствия", en: "Countries" } },
  { val: "24/7", lbl: { uz: "Mijozlarga xizmat", ru: "Поддержка клиентов", en: "Customer support" } },
  { val: "100%", lbl: { uz: "Original ehtiyot qismlar", ru: "Оригинальные запчасти", en: "Genuine parts" } },
];

const TIMELINE = [
  {
    year: "1886",
    text: {
      uz: "Karl Benz dunyodagi birinchi benzinli avtomobilni — Patent-Motorwagenni yaratdi. Bu voqea avtomobilsozlik tarixining boshlanishi bo‘ldi.",
      ru: "Карл Бенц создал первый в мире бензиновый автомобиль — Patent-Motorwagen. Это событие стало началом истории автомобилестроения.",
      en: "Karl Benz created the world’s first petrol-powered car — the Patent-Motorwagen. This event marked the beginning of automotive history.",
    },
  },
  {
    year: "1926",
    text: {
      uz: "Karl Benz va Gottlieb Daimler kompaniyalari birlashib, Mercedes-Benz brendi rasman tug‘ildi. «Uch yulduz» belgisi ishonch, innovatsiya va sifat ramziga aylandi.",
      ru: "Компании Карла Бенца и Готлиба Даймлера объединились, официально родился бренд Mercedes-Benz. Знак «трёхлучевой звезды» стал символом надёжности, инноваций и качества.",
      en: "The companies of Karl Benz and Gottlieb Daimler merged, officially creating the Mercedes-Benz brand. The three-pointed star became a symbol of reliability, innovation and quality.",
    },
  },
  {
    year: "1954",
    text: {
      uz: "300 SL «Gullwing» — birinchi «qanotli eshikli» sport avtomobil taqdim etildi. Bu model dunyo bo‘ylab afsonaga aylandi va hozirgacha kollektorlar orasida eng qimmat avtomobillardan biri hisoblanadi.",
      ru: "Представлен 300 SL «Gullwing» — первый спортивный автомобиль с дверями «крылья чайки». Модель стала легендой и до сих пор считается одним из самых дорогих автомобилей среди коллекционеров.",
      en: "The 300 SL «Gullwing» — the first sports car with gullwing doors — was unveiled. It became a legend worldwide and remains one of the most valuable collector cars.",
    },
  },
  {
    year: "1970–1990",
    text: {
      uz: "ABS, airbag, ESP kabi xavfsizlik tizimlari birinchi marta Mercedes-Benz avtomobillarida joriy qilindi. Bu innovatsiyalar keyinchalik butun sanoat uchun standartga aylandi.",
      ru: "Системы безопасности ABS, подушки безопасности и ESP впервые появились на автомобилях Mercedes-Benz. Эти инновации впоследствии стали стандартом для всей отрасли.",
      en: "Safety systems such as ABS, airbags and ESP were first introduced on Mercedes-Benz cars. These innovations later became industry standards.",
    },
  },
  {
    year: "2000–2010",
    text: {
      uz: "S-Class va E-Class modellari hashamat va texnologiyani yangi darajaga ko‘tardi. Adaptive Cruise Control, Night View Assist va boshqa tizimlar haydashni yanada xavfsiz va qulay qildi.",
      ru: "Модели S-Class и E-Class подняли роскошь и технологии на новый уровень. Adaptive Cruise Control, Night View Assist и другие системы сделали вождение ещё безопаснее и комфортнее.",
      en: "The S-Class and E-Class models elevated luxury and technology to a new level. Adaptive Cruise Control, Night View Assist and other systems made driving even safer and more comfortable.",
    },
  },
  {
    year: "Bugun",
    text: {
      uz: "Mercedes-Benz O‘zbekistonda rasmiy dilerlik tarmog‘i orqali mijozlarga to‘liq xizmat ko‘rsatmoqda. Original ehtiyot qismlar, professional servis va keng model qatori — barchasi Toshkentda mavjud. Kelajak esa elektr va vodorod texnologiyalariga yo‘naltirilgan.",
      ru: "Mercedes-Benz через официальную дилерскую сеть в Узбекистане предоставляет клиентам полный спектр услуг. Оригинальные запчасти, профессиональный сервис и широкий модельный ряд — всё доступно в Ташкенте. Будущее направлено на электрические и водородные технологии.",
      en: "Mercedes-Benz serves customers in Uzbekistan through its official dealer network. Genuine parts, professional service and a wide model range are all available in Tashkent. The future is focused on electric and hydrogen technologies.",
    },
  },
];

const CONTACTS = [
  { label: { uz: "Manzil", ru: "Адрес", en: "Address" }, main: "Toshkent shahri", sub: "Yunusobod tumani, O‘zbekiston" },
  { label: { uz: "Telefon", ru: "Телефон", en: "Phone" }, main: "+998 71 200 00 00", sub: "Dushanba – Shanba" },
  { label: { uz: "Email", ru: "Email", en: "Email" }, main: "info@mercedes-uz.example", sub: "So‘rovlar uchun" },
  { label: { uz: "Ish vaqti", ru: "Часы работы", en: "Working hours" }, main: "09:00 – 19:00", sub: "Yakshanba — dam olish kuni" },
];

const COLORS = ["Qora", "Oq", "Kumush", "Qizil", "Ko‘k", "Yashil"];

/* Har bir rang uchun alohida Mercedes fotosi — rang tanlanganda rasm almashtiriladi */
const COLOR_CAR_IMAGES = {
  "Qora": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80",
  "Oq": "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=80",
  "Kumush": "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=600&q=80",
  "Qizil": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
  "Ko‘k": "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=600&q=80",
  "Yashil": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
};

const COLOR_HEX = {
  "Qora": "#1a1a1a",
  "Oq": "#f0f0f0",
  "Kumush": "#a8a8a8",
  "Qizil": "#c41e3a",
  "Ko‘k": "#1e4d8c",
  "Yashil": "#2d6a4f",
};

/* ───────────────── COMPONENT ───────────────── */
export default function MercedesUzbekistan() {
  const [page, setPage] = useState("home");
  const [navOpen, setNavOpen] = useState(false);
  const [openModel, setOpenModel] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [lang, setLang] = useState("uz");
  const [theme, setTheme] = useState("dark");
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [orderForm, setOrderForm] = useState({ address: "", phone: "" });
  const [orderSent, setOrderSent] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIdx((i) => (i + 1) % CAROUSEL.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const t = (obj) => (typeof obj === "object" ? obj[lang] || obj.uz : obj);

  const go = (id) => {
    setPage(id);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (car) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === car.id);
      if (exists) return prev;
      return [...prev, { ...car, color: COLORS[0], qty: 1 }];
    });
    setOpenModel(null);
    setCartOpen(true);
  };

  const updateColor = (id, color) => {
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, color } : c)));
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const submitOrder = (e) => {
    e.preventDefault();
    if (!orderForm.address.trim() || !orderForm.phone.trim()) return;
    setOrderSent(true);
    setTimeout(() => {
      setCart([]);
      setOrderForm({ address: "", phone: "" });
      setOrderSent(false);
      setCartOpen(false);
    }, 2500);
  };

  return (
    <div className="app" data-theme={theme}>
      <style>{css}</style>

      {/* HEADER */}
      <header className="header">
        <div className="logo" onClick={() => go("home")}>
          <svg viewBox="0 0 100 100" className="emblem">
            <circle cx="50" cy="50" r="46" fill="none" stroke="var(--gold)" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--muted)" strokeWidth="0.6" />
            <text x="50" y="62" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="42" fill="var(--text)" fontWeight="600">M</text>
          </svg>
          <div>
            <div className="brand">MERCEDES-BENZ</div>
            <div className="sub">O‘zbekiston</div>
          </div>
        </div>

        <div className="header-right">
          <div className="lang-switch">
            {["uz", "ru", "en"].map((l) => (
              <button key={l} className={lang === l ? "active" : ""} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="theme-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            🛒 <span>{cart.length}</span>
          </button>
          <div className="nav-toggle" onClick={() => setNavOpen(!navOpen)}>
            <span /><span /><span />
          </div>
        </div>

        <nav className={navOpen ? "main-nav open" : "main-nav"}>
          {NAV.map((n) => (
            <a key={n.id} className={page === n.id ? "active" : ""} onClick={() => go(n.id)}>
              {t(n.label)}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* ═══════════════ HOME ═══════════════ */}
        {page === "home" && (
          <section className="page-section">
            <div className="hero-row">
              <div className="hero">
                <span className="eyebrow">
                  {t({ uz: "Toshkent — O‘zbekiston", ru: "Ташкент — Узбекистан", en: "Tashkent — Uzbekistan" })}
                </span>
                <h1>
                  {lang === "uz" && (<>Har bir <em>safar</em><br />betakror bo‘lsin.</>)}
                  {lang === "ru" && (<>Пусть каждая <em>поездка</em><br />будет незабываемой.</>)}
                  {lang === "en" && (<>Let every <em>journey</em><br />be unforgettable.</>)}
                </h1>
                <p className="hero-p">
                  {t({
                    uz: "Mercedes-Benz — bu shunchaki avtomobil emas. Bu nemis muhandisligining asrlarcha to‘plangan tajribasi, hashamat, ishonchlilik va innovatsiyaning mukammal uyg‘unligidir. 1886-yildan buyon brend avtomobilsozlik sanoatida yangi standartlar o‘rnatib kelmoqda.",
                    ru: "Mercedes-Benz — это не просто автомобиль. Это многолетний опыт немецкой инженерии, безупречное сочетание роскоши, надёжности и инноваций. С 1886 года бренд устанавливает новые стандарты в автомобильной промышленности.",
                    en: "Mercedes-Benz is not just a car. It is decades of German engineering experience, a perfect blend of luxury, reliability and innovation. Since 1886, the brand has been setting new standards in the automotive industry.",
                  })}
                </p>
                <p className="hero-p" style={{ marginTop: 16 }}>
                  {t({
                    uz: "Endi bu noyob tajriba O‘zbekistonda ham mavjud. Rasmiy dilerlik tarmog‘i, original ehtiyot qismlar, professional servis va keng model qatori — barchasi Toshkentda sizni kutmoqda. Shahar ko‘chalaridan uzoq yo‘llargacha, oilaviy sayohatlardan sport haydovchiligigacha — har bir ehtiyoj uchun o‘z yechimimiz bor.",
                    ru: "Теперь этот уникальный опыт доступен и в Узбекистане. Официальная дилерская сеть, оригинальные запчасти, профессиональный сервис и широкий модельный ряд — всё это ждёт вас в Ташкенте. От городских улиц до дальних дорог, от семейных поездок до спортивного вождения — у нас есть решение для любой потребности.",
                    en: "Now this unique experience is available in Uzbekistan too. An official dealer network, genuine parts, professional service and a wide model range are all waiting for you in Tashkent. From city streets to long roads, from family trips to sport driving — we have a solution for every need.",
                  })}
                </p>
                <div className="hero-line" />
              </div>
              <div className="hero-logo" aria-hidden="true">
                <svg viewBox="0 0 200 200" className="hero-emblem">
                  <circle cx="100" cy="100" r="94" fill="none" stroke="var(--gold)" strokeWidth="3" />
                  <circle cx="100" cy="100" r="80" fill="none" stroke="var(--muted)" strokeWidth="1.2" opacity="0.5" />
                  {/* Classic three-pointed star — three rays */}
                  <g fill="var(--text)" stroke="var(--gold)" strokeWidth="1.2" strokeLinejoin="round">
                    <path d="M100 24 L110 100 L90 100 Z" />
                    <path d="M100 24 L110 100 L90 100 Z" transform="rotate(120 100 100)" />
                    <path d="M100 24 L110 100 L90 100 Z" transform="rotate(240 100 100)" />
                  </g>
                  <circle cx="100" cy="100" r="11" fill="var(--bg)" stroke="var(--gold)" strokeWidth="2" />
                  <circle cx="100" cy="100" r="4.5" fill="var(--gold)" />
                </svg>
                <div className="hero-logo-text">MERCEDES-BENZ</div>
              </div>
            </div>

            <span className="eyebrow">
              {t({ uz: "Nega aynan Mercedes-Benz?", ru: "Почему именно Mercedes-Benz?", en: "Why Mercedes-Benz?" })}
            </span>
            <h2 className="section-title" style={{ marginBottom: 18 }}>
              {t({
                uz: "Mukammallik har bir detalda",
                ru: "Совершенство в каждой детали",
                en: "Perfection in every detail",
              })}
            </h2>
            <p className="section-intro" style={{ marginBottom: 50 }}>
              {t({
                uz: "Biz faqat avtomobil sotmaymiz. Biz ishonch, qulaylik va haydash zavqini taqdim etamiz. Quyida brendimizni ajratib turuvchi asosiy tamoyillar bilan tanishing.",
                ru: "Мы не просто продаём автомобили. Мы предлагаем надёжность, комфорт и удовольствие от вождения. Ознакомьтесь с основными принципами, которые отличают наш бренд.",
                en: "We don’t just sell cars. We deliver trust, comfort and the joy of driving. Discover the core principles that set our brand apart.",
              })}
            </p>

            <div className="feature-row">
              {FEATURES.map((f) => (
                <div className="feature" key={f.title.uz}>
                  <h4>{t(f.title)}</h4>
                  <p>{t(f.desc)}</p>
                </div>
              ))}
            </div>

            {/* Qo‘shimcha blok */}
            <div className="home-extra" style={{ marginTop: 90 }}>
              <span className="eyebrow">
                {t({ uz: "O‘zbekistonda Mercedes-Benz", ru: "Mercedes-Benz в Узбекистане", en: "Mercedes-Benz in Uzbekistan" })}
              </span>
              <h2 className="section-title">
                {t({
                  uz: "Sizning ishonchli hamrohingiz",
                  ru: "Ваш надёжный партнёр",
                  en: "Your trusted partner",
                })}
              </h2>
              <div className="about-text-block">
                <p>
                  {t({
                    uz: "Toshkentda joylashgan rasmiy dilerlik markazimiz mijozlarga to‘liq spektrdagi xizmatlarni taqdim etadi: yangi avtomobillarni tanlash va sotib olish, test-drayv, moliyalashtirish imkoniyatlari, kafolatli va kafolatdan keyingi servis, original ehtiyot qismlar va aksessuarlar. Har bir mijoz bilan individual yondashuv asosida ishlaymiz.",
                    ru: "Наш официальный дилерский центр в Ташкенте предоставляет клиентам полный спектр услуг: выбор и покупка новых автомобилей, тест-драйв, возможности финансирования, гарантийный и послегарантийный сервис, оригинальные запчасти и аксессуары. Мы работаем с каждым клиентом индивидуально.",
                    en: "Our official dealership in Tashkent offers a full range of services: selecting and purchasing new cars, test drives, financing options, warranty and post-warranty service, genuine parts and accessories. We work with every customer on an individual basis.",
                  })}
                </p>
                <p>
                  {t({
                    uz: "Bizning maqsadimiz — nafaqat avtomobil topshirish, balki uzoq muddatli hamkorlik o‘rnatish. Har bir Mercedes-Benz egasi bizning oilamizning a’zosiga aylanadi. Shuning uchun 24/7 mijozlarga xizmat ko‘rsatish markazi, tezkor diagnostika va professional ustalardan iborat jamoa doimo tayyor.",
                    ru: "Наша цель — не просто передать автомобиль, а установить долгосрочное партнёрство. Каждый владелец Mercedes-Benz становится частью нашей семьи. Поэтому круглосуточный центр поддержки клиентов, быстрая диагностика и команда профессиональных мастеров всегда наготове.",
                    en: "Our goal is not just to hand over a car, but to build a long-term partnership. Every Mercedes-Benz owner becomes part of our family. That is why a 24/7 customer support centre, rapid diagnostics and a team of professional technicians are always ready.",
                  })}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════ ABOUT ═══════════════ */}
        {page === "about" && (
          <section className="page-section">
            <span className="eyebrow">
              {t({ uz: "Kompaniya haqida", ru: "О компании", en: "About the company" })}
            </span>
            <h2 className="section-title">
              {t({
                uz: "Mercedes-Benz — 140 yildan ortiq tarix",
                ru: "Mercedes-Benz — более 140 лет истории",
                en: "Mercedes-Benz — over 140 years of history",
              })}
            </h2>

            <div className="about-layout">
              <div className="about-text-block">
                <p>
                  <strong>Mercedes-Benz</strong>{" "}
                  {t({
                    uz: "— 1926-yilda Karl Benz va Gottlieb Daimler kompaniyalarining birlashishi natijasida tug‘ilgan nemis brendi. Ammo uning ildizlari 1886-yilga borib taqaladi: aynan shu yili Karl Benz dunyodagi birinchi benzinli avtomobilni yaratgan edi. Shu tariqa Mercedes-Benz avtomobilsozlik sanoatining asoschisi hisoblanadi.",
                    ru: "— немецкий бренд, родившийся в 1926 году в результате объединения компаний Карла Бенца и Готлиба Даймлера. Однако его корни уходят в 1886 год: именно тогда Карл Бенц создал первый в мире бензиновый автомобиль. Таким образом, Mercedes-Benz считается основателем автомобильной промышленности.",
                    en: "— a German brand born in 1926 from the merger of the companies of Karl Benz and Gottlieb Daimler. Its roots, however, go back to 1886, when Karl Benz created the world’s first petrol-powered car. Mercedes-Benz is therefore considered the founder of the automotive industry.",
                  })}
                </p>
                <p>
                  {t({
                    uz: "Bugungi kunda Mercedes-Benz dunyoning eng nufuzli premium avtomobil ishlab chiqaruvchilaridan biri hisoblanadi. Brend hashamat, xavfsizlik, innovatsiya va nafis dizayn tamoyillari asosida rivojlanmoqda. S-Class, E-Class, G-Class, Maybach va AMG qatorlari global miqyosda sifat va statusning ramzi sifatida tanilgan.",
                    ru: "Сегодня Mercedes-Benz является одним из самых авторитетных производителей премиальных автомобилей в мире. Бренд развивается на принципах роскоши, безопасности, инноваций и изысканного дизайна. Линейки S-Class, E-Class, G-Class, Maybach и AMG признаны символами качества и статуса в глобальном масштабе.",
                    en: "Today Mercedes-Benz is one of the world’s most prestigious premium car manufacturers. The brand develops on the principles of luxury, safety, innovation and refined design. The S-Class, E-Class, G-Class, Maybach and AMG ranges are recognised globally as symbols of quality and status.",
                  })}
                </p>
                <p>
                  {t({
                    uz: "O‘zbekistonda Mercedes-Benz mahsulotlari rasmiy dilerlik tarmog‘i orqali taqdim etiladi. Mijozlar zamonaviy servis markazlari, rasmiy kafolat xizmati, original ehtiyot qismlar va professional maslahat olish imkoniyatiga ega. Bizning asosiy maqsadimiz — har bir mijozga nafaqat avtomobil, balki ishonchli va uzoq muddatli hamroh taqdim etishdir.",
                    ru: "В Узбекистане продукция Mercedes-Benz представлена через официальную дилерскую сеть. Клиенты имеют доступ к современным сервисным центрам, официальной гарантии, оригинальным запчастям и профессиональной консультации. Наша главная цель — предоставить каждому клиенту не просто автомобиль, а надёжного и долгосрочного компаньона.",
                    en: "In Uzbekistan, Mercedes-Benz products are offered through the official dealer network. Customers have access to modern service centres, official warranty, genuine parts and professional advice. Our main goal is to provide every customer not just with a car, but with a reliable long-term companion.",
                  })}
                </p>
                <p>
                  {t({
                    uz: "Kelajakka nazar tashlar ekanmiz, brend elektr va vodorod texnologiyalariga katta e’tibor qaratmoqda. EQ seriyasi, Concept EQXX va boshqa loyihalar orqali Mercedes-Benz barqaror rivojlanish va nol emissiya yo‘lida yetakchilik qilmoqda. Shu bilan birga, klassik ichki yonuv dvigatelli modellarning sifati va ishonchliligi ham saqlanib qolmoqda.",
                    ru: "Глядя в будущее, бренд уделяет большое внимание электрическим и водородным технологиям. Через серию EQ, Concept EQXX и другие проекты Mercedes-Benz лидирует на пути устойчивого развития и нулевых выбросов. При этом качество и надёжность классических моделей с ДВС сохраняются.",
                    en: "Looking to the future, the brand places strong emphasis on electric and hydrogen technologies. Through the EQ range, Concept EQXX and other projects, Mercedes-Benz is leading the way towards sustainable development and zero emissions, while maintaining the quality and reliability of classic internal-combustion models.",
                  })}
                </p>
              </div>

              <div className="stat-panel">
                {STATS.map((s) => (
                  <div className="stat" key={s.val}>
                    <span className="val">{s.val}</span>
                    <span className="lbl">{t(s.lbl)}</span>
                  </div>
                ))}
              </div>
            </div>

            <span className="eyebrow" style={{ marginTop: 20 }}>
              {t({ uz: "Tarixiy yo‘l", ru: "Исторический путь", en: "Historical path" })}
            </span>
            <h2 className="section-title" style={{ marginBottom: 40 }}>
              {t({
                uz: "Asosiy rivojlanish bosqichlari",
                ru: "Ключевые этапы развития",
                en: "Key development stages",
              })}
            </h2>
            <div className="timeline">
              {TIMELINE.map((tItem) => (
                <div className="tl-item" key={tItem.year}>
                  <span className="year">{tItem.year}</span>
                  <p>{t(tItem.text)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ═══════════════ CARS ═══════════════ */}
        {page === "cars" && (
          <section className="page-section">
            <div className="carousel">
              <div className="carousel-slide">
                {CAROUSEL[carouselIdx].image ? (
                  <img src={CAROUSEL[carouselIdx].image} alt={CAROUSEL[carouselIdx].name} />
                ) : (
                  <div className="carousel-placeholder">
                    <span>{CAROUSEL[carouselIdx].name}</span>
                    <small>Rasm qo‘shing</small>
                  </div>
                )}
                <div className="carousel-info">
                  <h2>{CAROUSEL[carouselIdx].name}</h2>
                  <p>{t(CAROUSEL[carouselIdx].desc)}</p>
                </div>
              </div>
              <div className="carousel-dots">
                {CAROUSEL.map((_, i) => (
                  <button key={i} className={i === carouselIdx ? "active" : ""} onClick={() => setCarouselIdx(i)} />
                ))}
              </div>
              <button className="carousel-prev" onClick={() => setCarouselIdx((i) => (i - 1 + CAROUSEL.length) % CAROUSEL.length)}>‹</button>
              <button className="carousel-next" onClick={() => setCarouselIdx((i) => (i + 1) % CAROUSEL.length)}>›</button>
            </div>

            <span className="eyebrow" style={{ marginTop: 60 }}>
              {t({ uz: "Barcha modellar", ru: "Все модели", en: "All models" })}
            </span>
            <h2 className="section-title">
              {t({ uz: "Mercedes-Benz avtomobillari", ru: "Автомобили Mercedes-Benz", en: "Mercedes-Benz cars" })}
            </h2>
            <p className="section-intro">
              {t({
                uz: "30 dan ortiq model — har bir ehtiyoj uchun. Kartochkani bosing va batafsil ma’lumot oling.",
                ru: "Более 30 моделей — для любых потребностей. Нажмите на карточку, чтобы узнать подробности.",
                en: "Over 30 models — for every need. Click a card for full details.",
              })}
            </p>

            <div className="cars-grid">
              {CARS.map((car) => (
                <div className="car-card" key={car.id} onClick={() => setOpenModel(car)}>
                  <div className="car-img">
                    {car.image ? (
                      <img src={car.image} alt={car.name} />
                    ) : (
                      <div className="img-placeholder">{car.name}</div>
                    )}
                  </div>
                  <h3>{car.name}</h3>
                  <p className="price">{car.price}</p>
                  <span className="card-hint">Batafsil →</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ═══════════════ CONTACT ═══════════════ */}
        {page === "contact" && (
          <section className="page-section">
            <span className="eyebrow">
              {t({ uz: "Biz bilan bog‘laning", ru: "Свяжитесь с нами", en: "Contact us" })}
            </span>
            <h2 className="section-title">
              {t({ uz: "Aloqa", ru: "Контакты", en: "Contact" })}
            </h2>
            <div className="contact-grid">
              {CONTACTS.map((c) => (
                <div className="contact-card" key={c.label.uz}>
                  <span className="eyebrow">{t(c.label)}</span>
                  <p>
                    {c.main}
                    <span>{c.sub}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="map-wrap">
              <iframe title="map" src="https://www.google.com/maps?q=Tashkent,Uzbekistan&output=embed" loading="lazy" />
            </div>
          </section>
        )}
      </main>

      {/* CAR DETAIL MODAL */}
      {openModel && (
        <div className="modal-overlay" onClick={() => setOpenModel(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpenModel(null)}>✕</button>
            <div className="modal-art">
              {openModel.image ? (
                <img src={openModel.image} alt={openModel.name} className="modal-photo" />
              ) : (
                <div className="modal-placeholder">{openModel.name}</div>
              )}
            </div>
            <div className="modal-body">
              <span className="eyebrow">Model</span>
              <h3 className="modal-name">{openModel.name}</h3>
              <p className="modal-price">{openModel.price}</p>
              <div className="modal-specs">
                <span className="eyebrow" style={{ marginBottom: 10 }}>
                  {t({ uz: "Xarakteristikalar", ru: "Характеристики", en: "Specifications" })}
                </span>
                <ul>
                  {openModel.specs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <button className="buy-btn" onClick={() => addToCart(openModel)}>
                {t({ uz: "Sotib olish", ru: "Купить", en: "Buy" })}
              </button>
              <p className="modal-note">
                * {t({
                  uz: "Narx va xarakteristikalar taxminiy — aniq ma’lumot uchun rasmiy dilerga murojaat qiling.",
                  ru: "Цены и характеристики ориентировочные — точные данные уточняйте у официального дилера.",
                  en: "Prices and specs are approximate — contact an official dealer for exact information.",
                })}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CART MODAL */}
      {cartOpen && (
        <div className="modal-overlay" onClick={() => setCartOpen(false)}>
          <div className="modal-card cart-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setCartOpen(false)}>✕</button>
            <div className="modal-body" style={{ paddingTop: 40 }}>
              <h3 className="modal-name">
                {t({ uz: "Savat", ru: "Корзина", en: "Cart" })} ({cart.length})
              </h3>

              {cart.length === 0 ? (
                <p className="modal-desc">{t({ uz: "Savat bo‘sh", ru: "Корзина пуста", en: "Cart is empty" })}</p>
              ) : orderSent ? (
                <p className="order-success">
                  {t({
                    uz: "Buyurtma qabul qilindi! Tez orada siz bilan bog‘lanamiz.",
                    ru: "Заказ принят! Мы свяжемся с вами в ближайшее время.",
                    en: "Order received! We will contact you soon.",
                  })}
                </p>
              ) : (
                <>
                  {cart.map((item) => {
                    const carImg = COLOR_CAR_IMAGES[item.color] || item.image;
                    return (
                      <div className="cart-item" key={item.id}>
                        <div
                          className="cart-item-img"
                          style={{ borderColor: COLOR_HEX[item.color] || "var(--border)" }}
                        >
                          <img
                            key={item.color}
                            src={carImg}
                            alt={`${item.name} — ${item.color}`}
                            className="cart-car-photo"
                          />
                          <span
                            className="cart-color-badge"
                            style={{
                              background: COLOR_HEX[item.color] || "#888",
                              color: item.color === "Oq" || item.color === "Kumush" ? "#111" : "#fff",
                            }}
                          >
                            {item.color}
                          </span>
                        </div>
                        <div className="cart-item-info">
                          <strong>{item.name}</strong>
                          <p>{item.price}</p>
                          <div className="color-swatches">
                            {COLORS.map((c) => (
                              <button
                                key={c}
                                type="button"
                                className={`color-swatch${item.color === c ? " active" : ""}`}
                                style={{ background: COLOR_HEX[c] }}
                                title={c}
                                onClick={() => updateColor(item.id, c)}
                              />
                            ))}
                          </div>
                        </div>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                      </div>
                    );
                  })}

                  <form className="order-form" onSubmit={submitOrder}>
                    <label>
                      {t({ uz: "Manzil", ru: "Адрес", en: "Address" })}
                      <input
                        required
                        value={orderForm.address}
                        onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                        placeholder="Toshkent, Yunusobod..."
                      />
                    </label>
                    <label>
                      {t({ uz: "Telefon", ru: "Телефон", en: "Phone" })}
                      <input
                        required
                        type="tel"
                        value={orderForm.phone}
                        onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                        placeholder="+998 XX XXX XX XX"
                      />
                    </label>
                    <button type="submit" className="buy-btn">
                      {t({ uz: "Buyurtma berish", ru: "Оформить заказ", en: "Place order" })}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="fbrand">MERCEDES-BENZ · O‘ZBEKISTON</div>
            <p className="footer-tagline">
              {t({
                uz: "Nemis muhandisligi. O‘zbekiston ishonchi.",
                ru: "Немецкая инженерия. Узбекское доверие.",
                en: "German engineering. Uzbekistan trust.",
              })}
            </p>
          </div>
          <div className="footer-nav-col">
            <span className="footer-col-title">
              {t({ uz: "Sahifalar", ru: "Страницы", en: "Pages" })}
            </span>
            <div className="flinks">
              {NAV.map((n) => (
                <a key={n.id} onClick={() => go(n.id)}>{t(n.label)}</a>
              ))}
            </div>
          </div>
          <div className="footer-social-col">
            <span className="footer-col-title">
              {t({ uz: "Ijtimoiy tarmoqlar", ru: "Соцсети", en: "Social" })}
            </span>
            <div className="social-links">
              <a href="https://www.instagram.com/mercedesbenz/" target="_blank" rel="noopener noreferrer" className="social-btn" title="Instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                <span>Instagram</span>
              </a>
              <a href="https://t.me/mercedesbenz" target="_blank" rel="noopener noreferrer" className="social-btn" title="Telegram" aria-label="Telegram">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                <span>Telegram</span>
              </a>
              <a href="https://www.facebook.com/MercedesBenz" target="_blank" rel="noopener noreferrer" className="social-btn" title="Facebook" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                <span>Facebook</span>
              </a>
              <a href="https://www.youtube.com/c/MercedesBenz" target="_blank" rel="noopener noreferrer" className="social-btn" title="YouTube" aria-label="YouTube">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                <span>YouTube</span>
              </a>
              <a href="https://x.com/MercedesBenz" target="_blank" rel="noopener noreferrer" className="social-btn" title="X" aria-label="X">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                <span>X</span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="fcopy">© 2026 Mercedes-Benz O‘zbekiston. {t({ uz: "Barcha huquqlar himoyalangan.", ru: "Все права защищены.", en: "All rights reserved." })}</div>
          <div className="footer-legal">{t({ uz: "Faqat ma’lumot uchun", ru: "Только для информации", en: "For informational purposes only" })}</div>
        </div>
      </footer>
    </div>
  );
}

/* ───────────────── CSS ───────────────── */
const css = `
  :root, [data-theme="dark"] {
    --bg: #0a0a0b;
    --bg2: #151517;
    --bg3: #1c1c1f;
    --text: #eeeceb;
    --muted: #9a9a9e;
    --gold: #c6a15b;
    --gold-light: #e8d4a3;
    --border: rgba(198,161,91,0.22);
  }
  [data-theme="light"] {
    --bg: #f5f4f2;
    --bg2: #ffffff;
    --bg3: #f0efeC;
    --text: #1a1a1c;
    --muted: #5a5a5e;
    --gold: #9a7b3c;
    --gold-light: #7a5f2a;
    --border: rgba(154,123,60,0.25);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: 'Manrope', system-ui, sans-serif; }
  a { color: inherit; text-decoration: none; cursor: pointer; }

  .app { min-height: 100vh; background: var(--bg); color: var(--text); transition: background .3s, color .3s; }

  .header {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 5%;
    background: linear-gradient(180deg, rgba(10,10,11,0.92), rgba(10,10,11,0.7));
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  [data-theme="light"] .header { background: linear-gradient(180deg, rgba(245,244,242,0.95), rgba(245,244,242,0.8)); }

  .logo { display: flex; align-items: center; gap: 12px; cursor: pointer; }
  .emblem { width: 40px; height: 40px; flex-shrink: 0; }
  .brand { font-family: 'Cormorant Garamond', serif; font-size: 20px; letter-spacing: 0.16em; font-weight: 600; }
  .sub { font-size: 10px; letter-spacing: 0.3em; color: var(--gold); text-transform: uppercase; margin-top: 2px; }

  .header-right { display: flex; align-items: center; gap: 14px; }
  .lang-switch { display: flex; gap: 4px; }
  .lang-switch button {
    background: none; border: 1px solid var(--border); color: var(--muted);
    font-size: 11px; padding: 4px 8px; cursor: pointer; border-radius: 4px;
  }
  .lang-switch button.active { color: var(--gold-light); border-color: var(--gold); }
  .theme-btn, .cart-btn {
    background: none; border: 1px solid var(--border); color: var(--text);
    width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 16px;
    display: flex; align-items: center; justify-content: center; position: relative;
  }
  .cart-btn span {
    position: absolute; top: -4px; right: -4px; background: var(--gold); color: #0a0a0b;
    font-size: 10px; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  }

  .main-nav { display: flex; gap: 36px; }
  .main-nav a {
    position: relative; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--muted); padding-bottom: 5px; transition: color .3s;
  }
  .main-nav a::after { content: ''; position: absolute; left: 0; bottom: 0; height: 1px; width: 0; background: var(--gold); transition: width .3s; }
  .main-nav a:hover, .main-nav a.active { color: var(--gold-light); }
  .main-nav a.active::after { width: 100%; }

  .nav-toggle { display: none; flex-direction: column; gap: 5px; cursor: pointer; }
  .nav-toggle span { width: 22px; height: 1.5px; background: var(--text); display: block; }

  .page-section { padding: 130px 5% 80px; animation: fadeIn .5s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

  .eyebrow { font-size: 11px; letter-spacing: 0.35em; text-transform: uppercase; color: var(--gold); margin-bottom: 18px; display: inline-block; }
  .section-title { font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: clamp(28px, 4vw, 42px); margin-bottom: 12px; }
  .section-intro { color: var(--muted); max-width: 560px; font-size: 15px; line-height: 1.7; margin-bottom: 50px; }

  .hero-row {
    display: flex; align-items: center; justify-content: space-between; gap: 48px;
    margin-bottom: 80px; flex-wrap: wrap;
  }
  .hero { max-width: 620px; flex: 1 1 320px; margin-bottom: 0; }
  .hero h1 { font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: clamp(42px, 6.5vw, 88px); line-height: 1.05; }
  .hero h1 em { font-style: italic; color: var(--gold-light); }
  .hero-p { margin-top: 20px; max-width: 620px; color: var(--muted); font-size: 15.5px; line-height: 1.8; }
  .hero-line { margin-top: 36px; width: 100px; height: 1px; background: linear-gradient(90deg, var(--gold), transparent); }

  .hero-logo {
    flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; gap: 16px;
    padding: 24px;
  }
  .hero-emblem {
    width: min(220px, 42vw); height: min(220px, 42vw);
    filter: drop-shadow(0 0 24px rgba(198,161,91,0.25));
    animation: logoPulse 4s ease-in-out infinite;
  }
  @keyframes logoPulse {
    0%, 100% { filter: drop-shadow(0 0 18px rgba(198,161,91,0.2)); transform: scale(1); }
    50% { filter: drop-shadow(0 0 32px rgba(198,161,91,0.4)); transform: scale(1.03); }
  }
  .hero-logo-text {
    font-family: 'Cormorant Garamond', serif; font-size: 14px; letter-spacing: 0.28em;
    color: var(--gold); text-transform: uppercase;
  }

  .about-text-block p {
    color: var(--muted); font-size: 15.5px; line-height: 1.9; margin-bottom: 18px;
  }
  .about-text-block p strong { color: var(--text); font-weight: 500; }

  /* CAROUSEL */
  .carousel { position: relative; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; margin-bottom: 20px; }
  .carousel-slide { height: 380px; position: relative; background: var(--bg2); }
  .carousel-slide img { width: 100%; height: 100%; object-fit: cover; }
  .carousel-placeholder {
    width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: linear-gradient(135deg, var(--bg2), var(--bg3)); color: var(--muted);
  }
  .carousel-placeholder span { font-family: 'Cormorant Garamond', serif; font-size: 28px; color: var(--text); }
  .carousel-placeholder small { margin-top: 8px; font-size: 13px; }
  .carousel-info {
    position: absolute; bottom: 0; left: 0; right: 0; padding: 28px 32px;
    background: linear-gradient(transparent, rgba(0,0,0,0.75)); color: #fff;
  }
  .carousel-info h2 { font-family: 'Cormorant Garamond', serif; font-size: 28px; margin-bottom: 6px; }
  .carousel-info p { font-size: 14px; opacity: 0.9; max-width: 500px; }
  .carousel-dots { position: absolute; bottom: 16px; right: 24px; display: flex; gap: 8px; }
  .carousel-dots button { width: 8px; height: 8px; border-radius: 50%; border: none; background: rgba(255,255,255,0.4); cursor: pointer; }
  .carousel-dots button.active { background: var(--gold); }
  .carousel-prev, .carousel-next {
    position: absolute; top: 50%; transform: translateY(-50%);
    background: rgba(0,0,0,0.4); border: none; color: #fff; font-size: 28px;
    width: 44px; height: 44px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;
  }
  .carousel-prev { left: 16px; }
  .carousel-next { right: 16px; }

  /* CARS GRID */
  .cars-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
  .car-card {
    background: var(--bg2); border: 1px solid var(--border); border-radius: 8px;
    padding: 16px; cursor: pointer; transition: transform .25s, background .25s;
  }
  .car-card:hover { transform: translateY(-4px); background: var(--bg3); }
  .car-img { height: 140px; margin-bottom: 14px; border-radius: 6px; overflow: hidden; background: var(--bg3); }
  .car-img img { width: 100%; height: 100%; object-fit: cover; }
  .img-placeholder {
    width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
    color: var(--muted); font-size: 14px; text-align: center; padding: 10px;
  }
  .car-card h3 { font-family: 'Cormorant Garamond', serif; font-size: 22px; margin-bottom: 4px; }
  .car-card .price { color: var(--gold); font-size: 13px; margin-bottom: 10px; }
  .card-hint { font-size: 12px; color: var(--gold); letter-spacing: 0.08em; text-transform: uppercase; }

  .feature-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 40px; }
  .feature { border-top: 1px solid var(--border); padding-top: 22px; }
  .feature h4 { font-family: 'Cormorant Garamond', serif; font-size: 20px; color: var(--gold-light); margin-bottom: 12px; }
  .feature p { color: var(--muted); font-size: 14.5px; line-height: 1.75; }

  .about-layout { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 60px; margin-bottom: 70px; }
  .stat-panel { background: var(--bg2); border: 1px solid var(--border); padding: 36px 30px; }
  .stat { display: flex; justify-content: space-between; align-items: baseline; padding: 18px 0; border-bottom: 1px solid var(--border); }
  .stat:last-child { border-bottom: none; }
  .stat .val { font-family: 'Cormorant Garamond', serif; font-size: 34px; color: var(--gold-light); }
  .stat .lbl { font-size: 11px; letter-spacing: 0.08em; color: var(--muted); text-transform: uppercase; text-align: right; }

  .timeline { border-top: 1px solid var(--border); }
  .tl-item { display: grid; grid-template-columns: 110px 1fr; gap: 24px; padding: 24px 0; border-bottom: 1px solid var(--border); }
  .tl-item .year { font-family: 'Cormorant Garamond', serif; color: var(--gold); font-size: 20px; }
  .tl-item p { color: var(--muted); font-size: 14.5px; line-height: 1.7; }

  .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1px; background: var(--border); margin-bottom: 50px; }
  .contact-card { background: var(--bg2); padding: 30px 26px; }
  .contact-card p { font-size: 15px; line-height: 1.7; }
  .contact-card span { display: block; color: var(--muted); font-size: 13px; margin-top: 5px; }
  .map-wrap { border: 1px solid var(--border); height: 380px; overflow: hidden; }
  .map-wrap iframe { width: 100%; height: 100%; border: 0; filter: grayscale(0.3) contrast(1.05); }

  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.75); backdrop-filter: blur(6px);
    z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  .modal-card {
    background: var(--bg2); border: 1px solid var(--border); max-width: 680px; width: 100%;
    max-height: 90vh; overflow-y: auto; position: relative; display: grid; grid-template-columns: 1fr;
  }
  .modal-close {
    position: absolute; top: 14px; right: 16px; background: none; border: none;
    color: var(--muted); font-size: 18px; cursor: pointer; z-index: 2;
  }
  .modal-art { background: var(--bg3); min-height: 180px; display: flex; align-items: center; justify-content: center; }
  .modal-photo { width: 100%; height: 100%; min-height: 180px; object-fit: cover; }
  .modal-placeholder { color: var(--muted); font-size: 18px; }
  .modal-body { padding: 28px 32px 36px; }
  .modal-name { font-family: 'Cormorant Garamond', serif; font-size: 32px; margin: 4px 0 6px; }
  .modal-price { color: var(--gold-light); font-size: 17px; margin-bottom: 16px; }
  .modal-specs ul { list-style: none; border-top: 1px solid var(--border); }
  .modal-specs li { padding: 11px 0; border-bottom: 1px solid var(--border); font-size: 14px; color: var(--muted); }
  .modal-note { margin-top: 18px; color: var(--muted); font-size: 12px; font-style: italic; }

  .buy-btn {
    margin-top: 22px; width: 100%; padding: 14px; background: var(--gold); color: #0a0a0b;
    border: none; font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; font-weight: 600; transition: opacity .2s;
  }
  .buy-btn:hover { opacity: 0.9; }

  .cart-modal { max-width: 480px; }
  .cart-item {
    display: flex; align-items: center; gap: 14px; padding: 14px 0;
    border-bottom: 1px solid var(--border);
  }
  .cart-item-img {
    width: 110px; height: 82px; flex-shrink: 0; border-radius: 8px; overflow: hidden;
    background: var(--bg3); border: 3px solid var(--border); position: relative;
    transition: border-color 0.3s ease;
  }
  .cart-car-photo {
    width: 100%; height: 100%; object-fit: cover; display: block;
    transition: opacity 0.25s ease;
  }
  .cart-color-badge {
    position: absolute; bottom: 0; left: 0; right: 0; padding: 3px 4px;
    font-size: 9px; font-weight: 700; text-align: center; letter-spacing: 0.04em;
    text-shadow: 0 1px 2px rgba(0,0,0,0.5); text-transform: uppercase; z-index: 2;
  }
  .cart-img-placeholder {
    width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
    font-size: 10px; color: var(--muted); text-align: center; padding: 4px;
  }
  .cart-item-info { flex: 1; min-width: 0; }
  .cart-item-info strong { display: block; font-size: 15px; }
  .cart-item-info p { font-size: 13px; color: var(--gold); margin: 2px 0 8px; }
  .color-swatches { display: flex; gap: 6px; flex-wrap: wrap; }
  .color-swatch {
    width: 22px; height: 22px; border-radius: 50%; border: 2px solid transparent;
    cursor: pointer; padding: 0; transition: transform 0.15s, border-color 0.15s;
    box-shadow: 0 0 0 1px rgba(0,0,0,0.25);
  }
  .color-swatch:hover { transform: scale(1.15); }
  .color-swatch.active { border-color: var(--gold); transform: scale(1.2); box-shadow: 0 0 0 2px var(--gold); }
  .remove-btn { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 16px; flex-shrink: 0; }

  .order-form { margin-top: 24px; display: flex; flex-direction: column; gap: 14px; }
  .order-form label { font-size: 13px; color: var(--muted); display: flex; flex-direction: column; gap: 6px; }
  .order-form input {
    padding: 12px 14px; background: var(--bg3); border: 1px solid var(--border);
    color: var(--text); border-radius: 4px; font-size: 14px;
  }
  .order-success { color: var(--gold-light); font-size: 16px; text-align: center; padding: 30px 0; }

  .site-footer {
    border-top: 1px solid var(--border);
    padding: 48px 5% 28px;
    background: var(--bg2);
  }
  .footer-top {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1.3fr;
    gap: 40px;
    margin-bottom: 36px;
    align-items: start;
  }
  .fbrand {
    font-family: 'Cormorant Garamond', serif;
    letter-spacing: 0.14em;
    font-size: 16px;
    margin-bottom: 10px;
  }
  .footer-tagline {
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.55;
    max-width: 260px;
  }
  .footer-col-title {
    display: block;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 16px;
  }
  .flinks {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .flinks a {
    font-size: 13px;
    letter-spacing: 0.04em;
    color: var(--muted);
    transition: color 0.25s;
  }
  .flinks a:hover { color: var(--gold-light); }

  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .social-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 14px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--bg3);
    color: var(--muted);
    font-size: 12px;
    letter-spacing: 0.04em;
    transition: color 0.25s, border-color 0.25s, background 0.25s, transform 0.2s;
  }
  .social-btn:hover {
    color: var(--gold-light);
    border-color: var(--gold);
    background: rgba(198, 161, 91, 0.08);
    transform: translateY(-2px);
  }
  .social-btn svg { flex-shrink: 0; opacity: 0.9; }

  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    padding-top: 22px;
    border-top: 1px solid var(--border);
  }
  .fcopy { color: var(--muted); font-size: 12px; }
  .footer-legal { color: var(--muted); font-size: 11.5px; opacity: 0.85; }

  @media (min-width: 640px) {
    .modal-card:not(.cart-modal) { grid-template-columns: 240px 1fr; }
  }
  @media (max-width: 820px) {
    .header { padding: 14px 4%; }
    .main-nav {
      position: fixed; top: 64px; left: 0; right: 0; flex-direction: column;
      background: var(--bg); border-bottom: 1px solid var(--border);
      padding: 20px 6%; gap: 16px; transform: translateY(-150%); transition: transform .35s;
      z-index: 99;
    }
    .main-nav.open { transform: translateY(0); }
    .nav-toggle { display: flex; }
    .about-layout { grid-template-columns: 1fr; gap: 30px; }
    .carousel-slide { height: 260px; }
    .tl-item { grid-template-columns: 80px 1fr; gap: 16px; }
    .page-section { padding: 100px 4% 60px; }
    .hero-row { gap: 28px; margin-bottom: 50px; }
    .hero h1 { font-size: clamp(32px, 9vw, 52px); }
    .hero-emblem { width: min(160px, 36vw); height: min(160px, 36vw); }
    .section-title { font-size: clamp(24px, 6vw, 34px); }
    .feature-row { gap: 28px; }
    .cars-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 14px; }
    .car-img { height: 110px; }
    .car-card h3 { font-size: 18px; }
    .stat-panel { padding: 24px 20px; }
    .stat .val { font-size: 28px; }
    .contact-grid { grid-template-columns: 1fr 1fr; }
    .map-wrap { height: 260px; }
    .site-footer { padding: 36px 4% 24px; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 28px 24px; }
    .footer-brand-col { grid-column: 1 / -1; }
    .footer-tagline { max-width: 100%; }
    .flinks { flex-direction: row; flex-wrap: wrap; gap: 12px 18px; }
    .footer-bottom { flex-direction: column; text-align: center; gap: 8px; }
  }
  @media (max-width: 480px) {
    .header { padding: 12px 3.5%; }
    .logo .brand { font-size: 15px; letter-spacing: 0.1em; }
    .logo .sub { font-size: 9px; }
    .emblem { width: 32px; height: 32px; }
    .header-right { gap: 8px; }
    .lang-switch button { padding: 3px 6px; font-size: 10px; }
    .theme-btn, .cart-btn { width: 32px; height: 32px; font-size: 14px; }
    .page-section { padding: 90px 4% 50px; }
    .hero-row { flex-direction: column-reverse; align-items: flex-start; gap: 24px; margin-bottom: 40px; }
    .hero { margin-bottom: 0; }
    .hero h1 { font-size: clamp(28px, 10vw, 40px); line-height: 1.1; }
    .hero-p { font-size: 14px; line-height: 1.7; }
    .hero-logo { padding: 0; align-self: center; }
    .hero-emblem { width: 120px; height: 120px; }
    .hero-logo-text { font-size: 12px; }
    .eyebrow { font-size: 10px; letter-spacing: 0.25em; margin-bottom: 12px; }
    .section-title { font-size: clamp(22px, 7vw, 28px); }
    .section-intro { font-size: 14px; margin-bottom: 30px; }
    .feature-row { grid-template-columns: 1fr; gap: 24px; }
    .feature h4 { font-size: 18px; }
    .feature p { font-size: 13.5px; }
    .carousel-slide { height: 220px; }
    .carousel-info { padding: 18px 16px; }
    .carousel-info h2 { font-size: 20px; }
    .carousel-info p { font-size: 12.5px; }
    .carousel-prev, .carousel-next { width: 36px; height: 36px; font-size: 22px; }
    .carousel-prev { left: 8px; }
    .carousel-next { right: 8px; }
    .cars-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
    .car-card { padding: 10px; }
    .car-img { height: 90px; margin-bottom: 10px; }
    .car-card h3 { font-size: 15px; }
    .car-card .price { font-size: 11px; }
    .card-hint { font-size: 10px; }
    .about-text-block p { font-size: 14px; line-height: 1.75; }
    .stat .val { font-size: 24px; }
    .stat .lbl { font-size: 10px; }
    .tl-item { grid-template-columns: 1fr; gap: 6px; padding: 18px 0; }
    .tl-item .year { font-size: 18px; }
    .tl-item p { font-size: 13.5px; }
    .contact-grid { grid-template-columns: 1fr; }
    .contact-card { padding: 22px 18px; }
    .map-wrap { height: 220px; }
    .modal-overlay { padding: 12px; align-items: flex-end; }
    .modal-card { max-height: 92vh; border-radius: 12px 12px 0 0; }
    .modal-body { padding: 20px 18px 28px; }
    .modal-name { font-size: 24px; }
    .modal-price { font-size: 15px; }
    .modal-art, .modal-photo { min-height: 140px; }
    .cart-item { flex-wrap: wrap; gap: 10px; }
    .cart-item-img { width: 90px; height: 68px; }
    .color-swatch { width: 20px; height: 20px; }
    .order-form input { padding: 11px 12px; font-size: 16px; }
    .buy-btn { padding: 13px; font-size: 13px; }
    .fbrand { font-size: 14px; }
    .fcopy { font-size: 11px; }
    .footer-top { grid-template-columns: 1fr; gap: 24px; }
    .footer-brand-col { grid-column: auto; }
    .social-btn span { display: none; }
    .social-btn { width: 40px; height: 40px; justify-content: center; border-radius: 50%; padding: 0; }
  }
`;