
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpLeft, Phone, Sparkles } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import {
  findUserByPhone,
  isValidPhone,
  normalizePhone,
} from "@/components/auth/localAuth";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const normalized = normalizePhone(phone);

    if (!isValidPhone(normalized)) {
      setError("شماره موبایل واردشده معتبر نیست.");
      return;
    }

    const user = findUserByPhone(normalized);

    if (!user) {
      setError("حسابی با این شماره پیدا نشد. ابتدا ثبت‌نام کنید.");
      return;
    }

    setLoading(true);
    router.push(`/verify?phone=${encodeURIComponent(normalized)}&mode=login`);
  }

  return (
    <AuthShell
      eyebrow="ورود به حساب کاربری"
      title="دوباره خوش آمدید."
      description="برای ادامه‌ی تجربه‌ی خود در نُما، شماره موبایلی که با آن ثبت‌نام کرده‌اید را وارد کنید."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="phone"
            className="mb-3 block text-sm font-medium text-[#3d4439]"
          >
            شماره موبایل
          </label>

          <div className="group flex h-14 items-center gap-3 rounded-xl border border-[#e4e1d7] bg-[#faf9f5] px-4 transition focus-within:border-[#687b60] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#687b60]/10">
            <Phone
              size={18}
              className="shrink-0 text-[#929487] transition group-focus-within:text-[#52674d]"
            />

            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              dir="ltr"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="0912 345 6789"
              className="w-full bg-transparent text-left text-sm tracking-wider text-[#30372d] outline-none placeholder:text-[#b6b5aa]"
            />

            <span className="border-r border-[#e5e1d8] pr-3 text-xs text-[#9a9b90]">
              IR
            </span>
          </div>

          {error && (
            <p className="mt-3 text-xs leading-6 text-[#b34d40]">{error}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#29372b] px-5 text-sm font-medium text-white transition duration-300 hover:bg-[#3b4d3b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "در حال انتقال..." : "ادامه و دریافت کد"}
          {!loading && (
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
          )}
        </button>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-[#eeece5]" />
          <span className="text-[11px] text-[#aaa99e]">یا</span>
          <div className="h-px flex-1 bg-[#eeece5]" />
        </div>

        <p className="text-center text-sm text-[#77796f]">
          هنوز عضو نُما نیستید؟{" "}
          <Link
            href="/register"
            className="font-semibold text-[#52674d] underline decoration-[#b6c0ad] underline-offset-4 transition hover:text-[#29372b]"
          >
            ساخت حساب جدید
          </Link>
        </p>
      </form>

      <div className="mt-7 flex items-start gap-3 rounded-xl bg-[#f4f2eb] p-4">
        <Sparkles size={17} className="mt-0.5 shrink-0 text-[#a58b6a]" />
        <p className="text-xs leading-6 text-[#858579]">
          با ورود به حساب خود می‌توانید تجربه‌ی خرید و اطلاعات کاربری‌تان را
          در این مرورگر ادامه دهید.
        </p>
      </div>
    </AuthShell>
  );
}
