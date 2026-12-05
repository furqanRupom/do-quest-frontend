import DateCell from "@/components/shared/cell/DateCell"
import { Badge } from "@/components/ui/badge"
import { IUser } from "@/types/user.types"
import { ColumnDef } from "@tanstack/react-table"

const formatLabel = (value?: string) => {
    if (!value) return "—"
    return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

const getRoleConfig = (role: string) => {
    switch (role?.toUpperCase()) {
        case "ADMIN":
            return "border-secondary/40 bg-secondary/10 text-secondary"
        case "USER":
            return "border-primary/40 bg-primary/10 text-primary"
        default:
            return "border-border bg-muted text-muted-foreground"
    }
}

export const UsersColumns: ColumnDef<IUser>[] = [
    {
        id: "name",
        accessorKey: "name",
        header: "Name",
        cell: ({ row }) => (
            <span className="line-clamp-1 font-medium">
                {row.original.name}
            </span>
        ),
    },
    {
        id: "username",
        accessorKey: "username",
        header: "Username",
        cell: ({ row }) => (
            <span className="text-sm text-muted-foreground">
                @{row.original.username}
            </span>
        ),
    },
    {
        id: "email",
        accessorKey: "email",
        header: "Email",
        cell: ({ row }) => (
            <span className="text-sm text-muted-foreground">
                {row.original.email}
            </span>
        ),
    },
    {
        id: "role",
        accessorKey: "role",
        header: "Role",
        cell: ({ row }) => (
            <Badge
                variant="outline"
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getRoleConfig(row.original.role)}`}
            >
                {formatLabel(row.original.role)}
            </Badge>
        ),
    },
    {
        id: "location",
        accessorKey: "location",
        header: "Location",
        cell: ({ row }) => (
            <span className="text-sm text-muted-foreground">
                {row.original.location || "—"}
            </span>
        ),
    },
    {
        id: "company",
        accessorKey: "company",
        header: "Company",
        cell: ({ row }) => (
            <span className="text-sm text-muted-foreground">
                {row.original.company || "—"}
            </span>
        ),
    },
    {
        id: "isDeleted",
        accessorKey: "isDeleted",
        header: "Account Status",
        cell: ({ row }) => (
            <Badge
                variant="outline"
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    row.original.isDeleted
                        ? "border-destructive/40 bg-destructive/10 text-destructive"
                        : "border-primary/40 bg-primary/10 text-primary"
                }`}
            >
                {row.original.isDeleted ? "Deleted" : "Active"}
            </Badge>
        ),
    },
    {
        id: "needPasswordChange",
        accessorKey: "needPasswordChange",
        header: "Password Change",
        cell: ({ row }) => (
            <Badge
                variant="outline"
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    row.original.needPasswordChange
                        ? "border-secondary/40 bg-secondary/10 text-secondary"
                        : "border-border bg-muted text-muted-foreground"
                }`}
            >
                {row.original.needPasswordChange ? "Required" : "Not Required"}
            </Badge>
        ),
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
]
