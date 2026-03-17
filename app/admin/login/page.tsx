"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const initialState = { error: "" };

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAdmin, initialState);

  return (
    <div className="container flex min-h-screen items-center justify-center py-16">
      <Card className="w-full max-w-lg rounded-[36px] p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--primary-strong)]">Travel Wave Admin</p>
        <h1 className="mt-4 text-4xl font-semibold">Login to the dashboard</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          This admin area provides real editing ability for page content, visa countries, domestic destinations, and blog posts.
        </p>
        <form action={formAction} className="mt-8 grid gap-4">
          <Input type="email" name="email" placeholder="Admin email" />
          <Input type="password" name="password" placeholder="Password" />
          <Button type="submit" disabled={pending}>
            {pending ? "Signing in..." : "Login"}
          </Button>
          {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
        </form>
      </Card>
    </div>
  );
}
