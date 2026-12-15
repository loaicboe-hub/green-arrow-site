/* ============================================================================
   Green Arrow — concept build: ONE FILE FOR THE CATALOGUE
   ----------------------------------------------------------------------------
   1) whatsapp  → company number used by every WhatsApp button
   2) team      → name, role, photo per person
   3) products  → every product, in every section, with its detail-page content
   4) banners   → the banner image for each of the eight activity pages
   The /admin/ page reads this file, edits it and exports a new copy.
   ========================================================================= */
window.GA_DATA = {

  whatsapp: {
    number: "201000000000",   /* digits only, no + : 20 = Egypt */
    text: ""                  /* optional first message */
  },

  team: [
    { name: "", role: "المدير العام",  roleEn: "General manager",    photo: "" },
    { name: "", role: "مدير التصدير",  roleEn: "Export director",    photo: "" },
    { name: "", role: "مدير الجودة",   roleEn: "Quality manager",    photo: "" },
    { name: "", role: "مدير العمليات", roleEn: "Operations manager", photo: "" }
  ],

  /* months: 12 numbers 0-3 = how strongly the product ships that month */
  products: [
    {
      slug: "frozen-beef", section: "meat",
      title: "لحوم مجمدة", titleEn: "Frozen beef cuts",
      img: "assets/products/beef.jpg",
      desc: "لحوم مقطعة تُجمّد سريعًا بعد التجهيز وتُعبأ بولي لاينر داخل كرتون، مع بيانات الدفعة على كل كرتونة. الشحن بمواصفات يحددها المشتري قبل التحميل: القطع، الوزن، ودرجة التجميد.",
      descEn: "Cuts blast-frozen after preparation, packed in a poly-lined carton with batch data on every box. Shipping follows the specification the buyer sets before loading: cuts, weight and freezing level.",
      season: [2, 2, 2, 3, 3, 2, 2, 2, 3, 3, 3, 3],
      seasonNote: "متوفر على مدار العام، ويبلغ الطلب ذروته في الربع الأخير",
      seasonNoteEn: "Available all year, demand peaks in the last quarter",
      specs: [
        { k: "التعبئة", kEn: "Packing", v: "كرتون بولي لاينر", vEn: "Poly-lined carton" },
        { k: "الوزن", kEn: "Weight", v: "٢٥ كجم / كرتونة", vEn: "25 kg / carton" },
        { k: "التجميد", kEn: "Freezing", v: "تجميد سريع −١٨°", vEn: "Blast frozen −18°C" },
        { k: "القطع", kEn: "Cuts", v: "حسب طلب السوق", vEn: "To the market's order" }
      ]
    },
    {
      slug: "potatoes", section: "potato",
      title: "بطاطس", titleEn: "Potatoes",
      img: "assets/products/potato.jpg",
      desc: "بطاطس من دورات زراعية مخططة وتقاوي مختارة، تُفرز حسب الحجم وتُدرّج قبل التعبئة. الحصاد يبدأ من مارس، والتعبئة في أكياس ٢٠ كجم أو وفق طلب المشتري.",
      descEn: "Potatoes from planned crop cycles and selected seed, sorted by size and calibrated before packing. Harvest starts in March; packing in 20 kg sacks or to the buyer's order.",
      season: [2, 1, 1, 3, 3, 3, 2, 2, 2, 2, 2, 2],
      seasonNote: "الحصاد من مارس إلى يونيو، ويُخزَّن المحصول بعد ذلك",
      seasonNoteEn: "Harvest March to June, stored after that",
      specs: [
        { k: "التعبئة", kEn: "Packing", v: "كيس ٢٠ كجم", vEn: "20 kg sack" },
        { k: "الفرز", kEn: "Grading", v: "حسب الحجم", vEn: "By size" },
        { k: "المصدر", kEn: "Source", v: "دورات زراعية مخططة", vEn: "Planned crop cycles" },
        { k: "التقاوي", kEn: "Seed", v: "مختارة لكل دورة", vEn: "Selected per cycle" }
      ]
    },
    {
      slug: "cotton", section: "cotton",
      title: "قطن طويل التيلة", titleEn: "Long-staple cotton",
      img: "assets/products/cotton.jpg",
      desc: "قطن سوداني طويل التيلة يُفرز حسب درجة الألياف ويُكبس في بالات، مع متابعة على مستوى الألياف قبل التصدير. نعمل مع موردين موثوقين تُعرف مصادر محصولهم.",
      descEn: "Long-staple Sudanese cotton, graded by fibre and pressed into bales, with fibre-level follow-up before export. We work with suppliers whose crop origin we know.",
      season: [3, 3, 2, 1, 1, 1, 1, 1, 1, 2, 2, 3],
      seasonNote: "موسم الحصاد من نوفمبر إلى مارس",
      seasonNoteEn: "Harvest season November to March",
      specs: [
        { k: "التعبئة", kEn: "Packing", v: "بالة مكبوسة", vEn: "Pressed bale" },
        { k: "الوزن", kEn: "Weight", v: "٢٢٠ كجم / بالة", vEn: "220 kg / bale" },
        { k: "الدرجة", kEn: "Grade", v: "حسب طول الألياف", vEn: "By fibre length" },
        { k: "الفحص", kEn: "Inspection", v: "قبل الشحن", vEn: "Before shipping" }
      ]
    },
    {
      slug: "frozen-vegetables", section: "frozen",
      title: "خضروات وفواكه مجمدة", titleEn: "Frozen vegetables and fruit",
      img: "assets/products/frozen.jpg",
      desc: "مانجا وفراولة وقرنبيط وبروكلي وبازلاء: فرز أولًا، ثم تجميد سريع، ثم تعبئة تحمل بيانات الدفعة. كل دفعة تُتابع من المصدر حتى الشحن.",
      descEn: "Mango, strawberry, cauliflower, broccoli and peas: sorted first, quick-frozen, then packed with batch data. Every batch is followed from source to shipping.",
      season: [1, 1, 1, 1, 3, 3, 3, 3, 2, 1, 1, 1],
      seasonNote: "موسم الفواكه من مايو إلى سبتمبر",
      seasonNoteEn: "Fruit season May to September",
      specs: [
        { k: "التعبئة", kEn: "Packing", v: "كرتون ١٠ كجم", vEn: "10 kg carton" },
        { k: "التجميد", kEn: "Freezing", v: "تجميد سريع (IQF)", vEn: "IQF" },
        { k: "الأصناف", kEn: "Items", v: "مانجا · فراولة · بروكلي · بازلاء", vEn: "Mango · strawberry · broccoli · peas" },
        { k: "الدفعة", kEn: "Batch", v: "مُرقّمة ومتابعة", vEn: "Numbered and traced" }
      ]
    },
    {
      slug: "poultry-feed", section: "feed",
      title: "أعلاف دواجن", titleEn: "Poultry feed",
      img: "assets/products/feed.jpg",
      desc: "تركيبات علفية بمواصفات ثابتة من دفعة لأخرى، لأن الفرق الصغير في التركيبة يظهر في الإنتاج. نثبّت المكونات ونراجعها مع كل دفعة.",
      descEn: "Feed formulas with fixed specifications from batch to batch, because a small change in the mix shows up in production. We fix the components and review them with every batch.",
      season: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      seasonNote: "إنتاج مستمر طول العام",
      seasonNoteEn: "Continuous production all year",
      specs: [
        { k: "التعبئة", kEn: "Packing", v: "كيس ٥٠ كجم", vEn: "50 kg sack" },
        { k: "التركيبة", kEn: "Formula", v: "ثابتة من دفعة لأخرى", vEn: "Fixed batch to batch" },
        { k: "الاستخدام", kEn: "Use", v: "مزارع الدواجن", vEn: "Poultry farms" },
        { k: "المراجعة", kEn: "Review", v: "مع كل دفعة", vEn: "Every batch" }
      ]
    },
    {
      slug: "desalination", section: "solar",
      title: "محطة تحلية", titleEn: "Desalination unit",
      img: "assets/products/solar.jpg",
      desc: "محطات تحلية مياه تعمل بالطاقة الشمسية: تصميم وتوريد وتشغيل وصيانة. نبدأ من تحليل احتياج الموقع اليومي للمياه والطاقة، ثم التصميم، ثم التشغيل بصيانة دورية.",
      descEn: "Solar-powered water desalination: design, supply, operation and maintenance. We start from the site's daily water and power need, then design, then run it with scheduled maintenance.",
      season: [2, 2, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2],
      seasonNote: "التنفيذ على مدار العام، ويُفضَّل التركيب في الأشهر الجافة",
      seasonNoteEn: "Built year round, installation prefers the dry months",
      specs: [
        { k: "النطاق", kEn: "Scope", v: "تصميم · توريد · تشغيل · صيانة", vEn: "Design · supply · O&M" },
        { k: "الطاقة", kEn: "Power", v: "شمسية", vEn: "Solar" },
        { k: "الحجم", kEn: "Size", v: "حسب الموقع", vEn: "Site-specific" },
        { k: "الصيانة", kEn: "Maintenance", v: "دورية", vEn: "Scheduled" }
      ]
    }
  ],

  banners: {
    meat:    "assets/banners/meat.jpg",
    potato:  "assets/banners/potato.jpg",
    cotton:  "assets/banners/cotton.jpg",
    solar:   "assets/banners/solar.jpg",
    frozen:  "assets/banners/frozen.jpg",
    feed:    "assets/banners/feed.jpg",
    consult: "assets/banners/consult.jpg",
    sudan:   "assets/banners/sudan.jpg"
  }
};
