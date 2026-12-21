/* =========================================================
   بيانات الأبليكيشن — عدّلي النصوص هنا براحتك
   - ar = الاسم بالعربي ، en = بالإنجليزي
   - icon = اسم ملف الأيقونة من غير icon- و .svg
   - floor = "ground" (الأرضي) أو "first" (الأول)
   - photo = مكان صورة المنتج. لو الصورة مش موجودة يظهر مستطيل رمادي مكانها
   ========================================================= */

const FLOORS = {
  ground: { ar: "الدور الأرضي", en: "Ground Floor", short: "الأرضي" },
  first:  { ar: "الدور الأول",  en: "First Floor",  short: "الأول" }
};

const SECTIONS = [
  {
    id: "kitchen", num: 1, floor: "ground", icon: "toaster",
    ar: "المطبخ", en: "Kitchen",
    about: "كل اللي محتاجاه عشان تطبخي وتجهزي الأكل في البيت.",
    items: [
      {
        id: "toaster", icon: "toaster",
        ar: "محمصة خبز", en: "Toaster",
        photo: "assets/photos/kitchen/toaster.jpg",
        short: "محمصة صغيرة للعيش والتوست، سهلة في الاستخدام والتنضيف.",
        long: "محمصة بحجم مناسب لأي مطبخ، فيها أكتر من درجة تحميص عشان تختاري اللي يعجبك. شكلها بسيط وبتتنضف بسهولة."
      },
      {
        id: "frying-pan", icon: "frying-pan",
        ar: "مقلاة", en: "Frying Pan",
        photo: "assets/photos/kitchen/frying-pan.jpg",
        short: "مقلاة للطبخ اليومي، الأكل ما بيلزقش فيها وإيدها مريحة.",
        long: "مقلاة متينة تنفع للبيض والخضار والطبخ السريع. سطحها الأكل ما بيلزقش فيه، وإيدها ما بتسخنش بسرعة."
      }
    ]
  },
  {
    id: "bed-textiles", num: 2, floor: "ground", icon: "blanket",
    ar: "مفروشات السرير", en: "Bed Textiles",
    about: "كل اللي يخلّي سريرك مريح ودافي: بطاطين ومخدات.",
    items: [
      { id: "blanket", icon: "blanket", ar: "بطانية", en: "Blanket", photo: "assets/photos/bed-textiles/blanket.jpg",
        short: "بطانية ناعمة ودافية للشتا، وتنفع كمان على الكنبة.",
        long: "بطانية خفيفة وناعمة، بتدفي من غير ما تبقى تقيلة. تنفع على السرير أو وإنتي قاعدة على الكنبة، وبتتغسل بسهولة." },
      { id: "pillow", icon: "pillow", ar: "وسادة", en: "Pillow", photo: "assets/photos/bed-textiles/pillow.jpg",
        short: "مخدة مريحة بتسند الرقبة كويس وإنتي نايمة.",
        long: "مخدة طرية بتحافظ على شكلها، وبتسند الراس والرقبة في وضع مريح. موجودة بأكتر من درجة طراوة." }
    ]
  },
  {
    id: "lighting", num: 3, floor: "ground", icon: "desk-lamp",
    ar: "الإنارة", en: "Lighting",
    about: "إضاءة للمكتب والقراية وكل ركن في البيت.",
    items: [
      { id: "desk-lamp", icon: "desk-lamp", ar: "مصباح مكتب", en: "Desk Lamp", photo: "assets/photos/lighting/desk-lamp.jpg",
        short: "مصباح بتتحكمي في اتجاهه، مناسب للمذاكرة والشغل.",
        long: "مصباح مكتب دراعه بيتحرك، فتقدري توجهي النور مكان ما تحتاجيه. نوره مريح للعين في المذاكرة والقراية." }
    ]
  },
  {
    id: "bathroom", num: 4, floor: "ground", icon: "sink",
    ar: "الحمامات", en: "Bathroom",
    about: "كل اللي محتاجاه للحمام، من الحوض للمراية لأدوات التنضيف.",
    items: [
      { id: "sink", icon: "sink", ar: "حوض", en: "Sink", photo: "assets/photos/bathroom/sink.jpg",
        short: "حوض بتصميم بسيط، سهل في التنضيف ويناسب أي حمام.",
        long: "حوض بخطوط بسيطة وسطح ناعم بيتنضف بسرعة. مقاسه مناسب للحمامات الصغيرة والكبيرة." },
      { id: "mirror", icon: "mirror", ar: "مرآة", en: "Mirror", photo: "assets/photos/bathroom/mirror.jpg",
        short: "مراية على حامل، تتحط على الرخامة أو التسريحة.",
        long: "مراية دايرية على حامل ثابت، بتتلف عشان تظبطي الزاوية. شكلها هادي وتنفع للحمام أو التسريحة." },
      { id: "sponge", icon: "sponge", ar: "إسفنجة", en: "Sponge", photo: "assets/photos/bathroom/sponge.jpg",
        short: "إسفنجة طرية للاستحمام، بتعمل رغوة كتير.",
        long: "إسفنجة ناعمة على الجلد وبتعمل رغوة بسهولة. بتنشف بسرعة، وتنفع لكل أفراد البيت." },
      { id: "toilet", icon: "toilet", ar: "مرحاض", en: "Toilet", photo: "assets/photos/bathroom/toilet.jpg",
        short: "مرحاض بتصميم عملي، بيوفر مية وسهل في التنضيف.",
        long: "مرحاض بشكل بسيط وأطراف ناعمة، فالتنضيف بيبقى أسهل. نظام الصرف بيوفر في استهلاك المية." }
    ]
  },
  {
    id: "storage", num: 5, floor: "first", icon: "drawer-unit",
    ar: "تخزين غرفة المعيشة", en: "Living room storage",
    about: "أدراج ورفوف تخلّي أوضة المعيشة مترتبة.",
    items: [
      { id: "drawer-unit", icon: "drawer-unit", ar: "وحدة أدراج", en: "Drawer Unit", photo: "assets/photos/storage/drawer-unit.jpg",
        short: "وحدة أدراج واطية، تشيل حاجات كتير وتتحط تحت التلفزيون.",
        long: "وحدة أدراج بأدراج واسعة بتفتح بنعومة. تنفع تحت التلفزيون أو جنب الكنبة، وتخبّي الكراكيب." },
      { id: "book", icon: "book", ar: "كتب", en: "Books", photo: "assets/photos/storage/book.jpg",
        short: "كتب وديكورات صغيرة تكمّل شكل الرفوف.",
        long: "مجموعة كتب وإكسسوارات بتتحط على الرفوف ووحدات الأدراج، عشان المكان يبان مترتب وفيه روح." }
    ]
  },
  {
    id: "children", num: 6, floor: "first", icon: "building-blocks",
    ar: "أطفال إيكيا", en: "Children's IKEA",
    about: "ألعاب وأثاث للأطفال، آمنة وبألوان مبهجة.",
    items: [
      { id: "building-blocks", icon: "building-blocks", ar: "مكعبات ألعاب", en: "Building Blocks", photo: "assets/photos/children/building-blocks.jpg",
        short: "مكعبات بتتركب في بعض، بتنمّي الخيال عند الأطفال.",
        long: "مكعبات ملونة بتتركب وتتفك بسهولة، أطرافها ناعمة وآمنة. بتساعد الطفل يبني ويتخيل ويلعب مع صحابه." }
    ]
  },
  {
    id: "restaurant", num: 7, floor: "first", icon: "restaurant",
    ar: "مطعم إيكيا", en: "IKEA Restaurant",
    about: "استراحة وسط الجولة: أكل خفيف ومشروبات.",
    items: [
      { id: "food", icon: "restaurant", ar: "أكل ومشروبات", en: "Food & drinks", photo: "assets/photos/restaurant/food.jpg",
        short: "وجبات خفيفة ومشروبات سخنة وساقعة، تريّحي فيها وتكمّلي.",
        long: "مكان هادي تقعدي فيه وسط الجولة. فيه وجبات خفيفة وحلويات ومشروبات سخنة وساقعة، وأماكن مناسبة للعيلة." }
    ]
  },
  {
    id: "bedroom", num: 8, floor: "first", icon: "bed",
    ar: "غرف النوم", en: "Bedroom",
    about: "سراير ودواليب لأوضة نوم مريحة ومترتبة.",
    items: [
      { id: "bed", icon: "bed", ar: "سرير", en: "Bed", photo: "assets/photos/bedroom/bed.jpg",
        short: "سرير بتصميم بسيط ومتين، يناسب أي أوضة نوم.",
        long: "سرير بخطوط بسيطة وهيكل متين، وليه ضهر مريح للقعدة. يناسب أوض النوم الصغيرة والكبيرة." },
      { id: "wardrobe", icon: "wardrobe", ar: "خزانة", en: "Wardrobe", photo: "assets/photos/bedroom/wardrobe.jpg",
        short: "دولاب بضلفتين ومساحة كبيرة للهدوم.",
        long: "دولاب بضلفتين، جواه رفوف ومكان للشماعات. بيشيل هدوم كتير ويخلّي الأوضة مترتبة." }
    ]
  },
  {
    id: "living", num: 9, floor: "first", icon: "armchair",
    ar: "غرف المعيشة", en: "Living room",
    about: "كراسي وأثاث مريح للقعدة مع العيلة والضيوف.",
    items: [
      { id: "armchair", icon: "armchair", ar: "كرسي", en: "Armchair", photo: "assets/photos/living/armchair.jpg",
        short: "كرسي فوتيه مريح للقراية والقعدة الطويلة.",
        long: "كرسي فوتيه قعدته واسعة وضهره مريح. ينفع ركن قراية أو جنب الكنبة في أوضة المعيشة." }
    ]
  }
];

