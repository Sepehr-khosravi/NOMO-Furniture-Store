"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Package, Search, ShoppingBag } from "lucide-react";

const tabs = [
  { title: "خانه", href: "/", icon: Home },
  { title: "فروشگاه", href: "/products", icon: Package },
  { title: "جستجو", href: "/search", icon: Search },
  { title: "سبد خرید", href: "/cart", icon: ShoppingBag },
  { title: "حساب", href: "/dashboard", icon: User },
];

export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav aria-label="ناوبری موبایل" dir="rtl" className="fixed bottom-0 right-0 left-0 z-50 border-t border-[var(--line)] bg-[rgba(255,254,249,.96)] backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex h-[68px] max-w-xl items-center justify-around px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          return (
            <Link key={tab.href} href={tab.href} aria-current={active ? "page" : undefined} className={`flex min-w-[54px] flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-2 text-[9px] font-extrabold transition ${active ? "text-[var(--ink)]" : "text-[var(--subtle)] hover:text-[var(--ink)]"}`}>
              <span className={`grid h-8 w-9 place-items-center rounded-xl transition ${active ? "bg-[var(--brand)] text-[var(--ink)]" : "bg-transparent"}`}><Icon size={18} strokeWidth={active ? 2.3 : 1.8} /></span>
              <span>{tab.title}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
