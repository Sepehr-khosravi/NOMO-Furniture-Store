"use client";

import { useEffect, useState } from "react";
import { AdminSidebar } from "@/components/admin/adminSidebar";
import Loading from "@/app/loading";
import { Menu } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setLoading] = useState(true);
  const [accessError, setAccessError] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) setSidebarOpen(true);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const verifyAccess = async () => {
      try {
        const response = await fetch("/api/admin/", { cache: "no-store", signal: controller.signal });
        if (response.status === 401) {
          window.location.replace("/login");
          return;
        }
        if (response.status === 403) {
          window.location.replace("/403");
          return;
        }
        if (!response.ok) throw new Error("دسترسی پنل مدیریت بررسی نشد.");
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Admin access check failed:", error);
          setAccessError(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    verifyAccess();
    return () => controller.abort();
  }, []);

  if (isLoading) return <Loading />;

  if (accessError) {
    return (
      <main dir="rtl" className="flex min-h-screen items-center justify-center bg-[var(--canvas)] px-5">
        <div className="em-panel max-w-md p-7 text-center">
          <h1 className="text-lg font-black text-[var(--ink)]">اتصال به پنل مدیریت برقرار نشد</h1>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">وضعیت دسترسی قابل بررسی نیست. اتصال سرور را بررسی و دوباره تلاش کنید.</p>
          <button type="button" onClick={() => window.location.reload()} className="em-button-primary mt-5">تلاش دوباره</button>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen overflow-x-hidden bg-[var(--canvas)]">
      <div className="flex min-h-screen">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        <div className="min-w-0 flex-1 transition-all duration-300">
          <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-7 sm:py-8 lg:px-9">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setSidebarOpen(true)} aria-label="باز کردن منوی مدیریت" className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--line)] text-[var(--ink)] lg:hidden"><Menu size={17} /></button>
                <div><p className="text-[10px] font-bold tracking-wider text-[var(--brand)]">ELECTROMART / ADMIN</p><p className="mt-1 text-sm font-extrabold text-[var(--ink)]">مدیریت فروشگاه</p></div>
              </div>
              <a href="/" className="text-xs font-bold text-[var(--muted)] transition hover:text-[var(--brand)]">مشاهده فروشگاه ←</a>
            </div>
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
