/* MAN 28854 — Interactive 360° Architectural Presentation Studio */

const I18N = {
  fa: {
    subtitle: "ارائه تعاملی ۳۶۰ درجه معماری",
    tab_orbit: "نمای ۳۶۰°",
    tab_daynight: "روز و شب",
    tab_alternatives: "مقایسه آلترناتیوها",
    tab_floorplan: "پلان طبقه",
    drag_hint: "برای چرخش ۳۶۰° به چپ و راست بکشید — اسکرول برای زوم",
    elev_street: "سطح خیابان",
    elev_aerial: "دید پرنده",
    toggle_night: "نمای شب",
    toggle_day: "نمای روز",
    auto_tour: "تور خودکار",
    stop_tour: "توقف تور",
    hotspots_btn: "جزئیات نما",
    camera_radar: "موقعیت دوربین",
    dn_day_label: "نمای روز — نور طبیعی",
    dn_night_label: "نمای شب — نورپردازی معماری",
    dn_only_day: "فقط روز",
    dn_split: "۵۰ / ۵۰",
    dn_only_night: "فقط شب",
    dn_sweep: "پخش انیمیشن نورپردازی",
    cat_all: "همه طرح‌ها (17)",
    cat_final: "نهایی (Final)",
    cat_alt1: "آلترناتیو ۰۱ — مدرن",
    cat_alt2: "آلترناتیو ۰۲ — کلاسیک",
    cat_alt3: "آلترناتیو ۰۳ — متریال همکف",
    alt_mode_slider: "اسلایدر مقایسه دقیق",
    alt_mode_grid: "گالری کامل طرح‌ها",
    pick_left: "سمت چپ:",
    pick_right: "سمت راست:",
    compare_with_final: "مقایسه با نهایی",
    view_full: "بزرگ‌نمایی",
    left_badge: "چپ",
    right_badge: "راست",
    plan_title: "پلان طبقه نرمال (تیپ)",
    plan_intro: "چیدمان معماری ۴ واحد مستقل در هر طبقه به همراه راهروی مرکزی، آسانسور ۱۰ نفره و بالکن‌های اختصاصی.",
    plan_units: "واحد در طبقه",
    plan_hall: "راهروی طبقه",
    plan_elev: "ظرفیت آسانسور",
    u1_title: "واحد ۰۱ (بالا چپ — ۱+۱)",
    u1_specs: "سالن و آشپزخانه ۱۹.۷۰ m² • اتاق خواب ۹.۰۰ m² • بالکن ۳.۲۰ m² • سرویس ۴.۲۰ m²",
    u2_title: "واحد ۰۲ (پایین چپ — ۱+۱)",
    u2_specs: "سالن و آشپزخانه ۱۵.۸۰ m² • اتاق خواب ۹.۱۰ m² • بالکن ۰.۷۵ m² • سرویس ۴.۲۰ m²",
    u3_title: "واحد ۰۳ (پایین وسط — ۱+۱)",
    u3_specs: "سالن و آشپزخانه ۱۵.۳۰ m² • اتاق خواب ۹.۰۰ m² • بالکن ۱.۲۰ m² • سرویس ۴.۲۰ m²",
    u4_title: "واحد ۰۴ (کنج راست — ۲+۱)",
    u4_specs: "سالن ۱۵.۵۰ m² • دو خواب ۹.۲۰ و ۹.۰۰ m² • ورودی ۵.۰۰ m² • حمام ۳.۰۰ m² • بالکن ۲.۰۰ m²",
  },
  tr: {
    subtitle: "360° İnteraktif Mimari Sunum",
    tab_orbit: "360° Görünüm",
    tab_daynight: "Gündüz / Gece",
    tab_alternatives: "Cephe Alternatifleri",
    tab_floorplan: "Normal Kat Planı",
    drag_hint: "360° döndürmek için sürükleyin — Yakınlaştırmak için kaydırın",
    elev_street: "Sokak Seviyesi",
    elev_aerial: "Kuş Bakışı",
    toggle_night: "Gece Görünümü",
    toggle_day: "Gündüz Görünümü",
    auto_tour: "Otomatik Tur",
    stop_tour: "Turu Durdur",
    hotspots_btn: "Cephe Detayları",
    camera_radar: "Kamera Açısı",
    dn_day_label: "Gündüz — Doğal Işık",
    dn_night_label: "Gece — Mimari Aydınlatma",
    dn_only_day: "Sadece Gündüz",
    dn_split: "50 / 50",
    dn_only_night: "Sadece Gece",
    dn_sweep: "Aydınlatma Animasyonu",
    cat_all: "Tüm Tasarımlar (17)",
    cat_final: "Final (Onaylı)",
    cat_alt1: "Alternatif 01 — Modern",
    cat_alt2: "Alternatif 02 — Klasik",
    cat_alt3: "Alternatif 03 — Zemin Etüdü",
    alt_mode_slider: "Karşılaştırma Slider",
    alt_mode_grid: "Tüm Tasarım Galerisi",
    pick_left: "Sol Taraf:",
    pick_right: "Sağ Taraf:",
    compare_with_final: "Final ile Karşılaştır",
    view_full: "Tam Ekran",
    left_badge: "SOL",
    right_badge: "SAĞ",
    plan_title: "Normal Kat Planı",
    plan_intro: "Her normal katta 4 bağımsız daire, 10 kişilik asansör, merkezi kat holü ve özel balkonlar.",
    plan_units: "Kat Dairesi",
    plan_hall: "Kat Holü",
    plan_elev: "Asansör Kişilik",
    u1_title: "Daire 01 (Sol Üst — 1+1)",
    u1_specs: "Salon + Mutfak 19.70 m² • Yatak Odası 9.00 m² • Balkon 3.20 m² • Banyo 4.20 m²",
    u2_title: "Daire 02 (Sol Alt — 1+1)",
    u2_specs: "Salon + Mutfak 15.80 m² • Yatak Odası 9.10 m² • Balkon 0.75 m² • Banyo 4.20 m²",
    u3_title: "Daire 03 (Orta Alt — 1+1)",
    u3_specs: "Salon + Mutfak 15.30 m² • Yatak Odası 9.00 m² • Balkon 1.20 m² • Banyo 4.20 m²",
    u4_title: "Daire 04 (Sağ Köşe — 2+1)",
    u4_specs: "Salon 15.50 m² • İki Yatak Odası 9.20 & 9.00 m² • Antre 5.00 m² • Banyo 3.00 m² • Balkon 2.00 m²",
  },
  en: {
    subtitle: "Interactive 360° Architectural Showcase",
    tab_orbit: "360° Orbit",
    tab_daynight: "Day / Night",
    tab_alternatives: "Alternatives",
    tab_floorplan: "Floor Plan",
    drag_hint: "Drag left or right to orbit 360° — Scroll to zoom",
    elev_street: "Street Level",
    elev_aerial: "Bird's Eye",
    toggle_night: "Night Lighting",
    toggle_day: "Daylight View",
    auto_tour: "Auto Tour",
    stop_tour: "Stop Tour",
    hotspots_btn: "Facade Notes",
    camera_radar: "Camera Position",
    dn_day_label: "Daylight — Natural Sun",
    dn_night_label: "Night — Architectural Lighting",
    dn_only_day: "Day Only",
    dn_split: "50 / 50",
    dn_only_night: "Night Only",
    dn_sweep: "Animate Lighting Sweep",
    cat_all: "All Concepts (17)",
    cat_final: "Final Approved",
    cat_alt1: "Alt 01 — Modern",
    cat_alt2: "Alt 02 — Classic",
    cat_alt3: "Alt 03 — Ground Base",
    alt_mode_slider: "Split Slider",
    alt_mode_grid: "Concept Gallery",
    pick_left: "Left Side:",
    pick_right: "Right Side:",
    compare_with_final: "Compare with Final",
    view_full: "Inspect",
    left_badge: "LEFT",
    right_badge: "RIGHT",
    plan_title: "Typical Normal Floor Plan",
    plan_intro: "Architectural layout featuring 4 independent apartments per floor, a 10-person elevator, central hallway, and private balconies.",
    plan_units: "Units / Floor",
    plan_hall: "Floor Hall",
    plan_elev: "Elevator Cap.",
    u1_title: "Unit 01 (Top Left — 1+1)",
    u1_specs: "Living + Kitchen 19.70 m² • Bedroom 9.00 m² • Balcony 3.20 m² • Bath 4.20 m²",
    u2_title: "Unit 02 (Bottom Left — 1+1)",
    u2_specs: "Living + Kitchen 15.80 m² • Bedroom 9.10 m² • Balcony 0.75 m² • Bath 4.20 m²",
    u3_title: "Unit 03 (Center — 1+1)",
    u3_specs: "Living + Kitchen 15.30 m² • Bedroom 9.00 m² • Balcony 1.20 m² • Bath 4.20 m²",
    u4_title: "Unit 04 (Right Corner — 2+1)",
    u4_specs: "Living 15.50 m² • Two Bedrooms 9.20 & 9.00 m² • Entry 5.00 m² • Bath 3.00 m² • Balcony 2.00 m²",
  }
};

