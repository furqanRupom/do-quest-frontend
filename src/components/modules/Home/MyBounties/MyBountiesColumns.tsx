import DateCell from "@/components/shared/cell/DateCell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ITaskAndBounty } from "@/types/bounty.types"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const formatLabel = (value?: string) => {
  if (!value) return "—"
  return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

const getStatusConfig = (status: string) => {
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

const getPaymentConfig = (status?: string) => {
  switch (status) {
    case "RELEASED":
    case "PAID":
      return "border-primary/40 bg-primary/10 text-primary"
    case "PENDING":
      return "border-secondary/40 bg-secondary/10 text-secondary"
    case "FAILED":
      return "border-destructive/40 bg-destructive/10 text-destructive"
    default:
      return "border-border bg-muted text-muted-foreground"
  }
}

export const myBountiesColumns: ColumnDef<ITaskAndBounty>[] = [
  {
    id: "title",
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => (
      <span className="line-clamp-1 font-medium">
        {row.original.title}
      </span>
    ),
  },

  {
    id: "budget",
    accessorKey: "budget",
    header: "Budget",
    cell: ({ row }) => (
      <span className="text-sm font-semibold tabular-nums">
        ${row.original.budget}
      </span>
    ),
  },

  {
    id: "status",
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getStatusConfig(row.original.status)}`}
      >
        {formatLabel(row.original.status)}
      </Badge>
    ),
  },

  {
    id: "paymentFlowStatus",
    accessorKey: "paymentFlowStatus",
    header: "Payment",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getPaymentConfig(row.original.paymentFlowStatus)}`}
      >
        {formatLabel(row.original.paymentFlowStatus)}
      </Badge>
    ),
  },

  {
    id: "deadline",
    accessorKey: "deadline",
    header: "Deadline",
    cell: ({ row }) => {
      if (!row.original.deadline) {
        return <span className="text-sm text-muted-foreground">N/A</span>
      }

      return (
        <DateCell
          date={row.original.deadline}
          formatString="MMM dd, yyyy"
        />
      )
    },
  },

  {
    id: "createdAt",
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => {
      if (!row.original.createdAt) {
        return <span className="text-sm text-muted-foreground">N/A</span>
      }

      return (
        <DateCell
          date={row.original.createdAt}
          formatString="MMM dd, yyyy"
        />
      )
    },
  },
  {
    id: "manageSubmissions",
    header: "Submissions",
    cell: ({ row }) => {
      const id = row.original._id
      return (
        <Link href={`/my-bounties/${id}/submissions`}>
          <Button className="cursor-pointer gap-1.5" variant="outline" size="sm">
            View
            <ArrowUpRight className="size-3.5" />
          </Button>
        </Link>
      )
    },
  },
]
