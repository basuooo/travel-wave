import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  href = "/",
  compact = false,
  className
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-3", className)} aria-label="Travel Wave">
      <svg
        viewBox="0 0 152 64"
        className={cn("h-11 w-auto shrink-0", compact && "h-9")}
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="travel-wave-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f2d52" />
            <stop offset="100%" stopColor="#143f72" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#travel-wave-logo-gradient)" />
        <path
          d="M15 36c7-8 14-12 22-12 7 0 12 3 17 8 6 6 10 8 16 8"
          fill="none"
          stroke="#ff7a1a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M20 45c5-4 10-6 16-6 6 0 11 2 17 5 4 2 8 3 13 3"
          fill="none"
          stroke="#ffd1ab"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="20" r="4.5" fill="#ff7a1a" />
        <text x="74" y="28" fill="#0f2d52" fontSize="20" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">
          Travel
        </text>
        <text x="74" y="49" fill="#ff7a1a" fontSize="20" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">
          Wave
        </text>
      </svg>
    </Link>
  );
}
