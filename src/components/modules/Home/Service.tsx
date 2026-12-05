"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Plus, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/animations/Reveal";

const posterPoints = [
  "Set your budget and timeline",
  "Receive multiple solutions",
  "Pay only when satisfied",
  "Access a global talent pool",
];

const hunterPoints = [
  "Choose projects you love",
  "Work on your own schedule",
  "Build your portfolio",
  "Get paid securely",
];

const Service: React.FunctionComponent = () => {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center" stagger={0.1}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
            Built for everyone
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            One protocol, two sides of the frontier
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Whether posting work or finding opportunities, the entire workflow
            is designed to feel effortless.
          </p>
        </Reveal>

        <Reveal
          className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2"
          stagger={0.14}
        >
          {/* For Bounty Posters */}
          <Card className="hover-lift group relative overflow-hidden border-border/70 bg-card/70 p-0 backdrop-blur-sm hover:border-primary/40 hover:shadow-[0_28px_80px_-50px_color-mix(in_oklab,var(--primary)_55%,transparent)]">
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-primary/8 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
            <CardHeader className="relative p-8 pb-0">
              <div className="mb-6 flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary shadow-[0_0_35px_-18px_color-mix(in_oklab,var(--primary)_70%,transparent)]">
                <Plus className="size-7" />
              </div>
              <CardTitle className="text-2xl">For Bounty Posters</CardTitle>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Need something built? Post your project and get high-quality
                submissions from skilled professionals worldwide.
              </p>
            </CardHeader>
            <CardContent className="relative p-8 pt-6">
              <ul className="space-y-3">
                {posterPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="size-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-7 w-full font-semibold">
                <Link href="/post-bounty">
                  Post a Bounty
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* For Bounty Hunters */}
          <Card className="hover-lift group relative overflow-hidden border-border/70 bg-card/70 p-0 backdrop-blur-sm hover:border-secondary/40 hover:shadow-[0_28px_80px_-50px_color-mix(in_oklab,var(--secondary)_60%,transparent)]">
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-secondary/8 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
            <CardHeader className="relative p-8 pb-0">
              <div className="mb-6 flex size-14 items-center justify-center rounded-2xl border border-secondary/25 bg-secondary/10 text-secondary shadow-[0_0_35px_-18px_color-mix(in_oklab,var(--secondary)_70%,transparent)]">
                <Search className="size-7" />
              </div>
              <CardTitle className="text-2xl">For Bounty Hunters</CardTitle>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ready to showcase your skills? Browse exciting projects and earn
                money doing what you love.
              </p>
            </CardHeader>
            <CardContent className="relative p-8 pt-6">
              <ul className="space-y-3">
                {hunterPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                      <Check className="size-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="mt-7 w-full border-secondary/30 font-semibold text-secondary hover:bg-secondary/10 hover:text-secondary"
              >
                <Link href="/browse">
                  Browse Bounties
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
};

export default Service;
