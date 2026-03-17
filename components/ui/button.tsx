import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const styles = {
  primary:
    "inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-strong)_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(16,43,74,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(16,43,74,0.28)]",
  secondary:
    "inline-flex items-center justify-center rounded-full border border-[rgba(16,43,74,0.14)] bg-white/90 px-6 py-3 text-sm font-semibold text-[var(--primary)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-white",
  ghost:
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium text-[var(--primary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent-strong)]"
};

export function Button({ href, variant = "primary", className, children, ...props }: ButtonProps) {
  if (href) {
    return (
      <Link href={href} className={cn(styles[variant], className)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cn(styles[variant], className)} {...props}>
      {children}
    </button>
  );
}
