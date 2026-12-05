"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowLeft,
  FileText,
  ListChecks,
  CheckCircle2,
  Upload,
  Clock,
  DollarSign,
  Network,
  Shield,
  Cpu,
  BookOpen,
  FileCode2,
  Coins,
  type LucideIcon,
} from "lucide-react";
import type { ITaskAndBounty } from "@/types/bounty.types";

/* ================================================================
   Helper Mapping for Icons based on Tag/Category string
   ================================================================ */
const ICON_MAP: Record<string, LucideIcon> = {
  solidity: FileCode2,
  rust: Cpu,
  web3: Network,
  security: Shield,
  documentation: BookOpen,
  smartcontracts: FileCode2,
  token: Coins,
  payments: DollarSign,
};

function getTagIcon(key: string): LucideIcon {
  const lowerKey = key.toLowerCase().replace(/[\s-]/g, "");
  return ICON_MAP[lowerKey] || CheckCircle2;
}

/* ================================================================
   Utility Functions
   ================================================================ */
function getTimeRemaining(deadline: string, now: number | null): string {
  // Until the component has mounted there is no reliable client clock, so
  // avoid calling Date.now() during render (would mismatch the SSR output).
  if (now === null) return "—";
  const diff = new Date(deadline).getTime() - now;
  if (diff <= 0) return "Expired";
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h`;
  return "< 1h";
}

/* ================================================================
   Component Props
   ================================================================ */
interface BountyDetailsProps {
  bounty: ITaskAndBounty;
  backHref?: string;
}

/* ================================================================
   Component
   ================================================================ */
export default function BountyDetails({
  bounty,
  backHref = "/browse",
}: BountyDetailsProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
  }, []);

  const isOpen = bounty.status === "PENDING" || bounty.status === "ACTIVE";

  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div
        className="pointer-events-none absolute left-1/3 top-0 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-primary/8 blur-[150px]"
        aria-hidden="true"
      />

      <main className="relative mx-auto w-full max-w-7xl flex-grow px-5 pb-20 pt-10 sm:px-6 md:pt-14">
        {/* Back */}
        <Link
          href={backHref}
          className="mb-8 inline-flex items-center gap-2 rounded-lg text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Bounties
        </Link>

        {/* ── Hero ── */}
        <div className="mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            {isOpen && (
              <Badge
                variant="outline"
                className="gap-1.5 border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary"
              >
                <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                Active Bounty
              </Badge>
            )}
            <span className="text-muted-foreground/40">•</span>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {bounty.categories?.[0] || "Protocol Infrastructure"}
            </span>
          </div>

          <h1 className="mb-7 max-w-4xl text-3xl font-bold leading-[1.1] tracking-tight md:text-4xl lg:text-5xl">
            {bounty.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <DollarSign className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Reward Pool
                </p>
                <p className="text-xl font-semibold tracking-tight sm:text-2xl">
                  ${bounty.budget.toLocaleString("en-US")}
                </p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-border sm:block" />

            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl border border-secondary/20 bg-secondary/10 text-secondary">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Time Remaining
                </p>
                <p className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {getTimeRemaining(bounty.deadline, now)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* ── Left Column ── */}
          <div className="space-y-6 lg:col-span-8">
            {/* Overview */}
            <Card className="relative overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary" />
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl font-semibold">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                    <FileText className="h-4 w-4" />
                  </span>
                  Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                {bounty.description.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </CardContent>
            </Card>

            {/* Success Requirements */}
            {bounty.successRequirements?.length > 0 && (
              <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl font-semibold">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <ListChecks className="h-4 w-4" />
                    </span>
                    Success Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {bounty.successRequirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                        <p className="text-[15px] leading-relaxed text-muted-foreground">
                          {req}
                        </p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Attachments */}
            {bounty.attachments && (
              <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl font-semibold">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <Upload className="h-4 w-4" />
                    </span>
                    Attachments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a
                    href={bounty.attachments}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-muted/30 px-3 py-2 text-sm font-medium text-primary transition-colors hover:border-primary/40 hover:bg-primary/5"
                  >
                    <FileText className="h-4 w-4" />
                    View Attachment
                  </a>
                </CardContent>
              </Card>
            )}
          </div>

          {/* ── Right Column / Sidebar ── */}
          <aside className="lg:col-span-4">
            <Card className="sticky top-24 border-border/70 bg-card/80 backdrop-blur-xl">
              <CardContent className="space-y-7 p-6 sm:p-7">
                {/* Status */}
                <div className="flex items-center justify-between border-b border-border/60 pb-5">
                  <div>
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Status
                    </p>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${isOpen ? "animate-pulse bg-primary" : "bg-muted-foreground"
                          }`}
                      />
                      <span className="font-semibold">{isOpen ? "Open" : bounty.status}</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="uppercase tracking-wide">
                    {bounty.paymentFlowStatus}
                  </Badge>
                </div>

                {/* Skills / Tags */}
                {bounty.tags?.length > 0 && (
                  <div>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Skills Required
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {bounty.tags.map((tag, i) => {
                        const Icon = getTagIcon(tag);
                        return (
                          <Badge key={i} variant="outline" className="gap-1.5 border-primary/25 bg-primary/5 text-primary">
                            <Icon className="h-3 w-3" />
                            {tag}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Categories */}
                {bounty.categories?.length > 0 && (
                  <div>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Categories
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {bounty.categories.map((cat, i) => (
                        <Badge key={i} variant="default">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stats */}
                <div className="space-y-3.5 rounded-xl border border-border/60 bg-muted/30 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Max Submissions</span>
                    <span className="font-semibold">{bounty.maxSubmissions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Payment Flow</span>
                    <span className="font-semibold text-secondary">{bounty.paymentFlowStatus}</span>
                  </div>
                  {bounty.user && (
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-sm text-muted-foreground">Quest Master</span>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={bounty.user.username} alt={bounty.user.name} />
                          <AvatarFallback className="bg-primary/20 text-[10px] text-primary">
                            {bounty.user.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-semibold text-primary">{bounty.user.name}</span>
                      </div>
                    </div>
                  )}
                </div>

                {isOpen ? (
                  <Button asChild className="h-12 w-full text-base font-semibold">
                    <Link href={`/submissions/${bounty._id}`}>Submit Bounty</Link>
                  </Button>
                ) : (
                  <Button disabled className="h-12 w-full text-base font-semibold">
                    Bounty Closed
                  </Button>
                )}
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
