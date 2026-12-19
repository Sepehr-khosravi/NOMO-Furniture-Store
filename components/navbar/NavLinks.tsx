import Link from "next/link";

const links = [
  { name: "خانه", href: "/" },
  { name: "فروشگاه", href: "/products" },
  { name: "درباره ما", href: "/about" },
  { name: "تماس با ما", href: "/contact" },
];

type NavLinksProps = { mobile?: boolean; onNavigate?: () => void };

export default function NavLinks({ mobile = false, onNavigate }: NavLinksProps) {
  return (
    <nav aria-label="ناوبری اصلی" className={mobile ? "flex flex-col gap-1" : "em-nav-links"}>
      {links.map((link) => (
        <Link key={link.href} href={link.href} onClick={onNavigate} className={mobile
          ? "rounded-xl px-4 py-3 text-sm font-bold text-[var(--muted)] transition hover:bg-[var(--brand-soft)] hover:text-[var(--ink)]"
          : "em-nav-link"}>
          {link.name}
        </Link>
      ))}
    </nav>
  );
}
