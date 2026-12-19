import Link from "next/link";
import { ArrowLeft, ShoppingCart } from "lucide-react";

export default function CartSection() {
  return (
    <div className="rounded-[28px] border border-[#e8e4da] bg-[#fffefa] p-6 sm:p-8">
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf0e9] text-[#344534]">
          <ShoppingCart size={24} strokeWidth={1.7} />
        </div>

        <h3 className="mt-5 text-sm font-bold text-[#29372b]">
          سبد خرید
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-7 text-[#858579]">
          محصولات انتخابی شما پس از اتصال سرویس سبد خرید در این قسمت نمایش
          داده خواهند شد.
        </p>

        <Link
          href="/products"
          className="mt-5 flex h-11 items-center gap-2 rounded-xl bg-[#344534] px-5 text-xs font-semibold text-[#fffefa] transition hover:bg-[#263126]"
        >
          رفتن به فروشگاه
          <ArrowLeft size={14} />
        </Link>
      </div>
    </div>
  );
}