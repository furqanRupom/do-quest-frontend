"use client";

import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import Link from "next/link";

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-border/70 bg-muted/40">
      <Search className="size-7 text-muted-foreground" />
    </div>
    <h3 className="text-lg font-semibold tracking-tight text-foreground">
      No bounties found
    </h3>
    <p className="mt-2 mb-7 max-w-sm text-sm leading-relaxed text-muted-foreground">
      Try adjusting your search or filters — or be the first to post one for the
      community.
    </p>
    <Button asChild className="gap-2 font-semibold">
      <Link href="/post-bounty">
        <Plus className="size-4" />
        Post a Bounty
      </Link>
    </Button>
  </div>
);

export default EmptyState;
