"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  UserRound,
  MapPin,
  ShoppingBag,
  Heart,
  LogOut,
  ChevronLeft,
  ArrowLeft,
  Package,
  Leaf,
  Settings2,
} from "lucide-react";

import {
  getCurrentUser,
  logout as localLogout,
  type NomaUser,
} from "@/components/auth/localAuth";

export default function DashboardPage() {
  const [user, setUser] = useState<NomaUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUser = useCallback(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadUser();

    window.addEventListener("storage", loadUser);
    window.addEventListener("noma-auth-updated", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("noma-auth-updated", loadUser);
    };
  }, [loadUser]);

  const handleLogout = () => {
    localLogout();
    setUser(null);
  };

  if (isLoading) {
    return (
      <main dir="rtl" className="min-h-screen bg-[#f5f3ed] px-5 py-10">
        <div className="mx-auto max-w-6xl animate-pulse space-y-6">
          <div className="h-56 rounded-[2rem] bg-[#e8e7df]" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-[#e8e7df]"
              />
            ))}
          </div>

          <div className="h-64 rounded-[2rem] bg-[#e8e7df]" />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#f5f3ed] px-5"
      >
        <div className="w-full max-w-md rounded-[2rem] border border-[#e6e2d8] bg-[#fffefa] p-9 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9ede5] text-[#354735]">
            <UserRound size={26} />
          </div>

          <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-[#8b927f]">
            NŌMA ACCOUNT
          </p>

          <h1 className="mt-3 text-xl font-bold text-[#293529]">
            برای مشاهده حساب کاربری وارد شوید
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#85877c]">
            برای دسترسی به اطلاعات حساب، سفارش‌ها و علاقه‌مندی‌های خود ابتدا
            وارد حساب کاربری شوید.
          </p>

          <Link
            href="/login"
            className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#344534] px-7 text-sm font-semibold text-white transition hover:bg-[#263626]"
          >
            ورود به حساب
            <ArrowLeft size={16} />
          </Link>

          <p className="mt-5 text-xs text-[#99998d]">
            هنوز حساب ندارید؟{" "}
            <Link
              href="/register"
              className="font-bold text-[#52634c] transition hover:text-[#a17d5f]"
            >
              ثبت‌نام کنید
            </Link>
          </p>
        </div>
      </main>
    );
  }

  const initials = `${user.firstName?.charAt(0) || ""}${user.lastName?.charAt(0) || ""}`;

  const address =
    "address" in user && typeof user.address === "string"
      ? user.address
      : "";

  const cards = [
    {
      href: "/dashboard/orders",
      title: "سفارش‌های من",
      description: "مرور خریدها و وضعیت سفارش‌ها",
      icon: <ShoppingBag size={21} />,
      number: "01",
    },
    {
      href: "/dashboard/favorites",
      title: "علاقه‌مندی‌ها",
      description: "محصولاتی که برای بعد نگه داشته‌اید",
      icon: <Heart size={21} />,
      number: "02",
    },
    {
      href: "/cart",
      title: "سبد خرید",
      description: "محصولات انتخاب‌شده‌ی شما",
      icon: <Package size={21} />,
      number: "03",
    },
    {
      href: "/dashboard/profile",
      title: "اطلاعات حساب",
      description: "ویرایش مشخصات و نشانی",
      icon: <Settings2 size={21} />,
      number: "04",
    },
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f3ed] pb-20">
      <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-7 sm:pt-12 lg:px-8">

        {/* Topbar */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-bold tracking-[0.16em] text-[#344534]"
          >
            NŌMA<span className="text-[#b17b55]">.</span>
          </Link>

          <span className="text-[11px] font-medium text-[#929184]">
            فضای شخصی شما
          </span>
        </div>

        {/* Welcome section */}
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#344534] px-6 py-9 text-white sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -left-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-8 -top-16 h-56 w-56 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-[35%] h-64 w-64 rounded-full bg-[#a2a984]/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-lg font-bold">
                  {initials || "ن"}
                </div>

                <div>
                  <p className="text-[11px] text-[#c2c8b7]">
                    حساب کاربری NŌMA
                  </p>

                  <p
                    dir="ltr"
                    className="mt-1 text-right text-sm font-medium text-white/90"
                  >
                    {user.phoneNumber}
                  </p>
                </div>
              </div>

              <p className="text-xs font-medium tracking-wide text-[#c4c9b9]">
                خوش آمدید به فضای شخصی شما
              </p>

              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                سلام، {user.firstName}
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-7 text-[#d0d5c9]">
                از اینجا می‌توانید خریدها، علاقه‌مندی‌ها و اطلاعات حساب خود
                را مدیریت کنید.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex h-11 w-fit items-center gap-2 rounded-xl border border-white/20 px-4 text-xs font-semibold text-white/85 transition hover:border-white/50 hover:bg-white/10"
            >
              <LogOut size={15} />
              خروج از حساب
            </button>
          </div>

          <div className="relative z-10 mt-9 flex items-center gap-2 border-t border-white/10 pt-5 text-[11px] text-[#c4c9b9]">
            <Leaf size={14} />
            <span>
              فضایی برای انتخاب‌های ماندگار و زندگی آرام‌تر
            </span>
          </div>
        </section>

        {/* Quick access */}
        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#a17d5f]">
                YOUR SPACE
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#303b2e]">
                دسترسی سریع
              </h2>
            </div>

            <span className="text-xs text-[#9b9b8e]">
              مدیریت حساب
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-2xl border border-[#e7e3d9] bg-[#fffefa] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c9cdbd] hover:shadow-[0_14px_35px_rgba(54,65,48,0.07)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf0e8] text-[#455541] transition group-hover:bg-[#344534] group-hover:text-white">
                    {card.icon}
                  </div>

                  <span className="text-[10px] font-medium tracking-widest text-[#b8b5a9]">
                    {card.number}
                  </span>
                </div>

                <h3 className="mt-6 text-sm font-bold text-[#303b2e]">
                  {card.title}
                </h3>

                <p className="mt-2 min-h-10 text-[11px] leading-6 text-[#929184]">
                  {card.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-[#78836d]">
                  مشاهده
                  <ChevronLeft
                    size={14}
                    className="transition group-hover:-translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Account information */}
        <section className="mt-8 rounded-[1.8rem] border border-[#e7e3d9] bg-[#fffefa] p-6 sm:p-8">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#a17d5f]">
                ACCOUNT DETAILS
              </p>

              <h2 className="mt-2 text-lg font-bold text-[#303b2e]">
                اطلاعات حساب شما
              </h2>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf0e8] text-[#455541]">
              <UserRound size={19} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <InfoItem
              label="نام و نام خانوادگی"
              value={`${user.firstName} ${user.lastName}`}
            />

            <InfoItem
              label="شماره موبایل"
              value={user.phoneNumber}
              ltr
            />

            <InfoItem
              label="وضعیت شماره موبایل"
              value="تأیید شده"
            />

            <InfoItem
              label="آدرس"
              value={address || "هنوز آدرسی ثبت نشده"}
              icon={<MapPin size={15} />}
            />
          </div>

          <Link
            href="/dashboard/profile"
            className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#52634c] transition hover:text-[#a17d5f]"
          >
            ویرایش اطلاعات
            <ArrowLeft size={14} />
          </Link>
        </section>

        {/* Back to store */}
        <div className="mt-9 flex justify-center">
          <Link
            href="/"
            className="group flex items-center gap-2 text-xs font-semibold text-[#929184] transition hover:text-[#344534]"
          >
            بازگشت به فروشگاه
            <ChevronLeft
              size={15}
              className="transition group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </main>
  );
}

function InfoItem({
  label,
  value,
  icon,
  ltr,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
  ltr?: boolean;
}) {
  return (
    <div className="rounded-xl border border-[#eeece5] bg-[#f8f7f2] p-4">
      <p className="text-[10px] font-medium text-[#99998d]">
        {label}
      </p>

      <div className="mt-2 flex items-center gap-2">
        {icon && (
          <span className="text-[#8b987f]">
            {icon}
          </span>
        )}

        <p
          dir={ltr ? "ltr" : "rtl"}
          className="min-w-0 flex-1 truncate text-sm font-semibold text-[#374333]"
        >
          {value}
        </p>
      </div>
    </div>
  );
}