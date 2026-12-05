"use client"

import { getUserAction } from "@/app/(dashboard)/admin/dashboard/users-management/_action"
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
import { Building2, CalendarDays, Mail, MapPin, ShieldCheck, UserRound } from "lucide-react"
import type { ReactNode } from "react"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    userId: string | null
}

const formatDateTime = (value?: string) => {
    if (!value) return "N/A"
    const d = new Date(value)
    if (isNaN(d.getTime())) return "N/A"
    return format(d, "MMM dd, yyyy hh:mm a")
}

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

export default function ViewUsersDialog({ open, onOpenChange, userId }: Props) {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["user-details", userId],
        queryFn: () => getUserAction(userId!),
        enabled: open && !!userId,
    })

    const user = data?.success ? data.data : null

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] max-w-3xl overflow-hidden p-0">
                <DialogHeader className="border-b border-border/70 px-6 py-5">
                    <DialogTitle>User Details</DialogTitle>
                    <DialogDescription>View full user information</DialogDescription>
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
                                Failed to load user. Please try again.
                            </div>
                        )}

                        {user && (
                            <>
                                <SectionCard
                                    icon={<UserRound className="size-4" />}
                                    title="Basic Info"
                                >
                                    <DetailRow label="ID">
                                        <span className="font-mono text-xs text-muted-foreground">
                                            {user._id}
                                        </span>
                                    </DetailRow>
                                    <DetailRow label="Name">{user.name || "—"}</DetailRow>
                                    <DetailRow label="Username">@{user.username}</DetailRow>
                                    <DetailRow label="Email">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Mail className="size-3.5 text-muted-foreground" />
                                            {user.email}
                                        </span>
                                    </DetailRow>
                                    <DetailRow label="Role">
                                        <span className="capitalize">{user.role}</span>
                                    </DetailRow>
                                </SectionCard>

                                <SectionCard
                                    icon={<Building2 className="size-4" />}
                                    title="Profile"
                                >
                                    <DetailRow label="Location">
                                        <span className="inline-flex items-center gap-1.5">
                                            <MapPin className="size-3.5 text-muted-foreground" />
                                            {user.location || "—"}
                                        </span>
                                    </DetailRow>
                                    <DetailRow label="Company">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Building2 className="size-3.5 text-muted-foreground" />
                                            {user.company || "—"}
                                        </span>
                                    </DetailRow>
                                </SectionCard>

                                <SectionCard
                                    icon={<ShieldCheck className="size-4" />}
                                    title="Status"
                                >
                                    <div className="flex flex-wrap gap-2 py-1">
                                        <Badge
                                            variant="outline"
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                                user.isDeleted
                                                    ? "border-destructive/40 bg-destructive/10 text-destructive"
                                                    : "border-primary/40 bg-primary/10 text-primary"
                                            }`}
                                        >
                                            {user.isDeleted ? "Deleted" : "Active"}
                                        </Badge>
                                        <Badge
                                            variant="outline"
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                                user.needPasswordChange
                                                    ? "border-secondary/40 bg-secondary/10 text-secondary"
                                                    : "border-border bg-muted text-muted-foreground"
                                            }`}
                                        >
                                            {user.needPasswordChange
                                                ? "Password Change Required"
                                                : "Password OK"}
                                        </Badge>
                                    </div>
                                </SectionCard>

                                <SectionCard
                                    icon={<CalendarDays className="size-4" />}
                                    title="Meta"
                                >
                                    <DetailRow label="Created">
                                        {formatDateTime(user.createdAt)}
                                    </DetailRow>
                                    <DetailRow label="Updated">
                                        {formatDateTime(user.updatedAt)}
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
