import { useState } from "react";

const NAV = [
  { id: "home", label: "Bosh sahifa" },
  { id: "about", label: "Biz haqimizda" },
  { id: "contact", label: "Aloqa" },
];

const MODELS = [
  {
    num: "01",
    name: "S-Class",
    desc: "Flagman sedan. Yuqori darajadagi qulaylik, sokinlik va texnologiyalar bir joyda.",
    price: "780 000 000 so'mdan",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmmRdnLAiyJrHnFMaRWuyI6pHn8O_64s6KtByZB0pyWA&s", 
    specs: [
      "Dvigatel: 3.0L Turbo I6 + Mild-Hybrid",
      "Quvvat: 367 o.k.",
      "0-100 km/s: 5.1 soniya",
      "Uzatmalar qutisi: 9G-TRONIC avtomat",
      "Salon: 5 o'rindiq, premium charm",
    ],
    shape: "sedanLong",
  },
  {
    num: "02",
    name: "E-Class",
    desc: "Biznes va oilaviy hayot uchun mukammal muvozanat — nafis dizayn, ishonchli quvvat.",
    price: "540 000 000 so'mdan",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST9CO7YM6lGXluKOhzxzsvuCjtbFjvRRcObF2dS_L5Lw&s=10", 
    specs: [
      "Dvigatel: 2.0L Turbo I4",
      "Quvvat: 258 o.k.",
      "0-100 km/s: 6.4 soniya",
      "Uzatmalar qutisi: 9G-TRONIC avtomat",
      "Salon: 5 o'rindiq, MBUX tizimi",
    ],
    shape: "sedan",
  },
  {
    num: "03",
    name: "GLE",
    desc: "Har qanday yo'lga tayyor SUV — kenglik, kuch va zamonaviy xavfsizlik tizimlari.",
    price: "690 000 000 so'mdan",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6l9hvdm24UTHJtpYLlYRf6M6D1YjLv5NtbdkSBm6Ctw&s=10",
    specs: [
      "Dvigatel: 3.0L Turbo I6",
      "Quvvat: 375 o.k.",
      "0-100 km/s: 6.0 soniya",
      "Haydov: 4MATIC to'liq privod",
      "Salon: 5–7 o'rindiq",
    ],
    shape: "suv",
  },
  {
    num: "04",
    name: "AMG Line",
    desc: "Sport ruhi va hashamat uyg'unligi — haydash zavqini his qilish uchun yaratilgan.",
    price: "1 250 000 000 so'mdan",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCUifyjuAgMmE88nMmgUso9yoJNHseSPLEt-piLVleZQ&s=10", 
    specs: [
      "Dvigatel: 4.0L Bi-Turbo V8",
      "Quvvat: 630 o.k.",
      "0-100 km/s: 3.4 soniya",
      "Uzatmalar qutisi: AMG SPEEDSHIFT",
      "Salon: 4 o'rindiq, sport rejimi",
    ],
    shape: "coupe",
  },
];

/* Narxlar va xarakteristikalar taxminiy va namunaviy — aniq narx uchun rasmiy dilerga murojaat qiling. */
/* Rasm qo'shish uchun: yuqoridagi har bir modelning "image" maydoniga rasm manzilini (masalan
   "https://.../surat.jpg" yoki "/mnt/user-data/uploads/surat.jpg") yozing. Bo'sh qoldirilsa,
   avtomatik ravishda original chizma-illyustratsiya ko'rsatiladi. */

const FEATURES = [
  { title: "Innovatsiya", desc: "Zamonaviy yordamchi tizimlar va raqamli boshqaruv paneli har bir safarni oson qiladi." },
  { title: "Xavfsizlik", desc: "Ko'p bosqichli himoya tizimlari yo'lovchilar xavfsizligini birinchi o'ringa qo'yadi." },
  { title: "Qulaylik", desc: "Premium materiallar va ergonomik dizayn har bir kilometrni yoqimli qiladi." },
  { title: "Kuch", desc: "Turli dvigatel variantlari — samaradorlik va quvvatning mutanosib jamlanmasi." },
];

const STATS = [
  { val: "95+", lbl: "Yillik tajriba" },
  { val: "190", lbl: "Davlatlarda mavjud" },
  { val: "24/7", lbl: "Mijozlarga xizmat" },
  { val: "100%", lbl: "Original ehtiyot qismlar" },
];

