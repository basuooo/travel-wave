import Link from "next/link";
import { AdminHeader } from "@/components/admin/admin-sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deleteVisaCountry } from "@/lib/actions/admin";
import { getAllVisaCountries } from "@/lib/cms/queries";

export default async function VisaAdminPage() {
  const visas = await getAllVisaCountries();

  return (
    <>
      <AdminHeader
        title="Visa Pages"
        description="Create, edit, and organize visa country pages. Reusable fields support hero content, required documents, FAQs, and service highlights."
        action={<Button href="/admin/dashboard/visas/new">Add Country</Button>}
      />
      <div className="grid gap-4">
        {visas.map((visa) => (
          <Card key={visa.slug} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold">{visa.countryName}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {visa.categoryName} • {visa.slug}
              </p>
            </div>
            <div className="flex gap-3">
              <Button href={`/admin/dashboard/visas/${"id" in visa ? visa.id : visa.slug}`} variant="secondary">
                Edit
              </Button>
              {"id" in visa ? (
                <form action={deleteVisaCountry}>
                  <input type="hidden" name="id" value={visa.id} />
                  <Button type="submit" variant="ghost">
                    Delete
                  </Button>
                </form>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
