"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ITaskAndBounty, TaskStatus } from "@/types/bounty.types";
import { ArrowUpRight, Clock, Coins } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// ── Helpers ──────────────────────────────────────────────────────────────────

const DAY_MS = 1000 * 60 * 60 * 24;

function getDaysLeft(deadline: string, now: number): number {
  return Math.ceil((new Date(deadline).getTime() - now) / DAY_MS);
}

function formatBudget(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

// ── Status Config ────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; className: string; dot: string }
> = {
  PENDING: {
    label: "New Arrival",
    className: "border-secondary/30 bg-secondary/10 text-secondary",
    dot: "bg-secondary",
  },
  ACTIVE: {
    label: "Open",
    className: "border-primary/30 bg-primary/10 text-primary",
    dot: "bg-primary",
  },
  COMPLETED: {
    label: "Completed",
    className: "border-border/70 bg-muted/60 text-muted-foreground",
    dot: "bg-muted-foreground",
  },
  CANCELLED: {
    label: "Cancelled",
    className: "border-border/70 bg-muted/50 text-muted-foreground",
    dot: "bg-muted-foreground/70",
  },
  DISPUTED: {
    label: "Disputed",
    className: "border-destructive/30 bg-destructive/10 text-destructive",
    dot: "bg-destructive",
  },
};

// ── Component ────────────────────────────────────────────────────────────────

const BountyCard = ({ task }: { task: ITaskAndBounty }) => {
  // Compute the deadline only after mount. `Date.now()` during render differs
  // between the server and the browser and would otherwise hydrate mismatched.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
  }, []);

  const daysLeft = now === null ? null : getDaysLeft(task.deadline, now);
  const isExpired = daysLeft !== null && daysLeft <= 0;
  const isExpiringSoon = daysLeft !== null && !isExpired && daysLeft <= 2;
  const config = STATUS_CONFIG[task.status] || STATUS_CONFIG.ACTIVE;

  return (
    <Link
      href={`/browse/${task._id}`}
      className="group block h-full focus-visible:outline-none"
      aria-label={`View bounty: ${task.title}`}
    >
      <Card
        className={cn(
          "hover-lift relative flex h-full flex-col overflow-hidden border-border/70 bg-card/60 p-0 backdrop-blur-md",
          "hover:border-primary/40 hover:bg-card/80",
          "hover:shadow-[0_30px_80px_-50px_color-mix(in_oklab,var(--primary)_60%,transparent)]"
        )}
      >
        {/* Top accent */}
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 -top-20 size-44 rounded-full bg-primary/6 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <CardContent className="relative flex h-full flex-col p-6">
          {/* Top Row */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
                config.className
              )}
            >
              <span className={cn("size-1.5 rounded-full", config.dot)} />
              {config.label}
            </span>

            <span className="flex size-8 items-center justify-center rounded-lg border border-border/60 bg-card/50 text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:text-primary">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
            {task.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {task.description}
          </p>

          {/* Footer */}
          <div className="mt-auto space-y-4 pt-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  <Coins className="size-3" />
                  Bounty Reward
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-primary">
                  {formatBudget(task.budget)}
                </p>
              </div>

              <div className="text-right">
                <p className="flex items-center justify-end gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  <Clock className="size-3" />
                  Time Left
                </p>
                <p
                  className={cn(
                    "mt-1 text-sm font-semibold",
                    isExpired
                      ? "text-destructive"
                      : isExpiringSoon
                      ? "text-secondary"
                      : "text-foreground"
                  )}
                >
                  {daysLeft === null
                    ? "—"
                    : isExpired
                    ? "Expired"
                    : `${daysLeft}d left`}
                </p>
              </div>
            </div>

            {/* Tech Tags */}
            {task.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                {task.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border/60 bg-muted/30 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
                {task.tags.length > 3 && (
                  <span className="rounded-md border border-border/60 bg-muted/30 px-2 py-1 text-[10px] font-medium text-muted-foreground">
                    +{task.tags.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default BountyCard;
