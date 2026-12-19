"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowUpLeft,
  Leaf,
} from "lucide-react";

const CART_KEY = "noma-cart";
const CART_EVENT = "noma-cart-updated";

type CartItem = {
  id?: number | string;
  quantity?: number;
  qty?: number;
};

type CartData = CartItem[] | {
  items?: CartItem[];
};

function getCartCount(): number {
  try {
    const savedCart = localStorage.getItem(CART_KEY);

    if (!savedCart) return 0;

    const parsed: CartData = JSON.parse(savedCart);

    const items: CartItem[] = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed.items)
        ? parsed.items
        : [];

    return items.reduce((total: number, item: CartItem) => {
      const quantity = Number(item.quantity ?? item.qty ?? 1);

      return total + (
        Number.isFinite(quantity) && quantity > 0
          ? quantity
          : 0
      );
    }, 0);
  } catch {
    return 0;
  }
}

export default function FurnitureNavbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const updateCartCount = useCallback(() => {
    setCartCount(getCartCount());
  }, []);

  useEffect(() => {
    updateCartCount();

    window.addEventListener("storage", updateCartCount);
    window.addEventListener(CART_EVENT, updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener(CART_EVENT, updateCartCount);
    };
  }, [updateCartCount]);

  return (
    <>
      <div className="wood-topline">
        <div className="wood-wrap wood-topline-inner" dir="rtl">
          <span>
            ارسال رایگان برای سفارش‌های بالای ۳۰ میلیون تومان
          </span>

          <span>
            ساخته‌شده با دقت؛ انتخاب‌شده برای سال‌ها
          </span>

          <span>
            مشاوره خرید:{" "}
            <b dir="ltr" className="inline-block">
              ۰۲۱-۸۸۸۸۸۸۸۸
            </b>
          </span>
        </div>
      </div>

      <header className="wood-header">
        <div className="wood-wrap wood-nav" dir="rtl">
          <Link
            href="/"
            className="wood-logo"
            aria-label="NŌMA - صفحه اصلی"
          >
            <span className="wood-logo-mark">
              <Leaf size={21} strokeWidth={1.7} />
            </span>

            <span className="wood-logo-content" dir="ltr">
              <b>NŌMA</b>
              <small>LIVING, NATURALLY</small>
            </span>
          </Link>

          <nav className="wood-links" dir="rtl">
            <Link href="/">خانه</Link>
            <Link href="/products">فروشگاه</Link>
            <a href="/#story">داستان ما</a>
            <a href="/#journal">مجله خانه</a>
          </nav>

          <div className="wood-nav-actions" dir="rtl">
            <Link className="wood-search" href="/products">
              <Search size={17} />
              <span>جست‌وجوی مبلمان و دکور</span>
              <kbd dir="ltr">⌘ K</kbd>
            </Link>

            <Link
              href="/cart"
              className="wood-icon-btn"
              aria-label={`سبد خرید، ${cartCount} محصول`}
            >
              <ShoppingBag size={19} />

              {cartCount > 0 && (
                <i dir="ltr" aria-live="polite">
                  {cartCount > 99
                    ? "۹۹+"
                    : cartCount.toLocaleString("fa-IR")}
                </i>
              )}
            </Link>

            <Link href="/dashboard" className="wood-account">
              حساب من
              <ArrowUpLeft size={15} />
            </Link>

            <button
              type="button"
              className="wood-menu-btn"
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              aria-expanded={open}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <div className="wood-mobile-menu" dir="rtl">
            <Link onClick={() => setOpen(false)} href="/">
              خانه
            </Link>

            <Link onClick={() => setOpen(false)} href="/products">
              فروشگاه
            </Link>

            <a href="/#story" onClick={() => setOpen(false)}>
              داستان ما
            </a>

            <Link onClick={() => setOpen(false)} href="/cart">
              سبد خرید
              {cartCount > 0 &&
                ` (${cartCount.toLocaleString("fa-IR")})`}
            </Link>

            <Link onClick={() => setOpen(false)} href="/dashboard">
              حساب من
            </Link>
          </div>
        )}
      </header>
    </>
  );
}