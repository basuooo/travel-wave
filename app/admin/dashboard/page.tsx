import Link from "next/link";
import { AdminHeader } from "@/components/admin/admin-sidebar";
import { Card } from "@/components/ui/card";
import { getDashboardCounts } from "@/lib/cms/queries";

export default async function DashboardHomePage() {
  const counts = await getDashboardCounts();

  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Manage website content from one place. The public pages and templates are connected to the same Prisma-backed content models used here."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-6">
        {[
          { label: "Page content", value: counts.pages, href: "/admin/dashboard/content" },
          { label: "Visa pages", value: counts.visas, href: "/admin/dashboard/visas" },
          { label: "Destinations", value: counts.destinations, href: "/admin/dashboard/destinations" },
          { label: "Blog posts", value: counts.posts, href: "/admin/dashboard/blog" },
          { label: "Testimonials", value: counts.testimonials, href: "/admin/dashboard/testimonials" },
          { label: "Inquiries", value: counts.inquiries, href: "/admin/dashboard" }
        ].map((item) => (
          <Link key={item.label} href={item.href}>
            <Card className="h-full">
              <div className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{item.label}</div>
              <div className="mt-4 text-4xl font-semibold">{item.value}</div>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card>
          <h2 className="text-xl font-semibold">Page editor</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">Update singleton pages such as Home, Flights, Hotels, About, and Contact using structured JSON sections.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Template collections</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">Create or update visa countries, domestic destination pages, and blog articles with real CRUD operations.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Bilingual-ready architecture</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">The content layer is centralized so locale fields can be added later without rewriting the website structure.</p>
        </Card>
      </div>
    </>
  );
}