/* البورد: صورة المجسم بتاعتك (board-3d) وعليها دبابيس
   - image = مقاس الصورة بالبكسل
   - كل لوحة ليها crop = [x, y, عرض, طول] = الجزء اللي بيظهر منها في الصفحة
   - كل دبوس: القسم اللي بيفتحه + مكانه على الصورة [x, y] بالبكسل
   - note = سطر بيظهر في اللوحة اللي بتطلع من تحت (اختياري) */
const BOARD = {
  image: "assets/source/board-3d.jpeg",
  size: [1206, 581],
  views: [
    {
      id: "floors", ar: "لوحة الأدوار", en: "Floor directory",
      crop: [80, 45, 385, 415],
      pins: [
        { id: "storage",      at: [118, 104] },
        { id: "children",     at: [118, 162] },
        { id: "restaurant",   at: [118, 212] },
        { id: "bed-textiles", at: [114, 330] },
        { id: "kitchen",      at: [114, 376] }
      ]
    },
    {
      id: "hanging", ar: "اللوحة المعلقة", en: "Hanging sign · GATE 2",
      crop: [540, 135, 575, 220],
      pins: [
        { id: "kitchen",      at: [770, 180] },
        { id: "bed-textiles", at: [928, 168], note: "الوسادة (Pillow) منتج جوه قسم مفروشات السرير." }
      ]
    }
  ]
};

