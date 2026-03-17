import { cn } from "@/lib/utils";

export function Card({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("glass-panel brand-outline rounded-[28px] border p-6", className)}>
      {children}
    </div>
  );
}
