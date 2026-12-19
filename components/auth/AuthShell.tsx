
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpLeft, Leaf, ShieldCheck } from "lucide-react";

type AuthShellProps = {
  title: string;
  description: string;
  children: ReactNode;
  eyebrow?: string;
};

export default function AuthShell({
  title,
  description,
  children,
  eyebrow = "به خانه‌ی نُما خوش آمدید",
}: AuthShellProps) {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f5f2eb] text-[#292d25] px-4 py-6 sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1440px] flex-col">
        <header className="flex items-center justify-between border-b border-[#dedbd1] pb-5">
          <Link href="/" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#29372b] text-[#f5f2eb] transition-transform group-hover:rotate-[-8deg]">
              <Leaf size={21} strokeWidth={1.6} />
            </span>
            <span>
              <span className="block text-[22px] font-semibold tracking-[0.16em]" dir="ltr">
                NŌMA
              </span>
              <span className="mt-0.5 block text-[10px] tracking-[0.25em] text-[#858579]" dir="ltr">
                LIVING, NATURALLY
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-[#74776c] transition hover:text-[#29372b]"
          >
            <ArrowRight size={16} />
            بازگشت به فروشگاه
          </Link>
        </header>

        <section className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-14">
          {/* Brand panel */}
          <div className="relative hidden min-h-[650px] overflow-hidden rounded-[28px] bg-[#29372b] p-10 text-[#f5f2eb] lg:flex lg:flex-col lg:justify-between xl:p-14">
            <div className="absolute -left-28 -top-28 h-[420px] w-[420px] rounded-full border border-white/10" />
            <div className="absolute -left-12 -top-12 h-[260px] w-[260px] rounded-full border border-white/10" />
            <div className="absolute -bottom-28 -right-20 h-[400px] w-[400px] rounded-full bg-[#a77b54]/15 blur-3xl" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-[#d2d2c4]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c4a47d]" />
                طراحی برای زندگی آرام‌تر
              </span>
            </div>

            <div className="relative z-10 max-w-xl">
              <p className="mb-5 text-sm tracking-wide text-[#c5b99f]">
                A HOME, A FEELING.
              </p>
              <h2 className="text-5xl font-medium leading-[1.5] xl:text-6xl">
                خانه جایی‌ست
                <br />
                برای حس کردن
                <br />
                <span className="text-[#c5a77f]">زیباییِ سادگی.</span>
              </h2>
              <p className="mt-7 max-w-md text-sm leading-8 text-[#d0d1c7]">
                با انتخاب‌هایی از جنس طبیعت، فضایی بسازید که هر روز
                بازگشتن به آن، حس خوبی داشته باشد.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-[#c0c2b7]">
              <span>Furniture · Objects · Living</span>
              <span dir="ltr">NŌMA © 2026</span>
            </div>

            <div className="pointer-events-none absolute bottom-28 left-12 h-32 w-32 rounded-full border border-[#c5a77f]/25" />
          </div>

          {/* Form panel */}
          <div className="mx-auto w-full max-w-[510px]">
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#8b765d]">
                <span className="h-px w-8 bg-[#a58b6a]" />
                {eyebrow}
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-[#29372b] sm:text-[38px]">
                {title}
              </h1>

              <p className="mt-3 text-sm leading-7 text-[#858579]">
                {description}
              </p>
            </div>

            <div className="rounded-[24px] border border-[#e7e2d7] bg-[#fffefa] p-6 shadow-[0_18px_60px_rgba(54,48,35,0.06)] sm:p-9">
              {children}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#929286]">
              <ShieldCheck size={15} />
              اطلاعات حساب شما فقط در همین مرورگر ذخیره می‌شود.
            </div>
          </div>
        </section>

        <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#dedbd1] py-5 text-xs text-[#99998d] sm:flex-row">
          <span>© ۲۰۲۶ نُما؛ فضایی برای زندگی بهتر.</span>
          <span>سادگی، ماندگار است.</span>
        </footer>
      </div>
    </main>
  );
}
