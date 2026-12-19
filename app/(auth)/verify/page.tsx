
import { Suspense } from "react";
import VerifyPageContent from "./VerifyPageContent";

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <main
          dir="rtl"
          className="grid min-h-screen place-items-center bg-[#f5f2eb]"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#d9d5c9] border-t-[#29372b]" />
            <p className="text-sm text-[#858579]">در حال آماده‌سازی...</p>
          </div>
        </main>
      }
    >
      <VerifyPageContent />
    </Suspense>
  );
}
