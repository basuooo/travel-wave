"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Languages } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export function LanguageToggle({
  locale,
  nextLabel,
  nextLocale
}: {
  locale: Locale;
  nextLabel: string;
  nextLocale: Locale;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const redirect = `${pathname}${query ? `?${query}` : ""}`;

  return (
    <Link
      href={`/api/locale?lang=${nextLocale}&redirect=${encodeURIComponent(redirect)}`}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/85 px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--primary)]"
      aria-label={`Switch language from ${locale} to ${nextLocale}`}
    >
      <Languages className="size-4 text-[var(--accent)]" />
      {nextLabel}
    </Link>
  );
}