/* =========================================================
   الماب (توزيع تصوري) — نفس الشكل في الدورين، والسلم والمصعد في نفس المكان
   rect = [x, y, عرض, طول] ، door = باب المساحة ، node = نقطة الممر اللي قدام الباب
   ========================================================= */
const MAP = {
  size: [360, 470],
  outline: [8, 8, 344, 420],
  gate: [180, 428],                 // GATE 2 (في الدور الأرضي بس)
  /* نقط الممرات: المسار بيمشي عليها بس */
  nodes: {
    aL: [30, 160], a94: [94, 160], a108: [108, 160], aC: [180, 160], a266: [266, 160], aR: [330, 160],
    bL: [30, 300], b86: [86, 300], bC: [180, 300], b228: [228, 300], b252: [252, 300], b282: [282, 300], bR: [330, 300],
    gS: [180, 372], g: [180, 410]
  },
  edges: [
    ["aL", "a94"], ["a94", "a108"], ["a108", "aC"], ["aC", "a266"], ["a266", "aR"],
    ["bL", "b86"], ["b86", "bC"], ["bC", "b228"], ["b228", "b252"], ["b252", "b282"], ["b282", "bR"],
    ["aL", "bL"], ["aR", "bR"], ["aC", "bC"], ["bC", "gS"], ["gS", "g"]
  ],
  /* المساحات في كل دور */
  slots: {
    T1: { rect: [8, 8, 172, 136],  door: [94, 144],  node: "a94" },
    T2: { rect: [180, 8, 172, 136], door: [266, 144], node: "a266" },
    M1: { rect: [52, 176, 112, 108], door: [108, 176], node: "a108" },
    M2: { rect: [196, 176, 112, 108], door: [252, 284], node: "b252" },
    B1: { rect: [8, 316, 156, 112], door: [86, 316],  node: "b86" },
    ST: { rect: [196, 316, 64, 112], door: [196, 372], node: "gS" },
    EL: { rect: [260, 316, 44, 112], door: [282, 316], node: "b282" },
    WC: { rect: [304, 316, 48, 112], door: [328, 316], node: "bR" }
  },
  /* مين في أنهي مساحة */
  ground: { T1: "kitchen", T2: "bed-textiles", M1: "lighting", M2: "bathroom", B1: "mosque", ST: "stairs", EL: "elevator", WC: "restroom" },
  first:  { T1: "storage", T2: "children", M1: "restaurant", M2: "bedroom", B1: "living", ST: "stairs", EL: "elevator", WC: "restroom" }
};

/* خدمات في الدورين */
const SERVICES = [
  { id: "stairs",   icon: "stairs",   ar: "سلم",       en: "Stairs" },
  { id: "elevator", icon: "elevator", ar: "مصعد",      en: "Elevator" },
  { id: "restroom", icon: "restroom", ar: "دورة مياه", en: "Restroom" },
  { id: "mosque",   icon: "mosque",   ar: "مسجد",      en: "Mosque", floor: "ground" }
];
