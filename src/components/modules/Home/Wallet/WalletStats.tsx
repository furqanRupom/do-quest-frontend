"use client";

import { Wallet, Clock, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { IWallet } from "@/types/wallet.types";
import { WalletStatsSkeleton } from "@/components/skeleton/WalletStatsSkeleton";

function formatMoney(cents: number): string {
  return `$${(cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

interface WalletStatsProps {
  wallet: IWallet;
  isLoading?: boolean;
}

export function WalletStats({ wallet, isLoading = false }: WalletStatsProps) {
  if (isLoading) {
    return <WalletStatsSkeleton />;
  }

  const stats = [
    {
      label: "Available Balance",
      value: formatMoney(wallet.availableBalance),
      subtext: "Ready for withdrawal",
      icon: Wallet,
      bar: "bg-primary",
      iconClass: "border-primary/25 bg-primary/10 text-primary",
    },
    {
      label: "Pending Balance",
      value: formatMoney(wallet.pendingBalance),
      subtext: "Processing in 3–5 days",
      icon: Clock,
      bar: "bg-secondary",
      iconClass: "border-secondary/25 bg-secondary/10 text-secondary",
    },
    {
      label: "Total Earnings",
      value: formatMoney(wallet.totalEarnings),
      subtext: "Lifetime achievement",
      icon: TrendingUp,
      bar: "bg-accent",
      iconClass: "border-accent/30 bg-accent/10 text-accent",
    },
  ];

  return (
    <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className="group relative overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-border hover:shadow-[0_18px_50px_-32px_color-mix(in_oklab,var(--foreground)_55%,transparent)]"
        >
          {/* left accent bar */}
          <div className={`absolute inset-y-0 left-0 w-[3px] ${stat.bar}`} />

          <CardContent className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {stat.label}
              </p>
              <span
                className={`flex size-9 items-center justify-center rounded-lg border ${stat.iconClass}`}
              >
                <stat.icon size={16} />
              </span>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs font-medium text-muted-foreground">
              {stat.subtext}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
