"use client"

import { PaginationMeta } from "@/types/api.types";
import { PaginationState } from "@tanstack/react-table";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import DataCardSearch from "./DataCardSearch";
import DataCardFilters, {
  DataTableFilterConfig,
  DataTableFilterValue,
  DataTableFilterValues,
} from "./DataCardFilters";
import DataCardPagination from "./DataCardPagination";

// ── Types ────────────────────────────────────────────────────────────────────

interface DataCardProps<TData> {
  data: TData[];
  renderCard: (item: TData) => React.ReactNode;
  renderSkeleton?: () => React.ReactNode;
  skeletonCount?: number;
  emptyContent?: React.ReactNode;
  gridClassName?: string;
  isLoading?: boolean;
  search?: {
    initialValue?: string;
    placeholder?: string;
    debounceMs?: number;
    onDebouncedChange: (value: string) => void;
  };
  filters?: {
    configs: DataTableFilterConfig[];
    values: DataTableFilterValues;
    onFilterChange: (
      filterId: string,
      value: DataTableFilterValue | undefined
    ) => void;
    onClearAll?: () => void;
  };
  pagination?: {
    state: PaginationState;
    onPaginationChange: (state: PaginationState) => void;
  };
  meta?: PaginationMeta;
  toolbarAction?: React.ReactNode;
}

// ── Main Component ───────────────────────────────────────────────────────────

const DataCard = <TData,>({
  data = [] as TData[],
  renderCard,
  renderSkeleton,
  skeletonCount = 6,
  emptyContent,
  gridClassName = "grid grid-cols-1 sm:grid-cols-2 gap-4",
  isLoading,
  search,
  filters,
  pagination,
  meta,
  toolbarAction,
}: DataCardProps<TData>) => {
  const [hasHydrated, setHasHydrated] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  // First-paint stagger for the card grid. Subsequent data changes keep
  // their layout stable so pagination and filters never feel jumpy.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || hasAnimatedRef.current || data.length === 0) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      hasAnimatedRef.current = true;
      return;
    }

    hasAnimatedRef.current = true;
    const cards = Array.from(grid.children);

    const tween = gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
      }
    );

    return () => {
      tween.kill();
    };
  }, [data]);

  const hydratedIsLoading = hasHydrated ? Boolean(isLoading) : false;
  const totalPages = meta?.totalPages ?? 0;
  const totalItems = meta?.total ?? 0;
  // ── Skeleton that perfectly matches the new Glassmorphic BountyCard ──
  const DefaultSkeleton = () => (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-md">
      <div className="mb-5 flex items-center justify-between">
        <div className="skeleton-shimmer h-5 w-24 rounded-full" />
        <div className="skeleton-shimmer size-8 rounded-lg" />
      </div>

      <div className="space-y-3">
        <div className="skeleton-shimmer h-5 w-3/4 rounded-md" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
        <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
      </div>

      <div className="mt-auto space-y-4 pt-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <div className="skeleton-shimmer h-3 w-20 rounded-md" />
            <div className="skeleton-shimmer h-6 w-24 rounded-md" />
          </div>
          <div className="space-y-2">
            <div className="skeleton-shimmer h-3 w-14 rounded-md" />
            <div className="skeleton-shimmer h-5 w-16 rounded-md" />
          </div>
        </div>
        <div className="flex gap-2 border-t border-border/60 pt-4">
          <div className="skeleton-shimmer h-5 w-12 rounded-md" />
          <div className="skeleton-shimmer h-5 w-16 rounded-md" />
          <div className="skeleton-shimmer h-5 w-10 rounded-md" />
        </div>
      </div>
    </div>
  );

  const SkeletonComponent = renderSkeleton ?? DefaultSkeleton;

  return (
    <div className="relative">
      {/* Search, Filters, Toolbar */}
      {(search || filters || toolbarAction) && (
        <div className="mb-6 space-y-4">
          {search && (
            <DataCardSearch
              key={search.initialValue ?? ""}
              initialValue={search.initialValue}
              placeholder={search.placeholder}
              debounceMs={search.debounceMs}
              onDebouncedChange={search.onDebouncedChange}
              isLoading={hydratedIsLoading}
            />
          )}

          <div className="flex flex-wrap items-start gap-3">
            {filters && (
              <DataCardFilters
                filters={filters.configs}
                values={filters.values}
                onFilterChange={filters.onFilterChange}
                onClearAll={filters.onClearAll}
                isLoading={hydratedIsLoading}
              />
            )}

            {toolbarAction && (
              <div className="ml-auto shrink-0">{toolbarAction}</div>
            )}
          </div>
        </div>
      )}

      {/* Loading Overlay (only for subsequent page loads where data already exists) */}
      {hydratedIsLoading && data.length > 0 && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-background/40 backdrop-blur-sm">
          <div className="glass-strong flex items-center gap-3 rounded-full px-4 py-2 shadow-lg">
            <div className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span className="text-sm text-muted-foreground">Loading…</span>
          </div>
        </div>
      )}

      {/* Card Grid / Loading / Empty State */}
      {hydratedIsLoading && data.length === 0 ? (
        <div className={gridClassName}>
          {Array.from({ length: skeletonCount }).map((_, i) => (
            <SkeletonComponent key={i} />
          ))}
        </div>
      ) : data.length === 0 ? (
        <div className="py-16">
          {emptyContent || (
            <p className="text-center text-sm text-muted-foreground">
              No data available.
            </p>
          )}
        </div>
      ) : (
        <div ref={gridRef} className={gridClassName}>
          {data.map((item, index) => (
            <div key={index}>{renderCard(item)}</div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && totalPages > 0 && (
        <div className="mt-8">
          <DataCardPagination
            pagination={pagination.state}
            onPaginationChange={pagination.onPaginationChange}
            totalPages={totalPages}
            totalRows={totalItems}
            isLoading={hydratedIsLoading}
          />
        </div>
      )}
    </div>
  );
};

export default DataCard;
