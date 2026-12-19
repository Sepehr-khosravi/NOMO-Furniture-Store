"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, Layers3 } from "lucide-react";
import ProductCard from "./ProductCard";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type Category = {
  id: number;
  name: string;
  slug: string;
};

type Product = {
  id: number;
  title: string;
  slug: string;
  price: number | string;
  offer?: number | string | null;
  images: string[];
  count: number;
  isFeatured: boolean;
  isActive: boolean;
  category?: Category | null;
};

type CategoryWithProducts = Category & {
  products: Product[];
};

export default function CategoryProductsSection() {
  const [categoriesWithProducts, setCategoriesWithProducts] = useState<CategoryWithProducts[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const categoriesRes = await fetch("/api/categories", { cache: "no-store", signal });
      if (!categoriesRes.ok) throw new Error("Failed to fetch categories");
      const categoriesData = await categoriesRes.json();
      const categories = Array.isArray(categoriesData) ? categoriesData : categoriesData.categories ?? [];

      const productsRes = await fetch("/api/products?limit=100", { cache: "no-store", signal });
      if (!productsRes.ok) throw new Error("Failed to fetch products");
      const productsData = await productsRes.json();
      const products = productsData.products || [];

      const categoriesMap = new Map<number, CategoryWithProducts>();
      categories.forEach((cat: Category) => categoriesMap.set(cat.id, { ...cat, products: [] }));
      products.forEach((product: Product) => {
        if (product.category && categoriesMap.has(product.category.id)) {
          categoriesMap.get(product.category.id)!.products.push(product);
        }
      });
      setCategoriesWithProducts(Array.from(categoriesMap.values()).filter((cat) => cat.products.length > 0));
    } catch (err) {
      if (!signal?.aborted) {
        setError("خطا در دریافت اطلاعات");
        console.error(err);
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchData(controller.signal);
    return () => controller.abort();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="em-container em-section">
        <div className="em-section-heading">
          <Skeleton width={200} height={32} />
          <Skeleton width={100} height={20} />
        </div>
        
        <div className="space-y-8">
          {[...Array(3)].map((_, index) => (
            <div key={index}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <Skeleton width={150} height={24} />
                <Skeleton width={80} height={20} />
              </div>
              <div className="flex overflow-x-auto scrollbar-none gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-[220px] sm:w-[260px] shrink-0 bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                    <Skeleton height={180} />
                    <div className="p-4">
                      <Skeleton count={2} />
                      <Skeleton width={80} height={20} className="mt-2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="em-container em-section pt-4">
        <div className="em-panel flex flex-col items-center gap-3 px-5 py-9 text-center">
          <p className="text-sm font-bold text-[var(--muted)]">{error}</p>
          <button type="button" onClick={() => void fetchData()} className="rounded-full bg-[var(--brand)] px-5 py-2.5 text-xs font-black text-[var(--ink)] transition hover:bg-[var(--brand-strong)]">تلاش دوباره</button>
        </div>
      </div>
    );
  }

  if (categoriesWithProducts.length === 0) {
    return (
      <div className="w-full max-w-7xl mx-auto px-5 py-8 text-center">
        <p className="text-neutral-500">هیچ دسته‌بندی با محصول وجود ندارد</p>
      </div>
    );
  }

  return (
    <section className="em-container em-section">
      {/* Header */}
      <div className="em-section-heading">
        <div><span className="em-section-kicker"><Layers3 size={14} /> بر اساس نیاز شما</span><h2 className="em-section-title">محصولات هر دسته</h2><p className="em-section-description">برای بررسی بیشتر، دسته موردنظرتان را باز کنید.</p></div>
        <Link
          href="/products"
          className="text-sm font-semibold text-black hover:text-neutral-600 transition-colors"
        >
          مشاهده همه ←
        </Link>
      </div>

      {/* Categories with Products */}
      <div className="space-y-10">
        {categoriesWithProducts.map((category) => (
          <CategoryRow key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}

function CategoryRow({ category }: { category: CategoryWithProducts }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // نمایش 6 محصول به جای 3
  const displayProducts = category.products.slice(0, 6);

  const scrollToLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollToRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div>
      {/* Category Header */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-extrabold text-[var(--ink)] sm:text-lg">
          {category.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-neutral-500">
            {category.products.length} محصول
          </span>
          <Link
            href={`/products?category=${encodeURIComponent(category.slug)}`}
            className="text-xs font-medium text-neutral-500 hover:text-black transition-colors"
          >
            مشاهده همه
          </Link>
          {/* دکمه‌های اسکرول */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={scrollToRight}
              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors"
              aria-label="اسکرول به راست"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollToLeft}
              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors"
              aria-label="اسکرول به چپ"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Products - فقط یک ردیف */}
      <div
        ref={scrollRef}
        dir="rtl"
        className="
          flex overflow-x-auto scrollbar-none gap-4 
          pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6
        "
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {displayProducts.map((product) => (
          <div key={product.id} className="w-[190px] shrink-0 sm:w-[220px] md:w-[240px]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

