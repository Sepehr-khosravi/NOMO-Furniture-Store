"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import UserMenu from "./UserMenu";
import { Menu, ShoppingBag, X } from "lucide-react";
import { SearchBarWrapper } from "./SearchBarWrapper";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="em-header">
      <div className="em-topline">
        <div className="em-container flex min-h-8 items-center justify-between gap-4">
          <span><strong>انتخاب دقیق‌تر.</strong> خرید مطمئن‌تر.</span>
          <span className="hidden sm:inline">از بررسی محصول تا پیگیری سفارش، کنار شما هستیم.</span>
        </div>
      </div>
      <div className="em-container">
        <div className="em-header-main">
          <Logo />
          <div className="hidden xl:block"><NavLinks /></div>
          <div className="hidden min-w-0 items-center gap-3 lg:flex">
            <SearchBarWrapper />
            <Link href="/cart" aria-label="سبد خرید" className="em-header-action"><ShoppingBag size={18} /></Link>
            <UserMenu />
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/cart" aria-label="سبد خرید" className="em-header-action"><ShoppingBag size={18} /></Link>
            <SearchBarWrapper mobile />
            <button type="button" onClick={() => setIsOpen((value) => !value)} aria-label={isOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={isOpen} className="em-header-action">
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        <div className={`em-mobile-menu overflow-hidden transition-[max-height,opacity] duration-300 xl:hidden ${isOpen ? "max-h-[440px] opacity-100" : "max-h-0 border-t-0 py-0 opacity-0"}`}>
          <NavLinks mobile onNavigate={() => setIsOpen(false)} />
          <div className="mt-3"><UserMenu mobile /></div>
        </div>
      </div>
    </header>
  );
}
