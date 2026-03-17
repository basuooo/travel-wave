import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, MapPin, Star } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeatureGrid({
  eyebrow,
  title,
  text,
  items,
  columns = 3
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  items: Array<{ title: string; description: string; href?: string }>;
  columns?: 2 | 3 | 4;
}) {
  const columnClass =
    columns === 4
      ? "md:grid-cols-2 xl:grid-cols-4"
      : columns === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-2 xl:grid-cols-3";

  return (
    <section className="section-space">
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} text={text} />
        <div className={`mt-10 grid gap-6 ${columnClass}`}>
          {items.map((item) => (
            <Card key={item.title} className="group h-full">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent-soft)_0%,#fff0e5_100%)] text-[var(--accent-strong)]">
                <CheckCircle2 className="size-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
              {item.href ? (
                <Link href={item.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
                  Explore <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </Link>
              ) : null}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SplitCta({
  title,
  text,
  button,
  secondary,
  image
}: {
  title: string;
  text: string;
  button: { label: string; href: string };
  secondary?: { label: string; href: string };
  image: string;
}) {
  return (
    <section className="section-space">
      <div className="container">
        <div className="grid gap-6 overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#102b4a_0%,#0a1f36_72%)] p-6 text-white shadow-2xl shadow-slate-900/20 md:grid-cols-[1fr_0.9fr] md:p-10">
          <div className="flex flex-col justify-center">
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-cyan-50/82">{text}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={button.href} className="bg-[linear-gradient(135deg,var(--accent)_0%,var(--accent-strong)_100%)] text-white hover:text-white">
                {button.label}
              </Button>
              {secondary ? (
                <Button href={secondary.href} variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/15">
                  {secondary.label}
                </Button>
              ) : null}
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-[28px]">
            <Image src={image} alt={title} fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function DestinationCards({
  eyebrow,
  title,
  text,
  items,
  basePath
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  items: Array<{ name?: string; countryName?: string; slug: string; excerpt: string; categoryName?: string; region?: string; href?: string }>;
  basePath: string;
}) {
  const travelImages = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80"
  ];

  return (
    <section className="section-space">
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} text={text} />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => {
            const titleText = item.name ?? item.countryName ?? "";
            return (
              <Card key={item.slug} className="overflow-hidden p-0">
                <div className="relative h-56">
                  <Image
                    src={travelImages[index % travelImages.length]}
                    alt={titleText}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-flex rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[var(--primary-strong)]">
                      {item.categoryName ?? item.region ?? "Featured"}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{titleText}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.excerpt}</p>
                    <Link href={item.href || `${basePath}/${item.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
                      View details <ArrowRight className="size-4" />
                    </Link>
                  </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StepsSection({ title, items }: { title: string; items: Array<{ title: string; description: string }> }) {
  return (
    <section className="section-space">
      <div className="container">
        <SectionHeading eyebrow="How It Works" title={title} />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {items.map((item, index) => (
            <Card key={item.title} className="relative">
              <div className="mb-5 text-4xl font-semibold text-[var(--accent)]">0{index + 1}</div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({
  items
}: {
  items: Array<{ name: string; role: string; quote: string; location: string }>;
}) {
  return (
    <section className="section-space">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Travelers trust Travel Wave for thoughtful guidance and polished service."
          text="Sample reviews are included so the website feels realistic from day one while remaining easy to replace from the dashboard."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <Card key={item.name}>
              <div className="flex gap-1 text-[var(--accent)]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-[var(--muted)]">"{item.quote}"</p>
              <div className="mt-6">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-[var(--muted)]">
                  {item.role} • {item.location}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogPreviewSection({
  posts
}: {
  posts: Array<{ slug: string; title: string; excerpt: string; category: string; coverImage: string; publishedAt: Date }>;
}) {
  return (
    <section className="section-space">
      <div className="container">
        <SectionHeading eyebrow="From the Blog" title="Travel advice and visa insights that help travelers prepare better." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} className="overflow-hidden p-0">
              <div className="relative h-60">
                <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                  <span>{post.category}</span>
                  <span>•</span>
                  <span>{format(new Date(post.publishedAt), "MMM d, yyyy")}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-snug">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
                  Read article <ArrowRight className="size-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContentHero({
  eyebrow,
  title,
  text,
  stats
}: {
  eyebrow: string;
  title: string;
  text: string;
  stats?: Array<{ label: string; value: string }>;
}) {
  return (
    <section className="section-space">
      <div className="container">
        <Card className="overflow-hidden rounded-[36px] bg-[linear-gradient(160deg,rgba(16,43,74,0.98),rgba(10,31,54,0.94))] p-8 text-white md:p-12">
          <div className="hero-grid">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100">{eyebrow}</p>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">{title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-cyan-50/85">{text}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {(stats ?? []).map((item) => (
                <div key={item.label} className="rounded-[28px] border border-white/15 bg-white/10 p-5">
                  <div className="text-3xl font-semibold">{item.value}</div>
                  <div className="mt-2 text-sm text-cyan-50/82">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

export function InfoColumns({
  title,
  leftTitle,
  leftContent,
  rightTitle,
  rightContent
}: {
  title: string;
  leftTitle: string;
  leftContent: React.ReactNode;
  rightTitle: string;
  rightContent: React.ReactNode;
}) {
  return (
    <section className="section-space">
      <div className="container">
        <SectionHeading title={title} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="text-xl font-semibold">{leftTitle}</h3>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted)]">{leftContent}</div>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold">{rightTitle}</h3>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted)]">{rightContent}</div>
          </Card>
        </div>
      </div>
    </section>
  );
}

export function SimpleListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <div key={item} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
            <CheckCircle2 className="mt-1 size-4 shrink-0 text-[var(--primary)]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function FaqSection({ items }: { items: Array<{ question: string; answer: string }> }) {
  return (
    <section className="section-space">
      <div className="container">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-10 grid gap-4">
          {items.map((item) => (
            <Card key={item.question}>
              <h3 className="text-lg font-semibold">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.answer}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RouteChips({ routes }: { routes: string[] }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {routes.map((route) => (
        <span key={route} className="inline-flex rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm text-[var(--foreground)]">
          {route}
        </span>
      ))}
    </div>
  );
}

export function StatStrip({ items }: { items: Array<{ icon?: "clock" | "map"; label: string; value: string }> }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card key={item.label} className="flex items-start gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--primary)]">
            {item.icon === "map" ? <MapPin className="size-5" /> : <Clock3 className="size-5" />}
          </div>
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">{item.label}</div>
            <div className="mt-2 text-lg font-semibold">{item.value}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