// 7 Final Views organized by spatial camera matrix
const ORBIT_VIEWS = [
  {
    id: "final-01",
    src: "assets/final-01.jpg",
    angleIdx: 0,
    deg: "0°",
    elev: "street",
    night: false,
    title: { fa: "نمای اصلی — روبرو", tr: "Ana Cephe — Ön Görünüm", en: "Main Front Elevation" },
    desc: { fa: "تقارن کلاسیک با ستون‌های سنگی کرم و ویترین تجاری همکف", tr: "Krem taş pilastrlar ve koyu bazalt ticari zemin kat", en: "Classical symmetry with cream limestone pilasters & dark basalt storefront" },
    short: { fa: "روبرو ۰°", tr: "Ön 0°", en: "Front 0°" }
  },
  {
    id: "final-02",
    src: "assets/final-02.jpg",
    angleIdx: 1,
    deg: "45°",
    elev: "street",
    night: false,
    hotspots: true,
    title: { fa: "پرسپکتیو کنج اصلی — روز", tr: "Ana Köşe Perspektifi — Gündüz", en: "Corner 3/4 Perspective — Day" },
    desc: { fa: "نمای شاخص تقاطع دو خیابان با سنگ تراورتن کرم، بالکن‌های فرفورژه و نورپردازی مخفی", tr: "İki cadde kesişiminde neoklasik krem taş cephe ve ferforje balkonlar", en: "Signature corner perspective highlighting limestone cladding and wrought-iron balconies" },
    short: { fa: "کنج روز ۴۵°", tr: "Köşe Gündüz", en: "Corner Day" }
  },
  {
    id: "final-03",
    src: "assets/final-03.jpg",
    angleIdx: 2,
    deg: "90°",
    elev: "street",
    night: false,
    title: { fa: "نمای جانبی — خیابان فرعی", tr: "Yan Cephe — Sokak Görünümü", en: "Side Street Elevation" },
    desc: { fa: "تداوم زبان معماری نئوکلاسیک و بالکن‌های توکار در جبهه جانبی", tr: "Yan sokak boyunca devam eden neoklasik ritim ve gömme balkonlar", en: "Consistent neoclassical rhythm and recessed corner balconies along the side street" },
    short: { fa: "جانبی ۹۰°", tr: "Yan 90°", en: "Side 90°" }
  },
  {
    id: "final-06",
    src: "assets/final-06.jpg",
    angleIdx: 0,
    deg: "0°",
    elev: "aerial",
    night: false,
    title: { fa: "دید پرنده — نمای اصلی و بام", tr: "Kuş Bakışı — Ana Cephe ve Çatı", en: "Aerial Bird's Eye — Front & Roof" },
    desc: { fa: "نمایش پوشش سقف شیب‌دار تیره، قرنیز محیطی و جانمایی در بافت شهری", tr: "Koyu arduvaz çatı formu, saçak detayı ve kentsel doku uyumu", en: "Dark slate pitched roofline, perimeter cornice, and surrounding urban fabric" },
    short: { fa: "پرنده ۰°", tr: "Kuş Bakışı 0°", en: "Aerial 0°" }
  },
  {
    id: "final-05",
    src: "assets/final-05.jpg",
    angleIdx: 1,
    deg: "45°",
    elev: "aerial",
    night: false,
    title: { fa: "دید پرنده — پرسپکتیو کنج", tr: "Kuş Bakışı — Köşe Perspektifi", en: "Aerial Bird's Eye — Corner" },
    desc: { fa: "دید کامل از حجم پنج‌طبقه، ترکیب دو بر ساختمان و اتصال به ساختمان‌های مجاور", tr: "Beş katlı köşe kütlesinin ve iki cephenin panoramik üst görünümü", en: "Full five-story corner massing view showing both facades and street corner" },
    short: { fa: "پرنده ۴۵°", tr: "Kuş Bakışı 45°", en: "Aerial 45°" }
  },
  {
    id: "final-04",
    src: "assets/final-04.jpg",
    angleIdx: 2,
    deg: "90°",
    elev: "aerial",
    night: false,
    title: { fa: "دید پرنده — نمای جانبی", tr: "Kuş Bakışı — Yan Cephe", en: "Aerial Bird's Eye — Side" },
    desc: { fa: "دید هوایی از محور خیابان فرعی، شکستگی زاویه کنج و بام", tr: "Yan sokak ekseninden köşe kırılması ve çatı geometrisi", en: "Elevated view along the side street emphasizing the chamfered corner roof" },
    short: { fa: "پرنده ۹۰°", tr: "Kuş Bakışı 90°", en: "Aerial 90°" }
  },
  {
    id: "final-07",
    src: "assets/final-07.jpg",
    angleIdx: 1,
    deg: "45°",
    elev: "street",
    night: true,
    hotspots: true,
    title: { fa: "پرسپکتیو کنج — نمای شب", tr: "Köşe Perspektifi — Gece", en: "Corner 3/4 Perspective — Night" },
    desc: { fa: "نورپردازی خطی گرم روی ستون‌ها، فانوس‌های کلاسیک همکف و درخشش ویترین تجاری", tr: "Sütunlarda sıcak dikey aydınlatma ve zemin kat klasik fener detayları", en: "Warm vertical uplighting along pilasters, ground-floor lanterns & glowing storefront" },
    short: { fa: "کنج شب ✦", tr: "Gece ✦", en: "Night ✦" }
  }
];

