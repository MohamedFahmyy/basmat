export type Category = {
  slug: string;
  nameAr: string;
  nameEn: string;
};

export type Product = {
  slug: string;
  nameAr: string;
  nameEn: string;
  category: string;
  retail: string[];
  horeca: string[];
  image: string;
  featured?: boolean;
};

export const CONTACT = {
  whatsappUrl: "https://wa.me/000000000000",
  whatsappDisplay: "+000 0000 0000",
  phoneHref: "tel:+000000000000",
  phoneDisplay: "+000 0000 0000",
  email: "info@example.com",
  emailHref: "mailto:info@example.com",
  instagramUrl: "https://instagram.com/",
  xUrl: "https://x.com/",
  developerName: "Mohamed Fahmy",
  developerUrl: "https://wa.me/201112194828",
} as const;

export const CATEGORIES: Category[] = [
  { slug: "spices", nameAr: "بهارات مفردة", nameEn: "Single Spices" },
  { slug: "blends", nameAr: "خلطات وتوابل", nameEn: "Blends & Seasonings" },
  { slug: "herbs", nameAr: "أعشاب مجففة", nameEn: "Dried Herbs" },
  { slug: "seeds", nameAr: "حبوب وبذور", nameEn: "Seeds & Nuts" },
  { slug: "legumes", nameAr: "بقوليات وحبوب", nameEn: "Legumes & Grains" },
  { slug: "breadcrumbs", nameAr: "بقسماط", nameEn: "Bread Crumbs" },
  { slug: "sauces", nameAr: "صلصات ومخللات", nameEn: "Sauces & Pickles" },
  { slug: "pantry", nameAr: "عسل وملح ومؤونة", nameEn: "Honey, Salt & Pantry" },
  { slug: "sets", nameAr: "أطقم", nameEn: "Sets & Gift Boxes" },
];

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category]),
);

const FEATURED_SLUGS = new Set<string>([
  "cumin-powder",
  "black-pepper-powder",
  "kabsa-seasoning",
  "chicken-shawarma",
  "cardamom-jumbo",
  "bread-crumbs-golden",
]);

export const FEATURED_ORDER = [
  "cumin-powder",
  "black-pepper-powder",
  "kabsa-seasoning",
  "chicken-shawarma",
  "cardamom-jumbo",
  "bread-crumbs-golden",
] as const;

