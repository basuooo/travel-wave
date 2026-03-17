import { AdminHeader } from "@/components/admin/admin-sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deleteDestination } from "@/lib/actions/admin";
import { getAllDestinations } from "@/lib/cms/queries";

export default async function DestinationsAdminPage() {
  const destinations = await getAllDestinations();

  return (
    <>
      <AdminHeader
        title="Domestic Destinations"
        description="Manage Egyptian destination pages including packages, itinerary blocks, gallery content, and FAQs."
        action={<Button href="/admin/dashboard/destinations/new">Add Destination</Button>}
      />
      <div className="grid gap-4">
        {destinations.map((destination) => (
          <Card key={destination.slug} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold">{destination.name}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {destination.region} • {destination.slug}
              </p>
            </div>
            <div className="flex gap-3">
              <Button href={`/admin/dashboard/destinations/${"id" in destination ? destination.id : destination.slug}`} variant="secondary">
                Edit
              </Button>
              {"id" in destination ? (
                <form action={deleteDestination}>
                  <input type="hidden" name="id" value={destination.id} />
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
