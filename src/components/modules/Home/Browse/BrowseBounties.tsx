"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useServerManagedDataTable } from "@/hooks/useServerManagedDataTable";
import { useServerManagedDataTableSearch } from "@/hooks/useServerManagedDataTableSearch";
import { retriveBountiesAndTasks } from "@/services/bounty.service";
import { TaskStatus } from "@/types/bounty.types";
import { PaginationMeta } from "@/types/api.types";
import DataCard from "@/components/shared/card/DataCard";
import BountyCard from "./BountyCard";
import EmptyState from "./EmptyState";
import Reveal from "@/components/animations/Reveal";
import {
  DataTableFilterConfig,
  DataTableFilterValues,
  DataTableFilterValue,
} from "@/components/shared/table/DataTableFilters";

// ── Configs ──────────────────────────────────────────────────────────────────

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

const CATEGORIES = [
  { label: "All Quests", value: "ALL" },
  { label: "Web3", value: "Blockchain" },
  { label: "Backend", value: "backend" },
  { label: "Frontend", value: "Web Development" },
  { label: "Design", value: "UI/UX Design" },
  { label: "AI", value: "AI" },
  { label: "Mobile", value: "Mobile Development" },
  { label: "Security", value: "Cybersecurity" },
];

const filterConfigs: DataTableFilterConfig[] = [
  {
    id: "categories",
    label: "Filter by category:",
    type: "single-select",
    options: CATEGORIES,
  },
];

// ── Component ────────────────────────────────────────────────────────────────

const BrowseBounties = ({ initialQueryString }: { initialQueryString: string }) => {
  const searchParams = useSearchParams();

  const {
    queryStringFromUrl,
    optimisticPaginationState,
    isRouteRefreshPending,
    updateParams,
    handlePaginationChange,
  } = useServerManagedDataTable({
    searchParams,
    defaultPage: DEFAULT_PAGE,
    defaultLimit: DEFAULT_LIMIT,
  });

  const { searchTermFromUrl, handleDebouncedSearchChange } = useServerManagedDataTableSearch({
    searchParams,
    updateParams,
  });

  const filterValues: DataTableFilterValues = {
    categories: searchParams.get("categories") || undefined,
    status: (searchParams.get("status") as TaskStatus) || undefined,
  };

  const handleFilterChange = (filterId: string, value: DataTableFilterValue | undefined) => {
    updateParams((params) => {
      params.set("page", "1");
      if (value && value !== "ALL") {
        params.set(filterId, String(value));
      } else {
        params.delete(filterId);
      }
    });
  };

  const handleClearFilters = () => {
    updateParams((params) => {
      params.delete("status");
      params.delete("categories");
      params.set("page", "1");
    });
  };

  const queryString = queryStringFromUrl || initialQueryString;

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["browse-bounties", queryString],
    queryFn: () => retriveBountiesAndTasks(queryString),
  });

  const tasks = data?.success ? data?.data : [];
  const meta: PaginationMeta | undefined = data?.success ? data?.meta : undefined;
  const isBusy = isLoading || isFetching || isRouteRefreshPending;

  return (
    <main className="relative min-h-screen bg-background">
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-[420px] w-[600px] rounded-full bg-primary/8 blur-[130px]" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-[480px] w-[500px] rounded-full bg-secondary/8 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-20">
        {/* Hero Section */}
        <Reveal className="mb-12" stagger={0.1}>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
              Marketplace
            </p>
            {meta && (
              <span className="rounded-full border border-border/70 bg-card/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {meta.total} open quests
              </span>
            )}
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Find your next <span className="text-gradient">quest</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Forge your path in the digital frontier. Solve high-stakes challenges
            and earn merit-based rewards in the global economy.
          </p>
        </Reveal>

        {/* Data Grid Section */}
        <DataCard
          data={tasks}
          renderCard={(task) => <BountyCard task={task} />}
          emptyContent={<EmptyState />}
          isLoading={isBusy}
          gridClassName="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          search={{
            initialValue: searchTermFromUrl,
            placeholder: "Search for quests, technologies, or rewards...",
            onDebouncedChange: handleDebouncedSearchChange,
            debounceMs: 700,
          }}
          filters={{
            configs: filterConfigs,
            values: filterValues,
            onFilterChange: handleFilterChange,
            onClearAll: handleClearFilters,
          }}
          pagination={{
            state: optimisticPaginationState,
            onPaginationChange: handlePaginationChange,
          }}
          meta={meta}
        />
      </div>
    </main>
  );
};

export default BrowseBounties;
