"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  Package,
  RefreshCcw,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";

import OrderSkeleton from "./OrderSkeleton";
import { getCurrentUser } from "@/components/auth/localAuth";
import { readUserData } from "@/components/auth/localData";

type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

type OrderItem = {
  id: number;
  quantity: number;
  productTitle: string;
  totalPrice: string;
  product: {
    id: number;
    title: string;
    images: string[];
  } | null;
  variant: {
    id: number;
    color: string | null;
  } | null;
};

type Order = {
  id: number;
  totalPrice: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  items: OrderItem[];
};

function formatPrice(value: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Number(value) || 0);
}

function formatDate(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "نامشخص";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

function formatTime(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "--:--";

  return new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsed);
}

function getOrderStatus(status: OrderStatus) {
  const styles = {
    PENDING: {
      label: "در انتظار بررسی",
      icon: Clock3,
      className: "bg-[#f5efe2] text-[#987642]",
    },
    PROCESSING: {
      label: "در حال پردازش",
      icon: Package,
      className: "bg-[#edf0e9] text-[#52634e]",
    },
    SHIPPED: {
      label: "ارسال شده",
      icon: Truck,
      className: "bg-[#eeeae3] text-[#806d54]",
    },
    DELIVERED: {
      label: "تحویل داده شده",
      icon: CheckCircle2,
      className: "bg-[#e9efe8] text-[#486a4b]",
    },
    CANCELLED: {
      label: "لغو شده",
      icon: XCircle,
      className: "bg-[#f5e9e5] text-[#a35f50]",
    },
    REFUNDED: {
      label: "بازپرداخت شده",
      icon: RefreshCcw,
      className: "bg-[#efeee9] text-[#77776c]",
    },
  };

  return styles[status] ?? styles.PENDING;
}

function getPaymentStatus(status: PaymentStatus) {
  const styles = {
    PAID: { label: "پرداخت موفق", className: "text-[#527b53]" },
    PENDING: { label: "در انتظار پرداخت", className: "text-[#a0804d]" },
    FAILED: { label: "پرداخت ناموفق", className: "text-[#a35f50]" },
    REFUNDED: { label: "وجه بازگردانده شد", className: "text-[#858579]" },
  };

  return styles[status] ?? styles.PENDING;
}

