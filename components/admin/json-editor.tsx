"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

type JsonEditorProps = {
  name: string;
  label: string;
  description: string;
  defaultValue: unknown;
};

export function JsonEditor({ name, label, description, defaultValue }: JsonEditorProps) {
  const [value, setValue] = useState(JSON.stringify(defaultValue, null, 2));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <div>
          <label className="text-sm font-semibold text-[var(--foreground)]">{label}</label>
          <p className="mt-1 text-xs leading-6 text-[var(--muted)]">{description}</p>
        </div>
        <Button type="button" variant="ghost" onClick={() => setValue(JSON.stringify(defaultValue, null, 2))}>
          Reset
        </Button>
      </div>
      <Textarea name={name} value={value} onChange={(event) => setValue(event.target.value)} className="min-h-64 font-mono text-xs leading-6" />
    </div>
  );
}

export function FieldGroup({
  title,
  description,
  children
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[28px] border border-[var(--border)] bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">{title}</h2>
      {description ? <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{description}</p> : null}
      <div className="mt-6 grid gap-4">{children}</div>
    </section>
  );
}

export function LabeledInput({
  label,
  description,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; description?: string }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold">{label}</label>
      {description ? <p className="text-xs leading-6 text-[var(--muted)]">{description}</p> : null}
      <Input {...props} />
    </div>
  );
}

export function LabeledTextarea({
  label,
  description,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; description?: string }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold">{label}</label>
      {description ? <p className="text-xs leading-6 text-[var(--muted)]">{description}</p> : null}
      <Textarea {...props} />
    </div>
  );
}
