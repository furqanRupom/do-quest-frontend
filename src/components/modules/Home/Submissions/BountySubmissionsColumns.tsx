"use client"

import DateCell from "@/components/shared/cell/DateCell"
import { Badge } from "@/components/ui/badge"
import { ISubmission, SubmissionStatus } from "@/types/submission.types"
import { ColumnDef } from "@tanstack/react-table"
import { CheckCircle2, XCircle, MessageSquare } from "lucide-react"

const truncateText = (
  text: string | undefined | null,
  maxLen: number = 40
): string => {
  if (!text) return ""
  if (text.length <= maxLen) return text
  return `${text.slice(0, maxLen)}...`
}

const formatStatus = (status: SubmissionStatus | string) =>
  String(status).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())

const getStatusConfig = (status: SubmissionStatus | string) => {
  switch (status) {
    case SubmissionStatus.pending:
      return {
        label: formatStatus(status),
        icon: null,
        className: "border-border bg-muted text-muted-foreground",
      }
    case SubmissionStatus.approved:
      return {
        label: formatStatus(status),
        icon: <CheckCircle2 className="h-3.5 w-3.5" />,
        className: "border-primary/40 bg-primary/10 text-primary",
      }
    case SubmissionStatus.rejected:
      return {
        label: formatStatus(status),
        icon: <XCircle className="h-3.5 w-3.5" />,
        className: "border-destructive/40 bg-destructive/10 text-destructive",
      }
    case SubmissionStatus.revision_requested:
      return {
        label: formatStatus(status),
        icon: <MessageSquare className="h-3.5 w-3.5" />,
        className: "border-secondary/40 bg-secondary/10 text-secondary",
      }
    default:
      return {
        label: formatStatus(status),
        icon: null,
        className: "border-border bg-muted text-muted-foreground",
      }
  }
}

const StatusCell = ({ status }: { status: SubmissionStatus | string }) => {
  const config = getStatusConfig(status)
  return (
    <Badge variant="outline" className={`gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${config.className}`}>
      {config.icon}
      {config.label}
    </Badge>
  )
}

export const bountySubmissionColumns: ColumnDef<ISubmission>[] = [
  {
    id: "task",
    accessorKey: "task",
    header: "Task",
    cell: ({ row }) => (
      <span className="line-clamp-1 text-sm font-medium">
        {typeof row.original.task === "string"
          ? row.original.task
          : row.original.task?.title || "N/A"}
      </span>
    ),
  },
  {
    id: "user",
    accessorKey: "user",
    header: "User",
    cell: ({ row }) => (
      <span className="text-sm">
        {typeof row.original.user === "string"
          ? row.original.user
          : row.original.user?.username ||
          row.original.user?.email ||
          "Anonymous"}
      </span>
    ),
  },
  {
    id: "status",
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusCell status={row.original.status} />,
  },
  {
    id: "attachments",
    accessorKey: "attachments",
    header: "Attachments",
    enableSorting: false,
    cell: ({ row }) => {
      const count = row.original.attachments?.length ?? 0
      return (
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{count}</span>
          {count > 0 && (
            <span className="text-xs text-muted-foreground">attachment{count !== 1 ? "s" : ""}</span>
          )}
        </div>
      )
    },
  },
  {
    id: "createdAt",
    accessorKey: "createdAt",
    header: "Submitted",
    cell: ({ row }) => {
      if (!row.original.createdAt) return <span className="text-sm text-muted-foreground">N/A</span>
      return <DateCell date={row.original.createdAt} formatString="MMM dd, yyyy" />
    },
  },
  // No Actions column needed here - DataTable handles it!
]

export const myBountySubmissionColumns: ColumnDef<ISubmission>[] = [
  {
    id: "task",
    accessorKey: "task",
    header: "Task",
    cell: ({ row }) => (
      <span className="line-clamp-1 text-sm font-medium">
        {typeof row.original.task === "string" ? truncateText(row.original.task, 40)
          : truncateText(row.original.task?.title, 40) || "N/A"}
      </span>
    ),
  },
  {
    id: "status",
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusCell status={row.original.status} />,
  },
  {
    id: "attachments",
    accessorKey: "attachments",
    header: "Attachments",
    enableSorting: false,
    cell: ({ row }) => {
      const count = row.original.attachments?.length ?? 0
      return (
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{count}</span>
          {count > 0 && (
            <span className="text-xs text-muted-foreground">attachment{count !== 1 ? "s" : ""}</span>
          )}
        </div>
      )
    },
  },
  {
    id: "createdAt",
    accessorKey: "createdAt",
    header: "Submitted",
    cell: ({ row }) => {
      if (!row.original.createdAt) return <span className="text-sm text-muted-foreground">N/A</span>
      return <DateCell date={row.original.createdAt} formatString="MMM dd, yyyy" />
    },
  },
  // No Actions column needed here - DataTable handles it!
]
