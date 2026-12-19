"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Headphones, PackageCheck } from "lucide-react";

type Banner = { id: number; url: string };

export default function HeroSection() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/banners", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Banner request failed");
        return response.json();
      })
      .then((data) => setBanners(Array.isArray(data.banners) ? data.banners.filter((item: Banner) => item?.url) : []))
      .catch((error) => { if (!controller.signal.aborted) console.warn("Banner request failed:", error); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  const move = (direction: -1 | 1) => {
    if (banners.length < 2) return;
    setIndex((current) => (current + direction + banners.length) % banners.length);
  };

  return (
    <section className="em-container em-hero-shell" aria-label="معرفی فروشگاه">
      <div className="em-hero">
        <div className="em-hero-copy" dir="rtl">
          <span className="em-hero-eyebrow">تجربه‌ای تازه در خرید دیجیتال</span>
          <h1 className="em-hero-title">انتخاب بهتر، با <span>اطلاعات دقیق‌تر.</span></h1>
          <p className="em-hero-description">محصولات دیجیتال را با جزئیات روشن بررسی کن، گزینه‌ها را کنار هم ببین و چیزی را انتخاب کن که واقعاً به کارت می‌آید.</p>
          <div className="em-hero-actions">
            <Link href="/products" className="em-button-primary">ورود به فروشگاه <ArrowLeft size={16} /></Link>
            <Link href="#categories" className="em-button-secondary">کشف دسته‌بندی‌ها</Link>
          </div>
          <div className="em-hero-note"><span /> از جستجو و مقایسه تا ثبت و پیگیری سفارش</div>
        </div>

        <div className="em-hero-art" aria-label="نمایی از هویت فروشگاه">
          {!loading && banners.length > 0 ? (
            <>
              {banners.map((banner, slideIndex) => (
                <img key={banner.id} src={banner.url} alt="پیشنهاد ویژه فروشگاه" className={`em-hero-banner transition-opacity duration-500 ${slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0"}`} fetchPriority={slideIndex === 0 ? "high" : "auto"} />
              ))}
              <div className="em-hero-banner-shade" />
              {banners.length > 1 && <div className="em-hero-controls">
                <button type="button" onClick={() => move(-1)} aria-label="بنر قبلی" className="em-hero-control"><ChevronRight size={17} /></button>
                <button type="button" onClick={() => move(1)} aria-label="بنر بعدی" className="em-hero-control"><ChevronLeft size={17} /></button>
              </div>}
            </>
          ) : (
            <div className="em-hero-art-inner">
              <div className="em-hero-monogram" aria-hidden="true">E.</div>
              <div className="em-hero-sticker one"><PackageCheck size={17} /> اطلاعات و مشخصات روشن</div>
              <div className="em-hero-sticker two"><Headphones size={17} /> همراهی در مسیر خرید</div>
              <span className="em-hero-index">ELECTROMART / 2026</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