const HOTSPOTS = [
  {
    x: 43, y: 31,
    title: { fa: "ستون‌های نئوکلاسیک و سنگ کرم", tr: "Neoklasik Pilastrlar ve Krem Taş", en: "Neoclassical Limestone Pilasters" },
    body: { fa: "پوشش سنگ طبیعی کرم روشن با شیارهای افقی ظریف و ستون‌های شیاردار که کشیدگی و وقار نما را تقویت می‌کنند.", tr: "Yatay fugalı krem doğal taş kaplama ve cepheye dikey zarafet katan yivli sütunlar.", en: "Warm cream natural stone cladding with crisp horizontal joints and fluted vertical pilasters." }
  },
  {
    x: 68, y: 47,
    title: { fa: "بالکن‌های کنج و نرده‌های فرفورژه", tr: "Köşe Balkonlar ve Ferforje Korkuluk", en: "Corner Balconies & Wrought Iron" },
    body: { fa: "بالکن‌های نیمه‌توکار در جبهه کنج با نرده فلزی مشکی طرح کلاسیک و نورپردازی دیواری گرم.", tr: "Klasik desenli siyah ferforje korkuluklar ve sıcak aplik aydınlatmalı köşe balkonlar.", en: "Recessed corner balconies finished with classic matte-black wrought-iron railings and warm sconces." }
  },
  {
    x: 52, y: 79,
    title: { fa: "همکف تجاری با سنگ تیره بازالت", tr: "Koyu Bazalt Taş Ticari Zemin", en: "Dark Basalt Commercial Storefront" },
    body: { fa: "تضاد چشمگیر طبقه همکف با سنگ تیره زغالی، شیشه‌های قدی گسترده و فانوس‌های دیواری برای کاربری تجاری لوکس.", tr: "Geniş vitrin camları, koyu antrasit taş kaplama ve klasik fenerlerle prestijli ticari baz.", en: "High-contrast dark charcoal stone base with full-height glazing and classic wall lanterns." }
  },
  {
    x: 56, y: 15,
    title: { fa: "تاج قرنیز و سقف شیب‌دار تیره", tr: "Saçak Kornişi ve Koyu Çatı", en: "Crown Cornice & Slate Roof" },
    body: { fa: "قرنیز برجسته کلاسیک با جزئیات دنده‌ای زیر لبه بام که خط آسمان پروژه را متمایز می‌کند.", tr: "Dişli korniş profili ve koyu tonlu çatı bitişi ile dengeli bina tacı.", en: "Projecting classical dentil cornice framing the top floor and dark slate roof profile." }
  }
];

