import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_KEY = "travel-wave-admin";

export async function createAdminSession() {
  const store = await cookies();
  store.set(SESSION_KEY, "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });
}

export async function destroyAdminSession() {
  const store = await cookies();
  store.delete(SESSION_KEY);
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return store.get(SESSION_KEY)?.value === "authenticated";
}

export async function requireAdminAuth() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }
}
