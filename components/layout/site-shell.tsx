import { getCurrentLocale, uiDictionary } from "@/lib/i18n";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const locale = await getCurrentLocale();
  const dict = uiDictionary[locale];

  return (
    <>
      <SiteHeader locale={locale} dict={dict} />
      <main>{children}</main>
      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
