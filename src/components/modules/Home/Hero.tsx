"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Coins,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import gsap from "gsap";

const STATS = [
  { value: "1,248", label: "Bounties open now" },
  { value: "$2.8M", label: "Paid to builders" },
  { value: "6h", label: "Median first submission" },
  { value: "4.9/5", label: "Poster satisfaction" },
];

const BOARD = [
  {
    title: "Rewrite our auth docs — they're… rough",
    description: "We shipped fast and the docs never caught up.",
    category: "Docs",
    reward: "$600",
    time: "3 days",
    tone: "primary" as const,
  },
  {
    title: "Audit a Solidity vault before mainnet",
    description: "Two contracts, about 900 lines. We need a second pair of eyes.",
    category: "Security",
    reward: "$4,200",
    time: "5 days",
    tone: "secondary" as const,
  },
  {
    title: "Build a Rust indexer for 12M events",
    description: "Postgres is fine. We just need something that keeps up.",
    category: "Infra",
    reward: "$2,800",
    time: "7 days",
    tone: "primary" as const,
  },
  {
    title: "Make our pricing page less confusing",
    description: "Three plans, too many footnotes, zero clarity.",
    category: "Design",
    reward: "$900",
    time: "2 days",
    tone: "secondary" as const,
  },
];

const CATEGORIES = [
  "Solidity",
  "Rust",
  "React",
  "Security",
  "Product design",
  "Technical writing",
  "Data pipelines",
  "DevOps",
];

