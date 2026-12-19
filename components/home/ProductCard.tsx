"use client";

import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import { normalizeImageUrl } from "@/app/lib/common/imageNormalizer";

type Product = {
  id: number;
  title: string;
  slug: string;
  price: number | string;
  offer?: number | string | null;
  images: string[];
  count: number;
  isFeatured: boolean;
  isActive: boolean;
  category?: { id: number; name: string; slug: string } | null;
};

type ProductCardProps = { product: Product };
const formatPrice = (price: number | string) => new Intl.NumberFormat("fa-IR").format(Math.round(Number(price) || 0));

export default function ProductCard({ product }: ProductCardProps) {
  const price = Math.max(0, Number(product.price) || 0);
  const discount = Math.min(99, Math.max(0, Number(product.offer) || 0));
  const hasOffer = discount > 0 && price > 0;
  const finalPrice = hasOffer ? Math.round(price * (1 - discount / 100)) : price;
  const image = Array.isArray(product.images) ? product.images.find(Boolean) : undefined;
  const available = product.isActive && product.count > 0;

  return (
    <Link href={`/products/${product.id}`} aria-label={`مشاهده ${product.title}`} className="block h-full min-w-0">
      <article className="em-product-card group">
        <div className="em-product-image">
          {image ? <img src={normalizeImageUrl(image)} alt={product.title} loading="lazy" /> : <Package size={42} strokeWidth={1.2} className="text-[#a5aa9a]" />}
          <div className="absolute right-3 top-3 flex flex-wrap gap-1.5">
            {product.isFeatured && <span className="rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[9px] font-extrabold text-[var(--ink)]">پیشنهاد منتخب</span>}
          </div>
          {hasOffer && <span className="em-product-badge absolute left-3 top-3">{formatPrice(discount)}٪ تخفیف</span>}
          {!available && <span className="absolute bottom-3 right-3 rounded-full bg-[var(--ink)]/85 px-2.5 py-1 text-[9px] font-bold text-white">ناموجود</span>}
        </div>
        <div className="em-product-body">
          <div className="mb-2 min-h-4 text-[10px] font-extrabold text-[#82905f]">{product.category?.name || "محصول دیجیتال"}</div>
          <h3 className="em-product-title">{product.title}</h3>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold">
            {available ? <><span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" /><span className="text-[var(--success)]">آماده سفارش</span></> : <span className="text-[var(--subtle)]">فعلاً موجود نیست</span>}
          </div>
          <div className="mt-auto flex items-end justify-between gap-2 pt-4">
            <div className="min-w-0">
              {hasOffer && <p className="mb-0.5 text-[10px] font-semibold text-[var(--subtle)] line-through">{formatPrice(price)} تومان</p>}
              <p className="whitespace-nowrap"><span className="em-product-price">{formatPrice(finalPrice)}</span><span className="mr-1 text-[10px] font-semibold text-[var(--muted)]">تومان</span></p>
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--ink)] transition group-hover:bg-[var(--brand)]"><ArrowLeft size={16} /></span>
          </div>
        </div>
      </article>
    </Link>
  );
}
