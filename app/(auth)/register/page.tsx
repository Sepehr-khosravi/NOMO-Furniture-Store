
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, UserRound, Phone, Sparkles } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import {
  findUserByPhone,
  isValidPhone,
  normalizePhone,
  savePendingRegistration,
} from "@/components/auth/localAuth";

export default function RegisterPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (firstName.trim().length < 2 || lastName.trim().length < 2) {
      setError("نام و نام خانوادگی را به‌درستی وارد کنید.");
      return;
    }

    const normalized = normalizePhone(phone);

    if (!isValidPhone(normalized)) {
      setError("شماره موبایل واردشده معتبر نیست.");
      return;
    }

    if (findUserByPhone(normalized)) {
      setError("با این شماره قبلاً حساب ساخته شده است. وارد شوید.");
      return;
    }

    savePendingRegistration({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phoneNumber: normalized,
    });

    setLoading(true);
    router.push(
      `/verify?phone=${encodeURIComponent(normalized)}&mode=register`
    );
  }

  const inputClass =
    "h-14 w-full rounded-xl border border-[#e4e1d7] bg-[#faf9f5] px-4 text-sm text-[#30372d] outline-none transition placeholder:text-[#b6b5aa] focus:border-[#687b60] focus:bg-white focus:ring-4 focus:ring-[#687b60]/10";

  return (
    <AuthShell
      eyebrow="عضویت در نُما"
      title="حساب خود را بسازید."
      description="به دنیای انتخاب‌های طبیعی و طراحی ماندگار خوش آمدید. ساخت حساب فقط چند لحظه زمان می‌برد."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="firstName"
              className="mb-3 block text-sm font-medium text-[#3d4439]"
            >
              نام
            </label>
            <div className="relative">
              <UserRound
                size={17}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#929487]"
              />
              <input
                id="firstName"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="نام شما"
                autoComplete="given-name"
                className={`${inputClass} pr-11`}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="mb-3 block text-sm font-medium text-[#3d4439]"
            >
              نام خانوادگی
            </label>
            <input
              id="lastName"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              placeholder="نام خانوادگی"
              autoComplete="family-name"
              className={inputClass}
            />
          </div>
        </div>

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
          </div>
        </div>

        {error && (
          <p className="rounded-lg bg-[#fbefec] px-4 py-3 text-xs leading-6 text-[#b34d40]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#29372b] px-5 text-sm font-medium text-white transition duration-300 hover:bg-[#3b4d3b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "در حال انتقال..." : "ساخت حساب و ادامه"}
          {!loading && (
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
          )}
        </button>

        <p className="pt-1 text-center text-sm text-[#77796f]">
          قبلاً حساب ساخته‌اید؟{" "}
          <Link
            href="/login"
            className="font-semibold text-[#52674d] underline decoration-[#b6c0ad] underline-offset-4 transition hover:text-[#29372b]"
          >
            وارد حساب شوید
          </Link>
        </p>
      </form>

      <div className="mt-7 flex items-start gap-3 rounded-xl bg-[#f4f2eb] p-4">
        <Sparkles size={17} className="mt-0.5 shrink-0 text-[#a58b6a]" />
        <p className="text-xs leading-6 text-[#858579]">
          با ساخت حساب، اطلاعات شما برای استفاده‌ی بعدی در حافظه‌ی مرورگر
          ذخیره می‌شود.
        </p>
      </div>
    </AuthShell>
  );
}
