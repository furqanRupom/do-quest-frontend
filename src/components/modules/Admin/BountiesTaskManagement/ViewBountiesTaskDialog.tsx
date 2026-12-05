"use client"

import { getBountyTaskByIdAction } from "@/app/(dashboard)/admin/dashboard/bounties-management/_action"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { useQuery } from "@tanstack/react-query"
import { format } from "date-fns"
import {
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  FileText,
  Hash,
  Info,
  Tag,
} from "lucide-react"
import type { ReactNode } from "react"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  taskId: string | null
}

const formatDateTime = (value?: string) => {
  if (!value) return "N/A"
  const d = new Date(value)
  if (isNaN(d.getTime())) return "N/A"
  return format(d, "MMM dd, yyyy hh:mm a")
}

const formatLabel = (value?: string) => {
  if (!value) return "—"
  return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

const getStatusConfig = (status?: string) => {
  switch (status) {
    case "ACTIVE":
      return "border-primary/40 bg-primary/10 text-primary"
    case "COMPLETED":
      return "border-secondary/40 bg-secondary/10 text-secondary"
    case "CANCELLED":
      return "border-destructive/40 bg-destructive/10 text-destructive"
    default:
      return "border-border bg-muted text-muted-foreground"
  }
}

const SectionCard = ({
  icon,
  title,
  children,
}: {
  icon: ReactNode
  title: string
  children: ReactNode
}) => (
  <div className="rounded-xl border border-border/70 bg-muted/20 p-4">
    <div className="mb-2 flex items-center gap-2">
      <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
    </div>
    {children}
  </div>
)

const DetailRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-col gap-0.5 border-b border-border/60 py-2.5 last:border-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
      {label}
    </span>
    <span className="min-w-0 break-words text-sm text-foreground sm:text-right">
      {children}
    </span>
  </div>
)

export default function ViewBountyTaskDialog({
  open,
  onOpenChange,
  taskId,
}: Props) {

  const { data, isLoading, isError } = useQuery({
    queryKey: ["task-details", taskId],
    queryFn: () => getBountyTaskByIdAction(taskId!),
    enabled: open && !!taskId,
  })
  const task = data?.success ? data.data : null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-hidden p-0">
        <DialogHeader className="border-b border-border/70 px-6 py-5">
          <DialogTitle>Task / Bounty Details</DialogTitle>
          <DialogDescription>
            View full task information
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-5rem)]">
          <div className="space-y-4 px-6 py-5">

            {isLoading && (
              <div className="space-y-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-xl border border-border/70 p-4">
                    <Skeleton className="mb-3 h-5 w-32" />
                    <Skeleton className="mb-2 h-4 w-full" />
                    <Skeleton className="mb-2 h-4 w-4/5" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                ))}
              </div>
            )}

            {isError && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                Failed to load task. Please try again.
              </div>
            )}

            {task && (
              <>
                <SectionCard icon={<Info className="size-4" />} title="Basic">
                  <DetailRow label="ID">
                    <span className="font-mono text-xs text-muted-foreground">
                      {task._id}
                    </span>
                  </DetailRow>
                  <DetailRow label="Title">{task.title}</DetailRow>
                  <div className="pt-2.5">
                    <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Description
                    </p>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                      {task.description || "—"}
                    </p>
                  </div>
                </SectionCard>

                <SectionCard icon={<Hash className="size-4" />} title="Status">
                  <div className="flex flex-wrap gap-2 py-1">
                    <Badge
                      variant="outline"
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getStatusConfig(task.status)}`}
                    >
                      {formatLabel(task.status)}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="rounded-full border-border bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground"
                    >
                      {formatLabel(task.paymentFlowStatus)}
                    </Badge>
                  </div>
                </SectionCard>

                <SectionCard icon={<CircleDollarSign className="size-4" />} title="Budget">
                  <DetailRow label="Budget">
                    <span className="font-semibold tabular-nums">${task.budget}</span>
                  </DetailRow>
                  <DetailRow label="Deadline">{formatDateTime(task.deadline)}</DetailRow>
                  <DetailRow label="Max Submissions">
                    <span className="tabular-nums">{task.maxSubmissions}</span>
                  </DetailRow>
                </SectionCard>

                <SectionCard
                  icon={<CheckCircle2 className="size-4" />}
                  title="Requirements"
                >
                  {task.successRequirements?.length ? (
                    <ul className="space-y-2 py-1">
                      {task.successRequirements.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="py-1 text-sm text-muted-foreground">
                      No requirements specified.
                    </p>
                  )}
                </SectionCard>

                <SectionCard icon={<Tag className="size-4" />} title="Tags">
                  <div className="flex flex-wrap gap-2 py-1">
                    {task.categories?.map((c, i) => (
                      <Badge key={i} variant="secondary" className="rounded-full">
                        {c}
                      </Badge>
                    ))}
                    {task.tags?.map((t, i) => (
                      <Badge key={i} variant="outline" className="rounded-full">
                        {t}
                      </Badge>
                    ))}
                    {!task.categories?.length && !task.tags?.length && (
                      <span className="text-sm text-muted-foreground">
                        No tags added.
                      </span>
                    )}
                  </div>
                </SectionCard>

                <SectionCard icon={<CalendarDays className="size-4" />} title="Meta">
                  <DetailRow label="Created">
                    {formatDateTime(task.createdAt)}
                  </DetailRow>
                  <DetailRow label="Updated">
                    {formatDateTime(task.updatedAt)}
                  </DetailRow>
                </SectionCard>
              </>
            )}

          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
