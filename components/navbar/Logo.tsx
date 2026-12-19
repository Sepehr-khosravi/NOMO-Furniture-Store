import Link from "next/link";
import { Zap } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" aria-label="الکترومارت، صفحه اصلی" className="group inline-flex shrink-0 items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-[15px] bg-[var(--brand)] text-[var(--ink)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <Zap size={21} fill="currentColor" strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-black tracking-[-.07em] text-[var(--ink)]">Electro<span className="text-[#7c982c]">Mart</span></span>
        <span className="mt-1.5 text-[8px] font-extrabold tracking-[.2em] text-[var(--muted)]">TECH FOR EVERY DAY</span>
      </span>
    </Link>
  );
}