function PageHeader({ totalOrders }: { totalOrders: number }) {
  return (
    <header className="mb-10">
      <Link
        href="/dashboard"
        className="group inline-flex items-center gap-2 text-xs font-medium text-[#929184] transition hover:text-[#344534]"
      >
        <ArrowRight
          size={14}
          className="transition-transform group-hover:translate-x-1"
        />
        داشبورد
      </Link>

      <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#a17d5f]">
            MY ORDERS
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#29372b] sm:text-4xl">
            سفارش‌های من
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#858579]">
            سفارش‌های ثبت‌شده، وضعیت پرداخت و وضعیت ارسال خریدهای خود را
            مشاهده کنید.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#e8e4da] bg-[#fffefa] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf0e9] text-[#344534]">
            <Package size={17} />
          </div>

          <div>
            <p className="text-[10px] font-medium text-[#99998c]">
              مجموع سفارش‌ها
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#29372b]">
              {totalOrders.toLocaleString("fa-IR")} سفارش
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

function OrderSummary({ orders }: { orders: Order[] }) {
  const summary = useMemo(
    () => ({
      total: orders.length,
      active: orders.filter((order) =>
        ["PENDING", "PROCESSING", "SHIPPED"].includes(order.status)
      ).length,
      delivered: orders.filter((order) => order.status === "DELIVERED").length,
      paid: orders.filter((order) => order.paymentStatus === "PAID").length,
    }),
    [orders]
  );

  const cards = [
    { title: "همه سفارش‌ها", value: summary.total, icon: ShoppingBag },
    { title: "سفارش‌های فعال", value: summary.active, icon: Truck },
    { title: "تحویل شده", value: summary.delivered, icon: CheckCircle2 },
    { title: "پرداخت موفق", value: summary.paid, icon: CreditCard },
  ];

  return (
    <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-2xl border border-[#e8e4da] bg-[#fffefa] p-4 transition hover:border-[#c9cdbf]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf0e9] text-[#52634e]">
                <Icon size={16} />
              </div>

              <span className="text-xl font-bold text-[#29372b]">
                {card.value.toLocaleString("fa-IR")}
              </span>
            </div>

            <p className="mt-4 text-xs font-medium text-[#858579]">
              {card.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function ProductPreview({ item }: { item: OrderItem }) {
  const image = item.product?.images?.[0];
  const title = item.product?.title ?? item.productTitle;
  const variantColor = item.variant?.color;

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-[#f5f3ed] p-2.5">
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#ebe8df]">
        {image ? (
          <img
            src={image.startsWith("/") ? image : `/${image}`}
            alt={title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#aaa99b]">
            <Package size={18} />
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-[#29372b]">
          {title}
        </p>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-[10px] text-[#99998c]">تعداد:</span>
          <span className="text-[10px] font-semibold text-[#52634e]">
            {item.quantity.toLocaleString("fa-IR")}
          </span>
        </div>

        {variantColor && (
          <div className="mt-2 flex items-center gap-2">
            <span
              className="h-4 w-4 shrink-0 rounded-full border border-black/10"
              style={{ backgroundColor: variantColor }}
            />
            <span className="text-[10px] text-[#858579]">
              رنگ: {variantColor}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const status = getOrderStatus(order.status);
  const payment = getPaymentStatus(order.paymentStatus);
  const StatusIcon = status.icon;

  const items = Array.isArray(order.items) ? order.items : [];

  const itemCount = items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  return (
    <article className="overflow-hidden rounded-[28px] border border-[#e8e4da] bg-[#fffefa] transition hover:border-[#c9cdbf] hover:shadow-[0_14px_40px_rgba(41,55,43,0.06)]">
      <div className="border-b border-[#eeeae1] p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#344534] px-2.5 py-1 text-[10px] font-bold text-white">
                #{order.id}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] font-semibold ${status.className}`}
              >
                <StatusIcon size={12} />
                {status.label}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#99998c]">
              <span>{formatDate(order.createdAt)}</span>
              <span className="h-1 w-1 rounded-full bg-[#c9c5b9]" />
              <span>ساعت {formatTime(order.createdAt)}</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[10px] text-[#99998c]">مبلغ نهایی</p>

            <div className="mt-1 flex items-baseline justify-end gap-1">
              <span className="text-xl font-bold text-[#29372b]">
                {formatPrice(order.totalPrice)}
              </span>
              <span className="text-[10px] text-[#99998c]">تومان</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-bold text-[#29372b]">
            محصولات سفارش
          </h3>

          <span className="text-[10px] text-[#99998c]">
            {items.length.toLocaleString("fa-IR")} قلم
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <ProductPreview key={item.id} item={item} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-[#eeeae1] bg-[#f8f6f0] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <CreditCard size={15} className="text-[#99998c]" />

            <div>
              <p className="text-[9px] text-[#99998c]">وضعیت پرداخت</p>
              <p className={`mt-0.5 text-[11px] font-semibold ${payment.className}`}>
                {payment.label}
              </p>
            </div>
          </div>

          <div className="h-7 w-px bg-[#e2ded3]" />

          <div>
            <p className="text-[9px] text-[#99998c]">تعداد محصولات</p>
            <p className="mt-0.5 text-[11px] font-semibold text-[#29372b]">
              {itemCount.toLocaleString("fa-IR")} عدد
            </p>
          </div>
        </div>

        <Link
          href={`/dashboard/orders/${order.id}`}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#344534] px-5 text-xs font-semibold text-white transition hover:bg-[#263126]"
        >
          مشاهده جزئیات
          <ArrowLeft size={14} />
        </Link>
      </div>
    </article>
  );
}

function EmptyOrders() {
  return (
    <div className="rounded-[28px] border border-dashed border-[#dcdace] bg-[#f8f6f0] px-6 py-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fffefa] text-[#a7a797]">
        <Package size={25} />
      </div>

      <h3 className="mt-6 text-base font-bold text-[#29372b]">
        هنوز سفارشی ثبت نکرده‌اید
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-xs leading-7 text-[#858579]">
        بعد از ثبت اولین سفارش، اطلاعات خرید و وضعیت ارسال آن را در اینجا
        مشاهده خواهید کرد.
      </p>

      <Link
        href="/products"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#344534] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#263126]"
      >
        مشاهده محصولات
        <ArrowLeft size={14} />
      </Link>
    </div>
  );
}

function LoginRequired() {
  return (
    <div className="rounded-[28px] border border-dashed border-[#dcdace] bg-[#f8f6f0] px-6 py-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fffefa] text-[#a7a797]">
        <ShoppingBag size={25} />
      </div>

      <h3 className="mt-6 text-base font-bold text-[#29372b]">
        برای مشاهده سفارش‌ها وارد حساب شوید
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-xs leading-7 text-[#858579]">
        سفارش‌ها به حساب کاربری شما اختصاص دارند.
      </p>

      <Link
        href="/login"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#344534] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#263126]"
      >
        ورود به حساب
        <ArrowLeft size={14} />
      </Link>
    </div>
  );
}

function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-[28px] border border-[#e8e4da] bg-[#f8f6f0] px-6 py-20 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fffefa] text-[#a35f50]">
        <XCircle size={22} />
      </div>

      <h3 className="mt-5 text-sm font-bold text-[#29372b]">{message}</h3>

      <p className="mt-2 text-xs text-[#99998c]">
        لطفاً دوباره تلاش کنید.
      </p>

      <button
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#344534] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#263126]"
      >
        <RefreshCcw size={14} />
        تلاش مجدد
      </button>
    </div>
  );
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  const fetchOrders = useCallback(() => {
    setLoading(true);
    setError(null);

    try {
      const user = getCurrentUser();

      if (!user) {
        setAuthenticated(false);
        setOrders([]);
        return;
      }

      setAuthenticated(true);

      const storedOrders = readUserData<Order>("orders");

      const validOrders = storedOrders
        .filter(
          (order) =>
            order &&
            typeof order.id === "number" &&
            typeof order.createdAt === "string"
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );

      setOrders(validOrders);
    } catch (error) {
      console.error("Local orders error:", error);
      setError("خواندن سفارش‌ها با مشکل مواجه شد.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();

    const handleUpdate = () => fetchOrders();

    window.addEventListener("storage", handleUpdate);
    window.addEventListener("noma-auth-updated", handleUpdate);
    window.addEventListener("noma-local-data-updated", handleUpdate);

    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("noma-auth-updated", handleUpdate);
      window.removeEventListener("noma-local-data-updated", handleUpdate);
    };
  }, [fetchOrders]);

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f3ed]">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
        <PageHeader totalOrders={orders.length} />

        {!loading && !error && authenticated && orders.length > 0 && (
          <OrderSummary orders={orders} />
        )}

        <section>
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e9ede5] text-[#344534]">
              <Package size={18} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#29372b]">
                تاریخچه سفارش‌ها
              </h2>
              <p className="mt-1 text-xs text-[#99998c]">
                تمام خریدهای ثبت‌شده شما
              </p>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <OrderSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={fetchOrders} />
          ) : !authenticated ? (
            <LoginRequired />
          ) : orders.length === 0 ? (
            <EmptyOrders />
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}