const Hero: React.FC = () => {
  const root = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const element = root.current;
    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const intro = gsap.utils.toArray<HTMLElement>("[data-hero-anim]");
      const board = gsap.utils.toArray<HTMLElement>("[data-hero-board]");
      const rows = gsap.utils.toArray<HTMLElement>("[data-hero-row]");
      const floats = gsap.utils.toArray<HTMLElement>("[data-hero-float]");
      const stats = gsap.utils.toArray<HTMLElement>("[data-hero-stat]");

      if (reduced) {
        gsap.set([...intro, ...board, ...rows, ...floats, ...stats], {
          autoAlpha: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(intro, {
          autoAlpha: 0,
          y: 24,
          duration: 0.8,
          stagger: 0.075,
        })
        .from(
          board,
          { autoAlpha: 0, y: 34, scale: 0.985, duration: 0.95 },
          "-=0.5"
        )
        .from(
          rows,
          { autoAlpha: 0, y: 12, duration: 0.45, stagger: 0.06 },
          "-=0.6"
        )
        .from(
          floats,
          { autoAlpha: 0, scale: 0.9, duration: 0.5, stagger: 0.1 },
          "-=0.45"
        )
        .from(
          stats,
          { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.06 },
          "-=0.4"
        );
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden px-6 pb-20 pt-28 sm:pt-32 lg:pb-24"
    >
      {/* Ambient grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(ellipse_58%_50%_at_50%_34%,#000_62%,transparent_100%)] grid-bg dark:opacity-20"
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute left-1/2 top-6 h-[32rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary/8 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 top-1/3 h-80 w-80 rounded-full bg-secondary/10 blur-[120px] animate-float-slow"
        aria-hidden="true"
      />

      {/* ── Intro ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <Badge
          data-hero-anim
          variant="outline"
          className="mb-7 gap-2 rounded-full border-primary/25 bg-primary/8 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary backdrop-blur-sm"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Open beta · 1,248 bounties live
        </Badge>

        <h1
          data-hero-anim
          className="max-w-3xl text-[2.75rem] font-bold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl xl:text-[5rem]"
        >
          Skip the interview.
          <br />
          <span className="text-gradient">Ship the work.</span>
        </h1>

        <p
          data-hero-anim
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Do.Quest is a bounty board for builders who&apos;d rather show what
          they can do than talk about it. Post a problem with a price, or pick
          one up and get paid when it ships.
        </p>

        <div
          data-hero-anim
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg" className="h-12 w-full gap-2 px-7 text-base font-semibold sm:w-auto">
            <Link href="/browse">
              Find work
              <ArrowRight className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 w-full gap-2 border-border/80 bg-card/40 px-7 text-base font-semibold backdrop-blur-sm hover:border-primary/40 sm:w-auto"
          >
            <Link href="/post-bounty">
              <Sparkles className="size-4 text-primary" />
              Post a bounty
            </Link>
          </Button>
        </div>

        <div
          data-hero-anim
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
        >
          {["Free to post", "Funds held in escrow", "Paid out in 48h"].map(
            (item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-primary" />
                {item}
              </span>
            )
          )}
        </div>
      </div>

      {/* ── Board preview ── */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-6xl">
        <div
          className="absolute -inset-6 rounded-[2.25rem] bg-gradient-to-br from-primary/12 via-transparent to-secondary/12 blur-2xl"
          aria-hidden="true"
        />

        <div
          data-hero-board
          aria-hidden="true"
          className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/70 shadow-[0_50px_140px_-70px_color-mix(in_oklab,var(--primary)_55%,transparent)] backdrop-blur-xl"
        >
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-secondary/40"
            aria-hidden="true"
          />

          {/* Console top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-border/60 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-destructive/60" />
              <span className="size-2.5 rounded-full bg-secondary/60" />
              <span className="size-2.5 rounded-full bg-primary/60" />
              <span className="ml-2 hidden text-xs text-muted-foreground sm:inline">
                do.quest / board
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              Live
            </span>
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-muted/20 px-5 py-3">
            <div className="flex items-center gap-1.5">
              {["Newest", "Top paying", "Closing soon"].map((tab, i) => (
                <span
                  key={tab}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                    i === 0
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {tab}
                </span>
              ))}
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 text-xs text-muted-foreground sm:flex">
              <Search className="size-3.5" />
              Search bounties…
            </div>
          </div>

          {/* Column headers */}
          <div className="hidden grid-cols-[minmax(0,1fr)_140px_120px_110px] items-center gap-4 border-b border-border/50 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:grid">
            <span>Bounty</span>
            <span>Category</span>
            <span>Reward</span>
            <span className="text-right">Timeline</span>
          </div>

          {/* Bounty rows */}
          <ul className="divide-y divide-border/50">
            {BOARD.map((item) => (
              <li
                key={item.title}
                data-hero-row
                className="flex flex-col gap-2.5 px-5 py-4 transition-colors hover:bg-muted/25 sm:grid sm:grid-cols-[minmax(0,1fr)_140px_120px_110px] sm:items-center sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 sm:contents">
                  <Badge
                    variant="outline"
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      item.tone === "primary"
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-secondary/30 bg-secondary/10 text-secondary"
                    }`}
                  >
                    {item.category}
                  </Badge>
                  <span className="text-sm font-semibold tabular-nums text-foreground sm:text-left">
                    {item.reward}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground sm:justify-end">
                    <Clock className="size-3" />
                    {item.time}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {/* Console footer */}
          <div className="flex items-center justify-between border-t border-border/60 bg-muted/20 px-5 py-3.5 text-xs text-muted-foreground">
            <span>1,248 open bounties this week</span>
            <span className="inline-flex items-center gap-1 font-semibold text-primary">
              Browse the board
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </div>

        {/* Floating cards */}
        <div
          data-hero-float
          className="absolute -right-4 top-16 hidden items-center gap-2.5 rounded-xl border border-border/70 bg-card/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md md:flex"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText className="size-4" />
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              New submission
            </p>
            <p className="text-xs font-semibold text-foreground">
              2 minutes ago
            </p>
          </div>
        </div>

        <div
          data-hero-float
          className="absolute -left-5 -bottom-5 hidden items-center gap-2.5 rounded-xl border border-border/70 bg-card/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md md:flex"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
            <Coins className="size-4" />
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Payout sent
            </p>
            <p className="text-xs font-semibold text-secondary">
              +$1,250 to @mara
            </p>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="relative z-10 mx-auto mt-14 grid w-full max-w-4xl grid-cols-2 gap-y-8 border-t border-border/60 pt-10 sm:grid-cols-4 sm:divide-x sm:divide-border/60">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            data-hero-stat
            className="flex flex-col items-center px-2 text-center"
          >
            <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* ── Categories ── */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-4xl flex-wrap items-center justify-center gap-2">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Popular right now
        </span>
        {CATEGORIES.map((category) => (
          <span
            key={category}
            className="rounded-full border border-border/70 bg-card/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {category}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Hero;
