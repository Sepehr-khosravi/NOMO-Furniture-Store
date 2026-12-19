import { ShieldCheck, Truck, Headphones, CreditCard } from "lucide-react";

const features = [
  { id: 1, title: "اطلاعات شفاف", subtitle: "جزئیات پیش از انتخاب", icon: ShieldCheck },
  { id: 2, title: "پیگیری سفارش", subtitle: "از حساب کاربری خودت", icon: Truck },
  { id: 3, title: "پشتیبانی مشتریان", subtitle: "راه ارتباطی در دسترس", icon: Headphones },
  { id: 4, title: "پرداخت آنلاین", subtitle: "فرآیند پرداخت یکپارچه", icon: CreditCard },
];

export default function Features() {
  return (
    <section className="em-container py-5">
      <div className="em-features">
        {features.map(({ id, title, subtitle, icon: Icon }) => (
          <div key={id} className="em-feature">
            <span className="em-feature-icon"><Icon size={19} strokeWidth={1.8} /></span>
            <span className="min-w-0"><span className="em-feature-title block text-xs font-black text-[var(--ink)]">{title}</span><span className="em-feature-subtitle mt-1 block text-[10px] leading-5 text-[var(--muted)]">{subtitle}</span></span>
          </div>
        ))}
      </div>
    </section>
  );
}
