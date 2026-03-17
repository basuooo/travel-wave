import Link from "next/link";
import { LayoutDashboard, FileText, Globe2, Map, Newspaper, MessageSquareQuote, LogOut } from "lucide-react";
import { logoutAdmin } from "@/lib/actions/admin";

const links = [
  { href: "/admin/dashboard", title: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard/content", title: "Page Content", icon: FileText },
  { href: "/admin/dashboard/visas", title: "Visa Pages", icon: Globe2 },
  { href: "/admin/dashboard/destinations", title: "Destinations", icon: Map },
  { href: "/admin/dashboard/blog", title: "Blog Posts", icon: Newspaper },
  { href: "/admin/dashboard/testimonials", title: "Testimonials", icon: MessageSquareQuote }
];

export function AdminSidebar() {
  return (
    <aside className="glass-panel sticky top-6 h-fit rounded-[32px] border p-5">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">Travel Wave</p>
        <h2 className="mt-2 text-2xl font-semibold">Admin CMS</h2>
      </div>
      <nav className="grid gap-2">
        {links.map(({ href, title, icon: Icon }) => (
          <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-[var(--primary)]">
            <Icon className="size-4" />
            <span>{title}</span>
          </Link>
        ))}
      </nav>
      <form action={logoutAdmin} className="mt-8">
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border)] px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-white">
          <LogOut className="size-4" />
          Logout
        </button>
      </form>
    </aside>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="container py-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div>{children}</div>
      </div>
    </div>
  );
}

export function AdminHeader({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 rounded-[32px] bg-white p-8 shadow-lg shadow-slate-200/60 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">{description}</p>
      </div>
      {action}
    </div>
  );
}
