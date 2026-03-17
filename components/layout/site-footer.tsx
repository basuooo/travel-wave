import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { Logo } from "@/components/layout/logo";

export function SiteFooter({ locale: _locale, dict }: { locale: Locale; dict: any }) {
  const navLabels = [
    dict.nav.home,
    dict.nav.visas,
    dict.nav.domestic,
    dict.nav.flights,
    dict.nav.hotels,
    dict.nav.about,
    dict.nav.blog,
    dict.nav.contact
  ];

  return (
    <footer className="mt-16 border-t border-[rgba(16,43,74,0.08)] bg-[linear-gradient(180deg,#f7f1e8_0%,#efe5d8_100%)]">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <div>
          <Logo compact />
          <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">{dict.footer.description}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">{dict.footer.explore}</h4>
          <div className="mt-4 grid gap-3 text-sm">
            {siteConfig.navigation.map((item, index) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[var(--primary)]">
                {navLabels[index] ?? item.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">{dict.footer.contact}</h4>
          <div className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
            <p>hello@travelwave.com</p>
            <p>+20 100 123 4567</p>
            <p>Cairo, Egypt</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
