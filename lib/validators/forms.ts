import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  phoneNumber: z.string().min(7, "Phone number is required."),
  email: z.string().email("Enter a valid email address."),
  destination: z.string().optional(),
  serviceType: z.string().min(2, "Please select a service."),
  travelDate: z.string().optional(),
  travelers: z.coerce.number().min(1).max(20).optional(),
  notes: z.string().optional(),
  source: z.string().min(2)
});

export const adminLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});
