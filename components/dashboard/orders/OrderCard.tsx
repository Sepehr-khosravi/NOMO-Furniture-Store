import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Package,
  Truck,
} from "lucide-react";

type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

type OrderItem = {
  id: number;
  quantity: number;
  price: number | string;
  title?: string;
  product?: {
    id: number;
    title: string;
    images: string[];
  };
};

type Order = {
  id: number;
  totalPrice: number | string;
  status: OrderStatus;
  paymentStatus: string;
  items: OrderItem[];
  createdAt: string;
};

function formatPrice(value: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Number(value));
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

function getStatus(status: OrderStatus) {
  switch (status) {
    case "PENDING":
      return { label: "در انتظار بررسی", icon: Clock3 };
    case "PROCESSING":
      return { label: "در حال پردازش", icon: Package };
    case "SHIPPED":
      return { label: "ارسال شده", icon: Truck };
    case "DELIVERED":
      return { label: "تحویل داده شده", icon: CheckCircle2 };
    case "CANCELLED":
      return { label: "لغو شده", icon: Clock3 };
    case "REFUNDED":
      return { label: "بازپرداخت شده", icon: Clock3 };
    default:
      return { label: "نامشخص", icon: Clock3 };
  }
}

export default function OrderCard({ order }: { order: Order }) {
  const status = getStatus(order.status);
  const StatusIcon = status.icon;
  const firstItem = order.items[0];

  const itemCount = order.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <article className="overflow-hidden rounded-[28px] border border-[#e8e4da] bg-[#fffefa] transition-all duration-300 hover:border-[#c9cdbf] hover:shadow-[0_14px_40px_rgba(41,55,43,0.07)]">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#99998c]">
              سفارش
            </p>
            <h3 className="mt-1 text-sm font-bold text-[#29372b]">
              #{order.id}
            </h3>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full bg-[#edf0e9] px-3 py-2 text-[#52634e]">
            <StatusIcon size={14} />
            <span className="text-[10px] font-semibold">{status.label}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex -space-x-3 space-x-reverse">
            {order.items.slice(0, 4).map((item) => {
              const image = item.product?.images?.[0];

              return (
                <div
                  key={item.id}
                  className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#fffefa] bg-[#f0eee7]"
                >
                  {image ? (
                    <img
                      src={image}
                      alt={item.product?.title || "محصول"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Package size={20} className="text-[#aaa99b]" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mr-2 min-w-0">
            <p className="truncate text-xs font-semibold text-[#29372b]">
              {firstItem?.product?.title || firstItem?.title || "محصول"}
            </p>

            {order.items.length > 1 && (
              <p className="mt-1 text-[10px] text-[#99998c]">
                و{" "}
                {new Intl.NumberFormat("fa-IR").format(
                  order.items.length - 1
                )}{" "}
                محصول دیگر
              </p>
            )}

            <p className="mt-1 text-[10px] text-[#99998c]">
              مجموعاً {new Intl.NumberFormat("fa-IR").format(itemCount)} عدد
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-[#eeeae1] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] text-[#99998c]">
              {formatDate(order.createdAt)}
            </p>

            <p className="mt-1 text-sm font-bold text-[#29372b]">
              {formatPrice(order.totalPrice)}{" "}
              <span className="text-[10px] font-medium text-[#99998c]">
                تومان
              </span>
            </p>
          </div>

          <Link
            href={`/dashboard/orders/${order.id}`}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#344534] px-5 text-xs font-semibold text-[#fffefa] transition hover:bg-[#263126]"
          >
            جزئیات سفارش
            <ArrowLeft size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}