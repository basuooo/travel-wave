"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { Logo } from "@/components/layout/logo";

const navKeys = {
  "/": "home",
  "/overseas-visas": "visas",
  "/domestic-tourism": "domestic",
  "/flights": "flights",
  "/hotels": "hotels",
  "/about": "about",
  "/blog": "blog",
  "/contact": "contact"
} as const;

export function SiteHeader({ locale, dict }: { locale: Locale; dict: any }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-[#fcfbf8]/88 backdrop-blur-xl">
      <div className="container flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-4">
          <Logo />
          <div className="hidden text-xs uppercase tracking-[0.24em] text-[var(--muted)] xl:block">{dict.nav.visaAndTourism}</div>
        </div>

        <nav className="hidden items-center gap-3 lg:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                  ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                  : "text-slate-700 hover:text-[var(--primary)]"
              }`}
            >
              {dict.nav[navKeys[item.href as keyof typeof navKeys]] ?? item.title}
            </Link>
          ))}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent-strong)]">
              {dict.nav.visaMenu} <ChevronDown className="size-4" />
            </button>
            <div className="pointer-events-none absolute right-0 top-full mt-3 w-[360px] rounded-[28px] border border-[var(--border)] bg-white p-5 opacity-0 shadow-xl transition group-hover:pointer-events-auto group-hover:opacity-100">
              <div className="grid gap-4">
                {siteConfig.visaMenu.map((group) => (
                  <div key={group.slug}>
                    <Link href={`/overseas-visas/${group.slug}`} className="font-semibold text-[var(--foreground)] hover:text-[var(--primary)]">
                      {group.title}
                    </Link>
                    <p className="mt-1 text-sm text-[var(--muted)]">{group.countries.join(" | ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle locale={locale} nextLocale={locale === "en" ? "ar" : "en"} nextLabel={dict.common.languageLabel} />
          <Button href="/contact">{dict.nav.startNow}</Button>
        </div>
      </div>
    </header>
  );
}
