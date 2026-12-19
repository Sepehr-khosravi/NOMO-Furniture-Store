
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
} from "lucide-react";

import AuthShell from "@/components/auth/AuthShell";
import {
  clearPendingRegistration,
  completeRegistration,
  createSession,
  DEMO_VERIFICATION_CODE,
  findUserByPhone,
  getPendingRegistration,
  normalizeDigits,
  normalizePhone,
} from "@/components/auth/localAuth";

export default function VerifyPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const phone = searchParams.get("phone") ?? "";
  const mode = searchParams.get("mode");
  const isRegister = mode === "register";

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const normalized = normalizePhone(phone);

    const validPhone = /^09\d{9}$/.test(normalized);
    const validMode = mode === "login" || mode === "register";

    if (!validPhone || !validMode) {
      router.replace("/login");
      return;
    }

    if (mode === "register" && !getPendingRegistration()) {
      router.replace("/register");
      return;
    }

    if (mode === "login" && !findUserByPhone(normalized)) {
      router.replace("/login");
      return;
    }

    setReady(true);
  }, [phone, mode, router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const normalizedCode = normalizeDigits(code).replace(/\D/g, "");

    if (normalizedCode.length !== 6) {
      setError("کد تأیید باید ۶ رقم باشد.");
      return;
    }

    if (normalizedCode !== DEMO_VERIFICATION_CODE) {
      setError("کد واردشده صحیح نیست.");
      return;
    }

    setLoading(true);

    try {
      const normalizedPhone = normalizePhone(phone);

      if (isRegister) {
        const pending = getPendingRegistration();

        if (!pending) {
          setError("اطلاعات ثبت‌نام پیدا نشد. دوباره ثبت‌نام کنید.");
          setLoading(false);
          return;
        }

        const user = completeRegistration(pending);
        clearPendingRegistration();
        createSession(user);
      } else {
        const user = findUserByPhone(normalizedPhone);

        if (!user) {
          setError("حساب کاربری پیدا نشد. دوباره وارد شوید.");
          setLoading(false);
          return;
        }

        createSession(user);
      }

      setVerified(true);

      window.setTimeout(() => {
        router.replace("/");
      }, 900);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "مشکلی در تأیید حساب رخ داد."
      );
      setLoading(false);
    }
  }

  if (!ready) {
    return (
      <main
        dir="rtl"
        className="grid min-h-screen place-items-center bg-[#f5f2eb]"
      >
        <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#d9d5c9] border-t-[#29372b]" />
      </main>
    );
  }

  return (
    <AuthShell
      eyebrow="تأیید هویت"
      title={verified ? "حساب شما آماده است." : "یک قدم تا ورود."}
      description={
        verified
          ? "تأیید با موفقیت انجام شد. در حال انتقال به فروشگاه هستیم."
          : "کد شش‌رقمی را وارد کنید تا حساب شما تأیید شود."
      }
    >
      {verified ? (
        <div className="py-8 text-center">
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-[#e8eee5] text-[#526b4c]">
            <CheckCircle2 size={38} strokeWidth={1.5} />
          </div>
          <h2 className="text-xl font-semibold text-[#29372b]">
            تأیید با موفقیت انجام شد
          </h2>
          <p className="mt-3 text-sm text-[#858579]">
            به تجربه‌ی خرید نُما خوش آمدید.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-xl border border-[#e8e4da] bg-[#f8f6f0] p-4">
            <div className="mb-2 flex items-center gap-2 text-xs text-[#858579]">
              <ShieldCheck size={15} className="text-[#718267]" />
              شماره‌ی ثبت‌شده
            </div>
            <p
              dir="ltr"
              className="text-left text-base font-semibold tracking-wider text-[#29372b]"
            >
              {phone}
            </p>
          </div>

          <div>
            <label
              htmlFor="verification-code"
              className="mb-3 block text-sm font-medium text-[#3d4439]"
            >
              کد تأیید شش‌رقمی
            </label>

            <div className="flex h-16 items-center gap-3 rounded-xl border border-[#e4e1d7] bg-[#faf9f5] px-4 transition focus-within:border-[#687b60] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#687b60]/10">
              <KeyRound size={19} className="shrink-0 text-[#929487]" />
              <input
                id="verification-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                dir="ltr"
                autoFocus
                value={code}
                onChange={(event) =>
                  setCode(
                    normalizeDigits(event.target.value)
                      .replace(/\D/g, "")
                      .slice(0, 6)
                  )
                }
                placeholder="••••••"
                className="w-full bg-transparent text-center text-2xl font-semibold tracking-[0.55em] text-[#29372b] outline-none placeholder:text-[#c7c5ba]"
              />
            </div>

            <p className="mt-3 text-xs leading-6 text-[#929286]">
              در نسخه‌ی آزمایشی، کد تأیید ثابت است:
              <span className="mx-1 font-bold tracking-widest text-[#526b4c]" dir="ltr">
                ۱۲۳۴۵۶
              </span>
            </p>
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
            {loading ? "در حال تأیید..." : "تأیید و ورود به فروشگاه"}
            {!loading && (
              <ArrowLeft
                size={17}
                className="transition-transform group-hover:-translate-x-1"
              />
            )}
          </button>

          <Link
            href={isRegister ? "/register" : "/login"}
            className="flex items-center justify-center gap-2 text-sm text-[#858579] transition hover:text-[#29372b]"
          >
            <ArrowRight size={15} />
            بازگشت و ویرایش شماره
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
