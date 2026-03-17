"use client";

import { useActionState } from "react";
import { createInquiry } from "@/lib/actions/inquiries";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/input";

type InquiryFormProps = {
  source: string;
  title?: string;
  description?: string;
  serviceType?: string;
  destination?: string;
};

const initialState = {
  success: false,
  message: ""
};

export function InquiryForm({
  source,
  title = "Tell us about your trip",
  description = "Share your destination, dates, and travel needs. Our team will contact you with tailored guidance.",
  serviceType = "General Inquiry",
  destination = ""
}: InquiryFormProps) {
  const [state, formAction, pending] = useActionState(createInquiry, initialState);

  return (
    <Card className="rounded-[32px] p-8">
      <div className="mb-6">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
      </div>
      <form action={formAction} className="grid gap-4 md:grid-cols-2">
        <input type="hidden" name="source" value={source} />
        <input type="hidden" name="serviceType" value={serviceType} />
        <Input name="fullName" placeholder="Full name" />
        <Input name="phoneNumber" placeholder="Phone number" />
        <Input type="email" name="email" placeholder="Email address" />
        <Input name="destination" defaultValue={destination} placeholder="Destination" />
        <Input name="travelDate" placeholder="Travel date" />
        <Select name="travelers" defaultValue="">
          <option value="">Number of travelers</option>
          {[1, 2, 3, 4, 5, 6].map((count) => (
            <option key={count} value={count}>
              {count} traveler{count > 1 ? "s" : ""}
            </option>
          ))}
        </Select>
        <div className="md:col-span-2">
          <Textarea name="notes" placeholder="Notes, preferred hotel style, visa details, or package requests" />
        </div>
        <div className="md:col-span-2 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Button type="submit" disabled={pending}>
            {pending ? "Sending..." : "Send Inquiry"}
          </Button>
          <p className={`text-sm ${state.success ? "text-[var(--primary)]" : "text-[var(--muted)]"}`}>{state.message}</p>
        </div>
      </form>
    </Card>
  );
}
