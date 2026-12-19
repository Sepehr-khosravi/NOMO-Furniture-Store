import Link from "next/link";

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.05 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 10c0 4.5-7 10.5-7 10.5S5 14.5 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LogoMark() {
  return (
    <span className="wood-logo-mark" aria-hidden="true">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M24.5 5.5C14 5.5 7 11 7 19c0 4.2 2.8 7 6.8 7 8.2 0 11.2-10.2 10.7-20.5Z" />
        <path d="M5.5 27c4.2-7.5 9.5-12.5 16-16.5" />
      </svg>
    </span>
  );
}

export default function FurnitureFooter() {
  return (
    <footer className="wood-footer" id="story">
      <div className="wood-wrap">
        <div className="wood-footer-main">
          <div className="wood-footer-brand">
            <Link href="/" className="wood-logo wood-logo-light">
              <LogoMark />
              <span>
                <b>نُما</b>
                <small>NOMA / LIVING OBJECTS</small>
              </span>
            </Link>

            <p>
              برای خانه‌هایی که داستان خودشان را دارند. انتخابی از مبلمان و
              اشیای چوبی با طراحی ماندگار.
            </p>

            <span className="wood-footer-note">
              طراحی خوب، در جزئیات زندگی می‌کند.
            </span>
          </div>

          <div>
            <h4>دسترسی سریع</h4>
            <Link href="/products">همه محصولات</Link>
            <Link href="/products?category=living">مبلمان و نشیمن</Link>
            <Link href="/products?category=dining">میز و ناهارخوری</Link>
            <Link href="/products?category=storage">کنسول و کمد</Link>
          </div>

          <div>
            <h4>راهنمای خرید</h4>
            <a href="#story">درباره نُما</a>
            <a href="#journal">مجله خانه</a>
            <a href="#">شرایط ارسال و بازگشت</a>
            <a href="#">پرسش‌های متداول</a>
          </div>

          <div>
            <h4>در ارتباط باشیم</h4>

            <p>
              <PhoneIcon />
              <a href="tel:+982188888888" dir="ltr">
                ۰۲۱-۸۸۸۸۸۸۸۸
              </a>
            </p>

            <p>
              <MapPinIcon />
              <span>تهران، خیابان فرشته</span>
            </p>

            <p>
              <InstagramIcon />
              <span>@noma.living</span>
            </p>
          </div>
        </div>

        <div className="wood-footer-bottom">
          <span>© ۱۴۰۵ نُما؛ همه حقوق محفوظ است.</span>

          <span className="wood-footer-credit" dir="rtl">
            <strong>سپهر خسروی</strong>طراحی و توسعه توسط 
          </span>
        </div>
      </div>
    </footer>
  );
}