// All 17 pixel-aligned corner concepts for split comparison & gallery
const ALTERNATIVES = [
  {
    id: "final-day", cat: "final", src: "assets/final-02.jpg",
    tag: { fa: "طرح نهایی مصوب", tr: "Onaylı Final", en: "Approved Final" },
    name: { fa: "نئوکلاسیک کرم و همکف تیره (روز)", tr: "Neoklasik Krem & Koyu Zemin (Gündüz)", en: "Neoclassical Cream & Dark Base (Day)" },
    desc: { fa: "نمای نهایی انتخاب‌شده با سنگ کرم روشن، ستون‌های کلاسیک، قرنیز تاج و همکف تجاری زغالی.", tr: "Seçilen final tasarım: krem doğal taş cephe, klasik pilastrlar ve antrasit ticari zemin.", en: "Selected final concept combining warm limestone pilasters with a dark charcoal commercial podium." }
  },
  {
    id: "final-night", cat: "final", src: "assets/final-07.jpg",
    tag: { fa: "طرح نهایی — شب", tr: "Final — Gece", en: "Final — Night" },
    name: { fa: "طرح نهایی با نورپردازی شب", tr: "Final Tasarım Gece Aydınlatması", en: "Final Concept — Night Lighting" },
    desc: { fa: "نورپردازی گرم عمودی روی ستون‌ها، روشنایی بالکن‌ها و فانوس‌های همکف تجاری.", tr: "Sütunlarda sıcak dikey ışıklar, balkon aplikleri ve vitrin aydınlatması.", en: "Evening architectural lighting emphasizing vertical pilasters and warm street-level storefronts." }
  },
  {
    id: "alt1-01", cat: "alt1", src: "assets/alt1-01.jpg",
    tag: { fa: "آلترناتیو ۰۱ — مدرن", tr: "Alt 01 — Modern", en: "Alt 01 — Modern" },
    name: { fa: "مدرن سنگ اسلیت تیره و ترمووود", tr: "Koyu Kayrak Taş & Termowood", en: "Dark Slate & Thermowood Modern" },
    desc: { fa: "ترکیب پانل‌های سنگی طوسی تیره، چوب گرم در پس‌زمینه بالکن‌ها و قاب سفید محیطی.", tr: "Koyu gri taş paneller, balkon içlerinde sıcak ahşap ve beyaz çerçeve vurgu.", en: "Dark slate stone cladding paired with warm vertical wood slats and crisp white framing." }
  },
  {
    id: "alt1-02", cat: "alt1", src: "assets/alt1-02.jpg",
    tag: { fa: "آلترناتیو ۰۱ — مدرن", tr: "Alt 01 — Modern", en: "Alt 01 — Modern" },
    name: { fa: "مدرن سنگ روشن، چوب افقی و فریم ذغالی", tr: "Açık Taş, Yatay Ahşap & Antrasit Hatlar", en: "Light Stone, Horizontal Wood & Charcoal" },
    desc: { fa: "تفکیک طبقات با نوارهای افقی طوسی تیره، دیوارهای سنگ روشن و کلادینگ چوبی.", tr: "Katları ayıran antrasit yatay bantlar, açık taş yüzeyler ve ahşap detaylar.", en: "Clear horizontal dark bands separating stories with light stone panels and wood accents." }
  },
  {
    id: "alt1-03", cat: "alt1", src: "assets/alt1-03.jpg",
    tag: { fa: "آلترناتیو ۰۱ — مدرن", tr: "Alt 01 — Modern", en: "Alt 01 — Modern" },
    name: { fa: "مدرن مینیمال آنتراسیت و سفید", tr: "Minimalist Antrasit & Beyaz", en: "Minimalist Anthracite & White" },
    desc: { fa: "تضاد تند حجم سفید مرکزی با بدنه طوسی تیره مینیمال و خطوط کاملاً صاف.", tr: "Merkezde beyaz blok kontrastı ile sade antrasit modern cephe dili.", en: "High-contrast minimalist composition with a pure white inset volume against matte anthracite." }
  },
  {
    id: "alt1-04", cat: "alt1", src: "assets/alt1-04.jpg",
    tag: { fa: "آلترناتیو ۰۱ — مدرن", tr: "Alt 01 — Modern", en: "Alt 01 — Modern" },
    name: { fa: "مدرن قاب‌بندی با نور خطی LED و ترمووود", tr: "LED Çerçeveli Beton & Termowood", en: "LED Architectural Frame & Concrete" },
    desc: { fa: "قاب‌های برجسته با نور مخفی خطی، بتن اکسپوز طوسی و لوورهای چوبی عمودی.", tr: "Gizli LED aydınlatmalı beyaz çerçeveler, brüt beton ve dikey ahşap çıtalar.", en: "Sculpted architectural frames with concealed warm LED lines, concrete, and wood louvers." }
  },
  {
    id: "alt1-07", cat: "alt1", src: "assets/alt1-07.jpg",
    tag: { fa: "آلترناتیو ۰۱ — مدرن", tr: "Alt 01 — Modern", en: "Alt 01 — Modern" },
    name: { fa: "صنعتی-مدرن آجر روشن، فلز مشکی و نور عمودی", tr: "Açık Tuğla, Siyah Metal & Dikey Işık", en: "Light Brick, Black Metal & Linear Glow" },
    desc: { fa: "ترکیب آجر روشن بافت‌دار با پنل‌های فلزی مشکی ایستاده و خطوط نوری گرم عمودی.", tr: "Dokulu açık tuğla, siyah metal paneller ve ince dikey ışık şeritleri.", en: "Textured pale brick paired with standing-seam black metal cladding and vertical light strips." }
  },
  {
    id: "alt1-08", cat: "alt1", src: "assets/alt1-08.jpg",
    tag: { fa: "آلترناتیو ۰۱ — مدرن", tr: "Alt 01 — Modern", en: "Alt 01 — Modern" },
    name: { fa: "مدرن گرم بژ، کرم و لوور چوبی", tr: "Sıcak Bej, Krem & Ahşap Lameller", en: "Warm Beige, Cream & Wood Louvers" },
    desc: { fa: "پالت رنگی آرامش‌بخش کرم و بژ با شیدهای چوبی عمودی و خطوط مدرن نرم.", tr: "Yumuşak krem ve bej tonlarında dikey ahşap lamelli çağdaş cephe.", en: "Soft contemporary palette in warm beige and cream accented by vertical timber louvers." }
  },
  {
    id: "alt2-01", cat: "alt2", src: "assets/alt2-01.jpg",
    tag: { fa: "آلترناتیو ۰۲ — کلاسیک", tr: "Alt 02 — Klasik", en: "Alt 02 — Classic" },
    name: { fa: "نئوکلاسیک سفید با قرنیزهای افقی تیره", tr: "Beyaz Neoklasik & Koyu Şeritler", en: "White Neoclassical with Dark Trim" },
    desc: { fa: "بدنه کاملاً سفید کلاسیک با نوارهای افقی و لبه‌های سقف تیره برای کنتراست مدرن.", tr: "Saf beyaz klasik gövde üzerinde koyu yatay silmeler ve çatı kenarları.", en: "Crisp white neoclassical shell punctuated by sharp dark horizontal stringcourses." }
  },
  {
    id: "alt2-02", cat: "alt2", src: "assets/alt2-02.jpg",
    tag: { fa: "آلترناتیو ۰۲ — کلاسیک", tr: "Alt 02 — Klasik", en: "Alt 02 — Classic" },
    name: { fa: "نئوکلاسیک کرم با همکف گرانیت طوسی", tr: "Krem Neoklasik & Gri Granit Zemin", en: "Cream Stone & Grey Granite Base" },
    desc: { fa: "نزدیک به طرح نهایی اما با سنگ گرانیت طوسی روشن‌تر و ساده‌تر در طبقه همکف.", tr: "Final tasarıma yakın, daha sade gri granit zemin kat kaplamalı varyasyon.", en: "Close variation of the final concept featuring a lighter grey granite commercial base." }
  },
  {
    id: "alt2-03", cat: "alt2", src: "assets/alt2-03.jpg",
    tag: { fa: "آلترناتیو ۰۲ — کلاسیک", tr: "Alt 02 — Klasik", en: "Alt 02 — Classic" },
    name: { fa: "کلاسیک اروپایی با پنجره‌های قوس‌دار", tr: "Kemerli Avrupa Klasik Cephe", en: "Arched European Classic Facade" },
    desc: { fa: "بازشوها و ویترین‌های قوس‌دار رومی در تمام طبقات به همراه دیوارکوب‌های کلاسیک.", tr: "Tüm katlarda kemerli pencere ve vitrin formları ile klasik Avrupa estetiği.", en: "Full-height arched windows and vaulted ground-floor bays inspired by European classicism." }
  },
  {
    id: "alt2-04", cat: "alt2", src: "assets/alt2-04.jpg",
    tag: { fa: "آلترناتیو ۰۲ — کلاسیک", tr: "Alt 02 — Klasik", en: "Alt 02 — Classic" },
    name: { fa: "نئوکلاسیک یکدست سفید (مینیمال)", tr: "Monokrom Saf Beyaz Klasik", en: "Monochrome Pure White Classic" },
    desc: { fa: "اجرای یکپارچه سفید از همکف تا بام بدون تضاد رنگی برای جلوه‌ای روشن و آرام.", tr: "Zeminden çatıya tek renk saf beyaz, ferah ve yalın neoklasik tasarım.", en: "Uniform pure-white architectural expression from street level to cornice." }
  },
  {
    id: "alt2-05", cat: "alt2", src: "assets/alt2-05.jpg",
    tag: { fa: "آلترناتیو ۰۲ — کلاسیک", tr: "Alt 02 — Klasik", en: "Alt 02 — Classic" },
    name: { fa: "کلاسیک با سرستون‌های کرینتی و بام تیره", tr: "Korint Başlıklı Klasik & Koyu Çatı", en: "Ornate Capitals & Dark Roof Crown" },
    desc: { fa: "جزئیات کلاسیک غنی‌تر در سرستون‌ها با بدنه یکدست کرم و قاب بام تیره.", tr: "Sütun başlıklarında klasik kabartma detayları ve koyu çatı çerçevesi.", en: "Richer classical capital detailing across a unified cream facade with a dark roof edge." }
  },
  {
    id: "alt3-01", cat: "alt3", src: "assets/alt3-01.jpg",
    tag: { fa: "آلترناتیو ۰۳ — همکف", tr: "Alt 03 — Zemin", en: "Alt 03 — Ground Base" },
    name: { fa: "مطالعه همکف: ترکیب سنگ طوسی و چوب ترمو", tr: "Zemin Etüdü: Gri Taş & Ahşap", en: "Ground Study: Grey Stone & Timber" },
    desc: { fa: "ترکیب ستون‌های سنگ تیره با قاب‌بندی چوبی گرم اطراف ویترین مغازه‌ها.", tr: "Ticari vitrin çevresinde koyu taş kolonlar ve sıcak ahşap çıta kombini.", en: "Balanced commercial podium pairing dark stone piers with warm vertical timber mullions." }
  },
  {
    id: "alt3-02", cat: "alt3", src: "assets/alt3-02.jpg",
    tag: { fa: "آلترناتیو ۰۳ — همکف", tr: "Alt 03 — Zemin", en: "Alt 03 — Ground Base" },
    name: { fa: "مطالعه همکف: تمام ترمووود گرم", tr: "Zemin Etüdü: Tam Ahşap Cephe", en: "Ground Study: Full Thermowood" },
    desc: { fa: "پوشش کامل تجاری همکف با لوورهای چوب گرم در تضاد لطیف با سنگ کرم طبقات بالا.", tr: "Üst kat krem taş ile uyumlu, tamamen sıcak ahşap kaplı ticari zemin kat.", en: "Full warm wood-slat commercial podium creating an inviting street-level boutique feel." }
  },
  {
    id: "alt3-03", cat: "alt3", src: "assets/alt3-03.jpg",
    tag: { fa: "آلترناتیو ۰۳ — همکف", tr: "Alt 03 — Zemin", en: "Alt 03 — Ground Base" },
    name: { fa: "مطالعه همکف: یکدست سنگ کرم", tr: "Zemin Etüdü: Yekpare Krem Taş", en: "Ground Study: Continuous Cream Stone" },
    desc: { fa: "ادامه همان سنگ کرم نما تا کف پیاده‌رو برای یکپارچگی کامل کل ساختمان.", tr: "Binanın tamamında kesintisiz krem taş sürekliliği sağlayan zemin kat.", en: "Seamless continuation of the cream limestone facade down to the sidewalk." }
  },
  {
    id: "alt3-04", cat: "alt3", src: "assets/alt3-04.jpg",
    tag: { fa: "آلترناتیو ۰۳ — همکف", tr: "Alt 03 — Zemin", en: "Alt 03 — Ground Base" },
    name: { fa: "مطالعه همکف: گرانیت طوسی و فانوس کلاسیک", tr: "Zemin Etüdü: Gri Granit & Fenerler", en: "Ground Study: Grey Granite & Lanterns" },
    desc: { fa: "گرانیت طوسی طبیعی با بافت ظریف و فانوس‌های دیواری برنزی در پای هر ستون.", tr: "Doğal dokulu gri granit baz ve kolonlarda klasik duvar fenerleri.", en: "Natural grey granite podium accented with classic bronze wall lanterns on each pier." }
  }
];

