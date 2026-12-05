"use client"
import { userDashboardMetaData } from "@/services/dashboard.service"
import { ApiResponse } from "@/types/api.types"
import { IUserMetaResponse } from "@/types/dashboard.types"
import { useQuery } from "@tanstack/react-query"
import { Target, FileCheck, DollarSign, Play } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface WelcomeCardProps {
  name: string
}

export default function WelcomeCard({ name }: WelcomeCardProps) {
  const { data: metaRes } = useQuery({
    queryKey: ["user-dashboard-meta"],
    queryFn: userDashboardMetaData,
    refetchOnWindowFocus: "always",
  })

  const meta = metaRes as ApiResponse<IUserMetaResponse>
  const bounties = meta?.data?.owner?.totalTasks ?? 0
  const submissions = meta?.data?.worker?.totalSubmissions ?? 0
  const earnings = meta?.data?.wallet?.totalEarnings ?? 0

  const stats = [
    {
      label: "Active bounties",
      value: bounties,
      icon: <Target size={20} />,
      iconCn: "bg-primary/10 text-primary",
      valueCn: "text-primary",
    },
    {
      label: "Submissions",
      value: submissions,
      icon: <FileCheck size={20} />,
      iconCn: "bg-secondary/10 text-secondary",
      valueCn: "text-secondary",
    },
    {
      label: "Total earnings",
      value: `$${earnings.toLocaleString("en-US")}`,
      icon: <DollarSign size={20} />,
      iconCn: "bg-primary/10 text-primary",
      valueCn: "text-primary",
    },
  ]

  return (
    <div className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-border/70 bg-card/70 px-6 py-8 backdrop-blur-sm lg:grid-cols-[1fr_auto] lg:px-10 lg:py-10">
      {/* Soft glow accent */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-primary/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden="true"
      />

      {/* Left — greeting */}
      <div className="relative min-w-0">

        <h2 className="mb-2.5 text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
          Hello, <span className="text-primary">{name}</span> 
          <br />
          Welcome back.
        </h2>

        <p className="mb-6 max-w-md text-sm leading-relaxed text-muted-foreground">
          Check out your current analysis — track your bounties, monitor
          submissions, and review earnings all in one place.
        </p>

        <Link
          href="/browse"
          className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
        >
          <Play size={13} />
          Explore bounties
        </Link>
      </div>

      {/* Right — stats */}
      <div className="relative flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {stats.map(({ label, value, icon, iconCn, valueCn }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-2xl border border-border/70 bg-muted/40 px-5 py-4"
          >
            <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", iconCn)}>
              {icon}
            </div>
            <div>
              <p className="mb-0.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                {label}
              </p>
              <p className={cn("text-xl font-semibold", valueCn)}>{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
