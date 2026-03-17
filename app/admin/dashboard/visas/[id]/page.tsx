import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { visaSeed } from "@/lib/data/seed-content";
import { VisaEditorPage } from "@/components/admin/resource-editors";

export default async function EditVisaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const visa = (await prisma.visaCountry.findUnique({ where: { id } }).catch(() => null)) ?? visaSeed.find((item) => item.slug === id);
  if (!visa) notFound();
  return <VisaEditorPage mode="edit" visa={visa as any} />;
}
