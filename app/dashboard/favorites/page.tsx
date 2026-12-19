"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Heart, RefreshCw } from "lucide-react";

import ProductCard from "@/components/home/ProductCard";
import ProductSkeleton from "@/components/home/ProductSkeleton";
import { getCurrentUser } from "@/components/auth/localAuth";
import { readUserData, saveUserData } from "@/components/auth/localData";

type Product = {
  id: number;
  title: string;
  slug: string;
  price: number | string;
  offer?: number | string | null;
  images: string[];
  description: string;
  count: number;
  purchaseCount: number;
  isFeatured: boolean;
  isActive: boolean;
  categoryId: number;
};

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const loadFavorites = useCallback(() => {
    const user = getCurrentUser();

    if (!user) {
      setAuthenticated(false);
      setFavorites([]);
      setLoading(false);
      return;
    }

    setAuthenticated(true);
    setFavorites(readUserData<Product>("favorites"));
    setLoading(false);
  }, []);

  useEffect(() => {
    loadFavorites();

    window.addEventListener("storage", loadFavorites);
    window.addEventListener("noma-auth-updated", loadFavorites);
    window.addEventListener("noma-local-data-updated", loadFavorites);

    return () => {
      window.removeEventListener("storage", loadFavorites);
      window.removeEventListener("noma-auth-updated", loadFavorites);
      window.removeEventListener("noma-local-data-updated", loadFavorites);
    };
  }, [loadFavorites]);

  const removeFavorite = (productId: number) => {
    const updated = favorites.filter((product) => product.id !== productId);

    setFavorites(updated);
    saveUserData("favorites", updated);
  };

  const handleRefresh = () => {
    setLoading(true);
    loadFavorites();
  };

  if (loading) {
    return (
      <main dir="rtl" className="min-h-screen bg-[#f5f3ed] px-5 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main dir="rtl" className="flex min-h-[65vh] items-center justify-center bg-[#f5f3ed] px-5">
        <div className="w-full max-w-md rounded-[2rem] border border-[#e7e3d9] bg-[#fffefa] p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9ede5] text-[#52634c]">
            <Heart size={23} />
          </div>

          <h1 className="mt-5 text-xl font-bold text-[#303b2e]">
            ابتدا وارد حساب خود شوید
          </h1>

          <p className="mt-2 text-sm leading-7 text-[#85877c]">
            برای مشاهده و مدیریت علاقه‌مندی‌ها باید وارد حساب کاربری‌تان شوید.
          </p>

          <Link
            href="/login?redirect=/dashboard/favorites"
            className="mt-6 inline-flex rounded-xl bg-[#344534] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263626]"
          >
            ورود به حساب
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f3ed]">
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-7 sm:pt-14">
        <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/dashboard"
              className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-[#85877c] transition hover:text-[#344534]"
            >
              <ArrowRight size={15} />
              داشبورد
            </Link>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e9ede5] text-[#52634c]">
                <Heart size={21} />
              </div>

              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#a17d5f]">
                  YOUR COLLECTION
                </span>
                <h1 className="mt-1 text-2xl font-bold text-[#303b2e] sm:text-3xl">
                  علاقه‌مندی‌های من
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#85877c]">
              {favorites.length.toLocaleString("fa-IR")} محصول ذخیره‌شده
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="flex h-10 items-center justify-center gap-2 rounded-xl border border-[#e7e3d9] bg-[#fffefa] px-4 text-xs font-semibold text-[#596451] transition hover:border-[#aab39f]"
          >
            <RefreshCw size={14} />
            بروزرسانی
          </button>
        </div>

        {favorites.length === 0 ? (
          <div className="rounded-[2rem] border border-[#e7e3d9] bg-[#fffefa] px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f1f0e9] text-[#a5a99a]">
              <Heart size={27} />
            </div>

            <h2 className="mt-5 text-lg font-bold text-[#303b2e]">
              هنوز محصولی ذخیره نکرده‌اید
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#85877c]">
              محصولات موردعلاقه‌تان را ذخیره کنید تا هر زمان خواستید به آن‌ها دسترسی داشته باشید.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-xl bg-[#344534] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263626]"
            >
              مشاهده محصولات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {favorites.map((product) => (
              <div key={product.id} className="relative">
                <ProductCard product={product} />

                <button
                  type="button"
                  aria-label="حذف از علاقه‌مندی‌ها"
                  onClick={() => removeFavorite(product.id)}
                  className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#fffefa]/95 text-[#a6533d] shadow-sm backdrop-blur transition hover:scale-105 hover:bg-[#a6533d] hover:text-white"
                >
                  <Heart size={17} className="fill-current" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}