const RADAR_CONES = [
  "M76,112 L52,80 L100,80 Z",
  "M136,100 L96,74 L120,52 Z",
  "M152,54 L124,36 L124,74 Z"
];

// Global State
const state = {
  lang: "fa",
  mode: "orbit",
  orbitIdx: 1, // starts on Corner 3/4 Day (final-02)
  orbitElev: "street",
  orbitAngle: 1, // 0, 1, 2
  orbitNight: false,
  showHotspots: true,
  activeImgSlot: "A",
  zoom: 1,
  panX: 0,
  panY: 0,
  tourTimer: null,
  dnPos: 50,
  dnSweeping: false,
  altCat: "all",
  altSubView: "slider",
  altLeftId: "alt1-01",
  altRightId: "final-day",
  altPickSlot: "left",
  altPos: 50,
  planZoom: 1,
  planPanX: 0,
  planPanY: 0
};

// Preload images for silky transitions
function preloadImages() {
  ORBIT_VIEWS.forEach(v => { const i = new Image(); i.src = v.src; });
}

// Language Handling
function setLanguage(lang) {
  if (!I18N[lang]) lang = "fa";
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  renderOrbitUI();
  renderOrbitFilmstrip();
  renderAltUI();
}

// Mode Switching
function setMode(mode) {
  state.mode = mode;
  stopTour();
  document.querySelectorAll(".tab-btn").forEach(b => {
    const active = b.dataset.mode === mode;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", active);
  });
  document.querySelectorAll(".view-panel").forEach(p => {
    p.classList.toggle("active", p.id === `panel-${mode}`);
  });
}

// ==================== ORBIT ENGINE ====================
function findOrbitIndex(angleIdx, elev, night) {
  if (night && angleIdx === 1 && elev === "street") {
    return ORBIT_VIEWS.findIndex(v => v.id === "final-07");
  }
  const idx = ORBIT_VIEWS.findIndex(v => v.angleIdx === angleIdx && v.elev === elev && !v.night);
  return idx >= 0 ? idx : 1;
}

function goToOrbitIndex(idx, resetZoom = false) {
  const safeIdx = ((idx % ORBIT_VIEWS.length) + ORBIT_VIEWS.length) % ORBIT_VIEWS.length;
  const view = ORBIT_VIEWS[safeIdx];
  state.orbitIdx = safeIdx;
  state.orbitAngle = view.angleIdx;
  state.orbitElev = view.elev;
  state.orbitNight = !!view.night;

  if (resetZoom) {
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    applyOrbitTransform();
  }

  // Smooth crossfade between imgA and imgB
  const imgA = document.getElementById("orbitImgA");
  const imgB = document.getElementById("orbitImgB");
  const incoming = state.activeImgSlot === "A" ? imgB : imgA;
  const outgoing = state.activeImgSlot === "A" ? imgA : imgB;

  if (outgoing.getAttribute("src") !== view.src) {
    incoming.src = view.src;
    const swap = () => {
      incoming.classList.add("active");
      outgoing.classList.remove("active");
      state.activeImgSlot = state.activeImgSlot === "A" ? "B" : "A";
    };
    if (incoming.complete) swap();
    else incoming.onload = swap;
  }

  hideHotspotPopover();
  renderOrbitUI();
}

