"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Flame } from "lucide-react";
import ProductCard from "./ProductCard";

type Product = {
  id: number; title: string; slug: string; price: number | string;
  offer?: number | string | null; images: string[]; count: number;
  isFeatured: boolean; isActive: boolean;
  category?: { id: number; name: string; slug: string } | null;
};

export default function PopularProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  const loadProducts = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("/api/products/popular", { cache: "no-store", signal });
      if (!response.ok) throw new Error("Popular products request failed");
      const data = await response.json();
      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (reason) {
      if (!signal?.aborted) { console.error(reason); setError(true); }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadProducts(controller.signal);
    return () => controller.abort();
  }, [loadProducts]);

  const scroll = (direction: -1 | 1) => railRef.current?.scrollBy({ left: direction * Math.max(260, railRef.current.clientWidth * .72), behavior: "smooth" });

  if (!loading && !error && products.length === 0) return null;

  return (
    <section className="em-container em-section" id="popular-products">
      <div className="em-section-heading">
        <div><span className="em-section-kicker"><Flame size={14} /> انتخاب‌های پرطرفدار</span><h2 className="em-section-title">بیشتر دیده‌شده‌ها</h2><p className="em-section-description">محصولاتی که در فروشگاه توجه بیشتری گرفته‌اند.</p></div>
        <div className="flex items-center gap-3">
          <Link href="/products?sort=popular" className="em-link">همه محصولات <ArrowLeft size={15} /></Link>
          <div className="hidden gap-1.5 sm:flex">
            <button type="button" onClick={() => scroll(1)} aria-label="محصولات بعدی" className="em-header-action !h-9 !w-9"><ChevronRight size={17} /></button>
            <button type="button" onClick={() => scroll(-1)} aria-label="محصولات قبلی" className="em-header-action !h-9 !w-9"><ChevronLeft size={17} /></button>
          </div>
        </div>
      </div>
      {error ? (
        <div className="em-panel flex flex-col items-center gap-3 px-5 py-9 text-center">
          <p className="text-sm font-bold text-[var(--muted)]">در حال حاضر دریافت محصولات محبوب ممکن نیست.</p>
          <button type="button" onClick={() => void loadProducts()} className="rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#30392b]">تلاش دوباره</button>
        </div>
      ) : (
        <div ref={railRef} dir="rtl" className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 sm:gap-4" style={{ scrollbarWidth: "none" }}>
          {loading ? Array.from({ length: 5 }, (_, i) => <div key={i} className="h-[320px] w-[190px] shrink-0 animate-pulse rounded-[20px] border border-[var(--line)] bg-[var(--surface)] sm:w-[225px]" />) : products.map((product) => <div key={product.id} className="w-[190px] shrink-0 snap-start sm:w-[225px]"><ProductCard product={product} /></div>)}
        </div>
      )}
    </section>
  );
}