const TIMELINE = [
  { year: "1926", text: "Karl Benz va Gottlieb Daimler kompaniyalari birlashib, Mercedes-Benz brendi tug'ildi." },
  { year: "1954", text: "300 SL — birinchi \"qanotli eshikli\" sport avtomobil dunyoga taqdim etildi." },
  { year: "2000", text: "Xavfsizlik texnologiyalari sohasida yangi standartlar joriy qilindi." },
  { year: "Bugun", text: "Mercedes-Benz mahsulotlari O'zbekiston mijozlariga taqdim etilmoqda." },
];

const CONTACTS = [
  { label: "Manzil", main: "Toshkent shahri", sub: "Yunusobod tumani, O'zbekiston" },
  { label: "Telefon", main: "+998 71 200 00 00", sub: "Dushanba – Shanba" },
  { label: "Email", main: "info@mercedes-uz.example", sub: "So'rovlar uchun" },
  { label: "Ish vaqti", main: "09:00 – 19:00", sub: "Yakshanba — dam olish kuni" },
];

function CarArt({ shape }) {
  // Simple original line-art silhouettes (not photographs / not brand logos)
  const common = { viewBox: "0 0 300 120", className: "car-art" };
  if (shape === "sedanLong") {
    return (
      <svg {...common}>
        <path d="M14 90 Q14 71 40 67 L60 60 L82 39 Q102 26 132 25 L198 25 Q224 26 240 40 L262 60 L272 63 Q290 67 290 90 L290 96 Q290 100 285 100 L12 100 Q8 100 8 96 Z" />
        <path d="M92 39 Q108 29 132 28 L198 28 Q218 29 231 41 L227 54 L96 54 Z" className="car-glass" />
        <line x1="163" y1="28" x2="163" y2="54" className="car-accent" />
        <path d="M8 88 L40 84" className="car-accent" />
        <path d="M290 88 L258 84" className="car-accent" />
        <rect x="18" y="72" width="16" height="7" rx="2" className="car-light" />
        <rect x="266" y="72" width="16" height="7" rx="2" className="car-light" />
        <path d="M40 67 Q60 63 80 63" className="car-accent" />
        <circle cx="68" cy="99" r="16" className="car-wheel" />
        <circle cx="68" cy="99" r="6" className="car-rim" />
        <circle cx="234" cy="99" r="16" className="car-wheel" />
        <circle cx="234" cy="99" r="6" className="car-rim" />
        <line x1="14" y1="72" x2="290" y2="72" className="car-accent" />
      </svg>
    );
  }
  if (shape === "sedan") {
    return (
      <svg {...common}>
        <path d="M22 88 Q22 69 46 65 L64 58 L84 41 Q102 30 126 29 L182 29 Q204 30 218 43 L238 58 L252 62 Q270 66 270 88 L270 94 Q270 98 265 98 L20 98 Q16 98 16 94 Z" />
        <path d="M90 41 Q104 32 126 31 L180 31 Q196 32 207 44 L203 53 L94 53 Z" className="car-glass" />
        <line x1="148" y1="31" x2="148" y2="53" className="car-accent" />
        <rect x="26" y="70" width="14" height="6" rx="2" className="car-light" />
        <rect x="246" y="70" width="14" height="6" rx="2" className="car-light" />
        <path d="M46 65 Q64 61 82 61" className="car-accent" />
        <circle cx="72" cy="97" r="15" className="car-wheel" />
        <circle cx="72" cy="97" r="5.5" className="car-rim" />
        <circle cx="216" cy="97" r="15" className="car-wheel" />
        <circle cx="216" cy="97" r="5.5" className="car-rim" />
        <line x1="22" y1="70" x2="270" y2="70" className="car-accent" />
      </svg>
    );
  }
  if (shape === "suv") {
    return (
      <svg {...common}>
        <path d="M24 84 Q24 60 48 56 L70 34 Q88 24 112 23 L196 23 Q218 24 234 36 L256 56 Q284 60 284 84 L284 94 Q284 98 279 98 L22 98 Q18 98 18 94 Z" />
        <path d="M82 36 Q96 27 116 27 L192 27 Q210 27 222 38 L218 50 L86 50 Z" className="car-glass" />
        <circle cx="72" cy="96" r="16" className="car-wheel" />
        <circle cx="232" cy="96" r="16" className="car-wheel" />
        <line x1="24" y1="60" x2="284" y2="60" className="car-accent" />
      </svg>
    );
  }
  // coupe / AMG
  return (
    <svg {...common}>
      <path d="M18 88 Q18 72 42 66 L86 38 Q104 28 128 28 L188 30 Q206 34 222 48 L262 68 Q282 72 282 88 L282 95 Q282 99 277 99 L20 99 Q16 99 16 95 Z" />
      <path d="M98 40 Q112 30 130 30 L182 32 Q196 36 206 46 L196 56 L104 56 Z" className="car-glass" />
      <circle cx="66" cy="97" r="15" className="car-wheel" />
      <circle cx="240" cy="97" r="15" className="car-wheel" />
      <line x1="18" y1="70" x2="282" y2="70" className="car-accent" />
    </svg>
  );
}