function stepOrbitAngle(delta) {
  const nextAngle = (state.orbitAngle + delta + 3) % 3;
  const idx = findOrbitIndex(nextAngle, state.orbitElev, false);
  goToOrbitIndex(idx);
}

function renderOrbitUI() {
  const view = ORBIT_VIEWS[state.orbitIdx];
  const lang = state.lang;

  document.getElementById("orbitAnglePill").textContent = view.deg;
  document.getElementById("orbitElevTag").textContent =
    view.night ? I18N[lang].toggle_night :
    view.elev === "aerial" ? I18N[lang].elev_aerial : I18N[lang].elev_street;
  document.getElementById("orbitTitle").textContent = view.title[lang];
  document.getElementById("orbitDesc").textContent = view.desc[lang];
  document.getElementById("minimapDeg").textContent = view.deg;

  // Elevation pills
  document.getElementById("btnElevStreet").classList.toggle("active", view.elev === "street");
  document.getElementById("btnElevAerial").classList.toggle("active", view.elev === "aerial");

  // Night pill
  const nightBtn = document.getElementById("btnOrbitNight");
  nightBtn.classList.toggle("active", view.night);
  nightBtn.querySelector("span").textContent = view.night ? I18N[lang].toggle_day : I18N[lang].toggle_night;

  // Auto tour pill
  const tourBtn = document.getElementById("btnAutoTour");
  tourBtn.classList.toggle("active", !!state.tourTimer);
  tourBtn.querySelector("span").textContent = state.tourTimer ? I18N[lang].stop_tour : I18N[lang].auto_tour;

  // Hotspots button & layer
  document.getElementById("btnHotspots").classList.toggle("active", state.showHotspots);
  renderHotspots(view);

  // Mini-map pins & radar cone
  document.querySelectorAll(".cam-pin").forEach(pin => {
    pin.classList.toggle("active", Number(pin.dataset.angle) === view.angleIdx);
  });
  document.getElementById("radarCone").setAttribute("d", RADAR_CONES[view.angleIdx]);

  // Filmstrip highlight
  document.querySelectorAll("#orbitFilmstrip .thumb-item").forEach((el, i) => {
    el.classList.toggle("active", i === state.orbitIdx);
  });
}

function renderOrbitFilmstrip() {
  const container = document.getElementById("orbitFilmstrip");
  container.innerHTML = ORBIT_VIEWS.map((v, i) => `
    <button class="thumb-item ${i === state.orbitIdx ? "active" : ""}" data-idx="${i}">
      <img src="${v.src}" alt="${v.short[state.lang]}" loading="lazy" />
      <span class="thumb-cap">${v.short[state.lang]}</span>
    </button>
  `).join("");

  container.querySelectorAll(".thumb-item").forEach(btn => {
    btn.addEventListener("click", () => {
      stopTour();
      goToOrbitIndex(Number(btn.dataset.idx), true);
    });
  });
}

function renderHotspots(view) {
  const layer = document.getElementById("hotspotsLayer");
  if (!state.showHotspots || !view.hotspots) {
    layer.innerHTML = "";
    return;
  }
  layer.innerHTML = HOTSPOTS.map((h, i) => `
    <button class="hotspot-pin" style="left:${h.x}%; top:${h.y}%;" data-hs="${i}" aria-label="${h.title[state.lang]}"></button>
  `).join("");

  layer.querySelectorAll(".hotspot-pin").forEach(pin => {
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      const h = HOTSPOTS[Number(pin.dataset.hs)];
      document.getElementById("popoverTitle").textContent = h.title[state.lang];
      document.getElementById("popoverBody").textContent = h.body[state.lang];
      document.getElementById("hotspotPopover").classList.remove("hidden");
    });
  });
}

function hideHotspotPopover() {
  document.getElementById("hotspotPopover").classList.add("hidden");
}

function applyOrbitTransform() {
  const canvas = document.getElementById("orbitCanvas");
  canvas.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  document.getElementById("zoomVal").textContent = `${Math.round(state.zoom * 100)}%`;
}

function setOrbitZoom(nextZoom) {
  state.zoom = Math.max(1, Math.min(3, nextZoom));
  if (state.zoom === 1) { state.panX = 0; state.panY = 0; }
  applyOrbitTransform();
}

function toggleTour() {
  if (state.tourTimer) {
    stopTour();
  } else {
    const tourOrder = [0, 1, 2, 5, 4, 3, 6];
    let step = Math.max(0, tourOrder.indexOf(state.orbitIdx));
    state.tourTimer = setInterval(() => {
      step = (step + 1) % tourOrder.length;
      goToOrbitIndex(tourOrder[step], true);
    }, 2600);
    renderOrbitUI();
  }
}

function stopTour() {
  if (state.tourTimer) {
    clearInterval(state.tourTimer);
    state.tourTimer = null;
    renderOrbitUI();
  }
}

