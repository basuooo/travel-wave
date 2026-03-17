import { SiteShell } from "@/components/layout/site-shell";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
