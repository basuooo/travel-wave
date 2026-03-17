import Link from "next/link";
import { AdminHeader } from "@/components/admin/admin-sidebar";
import { Card } from "@/components/ui/card";

const managedPages = ["home", "flights", "hotels", "about", "contact"];

export default function ContentIndexPage() {
  return (
    <>
      <AdminHeader
        title="Page Content"
        description="Edit singleton pages that power the main marketing website. Each page stores structured section data in the database."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {managedPages.map((slug) => (
          <Link key={slug} href={`/admin/dashboard/pages/${slug}`}>
            <Card className="h-full">
              <h2 className="text-xl font-semibold capitalize">{slug}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">Open the {slug} page editor.</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