// Orbit Pointer Drag (360° Scrub when zoom=1, Pan when zoomed)
function initOrbitInteractions() {
  const vp = document.getElementById("orbitViewport");
  const hint = document.getElementById("dragHint");
  let dragging = false;
  let startX = 0, startY = 0, lastPanX = 0, lastPanY = 0;

  vp.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, .minimap-card, .hotspot-popover")) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    lastPanX = state.panX;
    lastPanY = state.panY;
    vp.setPointerCapture(e.pointerId);
    hint.classList.add("fade-out");
    stopTour();
  });

  vp.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (state.zoom > 1.02) {
      const limit = (state.zoom - 1) * 320;
      state.panX = Math.max(-limit, Math.min(limit, lastPanX + dx));
      state.panY = Math.max(-limit, Math.min(limit, lastPanY + dy));
      applyOrbitTransform();
    } else {
      // Horizontal drag = orbit camera angle; vertical drag = switch street/aerial
      if (Math.abs(dx) > 75) {
        stepOrbitAngle(dx < 0 ? 1 : -1);
        startX = e.clientX;
        startY = e.clientY;
      } else if (Math.abs(dy) > 95) {
        const nextElev = dy > 0 ? "aerial" : "street";
        if (nextElev !== state.orbitElev) {
          goToOrbitIndex(findOrbitIndex(state.orbitAngle, nextElev, false));
        }
        startX = e.clientX;
        startY = e.clientY;
      }
    }
  });

  vp.addEventListener("pointerup", () => { dragging = false; });
  vp.addEventListener("pointercancel", () => { dragging = false; });

  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setOrbitZoom(state.zoom + delta);
  }, { passive: false });

  // Controls
  document.getElementById("orbitPrev").addEventListener("click", () => { stopTour(); stepOrbitAngle(-1); });
  document.getElementById("orbitNext").addEventListener("click", () => { stopTour(); stepOrbitAngle(1); });

  document.getElementById("btnElevStreet").addEventListener("click", () => {
    stopTour();
    goToOrbitIndex(findOrbitIndex(state.orbitAngle, "street", false));
  });
  document.getElementById("btnElevAerial").addEventListener("click", () => {
    stopTour();
    goToOrbitIndex(findOrbitIndex(state.orbitAngle, "aerial", false));
  });
  document.getElementById("btnOrbitNight").addEventListener("click", () => {
    stopTour();
    if (state.orbitNight) {
      goToOrbitIndex(findOrbitIndex(1, "street", false));
    } else {
      goToOrbitIndex(findOrbitIndex(1, "street", true));
    }
  });
  document.getElementById("btnAutoTour").addEventListener("click", toggleTour);
  document.getElementById("btnHotspots").addEventListener("click", () => {
    state.showHotspots = !state.showHotspots;
    if (!state.showHotspots) hideHotspotPopover();
    renderOrbitUI();
  });
  document.getElementById("popoverClose").addEventListener("click", hideHotspotPopover);

  document.getElementById("btnZoomIn").addEventListener("click", () => setOrbitZoom(state.zoom + 0.35));
  document.getElementById("btnZoomOut").addEventListener("click", () => setOrbitZoom(state.zoom - 0.35));
  document.getElementById("btnZoomReset").addEventListener("click", () => setOrbitZoom(1));

  document.querySelectorAll(".cam-pin").forEach(pin => {
    pin.addEventListener("click", () => {
      stopTour();
      const angle = Number(pin.dataset.angle);
      goToOrbitIndex(findOrbitIndex(angle, state.orbitElev, false));
    });
  });
}

// ==================== CURTAIN SLIDER HELPER ====================
function bindCurtain(boxId, overlayId, dividerId, onPosChange) {
  const box = document.getElementById(boxId);
  const overlay = document.getElementById(overlayId);
  const divider = document.getElementById(dividerId);
  let active = false;

  function setPct(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    overlay.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    divider.style.left = `${clamped}%`;
    if (onPosChange) onPosChange(clamped);
  }

  function updateFromClientX(clientX) {
    const rect = box.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPct(pct);
  }

  box.addEventListener("pointerdown", (e) => {
    active = true;
    box.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  box.addEventListener("pointermove", (e) => {
    if (!active) return;
    updateFromClientX(e.clientX);
  });
  box.addEventListener("pointerup", () => { active = false; });
  box.addEventListener("pointercancel", () => { active = false; });

  return { setPct };
}

let dnSliderApi, altSliderApi;

function initDayNight() {
  dnSliderApi = bindCurtain("dnCurtain", "dnOverlay", "dnDivider", (pct) => {
    state.dnPos = pct;
  });

  document.querySelectorAll("[data-dn-pos]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.dnSweeping = false;
      document.querySelectorAll("[data-dn-pos]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      dnSliderApi.setPct(Number(btn.dataset.dnPos));
    });
  });

  document.getElementById("btnDnSweep").addEventListener("click", () => {
    if (state.dnSweeping) { state.dnSweeping = false; return; }
    state.dnSweeping = true;
    let t = 0;
    const step = () => {
      if (!state.dnSweeping || state.mode !== "daynight") return;
      t += 0.025;
      const pct = 50 + Math.sin(t) * 48;
      dnSliderApi.setPct(pct);
      if (t < Math.PI * 2.5) requestAnimationFrame(step);
      else {
        state.dnSweeping = false;
        dnSliderApi.setPct(50);
      }
    };
    requestAnimationFrame(step);
  });
}

// ==================== ALTERNATIVES STUDIO ====================
function getAltById(id) {
  return ALTERNATIVES.find(a => a.id === id) || ALTERNATIVES[0];
}

function getFilteredAlts() {
  return state.altCat === "all"
    ? ALTERNATIVES
    : ALTERNATIVES.filter(a => a.cat === state.altCat);
}

