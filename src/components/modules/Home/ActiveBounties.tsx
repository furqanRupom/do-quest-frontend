"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Box, Plus } from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { retriveBountiesAndTasks } from "@/services/bounty.service";
import BountyCard from "./Browse/BountyCard";
import Reveal from "@/components/animations/Reveal";

const TrendingBounties: React.FC = () => {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["browse-bounties", "trending"],
    queryFn: () => retriveBountiesAndTasks(""),
  });

  const tasks = data?.success ? data.data : [];
  const isBusy = isLoading || isFetching;

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end" stagger={0.1}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
              Live marketplace
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Trending Bounties
            </h2>
            <p className="mt-3 max-w-xl text-base text-muted-foreground md:text-lg">
              The most sought-after missions in the ecosystem right now.
            </p>
          </div>

          <Link
            href="/browse"
            className="group inline-flex items-center text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View all bounties
            <ChevronRight className="ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Loading State */}
        {isBusy && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-2xl border border-border/50 bg-card/40 p-6"
              >
                <div className="skeleton-shimmer h-5 w-24 rounded-md" />
                <div className="skeleton-shimmer mt-6 h-5 w-3/4 rounded-md" />
                <div className="skeleton-shimmer mt-3 h-4 w-full rounded-md" />
                <div className="skeleton-shimmer mt-2 h-4 w-2/3 rounded-md" />
                <div className="skeleton-shimmer mt-10 h-7 w-28 rounded-md" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isBusy && tasks.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border/80 bg-card/40 px-6 py-20 text-center backdrop-blur-sm md:py-28">
            <div className="mb-7 flex size-20 items-center justify-center rounded-2xl border border-border/70 bg-muted/40">
              <Box className="size-9 text-muted-foreground" />
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">
              No active bounties right now
            </h3>

            <p className="mt-3 mb-9 max-w-md text-base leading-relaxed text-muted-foreground">
              The marketplace is quiet for a moment. Be the first to ignite it by
              posting a new opportunity for the community.
            </p>
            <Button asChild size="lg" className="gap-2 font-semibold">
              <Link href="/post-bounty">
                <Plus className="size-4" />
                Post Bounty
              </Link>
            </Button>
          </div>
        )}

        {/* Trending List */}
        {!isBusy && tasks.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tasks.slice(0, 5).map((task) => (
              <BountyCard key={task._id} task={task} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TrendingBounties;
