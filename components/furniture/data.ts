export type FurnitureProduct = {
  id: number;
  title: string;
  category: string;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: string;
  reviews: number;
  badge?: string;
  description: string;
  material: string;
  dimensions: string;
};

export const categories = [
  { id: "living", title: "مبلمان و نشیمن", en: "LIVING", image: "/furniture/sofa.webp", count: "۱۲ مدل" },
  { id: "dining", title: "میز و صندلی", en: "DINING", image: "/furniture/dining.webp", count: "۱۸ مدل" },
  { id: "storage", title: "کنسول و کمد", en: "STORAGE", image: "/furniture/sideboard.webp", count: "۹ مدل" },
  { id: "accent", title: "صندلی و دکور", en: "ACCENT", image: "/furniture/chair.webp", count: "۲۴ مدل" },
];

export const products: FurnitureProduct[] = [
  { id: 101, title: "مبل راحتی آوید؛ سه‌نفره", category: "living", categoryLabel: "مبلمان", price: 28900000, oldPrice: 32900000, image: "/furniture/sofa.webp", rating: "۴.۹", reviews: 28, badge: "پرفروش", description: "فرم نرم و متعادل، پارچه بافت‌دار و پایه‌های چوبی؛ برای نشیمنی که قرار است هر روز از آن لذت ببرید.", material: "چوب راش، فوم HR و پارچه بوکله", dimensions: "۲۲۰ × ۹۰ × ۸۲ سانتی‌متر" },
  { id: 102, title: "میز ناهارخوری رستا", category: "dining", categoryLabel: "ناهارخوری", price: 19400000, oldPrice: 21900000, image: "/furniture/dining.webp", rating: "۴.۸", reviews: 16, badge: "۱۲٪ تخفیف", description: "میز ناهارخوری با صفحه‌ای از چوب گردو و گوشه‌های نرم؛ مناسب دورهمی‌های روزمره و مهمانی‌های طولانی.", material: "روکش طبیعی گردو و چوب راش", dimensions: "۱۸۰ × ۹۰ × ۷۶ سانتی‌متر" },
  { id: 103, title: "کنسول چوبی هیراد", category: "storage", categoryLabel: "کنسول", price: 12700000, image: "/furniture/sideboard.webp", rating: "۴.۷", reviews: 12, badge: "تازه رسیده", description: "کنسولی با خطوط عمودی ظریف و فضای ذخیره‌سازی کاربردی؛ یک نقطه کانونی گرم برای ورودی یا نشیمن.", material: "چوب بلوط با پوشش مات", dimensions: "۱۶۰ × ۴۲ × ۷۸ سانتی‌متر" },
  { id: 104, title: "صندلی تک‌نفره ماهور", category: "accent", categoryLabel: "صندلی", price: 9900000, oldPrice: 11200000, image: "/furniture/chair.webp", rating: "۴.۹", reviews: 31, description: "یک صندلی آرام و خوش‌فرم با دسته‌های چوبی پیوسته و نشیمن عمیق؛ برای گوشه مطالعه یا کنار پنجره.", material: "چوب گردو، فوم سرد و پارچه کتان", dimensions: "۸۲ × ۸۰ × ۷۶ سانتی‌متر" },
  { id: 105, title: "ست میز جلو مبلی آبان", category: "living", categoryLabel: "میز جلو مبلی", price: 6800000, image: "/furniture/sideboard.webp", rating: "۴.۶", reviews: 9, description: "دو میز با ارتفاع متفاوت و فرم ارگانیک که در کنار هم یا جداگانه قابل استفاده‌اند.", material: "چوب طبیعی با روغن گیاهی", dimensions: "قطر ۷۰ و ۵۰ سانتی‌متر" },
  { id: 106, title: "میز غذاخوری نوا", category: "dining", categoryLabel: "ناهارخوری", price: 23800000, image: "/furniture/dining.webp", rating: "۴.۸", reviews: 14, description: "تناسب دقیق میان ضخامت صفحه و پایه‌ها، با ظرفیت شش نفر و پرداختی مقاوم برای استفاده روزانه.", material: "چوب بلوط و پوشش مقاوم", dimensions: "۲۰۰ × ۹۵ × ۷۶ سانتی‌متر" },
  { id: 107, title: "مبل تک‌نفره آوین", category: "living", categoryLabel: "مبلمان", price: 11600000, image: "/furniture/chair.webp", rating: "۴.۷", reviews: 18, description: "حجمی جمع‌وجور با تکیه‌گاه راحت و پارچه‌ای لطیف؛ انتخابی مناسب برای فضاهای کوچک‌تر.", material: "چوب راش و پارچه نانو", dimensions: "۸۰ × ۸۵ × ۸۰ سانتی‌متر" },
  { id: 108, title: "بوفه چوبی آرتا", category: "storage", categoryLabel: "بوفه", price: 15900000, oldPrice: 17600000, image: "/furniture/sideboard.webp", rating: "۴.۸", reviews: 7, badge: "انتخاب طراح", description: "ترکیب فضای باز و بسته برای نمایش اشیای دوست‌داشتنی و نگهداری وسایل روزمره.", material: "روکش بلوط و شیشه سکوریت", dimensions: "۱۳۰ × ۴۰ × ۱۷۰ سانتی‌متر" },
];

export const formatToman = (value: number) => `${value.toLocaleString("fa-IR")} تومان`;
