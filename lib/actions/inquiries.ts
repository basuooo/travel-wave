"use server";

import { prisma } from "@/lib/prisma";
import { inquirySchema } from "@/lib/validators/forms";

export async function createInquiry(_: unknown, formData: FormData) {
  const parsed = inquirySchema.safeParse({
    fullName: formData.get("fullName"),
    phoneNumber: formData.get("phoneNumber"),
    email: formData.get("email"),
    destination: formData.get("destination"),
    serviceType: formData.get("serviceType"),
    travelDate: formData.get("travelDate"),
    travelers: formData.get("travelers"),
    notes: formData.get("notes"),
    source: formData.get("source")
  });

  if (!parsed.success) {
    return { success: false, message: "Please complete the required fields." };
  }

  await prisma.inquiry.create({
    data: {
      ...parsed.data,
      travelers: parsed.data.travelers || null,
      destination: parsed.data.destination || null,
      notes: parsed.data.notes || null,
      travelDate: parsed.data.travelDate || null
    }
  });

  return { success: true, message: "Your inquiry has been sent. Our team will contact you shortly." };
}
