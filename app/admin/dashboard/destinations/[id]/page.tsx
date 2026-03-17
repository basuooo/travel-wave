import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { destinationSeed } from "@/lib/data/seed-content";
import { DestinationEditorPage } from "@/components/admin/resource-editors";

export default async function EditDestinationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const destination = (await prisma.destination.findUnique({ where: { id } }).catch(() => null)) ?? destinationSeed.find((item) => item.slug === id);
  if (!destination) notFound();
  return <DestinationEditorPage mode="edit" destination={destination as any} />;
}
