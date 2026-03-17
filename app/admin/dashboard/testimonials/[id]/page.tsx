import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { testimonialSeed } from "@/lib/data/seed-content";
import { TestimonialEditorPage } from "@/components/admin/testimonial-editor";

export default async function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const testimonial =
    (await prisma.testimonial.findUnique({ where: { id } }).catch(() => null)) ??
    testimonialSeed.find((item) => String(item.sortOrder) === id);

  if (!testimonial) notFound();
  return <TestimonialEditorPage mode="edit" testimonial={testimonial as any} />;
}
