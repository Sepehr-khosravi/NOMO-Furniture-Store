"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

type SearchBarProps = { mobile?: boolean };

export default function SearchBar({ mobile = false }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const currentQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(currentQuery);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setQuery(currentQuery), [currentQuery]);
  useEffect(() => {
    if (!mobile || !isOpen) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [isOpen, mobile]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    router.push(`/search?q=${encodeURIComponent(value)}`);
    if (mobile) setIsOpen(false);
  };

  if (mobile) {
    return (
      <div className="relative">
        <button type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "بستن جستجو" : "باز کردن جستجو"} aria-expanded={isOpen} className="em-header-action">
          {isOpen ? <X size={18} /> : <Search size={18} />}
        </button>
        {isOpen && (
          <form onSubmit={handleSearch} className="absolute left-0 top-[calc(100%+13px)] z-[70] flex w-[min(88vw,370px)] items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[var(--shadow-raised)]">
            <Search size={17} className="mr-2 shrink-0 text-[var(--muted)]" />
            <input ref={inputRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام محصول یا دسته‌بندی..." autoComplete="off" className="h-10 min-w-0 flex-1 border-0 bg-transparent px-1 text-xs font-semibold text-[var(--ink)] outline-none placeholder:text-[var(--subtle)] focus:outline-none" />
            <button type="submit" className="h-10 rounded-xl bg-[var(--brand)] px-4 text-xs font-black text-[var(--ink)]">جستجو</button>
          </form>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSearch} className="relative w-48 xl:w-56">
      <Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--subtle)]" />
      <input ref={inputRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جستجوی محصولات..." autoComplete="off" className="h-11 w-full rounded-full border border-[var(--line)] bg-[var(--surface)] pl-10 pr-4 text-xs font-semibold text-[var(--ink)] outline-none transition placeholder:text-[var(--subtle)] hover:border-[#c4ceaa] focus:border-[var(--brand-strong)] focus:ring-4 focus:ring-[#c4e94b]/15" />
    </form>
  );
}