function renderAltUI() {
  const lang = state.lang;
  const left = getAltById(state.altLeftId);
  const right = getAltById(state.altRightId);

  document.getElementById("altImgLeft").src = left.src;
  document.getElementById("altImgRight").src = right.src;
  document.getElementById("altLabelLeft").textContent = `${left.tag[lang]} — ${left.name[lang]}`;
  document.getElementById("altLabelRight").textContent = `${right.tag[lang]} — ${right.name[lang]}`;
  document.getElementById("slotLeftName").textContent = left.name[lang];
  document.getElementById("slotRightName").textContent = right.name[lang];

  document.getElementById("btnPickLeft").classList.toggle("active", state.altPickSlot === "left");
  document.getElementById("btnPickRight").classList.toggle("active", state.altPickSlot === "right");

  const list = getFilteredAlts();

  // Selector Rail
  const rail = document.getElementById("altSelectorRail");
  rail.innerHTML = list.map(item => {
    const isL = item.id === state.altLeftId;
    const isR = item.id === state.altRightId;
    return `
      <button class="alt-thumb ${isL ? "selected-left" : ""} ${isR ? "selected-right" : ""}" data-altid="${item.id}">
        <img src="${item.src}" alt="${item.name[lang]}" loading="lazy" />
        ${isL ? `<span class="side-pill left">${I18N[lang].left_badge}</span>` : ""}
        ${isR ? `<span class="side-pill right">${I18N[lang].right_badge}</span>` : ""}
        <div class="alt-thumb-meta">
          <div class="alt-thumb-tag">${item.tag[lang]}</div>
          <div class="alt-thumb-name">${item.name[lang]}</div>
        </div>
      </button>
    `;
  }).join("");

  rail.querySelectorAll(".alt-thumb").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.altid;
      if (state.altPickSlot === "left") state.altLeftId = id;
      else state.altRightId = id;
      renderAltUI();
    });
  });

  // Gallery Grid
  const grid = document.getElementById("altGrid");
  grid.innerHTML = list.map(item => `
    <article class="alt-card">
      <div class="alt-card-img-wrap" data-lightbox-src="${item.src}" data-lightbox-cap="${item.tag[lang]} — ${item.name[lang]}">
        <img src="${item.src}" alt="${item.name[lang]}" loading="lazy" />
        <span class="alt-card-badge">${item.tag[lang]}</span>
      </div>
      <div class="alt-card-body">
        <h3 class="alt-card-title">${item.name[lang]}</h3>
        <p class="alt-card-desc">${item.desc[lang]}</p>
        <div class="alt-card-actions">
          <button class="card-btn primary" data-compare-id="${item.id}">${I18N[lang].compare_with_final}</button>
          <button class="card-btn" data-zoom-src="${item.src}" data-zoom-cap="${item.name[lang]}">${I18N[lang].view_full}</button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-compare-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.altLeftId = btn.dataset.compareId;
      state.altRightId = btn.dataset.compareId === "final-day" ? "final-night" : "final-day";
      setAltSubView("slider");
      renderAltUI();
    });
  });

  grid.querySelectorAll("[data-lightbox-src], [data-zoom-src]").forEach(el => {
    el.addEventListener("click", () => {
      const src = el.dataset.lightboxSrc || el.dataset.zoomSrc;
      const cap = el.dataset.lightboxCap || el.dataset.zoomCap;
      openLightbox(src, cap);
    });
  });
}

function setAltSubView(view) {
  state.altSubView = view;
  document.querySelectorAll("[data-altview]").forEach(b => {
    b.classList.toggle("active", b.dataset.altview === view);
  });
  document.getElementById("altSliderWorkspace").classList.toggle("active", view === "slider");
  document.getElementById("altGridWorkspace").classList.toggle("active", view === "grid");
}

function initAlternatives() {
  altSliderApi = bindCurtain("altCurtain", "altOverlay", "altDivider", (pct) => {
    state.altPos = pct;
  });

  document.querySelectorAll("#altFilters .filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      state.altCat = chip.dataset.cat;
      document.querySelectorAll("#altFilters .filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderAltUI();
    });
  });

  document.querySelectorAll("[data-altview]").forEach(btn => {
    btn.addEventListener("click", () => setAltSubView(btn.dataset.altview));
  });

  document.getElementById("btnPickLeft").addEventListener("click", () => {
    state.altPickSlot = "left";
    renderAltUI();
  });
  document.getElementById("btnPickRight").addEventListener("click", () => {
    state.altPickSlot = "right";
    renderAltUI();
  });
  document.getElementById("btnSwapSides").addEventListener("click", () => {
    const tmp = state.altLeftId;
    state.altLeftId = state.altRightId;
    state.altRightId = tmp;
    renderAltUI();
  });
}

// ==================== FLOOR PLAN ZOOM/PAN ====================
function applyPlanTransform() {
  document.getElementById("planCanvas").style.transform =
    `translate(${state.planPanX}px, ${state.planPanY}px) scale(${state.planZoom})`;
  document.getElementById("planZoomVal").textContent = `${Math.round(state.planZoom * 100)}%`;
}

function setPlanZoom(z) {
  state.planZoom = Math.max(1, Math.min(3.5, z));
  if (state.planZoom === 1) { state.planPanX = 0; state.planPanY = 0; }
  applyPlanTransform();
}

function initFloorPlan() {
  const vp = document.getElementById("planViewport");
  let dragging = false, sx = 0, sy = 0, px = 0, py = 0;

  vp.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    px = state.planPanX; py = state.planPanY;
    vp.setPointerCapture(e.pointerId);
  });
  vp.addEventListener("pointermove", (e) => {
    if (!dragging || state.planZoom <= 1.01) return;
    const lim = (state.planZoom - 1) * 340;
    state.planPanX = Math.max(-lim, Math.min(lim, px + (e.clientX - sx)));
    state.planPanY = Math.max(-lim, Math.min(lim, py + (e.clientY - sy)));
    applyPlanTransform();
  });
  vp.addEventListener("pointerup", () => { dragging = false; });
  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    setPlanZoom(state.planZoom + (e.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  document.getElementById("planZoomIn").addEventListener("click", () => setPlanZoom(state.planZoom + 0.4));
  document.getElementById("planZoomOut").addEventListener("click", () => setPlanZoom(state.planZoom - 0.4));
  document.getElementById("planZoomReset").addEventListener("click", () => setPlanZoom(1));
}

// ==================== LIGHTBOX & GLOBAL EVENTS ====================
function openLightbox(src, caption) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCaption").textContent = caption || "";
  document.getElementById("lightbox").classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}

function initGlobal() {
  // Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  // Fullscreen
  document.getElementById("btnFullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  // Lightbox
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeLightbox(); hideHotspotPopover(); return; }
    if (state.mode === "orbit") {
      if (e.key === "ArrowRight") { stopTour(); stepOrbitAngle(1); }
      else if (e.key === "ArrowLeft") { stopTour(); stepOrbitAngle(-1); }
      else if (e.key === "ArrowUp") { stopTour(); goToOrbitIndex(findOrbitIndex(state.orbitAngle, "aerial", false)); }
      else if (e.key === "ArrowDown") { stopTour(); goToOrbitIndex(findOrbitIndex(state.orbitAngle, "street", false)); }
      else if (e.key === " ") { e.preventDefault(); toggleTour(); }
      else if (e.key.toLowerCase() === "n") {
        stopTour();
        goToOrbitIndex(findOrbitIndex(1, "street", !state.orbitNight));
      }
    } else if (state.mode === "daynight") {
      if (e.key === "ArrowLeft") dnSliderApi.setPct(state.dnPos - 5);
      else if (e.key === "ArrowRight") dnSliderApi.setPct(state.dnPos + 5);
    } else if (state.mode === "alternatives" && state.altSubView === "slider") {
      if (e.key === "ArrowLeft") altSliderApi.setPct(state.altPos - 5);
      else if (e.key === "ArrowRight") altSliderApi.setPct(state.altPos + 5);
    }
  });
}

// Exact 4:3 frame fitting so architectural hotspots stay pixel-locked on any viewport ratio
function fitOrbitMediaFrame() {
  const vp = document.getElementById("orbitViewport");
  const frame = document.getElementById("orbitMediaFrame");
  if (!vp || !frame) return;
  const vw = vp.clientWidth;
  const vh = vp.clientHeight;
  if (!vw || !vh) return;
  const targetRatio = 4 / 3;
  let w, h;
  if (vw / vh > targetRatio) {
    h = vh;
    w = Math.round(vh * targetRatio);
  } else {
    w = vw;
    h = Math.round(vw / targetRatio);
  }
  frame.style.width = `${w}px`;
  frame.style.height = `${h}px`;
}

// Boot
document.addEventListener("DOMContentLoaded", () => {
  preloadImages();
  initGlobal();
  initOrbitInteractions();
  initDayNight();
  initAlternatives();
  initFloorPlan();
  fitOrbitMediaFrame();
  window.addEventListener("resize", fitOrbitMediaFrame);

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  setLanguage(urlLang && I18N[urlLang] ? urlLang : "fa");
  goToOrbitIndex(1);
});