export default function MercedesUzbekistan() {
  const [page, setPage] = useState("home");
  const [navOpen, setNavOpen] = useState(false);
  const [openModel, setOpenModel] = useState(null);

  const go = (id) => {
    setPage(id);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={styles.body}>
      <style>{css}</style>

      <header style={styles.header}>
        <div style={styles.logo}>
          <svg viewBox="0 0 100 100" style={styles.emblem}>
            <circle cx="50" cy="50" r="46" fill="none" stroke="#c6a15b" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#aeb4bc" strokeWidth="0.6" />
            <text x="50" y="62" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="42" fill="#e2e4e8" fontWeight="600">M</text>
          </svg>
          <div>
            <div style={styles.brand}>MERCEDES-BENZ</div>
            <div style={styles.sub}>O'zbekiston</div>
          </div>
        </div>

        <div className="nav-toggle" onClick={() => setNavOpen(!navOpen)}>
          <span></span><span></span><span></span>
        </div>

        <nav className={navOpen ? "main-nav open" : "main-nav"}>
          {NAV.map((n) => (
            <a key={n.id} className={page === n.id ? "active" : ""} onClick={() => go(n.id)}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {page === "home" && (
          <section className="page-section">
            <div style={styles.hero}>
              <span className="eyebrow">Toshkent — O'zbekiston</span>
              <h1 style={styles.h1}>
                Har bir <em style={{ fontStyle: "italic", color: "#e8d4a3" }}>safar</em>
                <br />
                betakror bo'lsin.
              </h1>
              <p style={styles.heroP}>
                Mercedes-Benz — bu shunchaki avtomobil emas, bu hashamat, ishonchlilik va nemis
                muhandisligining mukammal uyg'unligi. Endi bu tajriba O'zbekistonda ham mavjud.
              </p>
              <div style={styles.heroLine}></div>
            </div>

            <span className="eyebrow">Model qatori</span>
            <h2 className="section-title">Sizga mos bo'lgan model</h2>
            <p className="section-intro">
              Shahar ko'chalaridan uzoq yo'lgacha — har bir ehtiyoj uchun alohida yaratilgan model
              qatori bilan tanishing.
            </p>

            <div className="model-grid">
              {MODELS.map((m) => (
                <div className="model-card" key={m.num} onClick={() => setOpenModel(m)}>
                  <span className="num">{m.num}</span>
                  <div className="card-art">
                    {m.image ? <img src={m.image} alt={m.name} className="card-photo" /> : <CarArt shape={m.shape} />}
                  </div>
                  <h3>{m.name}</h3>
                  <p>{m.desc}</p>
                  <span className="card-hint">Batafsil &rarr;</span>
                </div>
              ))}
            </div>

            <span className="eyebrow">Nega Mercedes-Benz</span>
            <h2 className="section-title" style={{ marginBottom: 50 }}>Mukammallik detallarda</h2>
            <div className="feature-row">
              {FEATURES.map((f) => (
                <div className="feature" key={f.title}>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "about" && (
          <section className="page-section">
            <span className="eyebrow">Kompaniya haqida</span>
            <h2 className="section-title">Mercedes-Benz haqida</h2>

            <div className="about-layout">
              <div>
                <p>
                  <strong>Mercedes-Benz</strong> — 1926-yildan buyoq avtomobilsozlik sohasida yetakchi
                  bo'lib kelayotgan nemis brendi. Kompaniya ilk benzinli avtomobilni yaratgan Karl Benz
                  merosini davom ettirib, bugungi kunda dunyoning eng nufuzli premium avtomobil ishlab
                  chiqaruvchisiga aylandi.
                </p>
                <p>
                  O'zbekistonda Mercedes-Benz mahsulotlari mijozlarga zamonaviy servis markazlari, rasmiy
                  kafolat xizmati va original ehtiyot qismlar bilan taqdim etiladi. Bizning maqsadimiz —
                  har bir mijozga nafaqat avtomobil, balki ishonchli hamroh taqdim etishdir.
                </p>
                <p>
                  Bugungi kunda brend <strong>xavfsizlik, innovatsiya va nafis dizayn</strong> tamoyillari
                  asosida rivojlanmoqda, bu esa uni haydovchilar orasida eng ishonchli tanlovlardan biriga
                  aylantirgan.
                </p>
              </div>

              <div className="stat-panel">
                {STATS.map((s) => (
                  <div className="stat" key={s.lbl}>
                    <span className="val">{s.val}</span>
                    <span className="lbl">{s.lbl}</span>
                  </div>
                ))}
              </div>
            </div>

            <span className="eyebrow">Yo'nalish</span>
            <h2 className="section-title" style={{ marginBottom: 40 }}>Rivojlanish bosqichlari</h2>
            <div className="timeline">
              {TIMELINE.map((t) => (
                <div className="tl-item" key={t.year}>
                  <span className="year">{t.year}</span>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "contact" && (
          <section className="page-section">
            <span className="eyebrow">Biz bilan bog'laning</span>
            <h2 className="section-title">Aloqa</h2>
            <p className="section-intro">
              Savol va takliflaringiz bo'lsa, quyidagi ma'lumotlar orqali biz bilan bog'lanishingiz mumkin.
            </p>

            <div className="contact-grid">
              {CONTACTS.map((c) => (
                <div className="contact-card" key={c.label}>
                  <span className="eyebrow">{c.label}</span>
                  <p>
                    {c.main}
                    <span>{c.sub}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="map-wrap">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Tashkent,Uzbekistan&output=embed"
                loading="lazy"
              ></iframe>
            </div>
            <div className="map-caption">
              <span><span className="dot">●</span> Toshkent, O'zbekiston</span>
              <span>Xarita — joylashuv</span>
            </div>
          </section>
        )}
      </main>

      {openModel && (
        <div className="modal-overlay" onClick={() => setOpenModel(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpenModel(null)}>✕</button>
            <div className="modal-art">
              {openModel.image ? <img src={openModel.image} alt={openModel.name} className="modal-photo" /> : <CarArt shape={openModel.shape} />}
            </div>
            <div className="modal-body">
              <span className="eyebrow">Model {openModel.num}</span>
              <h3 className="modal-name">{openModel.name}</h3>
              <p className="modal-price">{openModel.price}</p>
              <p className="modal-desc">{openModel.desc}</p>
              <div className="modal-specs">
                <span className="eyebrow" style={{ marginBottom: 10 }}>Xarakteristikalar</span>
                <ul>
                  {openModel.specs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <p className="modal-note">* Narx va xarakteristikalar taxminiy — aniq ma'lumot uchun rasmiy dilerga murojaat qiling.</p>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="fbrand">MERCEDES-BENZ · O'ZBEKISTON</div>
        <div className="flinks">
          {NAV.map((n) => (
            <a key={n.id} onClick={() => go(n.id)}>{n.label}</a>
          ))}
        </div>
        <div className="fcopy">© 2026 Mercedes-Benz O'zbekiston. Barcha huquqlar himoyalangan.</div>
      </footer>
    </div>
  );
}

const styles = {
  body: { background: "#0a0a0b", color: "#eeeceb", fontFamily: "'Manrope', sans-serif", minHeight: "100vh" },
  header: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "22px 5%", background: "linear-gradient(180deg, rgba(10,10,11,0.92), rgba(10,10,11,0.75))",
    backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(198,161,91,0.22)",
  },
  logo: { display: "flex", alignItems: "center", gap: 14 },
  emblem: { width: 42, height: 42, flexShrink: 0 },
  brand: { fontFamily: "'Cormorant Garamond', serif", fontSize: 22, letterSpacing: "0.18em", fontWeight: 600, color: "#e2e4e8" },
  sub: { fontSize: 10, letterSpacing: "0.35em", color: "#c6a15b", textTransform: "uppercase", marginTop: 3 },
  hero: { display: "flex", flexDirection: "column", alignItems: "flex-start", maxWidth: 900, marginBottom: 120 },
  h1: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: "clamp(48px,7vw,96px)", lineHeight: 1.02, color: "#e2e4e8" },
  heroP: { marginTop: 28, maxWidth: 520, color: "#9a9a9e", fontSize: 16, lineHeight: 1.8, fontWeight: 300 },
  heroLine: { marginTop: 44, width: 120, height: 1, background: "linear-gradient(90deg, #c6a15b, transparent)" },
};

const css = `
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  a { color: inherit; text-decoration: none; cursor: pointer; }
  .eyebrow { font-size: 11px; letter-spacing: 0.4em; text-transform: uppercase; color: #c6a15b; margin-bottom: 22px; display: inline-block; }
  .main-nav { display: flex; gap: 42px; }
  .main-nav a { position: relative; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #9a9a9e; padding-bottom: 6px; transition: color .3s ease; }
  .main-nav a::after { content: ''; position: absolute; left: 0; bottom: 0; height: 1px; width: 0; background: #c6a15b; transition: width .35s ease; }
  .main-nav a:hover { color: #e2e4e8; }
  .main-nav a.active { color: #e8d4a3; }
  .main-nav a.active::after { width: 100%; }
  .nav-toggle { display: none; flex-direction: column; gap: 5px; cursor: pointer; }
  .nav-toggle span { width: 24px; height: 1px; background: #e2e4e8; display: block; }
  .page-section { padding: 150px 5% 100px; animation: fadeIn .6s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(14px);} to { opacity: 1; transform: translateY(0);} }
  .section-title { font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: clamp(30px,4vw,46px); color: #e2e4e8; margin-bottom: 14px; }
  .section-intro { color: #9a9a9e; max-width: 560px; font-size: 15px; line-height: 1.8; margin-bottom: 60px; }
  .model-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px,1fr)); gap: 1px; background: rgba(198,161,91,0.22); margin-bottom: 120px; }
  .model-card { background: #151517; padding: 32px 32px 40px; transition: background .4s ease, transform .3s ease; cursor: pointer; }
  .model-card:hover { background: #1c1c1f; transform: translateY(-4px); }
  .model-card .num { font-size: 11px; letter-spacing: 0.3em; color: #c6a15b; margin-bottom: 14px; display: block; }
  .model-card h3 { font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 30px; color: #e2e4e8; margin-bottom: 10px; }
  .model-card p { color: #9a9a9e; font-size: 14px; line-height: 1.7; margin: 0; }
  .card-art { width: 100%; height: 84px; margin-bottom: 20px; }
  .card-photo { width: 100%; height: 100%; object-fit: cover; border: 1px solid rgba(198,161,91,0.3); }
  .card-hint { display: inline-block; margin-top: 18px; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #c6a15b; }
  .car-art { width: 100%; height: 100%; }
  .car-art path { fill: none; stroke: #aeb4bc; stroke-width: 2; }
  .car-art .car-glass { fill: rgba(198,161,91,0.14); stroke: #c6a15b; stroke-width: 1.4; }
  .car-art .car-wheel { fill: #0a0a0b; stroke: #c6a15b; stroke-width: 2; }
  .car-art .car-rim { fill: none; stroke: #9a9a9e; stroke-width: 1.2; }
  .car-art .car-light { fill: #e8d4a3; opacity: 0.85; }
  .car-art .car-accent { stroke: #c6a15b; stroke-width: 1; opacity: 0.5; }

  .modal-overlay { position: fixed; inset: 0; background: rgba(6,6,7,0.82); backdrop-filter: blur(6px); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 24px; animation: fadeIn .3s ease; }
  .modal-card { background: #151517; border: 1px solid rgba(198,161,91,0.3); max-width: 720px; width: 100%; max-height: 88vh; overflow-y: auto; position: relative; display: grid; grid-template-columns: 1fr; }
  .modal-close { position: absolute; top: 16px; right: 18px; background: none; border: none; color: #9a9a9e; font-size: 18px; cursor: pointer; z-index: 2; }
  .modal-close:hover { color: #e8d4a3; }
  .modal-art { background: linear-gradient(180deg, #1c1c1f, #0f0f10); padding: 46px 30px 20px; }
  .modal-art .car-art { height: 140px; }
  .modal-photo { width: 100%; height: 100%; min-height: 140px; object-fit: cover; }
  .modal-body { padding: 34px 36px 40px; }
  .modal-name { font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 40px; color: #e2e4e8; margin: 6px 0 6px; }
  .modal-price { color: #e8d4a3; font-size: 18px; letter-spacing: 0.03em; margin-bottom: 18px; }
  .modal-desc { color: #9a9a9e; font-size: 15px; line-height: 1.8; margin-bottom: 26px; }
  .modal-specs ul { list-style: none; padding: 0; margin: 0; border-top: 1px solid rgba(198,161,91,0.22); }
  .modal-specs li { color: #c9cbd0; font-size: 14px; padding: 12px 0; border-bottom: 1px solid rgba(198,161,91,0.15); }
  .modal-note { margin-top: 22px; color: #6f6f73; font-size: 12px; font-style: italic; }
  @media (min-width: 620px) {
    .modal-card { grid-template-columns: 260px 1fr; }
    .modal-art { display: flex; align-items: center; }
  }
  .feature-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px,1fr)); gap: 50px; }
  .feature { border-top: 1px solid rgba(198,161,91,0.22); padding-top: 26px; }
  .feature h4 { font-family: 'Cormorant Garamond', serif; font-size: 22px; color: #e8d4a3; margin-bottom: 12px; font-weight: 600; }
  .feature p { color: #9a9a9e; font-size: 14px; line-height: 1.75; margin: 0; }
  .about-layout { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 80px; align-items: start; margin-bottom: 90px; }
  .about-layout p { color: #9a9a9e; font-size: 15.5px; line-height: 1.95; margin-bottom: 20px; }
  .about-layout p strong { color: #e2e4e8; font-weight: 500; }
  .stat-panel { background: #151517; border: 1px solid rgba(198,161,91,0.22); padding: 44px 36px; }
  .stat { display: flex; justify-content: space-between; align-items: baseline; padding: 22px 0; border-bottom: 1px solid rgba(198,161,91,0.22); }
  .stat:last-child { border-bottom: none; }
  .stat .val { font-family: 'Cormorant Garamond', serif; font-size: 38px; color: #e8d4a3; font-weight: 600; }
  .stat .lbl { font-size: 12px; letter-spacing: 0.1em; color: #9a9a9e; text-transform: uppercase; text-align: right; }
  .timeline { display: flex; flex-direction: column; border-top: 1px solid rgba(198,161,91,0.22); }
  .tl-item { display: grid; grid-template-columns: 100px 1fr; gap: 30px; padding: 26px 0; border-bottom: 1px solid rgba(198,161,91,0.22); }
  .tl-item .year { font-family: 'Cormorant Garamond', serif; color: #c6a15b; font-size: 22px; }
  .tl-item p { color: #9a9a9e; font-size: 14px; line-height: 1.7; margin: 0; }
  .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px,1fr)); gap: 1px; background: rgba(198,161,91,0.22); margin-bottom: 60px; }
  .contact-card { background: #151517; padding: 36px 30px; }
  .contact-card p { color: #e2e4e8; font-size: 15px; line-height: 1.8; margin: 0; }
  .contact-card span { display: block; color: #9a9a9e; font-size: 13px; margin-top: 6px; }
  .map-wrap { border: 1px solid rgba(198,161,91,0.22); overflow: hidden; height: 420px; position: relative; }
  .map-wrap iframe { width: 100%; height: 100%; border: 0; filter: grayscale(0.4) contrast(1.1) brightness(0.9); }
  .map-caption { display: flex; justify-content: space-between; align-items: center; padding: 18px 4px 0; font-size: 12px; letter-spacing: 0.08em; color: #9a9a9e; text-transform: uppercase; }
  .map-caption .dot { color: #c6a15b; }
  .site-footer { border-top: 1px solid rgba(198,161,91,0.22); padding: 50px 5%; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; background: #151517; }
  .site-footer .fbrand { font-family: 'Cormorant Garamond', serif; letter-spacing: 0.18em; color: #e2e4e8; font-size: 16px; }
  .site-footer .fcopy { color: #9a9a9e; font-size: 12px; letter-spacing: 0.04em; }
  .site-footer .flinks { display: flex; gap: 26px; }
  .site-footer .flinks a { font-size: 12px; letter-spacing: 0.08em; color: #9a9a9e; text-transform: uppercase; }
  .site-footer .flinks a:hover { color: #e8d4a3; }
  @media (max-width: 820px) {
    .main-nav { position: fixed; top: 78px; right: 0; left: 0; flex-direction: column; background: #0a0a0b; border-bottom: 1px solid rgba(198,161,91,0.22); padding: 24px 8%; gap: 20px; transform: translateY(-140%); transition: transform .4s ease; }
    .main-nav.open { transform: translateY(0); }
    .nav-toggle { display: flex; }
    .about-layout { grid-template-columns: 1fr; }
  }
`;
