import Image from "next/image";
import { ArrowRight, BadgeCheck, Compass, Hotel, PlaneTakeoff } from "lucide-react";
import { Button } from "@/components/ui/button";

type HeroBannerProps = {
  eyebrow: string;
  title: string;
  text: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  overlayOpacity?: number;
};

export function HeroBanner({
  eyebrow,
  title,
  text,
  primaryCta,
  secondaryCta,
  image,
  overlayOpacity = 58
}: HeroBannerProps) {
  const overlay = Math.min(85, Math.max(10, overlayOpacity));

  return (
    <section className="section-space pt-8 md:pt-10">
      <div className="container">
        <div className="relative overflow-hidden rounded-[42px] border border-white/60 shadow-[0_34px_90px_rgba(16,43,74,0.2)]">
          <div className="absolute inset-0">
            <Image src={image} alt="Travel Wave premium banner" fill priority className="object-cover" />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(120deg, rgba(10,31,54,${overlay / 100 + 0.22}) 0%, rgba(16,43,74,${overlay / 100}) 46%, rgba(16,43,74,0.36) 100%)`
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,122,26,0.16),transparent_24%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.09),transparent_30%)]" />
          </div>

          <div className="relative grid min-h-[640px] gap-10 px-6 py-8 text-white md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-14 lg:py-14">
            <div className="flex flex-col justify-center">
              <span className="inline-flex w-fit rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/92 backdrop-blur">
                {eyebrow}
              </span>
              <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100/86">{text}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  href={primaryCta.href}
                  className="bg-[linear-gradient(135deg,var(--accent)_0%,var(--accent-strong)_100%)] text-white shadow-[0_16px_34px_rgba(255,122,26,0.24)] hover:shadow-[0_18px_38px_rgba(255,122,26,0.3)]"
                >
                  {primaryCta.label}
                </Button>
                <Button
                  href={secondaryCta.href}
                  variant="secondary"
                  className="border-white/18 bg-white/10 text-white hover:border-white/30 hover:bg-white/14 hover:text-white"
                >
                  {secondaryCta.label}
                </Button>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {[
                  { icon: BadgeCheck, label: "Visa guidance" },
                  { icon: PlaneTakeoff, label: "Flights and routing" },
                  { icon: Hotel, label: "Hotels and packages" }
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="rounded-[26px] border border-white/14 bg-white/8 px-5 py-4 backdrop-blur">
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-[var(--accent)]">
                      <Icon className="size-5" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-white/90">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-end">
              <div className="w-full max-w-md space-y-5">
                <div className="rounded-[34px] border border-white/16 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.08))] p-6 shadow-2xl backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent)]">Travel Wave Signature</p>
                  <h2 className="mt-3 text-2xl font-semibold">A cleaner way to plan visas, holidays, flights, and stays.</h2>
                  <div className="mt-6 grid gap-3">
                    {[
                      "Guidance before paperwork or payment",
                      "Travel planning shaped around your destination",
                      "One professional desk for the full journey"
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 text-sm text-white/88">
                        <Compass className="size-4 text-[var(--accent)]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
                  <div className="rounded-[30px] border border-white/16 bg-[rgba(255,255,255,0.09)] p-5 backdrop-blur">
                    <div className="text-xs uppercase tracking-[0.24em] text-white/64">Focus</div>
                    <div className="mt-3 text-3xl font-semibold text-[var(--accent)]">360°</div>
                    <p className="mt-2 text-sm text-white/80">End-to-end travel planning</p>
                  </div>
                  <div className="rounded-[30px] border border-white/16 bg-[rgba(255,255,255,0.09)] p-5 backdrop-blur">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs uppercase tracking-[0.24em] text-white/64">Next step</div>
                        <p className="mt-2 text-lg font-semibold">{primaryCta.label}</p>
                      </div>
                      <ArrowRight className="size-5 text-[var(--accent)] rtl-rotate" />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/80">Editable from the dashboard with banner image, CTAs, and overlay controls.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
