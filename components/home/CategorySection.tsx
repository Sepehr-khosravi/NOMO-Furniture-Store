"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Layers3 } from "lucide-react";

type Category = { id: number; name: string; slug: string };

export default function CategorySection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadCategories = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("/api/categories", { cache: "no-store", signal });
      if (!response.ok) throw new Error("Category request failed");
      const data = await response.json();
      const result = Array.isArray(data) ? data : data.categories ?? [];
      setCategories(Array.isArray(result) ? result : []);
    } catch (reason) {
      if (!signal?.aborted) { console.error("Category fetch error:", reason); setError(true); }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadCategories(controller.signal);
    return () => controller.abort();
  }, [loadCategories]);

  return (
    <section id="categories" className="em-container em-section">
      <div className="em-section-heading">
        <div><span className="em-section-kicker"><Layers3 size={14} /> مسیرت را پیدا کن</span><h2 className="em-section-title">از کجا شروع کنیم؟</h2><p className="em-section-description">دسته موردنظرت را انتخاب کن و مستقیم سراغ محصولات برو.</p></div>
        <Link href="/products" className="em-link">تمام محصولات <ArrowLeft size={15} /></Link>
      </div>

      {loading ? (
        <div className="em-category-grid">{Array.from({ length: 5 }, (_, i) => <div key={i} className="h-[142px] animate-pulse rounded-[20px] border border-[var(--line)] bg-[var(--surface)]" />)}</div>
      ) : error ? (
        <div className="em-panel flex flex-col items-center gap-3 px-5 py-8 text-center">
          <p className="text-sm font-bold text-[var(--muted)]">دسته‌بندی‌ها فعلاً بارگذاری نشدند.</p>
          <button type="button" onClick={() => void loadCategories()} className="rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#30392b]">تلاش دوباره</button>
        </div>
      ) : categories.length === 0 ? (
        <div className="em-panel px-5 py-8 text-center text-sm text-[var(--muted)]">هنوز دسته‌بندی‌ای برای نمایش ثبت نشده است.</div>
      ) : (
        <div className="em-category-grid">
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${encodeURIComponent(category.slug)}`} className="em-category-card">
              <span className="em-category-icon"><Layers3 size={19} strokeWidth={1.8} /></span>
              <span className="em-category-name">{category.name}</span>
              <span className="em-category-letter" aria-hidden="true">{category.name.slice(0, 1)}</span>
              <ArrowLeft className="em-category-arrow" size={17} />
              <span className="sr-only">مشاهده محصولات دسته {category.name}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
