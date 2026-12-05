"use client"

import { IWallet } from "@/types/wallet.types";
import { WalletPayouts } from "./Payouts";
import { WalletStats } from "./WalletStats";
import DataTable from "@/components/shared/table/DataTable";
import { useQuery } from "@tanstack/react-query";
import { getMyWallet, retrieveWalletTransactions } from "@/services/wallet.service";
import { Profile } from "@/types/profile.types";
import { PaginationMeta } from "@/types/api.types";
import { useServerManagedDataTable } from "@/hooks/useServerManagedDataTable";
import { useServerManagedDataTableSearch } from "@/hooks/useServerManagedDataTableSearch";
import { useSearchParams } from "next/navigation";
import { walletTransactionColumns } from "./WalletTransactionsColumns";
import PageHeader from "@/components/shared/PageHeader";

interface WalletProps {
  queryString?: string;
  profile: Profile;
}

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

export const Wallet = ({ queryString: initialQueryString = "", profile }: WalletProps) => {
  const searchParams = useSearchParams();

  // Pagination Hook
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

  // Search Hook
  const { searchTermFromUrl, handleDebouncedSearchChange } = useServerManagedDataTableSearch({
    searchParams,
    updateParams,
  });

  // Clean query string (remove default page=1)
  let finalQueryString = queryStringFromUrl || initialQueryString;

  if (finalQueryString.includes("page=1") && !finalQueryString.includes("page=2")) {
    finalQueryString = finalQueryString
      .replace("?page=1", "")
      .replace("&page=1", "")
      .replace("page=1&", "")
      .replace(/[?&]$/, "");
  }

  const { data: walletData, isLoading: isWalletLoading } = useQuery({
    queryKey: ["wallets"],
    queryFn: () => getMyWallet(),
  });

  const { data: transactionsData, isLoading: isTransactionsLoading, isFetching: isTransactionsFetching } = useQuery({
    queryKey: ["transactions", finalQueryString || "default"],
    queryFn: async () => {
      const res = await retrieveWalletTransactions(finalQueryString || "");
      return res ?? { success: false, data: [], meta: undefined };
    },
  });

  const wallet: IWallet = walletData?.success && walletData?.data ? walletData.data : {
    availableBalance: 0,
    pendingBalance: 0,
    totalEarnings: 0,
  };

  const transactions = transactionsData?.success ? transactionsData?.data ?? [] : [];
  const meta: PaginationMeta | undefined = transactionsData?.success 
    ? (transactionsData?.meta ?? undefined) 
    : undefined;

  const isBusy = isTransactionsLoading || isTransactionsFetching || isRouteRefreshPending;

  return (
    <main className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-20 sm:px-6">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/4 top-0 -z-10 h-[380px] w-[640px] -translate-x-1/2 rounded-full bg-primary/8 blur-[150px]"
        aria-hidden="true"
      />

      <PageHeader
        eyebrow="Finance"
        title="Wallet"
        description="Manage your earnings, payouts, and financial history in one place."
      />

      <div className="space-y-8">
        {/* Stats */}
        <WalletStats wallet={wallet} isLoading={isWalletLoading} />

        {/* Transactions + Payouts */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <DataTable
              data={transactions}
              columns={walletTransactionColumns}
              isLoading={isBusy}
              emptyMessage="No transactions found."
              sorting={undefined}
              pagination={{
                state: optimisticPaginationState,
                onPaginationChange: handlePaginationChange,
              }}
              search={{
                initialValue: searchTermFromUrl,
                placeholder: "Search transactions...",
                debounceMs: 700,
                onDebouncedChange: handleDebouncedSearchChange,
              }}
            />
          </div>

          <div className="lg:col-span-4">
            <WalletPayouts profile={profile} isLoading={isWalletLoading} />
          </div>
        </div>
      </div>
    </main>
  );
};