function toSlug(nameEn: string): string {
  return nameEn
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\//g, " ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

function product(
  nameAr: string,
  nameEn: string,
  category: string,
  retail: string[],
  horeca: string[],
): Product {
  const slug = toSlug(nameEn);
  const item: Product = {
    slug,
    nameAr,
    nameEn,
    category,
    retail,
    horeca,
    image: `/products/${slug}.png`,
  };
  if (FEATURED_SLUGS.has(slug)) {
    item.featured = true;
  }
  return item;
}

// Note: Product photos should be shot on a plain background, product centred, same crop for every pack.
export const PRODUCTS: Product[] = [
  // Single Spices (24)
  product("هيل حب جامبو", "Cardamom Jumbo", "spices", ["80 GM"], ["1 KG"]),
  product("هيل حب ممتاز", "Cardamom Excellent", "spices", ["80 GM"], ["1 KG"]),
  product("هيل حب", "Cardamom Whole", "spices", ["35 GM"], []),
  product("هيل ناعم", "Cardamom Powder", "spices", ["30 GM", "35 GM"], []),
  product("كزبرة ناعمة فاخرة", "Coriander Powder (Super)", "spices", ["75 GM", "200 GM", "40 GM"], ["1 KG"]),
  product("كزبرة حب فاخرة", "Coriander Seeds (Super)", "spices", ["60 GM"], ["1 KG"]),
  product("كمون ناعم", "Cumin Powder", "spices", ["70 GM", "200 GM", "40 GM"], ["1 KG"]),
  product("كمون حب", "Cumin Seeds", "spices", ["70 GM", "35 GM"], ["1 KG"]),
  product("فلفل أسود ناعم", "Black Pepper Powder", "spices", ["80 GM", "150 GM", "250 GM", "35 GM", "40 GM"], ["1 KG"]),
  product("فلفل أسود حب", "Black Pepper Whole", "spices", ["80 GM", "40 GM"], ["1 KG"]),
  product("فلفل أبيض ناعم", "White Pepper Powder", "spices", ["160 GM", "200 GM", "35 GM", "40 GM"], []),
  product("كركم ناعم", "Turmeric Powder", "spices", ["240 GM", "40 GM"], []),
  product("زنجبيل ناعم", "Ginger Powder", "spices", ["200 GM", "40 GM"], []),
  product("ثوم ناعم", "Garlic Powder", "spices", ["200 GM", "135 GM", "40 GM"], []),
  product("مسحوق البصل", "Onion Powder", "spices", ["200 GM", "40 GM"], []),
  product("فلفل أحمر حلو (بابريكا)", "Red Sweet Paprika Powder", "spices", ["100 GM", "200 GM", "40 GM"], []),
  product("بابريكا مدخنة", "Smoked Paprika Powder", "spices", ["40 GM"], []),
  product("مسحوق الفلفل الأحمر", "Red Chili Powder", "spices", ["200 GM", "40 GM"], []),
  product("فلفل أحمر مجروش", "Red Chili Crushed", "spices", ["40 GM"], []),
  product("دارسين ناعم", "Cassia Powder", "spices", ["35 GM"], []),
  product("قرنفل حب", "Cloves Whole", "spices", ["35 GM"], []),
  product("سماق", "Sumac", "spices", ["100 GM", "200 GM"], []),
  product("لومي ناعم", "Dried Lemon Powder", "spices", ["100 GM"], ["1 KG"]),
  product("لومي حب", "Dried Lemon Whole", "spices", ["200 GM", "400 GM"], ["1 KG"]),

  // Blends & Seasonings (28)
  product("بهارات مشكلة", "Mixed Spices Seasoning", "blends", ["70 GM", "40 GM"], ["1 KG"]),
  product("بهارات المسالا الهندية", "Mixed Spices Seasoning (Masala)", "blends", ["40 GM"], []),
  product("بهارات الكبسة", "Kabsa Seasoning", "blends", ["70 GM", "40 GM"], ["1 KG"]),
  product("بهار برياني ناعم", "Biryani Seasoning", "blends", ["90 GM", "250 GM", "40 GM"], ["1 KG"]),
  product("بهار برياني حب", "Biryani Seeds Whole", "blends", ["100 GM"], []),
  product("بهارات دجاج", "Chicken Seasoning", "blends", ["85 GM", "175 GM"], ["1 KG"]),
  product("بهارات الكاري", "Curry Seasoning", "blends", ["70 GM", "200 GM", "40 GM"], ["1 KG"]),
  product("بهارات لحم", "Meat Seasoning", "blends", ["40 GM", "70 GM", "240 GM"], ["1 KG"]),
  product("بهارات السمك", "Seafood Seasoning", "blends", ["80 GM", "200 GM", "40 GM"], ["1 KG"]),
  product("شاورما الدجاج", "Chicken Shawarma", "blends", ["210 GM", "40 GM"], []),
  product("شاورما اللحم", "Meat Shawarma", "blends", ["210 GM", "40 GM"], []),
  product("خلطة السلطة", "Salad Seasoning", "blends", ["100 GM"], []),
  product("خلطة مكسيكية", "Mexican Mix", "blends", ["210 GM"], []),
  product("الخلطة الإيطالية", "Italian Seasoning", "blends", ["130 GM", "30 GM"], []),
  product("البيتزا والمعكرونة", "Pizza & Pasta Seasoning", "blends", ["160 GM"], []),
  product("تتبيلة البطاطس", "Potato Seasoning", "blends", ["160 GM", "40 GM"], []),
  product("بهارات كاجون", "Cajun Seasoning", "blends", ["170 GM"], []),
  product("بهارات الكاجون (حار جداً)", "Cajun Seasoning Extra Spicy", "blends", ["200 GM"], []),
  product("خلطة البهارات السبع", "Seven Spices", "blends", ["230 GM", "40 GM"], []),
  product("بيري بيري", "Peri Peri Seasoning", "blends", ["240 GM"], []),
  product("بهارات تندوري", "Tandoori Seasoning", "blends", ["200 GM", "40 GM"], []),
  product("خلطة المشويات الشامية", "BBQ & Grills Seasoning", "blends", ["220 GM", "35 GM", "40 GM"], []),
  product("بهارات المندي", "Al Mandi Spices", "blends", ["220 GM", "40 GM"], []),
  product("بهارات مجبوس الدجاج الكويتي", "Kuwaiti Chicken Majbous Spices", "blends", ["40 GM"], []),
  product("تشريب دجاج", "Tashreeb Chicken", "blends", ["35 GM"], []),
  product("تشريب لحم", "Tashreeb Meat", "blends", ["35 GM"], []),
  product("بهارات الفاهيتا", "Fajita Seasoning", "blends", ["40 GM"], []),
  product("صفار زعفران", "Saffron Yellow Powder", "blends", ["40 GM"], []),

  // Dried Herbs (12)
  product("مردقوش مجفف", "Dried Marjoram", "herbs", ["30 GM"], ["0.500 KG"]),
  product("ورق نعناع مجروش", "Dried Mint Leaves", "herbs", ["45 GM", "20 GM"], ["0.500 KG"]),
  product("ملوخية مجففة", "Dried Molokhia Crushed", "herbs", ["50 GM"], ["0.500 KG"]),
  product("ملوخية مجففة ورق", "Dried Molokhia Leaves", "herbs", ["50 GM"], ["0.500 KG"]),
  product("ورق الغار", "Bay Leaves", "herbs", ["30 GM"], ["0.500 KG"]),
  product("شبت مجفف", "Dried Dill Leaves", "herbs", ["20 GM"], ["0.500 KG"]),
  product("روز ماري مجفف", "Dried Rosemary", "herbs", ["50 GM"], ["0.500 KG"]),
  product("ورق ريحان مجفف", "Dried Basil Leaves", "herbs", ["30 GM"], ["0.500 KG"]),
  product("كزبرة ورق مجففة", "Dried Coriander Leaves", "herbs", ["20 GM"], ["0.500 KG"]),
  product("حلبة ورق مجففة", "Dried Fenugreek Leaves", "herbs", ["20 GM"], ["0.500 KG"]),
  product("أوريغانو مجفف", "Dried Oregano", "herbs", ["60 GM", "30 GM", "15 GM"], []),
  product("زعتر أخضر", "Za'tar Powder", "herbs", ["200 GM"], []),

  // Seeds & Nuts (9)
  product("يانسون حب", "Aniseed Whole", "seeds", ["80 GM"], ["1 KG"]),
  product("يانسون ناعم", "Aniseed Powder", "seeds", ["80 GM"], ["1 KG"]),
  product("كراوية حب", "Caraway Seeds", "seeds", ["80 GM"], ["1 KG"]),
  product("شومر حب", "Fennel Seeds", "seeds", ["70 GM"], ["1 KG"]),
  product("حلبة حب", "Fenugreek Seeds", "seeds", ["140 GM"], ["1 KG"]),
  product("حبة البركة", "Kalonji Seeds", "seeds", ["35 GM"], []),
  product("صنوبر فاخر", "Pine Nuts (Super)", "seeds", ["45 GM"], []),
  product("حب شمسي سوبر", "Sunflower Seeds", "seeds", ["400 GM"], ["0.700 KG"]),
  product("ذرة حب", "Popcorn Seeds", "seeds", ["300 GM", "700 GM"], ["1 KG"]),

  // Legumes & Grains (16)
  product("جريش", "Jareesh (Whole Wheat)", "legumes", ["400 GM"], ["1 KG"]),
  product("ماش أحمر حب", "Red Mung Whole (Chowli)", "legumes", ["400 GM"], ["0.500 KG"]),
  product("فاصوليا عريضة", "Jumbo Lima Beans", "legumes", ["400 GM"], ["1 KG"]),
  product("فريكة سوبر", "Roasted Wheat (Freekeh)", "legumes", ["400 GM", "800 GM"], ["1 KG"]),
  product("عدس حب بني كندي", "Masoor Brown (Canadian)", "legumes", ["400 GM", "700 GM", "800 GM"], ["1 KG"]),
  product("ساجو حب", "Sago Seeds", "legumes", ["400 GM"], ["1 KG"]),
  product("عدس مجروش كندي فاخر", "Masoor Dal Red (Canadian)", "legumes", ["400 GM", "800 GM"], ["1 KG"]),
  product("عدس أخضر حب", "Masoor Whole Green", "legumes", ["450 GM", "800 GM"], ["1 KG"]),
  product("ترمس حب حلو", "Sweet Lupinus", "legumes", ["400 GM"], ["1 KG"]),
  product("ماش أخضر مجروش", "Mung Dal Green", "legumes", ["450 GM", "800 GM"], ["1 KG"]),
  product("ماش تور", "Toor Dal", "legumes", ["350 GM", "450 GM"], ["0.500 KG"]),
  product("ماش أصفر مجروش", "Mung Dal Yellow", "legumes", ["450 GM", "800 GM"], ["1 KG"]),
  product("ماش أبيض", "Urad Dal White", "legumes", ["350 GM", "450 GM"], ["1 KG"]),
  product("سميد تركي وسط", "Wheat Semolina Medium (Rava)", "legumes", ["450 GM", "800 GM"], ["1 KG"]),
  product("الكينوا البيضاء العضوية (بيرو)", "Organic White Quinoa (Peru)", "legumes", ["350 GM"], ["1 KG"]),
  product("فاصوليا حب بيضاء", "White Beans (Super)", "legumes", ["400 GM", "800 GM"], ["1 KG"]),

  // Bread Crumbs (3)
  product("بقسماط ذهبي ناعم", "Bread Crumbs (Golden)", "breadcrumbs", ["200 GM", "350 GM"], ["1 KG"]),
  product("بقسماط بالفلفل الحار", "Bread Crumbs Hot 'N' Spicy", "breadcrumbs", ["200 GM", "350 GM"], ["1 KG"]),
  product("بقسماط نخالة", "Bread Crumbs Wheat Bran", "breadcrumbs", ["200 GM", "350 GM"], ["1 KG"]),

  // Sauces & Pickles (10)
  product("شرائح فلفل هالبينو أخضر", "Green Jalapeño Slices", "sauces", [], []),
  product("شرائح فلفل هالبينو مشكلة", "Mixed Jalapeño Slices", "sauces", [], []),
  product("شرائح فلفل هالبينو أحمر", "Red Jalapeño Slices", "sauces", [], []),
  product("صلصة الباربكيو الحارة", "BBQ Chili Sauce", "sauces", [], []),
  product("صلصة التمر الهندي الحارة", "Tamarind Chili Sauce", "sauces", [], []),
  product("صلصة أجار المانجو (مخلل)", "Mango Pickle Sauce", "sauces", [], []),
  product("معجون تمر هندي (صبار)", "Tamarind Paste", "sauces", [], []),
  product("شطة حارة", "Hot Sauce", "sauces", [], []),
  product("صلصة الفلفل الأحمر الحارة", "Red Hot Chili Sauce", "sauces", [], []),
  product("صلصة الفلفل الأخضر الحارة", "Green Hot Chili Sauce", "sauces", [], []),

  // Honey, Salt & Pantry (12)
  product("عسل الزهور", "Multi-Flower Honey", "pantry", [], []),
  product("عسل الأكاسيا", "Acacia Honey", "pantry", [], []),
  product("عسل زهرة البرتقال", "Orange Blossom Honey", "pantry", [], []),
  product("ملح الهيمااليا", "Himalayan Salt", "pantry", [], []),
  product("ملح بحري", "Sea Salt", "pantry", [], []),
  product("زعفران أسباني", "Spanish Saffron", "pantry", [], []),
  product("مستكة يوناني", "Chios Mastic Gum (Greek)", "pantry", [], []),
  product("تمر هندي (صبار)", "Tamarind", "pantry", [], []),
  product("أرز بسمتي مطحون", "Basmati Rice Powder", "pantry", ["500 GM"], []),
  product("جوز هند مبشور", "Grated Desiccated Coconut", "pantry", ["500 GM"], []),
  product("دقيق حمص ناعم (نخي)", "Gram Flour", "pantry", ["500 GM"], []),
  product("سكر أبيض مطحون", "White Sugar Powder", "pantry", ["500 GM"], []),

  // Sets & Gift Boxes (4)
  product("بهارات الكشتة", "Kashta Set", "sets", ["150 GM"], []),
  product("روعة الكاري", "Curry Delight Set", "sets", ["150 GM"], []),
  product("أساسيات المطبخ", "Kitchen Essentials Set", "sets", ["150 GM"], []),
  product("بهارات خليجية", "Khaleeji Set", "sets", ["150 GM"], []),
];

export const FEATURED_PRODUCTS: Product[] = FEATURED_ORDER.map((slug) =>
  PRODUCTS.find((item) => item.slug === slug),
).filter((item): item is Product => Boolean(item));
