"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Loader2,
  MapPin,
  Phone,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import {
  getCurrentUser,
  type NomaUser,
} from "@/components/auth/localAuth";

type ProfileForm = {
  firstName: string;
  lastName: string;
  address: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<NomaUser | null>(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState<ProfileForm>({
    firstName: "",
    lastName: "",
    address: "",
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUser = () => {
      const currentUser = getCurrentUser();

      setUser(currentUser);

      if (currentUser) {
        setForm({
          firstName: currentUser.firstName || "",
          lastName: currentUser.lastName || "",
          address:
            "address" in currentUser &&
            typeof currentUser.address === "string"
              ? currentUser.address
              : "",
        });
      }

      setLoading(false);
    };

    loadUser();

    window.addEventListener("storage", loadUser);
    window.addEventListener("noma-auth-updated", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("noma-auth-updated", loadUser);
    };
  }, []);

  const handleChange = (field: keyof ProfileForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setSuccess(false);
    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) return;

    if (
      form.firstName.trim().length < 2 ||
      form.lastName.trim().length < 2
    ) {
      setError("نام و نام خانوادگی باید حداقل دو حرف داشته باشند.");
      return;
    }

    setSaving(true);
    setSuccess(false);
    setError("");

    try {
      const raw = localStorage.getItem("noma-users");
      const users: unknown = raw ? JSON.parse(raw) : [];

      if (!Array.isArray(users)) {
        throw new Error("اطلاعات حساب قابل خواندن نیست.");
      }

      const updatedUsers = users.map((item) => {
        if (
          !item ||
          typeof item !== "object" ||
          !("id" in item) ||
          item.id !== user.id
        ) {
          return item;
        }

        return {
          ...item,
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          address: form.address.trim(),
        };
      });

      localStorage.setItem("noma-users", JSON.stringify(updatedUsers));

      const sessionRaw = localStorage.getItem("noma-session");

      if (sessionRaw) {
        const session = JSON.parse(sessionRaw);

        if (session.id === user.id) {
          localStorage.setItem(
            "noma-session",
            JSON.stringify({
              ...session,
              firstName: form.firstName.trim(),
              lastName: form.lastName.trim(),
              address: form.address.trim(),
            })
          );
        }
      }

      const updatedUser = getCurrentUser();
      setUser(updatedUser);
      window.dispatchEvent(new Event("noma-auth-updated"));
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ذخیره اطلاعات انجام نشد."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main dir="rtl" className="min-h-screen bg-[#f5f3ed] px-5 py-10">
        <div className="mx-auto max-w-4xl animate-pulse space-y-5">
          <div className="h-24 rounded-2xl bg-[#e8e7df]" />
          <div className="h-[480px] rounded-[2rem] bg-[#e8e7df]" />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main dir="rtl" className="flex min-h-[65vh] items-center justify-center bg-[#f5f3ed] px-5">
        <div className="rounded-[2rem] border border-[#e7e3d9] bg-[#fffefa] p-9 text-center">
          <h1 className="text-xl font-bold text-[#303b2e]">
            برای مشاهده پروفایل وارد شوید
          </h1>

          <Link
            href="/login?redirect=/dashboard/profile"
            className="mt-5 inline-flex rounded-xl bg-[#344534] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263626]"
          >
            ورود به حساب
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f3ed] pb-20">
      <div className="mx-auto max-w-4xl px-5 pt-8 sm:px-7 sm:pt-12">
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#85877c] transition hover:text-[#344534]"
        >
          <ArrowRight size={15} />
          بازگشت به داشبورد
        </Link>

        <div className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#a17d5f]">
            PERSONAL INFORMATION
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#303b2e]">
            اطلاعات حساب
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#85877c]">
            مشخصات شخصی و نشانی خود را در این بخش مدیریت کنید.
          </p>
        </div>

        <section className="overflow-hidden rounded-[2rem] border border-[#e7e3d9] bg-[#fffefa]">
          <div className="flex items-center gap-4 border-b border-[#eeece5] bg-[#f9f8f3] p-6 sm:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#344534] text-lg font-bold text-white">
              {user.firstName?.charAt(0) || "ن"}
            </div>

            <div className="min-w-0">
              <h2 className="font-bold text-[#303b2e]">
                {user.firstName} {user.lastName}
              </h2>

              <p dir="ltr" className="mt-1 text-right text-xs text-[#929184]">
                {user.phoneNumber}
              </p>
            </div>

            <div className="mr-auto hidden items-center gap-2 rounded-full bg-[#e9ede5] px-3 py-2 text-[10px] font-semibold text-[#52634c] sm:flex">
              <ShieldCheck size={14} />
              حساب محلی
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <InputField
                label="نام"
                value={form.firstName}
                onChange={(value) => handleChange("firstName", value)}
                icon={<UserRound size={16} />}
                placeholder="نام شما"
              />

              <InputField
                label="نام خانوادگی"
                value={form.lastName}
                onChange={(value) => handleChange("lastName", value)}
                placeholder="نام خانوادگی شما"
              />

              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-semibold text-[#596451]">
                  شماره موبایل
                </label>

                <div className="flex h-12 items-center gap-3 rounded-xl border border-[#eeece5] bg-[#f8f7f2] px-4 text-sm text-[#73776b]">
                  <Phone size={16} className="text-[#8b987f]" />
                  <span dir="ltr">{user.phoneNumber}</span>

                  <span className="mr-auto rounded-full bg-[#e9e7de] px-2.5 py-1 text-[9px] font-bold text-[#85877c]">
                    غیرقابل تغییر
                  </span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-semibold text-[#596451]">
                  نشانی
                </label>

                <div className="relative">
                  <MapPin
                    size={16}
                    className="absolute right-4 top-4 text-[#8b987f]"
                  />

                  <textarea
                    value={form.address}
                    onChange={(event) =>
                      handleChange("address", event.target.value)
                    }
                    rows={4}
                    placeholder="نشانی کامل محل دریافت سفارش را وارد کنید..."
                    className="w-full resize-none rounded-xl border border-[#e7e3d9] bg-[#fffefa] py-3 pl-4 pr-11 text-sm leading-7 text-[#303b2e] outline-none transition placeholder:text-[#b4b1a6] focus:border-[#849078] focus:ring-4 focus:ring-[#849078]/10"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="mt-5 rounded-xl border border-[#ead4cb] bg-[#fbf0eb] px-4 py-3 text-xs leading-6 text-[#a6533d]">
                {error}
              </div>
            )}

            {success && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#dce5d7] bg-[#eff4eb] px-4 py-3 text-xs font-semibold text-[#526b49]">
                <Check size={15} />
                اطلاعات حساب با موفقیت ذخیره شد.
              </div>
            )}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#eeece5] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[10px] leading-5 text-[#a09e92]">
                تغییرات در همین مرورگر ذخیره می‌شوند.
              </p>

              <button
                type="submit"
                disabled={saving}
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#344534] px-7 text-sm font-semibold text-white transition hover:bg-[#263626] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    در حال ذخیره...
                  </>
                ) : (
                  "ذخیره تغییرات"
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

function InputField({
  label,
  value,
  onChange,
  icon,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[#596451]">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b987f]">
            {icon}
          </span>
        )}

        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`h-12 w-full rounded-xl border border-[#e7e3d9] bg-[#fffefa] text-sm text-[#303b2e] outline-none transition placeholder:text-[#b4b1a6] focus:border-[#849078] focus:ring-4 focus:ring-[#849078]/10 ${
            icon ? "pr-11 pl-4" : "px-4"
          }`}
        />
      </div>
    </div>
  );
}