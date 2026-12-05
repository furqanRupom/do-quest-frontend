"use client"

import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { ISubmission, SubmissionStatus } from "@/types/submission.types"
import { format } from "date-fns"
import { 
  AlertCircle, 
  CheckCircle2, 
  MessageSquare, 
  ExternalLink, 
  User, 
  ClipboardList, 
  Clock,
  FileText
} from "lucide-react"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  submission: ISubmission | null
  onResubmit?: () => void
}

const formatDateTime = (value?: string) => {
  if (!value) return "N/A"
  const d = new Date(value)
  if (isNaN(d.getTime())) return "N/A"
  return format(d, "MMM dd, yyyy hh:mm a")
}

const getStatusColor = (status: SubmissionStatus | string) => {
  switch (status) {
    case SubmissionStatus.pending:
      return "text-muted-foreground"
    case SubmissionStatus.approved:
      return "text-primary"
    case SubmissionStatus.rejected:
      return "text-destructive"
    case SubmissionStatus.revision_requested:
      return "text-secondary"
    default:
      return "text-muted-foreground"
  }
}

const getStatusIcon = (status: SubmissionStatus | string) => {
  switch (status) {
    case SubmissionStatus.approved:
      return <CheckCircle2 className="w-5 h-5" />
    case SubmissionStatus.rejected:
      return <AlertCircle className="w-5 h-5" />
    case SubmissionStatus.revision_requested:
      return <MessageSquare className="w-5 h-5" />
    default:
      return <Clock className="w-5 h-5" />
  }
}


export default function ViewMySubmissionDetailsDialog({
  open,
  onOpenChange,
  submission,
  onResubmit,
}: Props) {
  if (!submission) {
    return null
  }

  const canResubmit =
    submission.status === SubmissionStatus.rejected ||
    submission.status === SubmissionStatus.revision_requested

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* Updated max width and added w-full for consistency */}
      <DialogContent className="max-h-[90vh] max-w-5xl w-full overflow-hidden p-0">
        <DialogHeader className="border-b px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <DialogTitle>Your Submission</DialogTitle>
            <DialogDescription>
              View and manage your submission details
            </DialogDescription>
          </div>
          {canResubmit && onResubmit && (
            <Button onClick={onResubmit} className="sm:ml-auto shrink-0">
              Resubmit
            </Button>
          )}
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-5rem)]">
          <div className="space-y-5 px-6 py-5">
            
            {/* Status & ID Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border p-4 bg-muted/30">
              <div className="flex items-center gap-3">
                <div className={getStatusColor(submission.status)}>
                  {getStatusIcon(submission.status)}
                </div>
                <span className="font-semibold text-lg">
                  {submission.status?.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
                </span>
              </div>
              <Badge className={`text-xs py-1 px-3 font-medium `}>
                ID: {submission._id?.substring(0, 10)}...
              </Badge>
            </div>

            {/* Feedback Section - Moved up for better visibility when resubmitting */}
            <div className="space-y-3">
              {/* Revision Note */}
              {submission.revisionNote && (
                <div className="rounded-lg border border-secondary/30 bg-secondary/5 p-4">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                    <div>
                      <h3 className="mb-1 font-semibold text-secondary">Revision Requested</h3>
                      <p className="whitespace-pre-wrap text-sm text-foreground/80">
                        {submission.revisionNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Rejection Reason */}
              {submission.rejectionReason && (
                <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                    <div>
                      <h3 className="mb-1 font-semibold text-destructive">Rejection Reason</h3>
                      <p className="whitespace-pre-wrap text-sm text-foreground/80">
                        {submission.rejectionReason}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Task Information */}
            <div className="rounded-lg border p-4">
              <h3 className="mb-4 font-semibold flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-muted-foreground" />
                Task Information
              </h3>
              <div className="space-y-1 text-sm">
                <p className="text-muted-foreground">Task Name</p>
                <p className="font-medium">
                  {typeof submission.task === "string"
                    ? submission.task
                    : submission.task?.title || "N/A"}
                </p>
              </div>
            </div>

            {/* Your Message */}
            <div className="rounded-lg border p-4">
              <h3 className="mb-3 font-semibold flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                Your Message
              </h3>
              <div className="text-sm text-foreground whitespace-pre-wrap bg-muted/50 p-4 rounded-md border">
                {submission.message || "No message provided"}
              </div>
            </div>

            {/* Your Attachments - Links/URLs */}
            {submission.attachments && submission.attachments.length > 0 && (
              <div className="rounded-lg border p-4">
                <h3 className="mb-3 font-semibold flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  Your Attachments ({submission.attachments.length})
                </h3>
                <div className="space-y-2">
                  {submission.attachments.map((attachment, index) => (
                    <a
                      key={index}
                      href={attachment}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-md border bg-muted/30 p-3 transition-colors hover:border-primary/40 hover:bg-muted/60"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                      <span className="truncate text-sm text-primary group-hover:underline">
                        {attachment}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="rounded-lg border p-4">
              <h3 className="mb-4 font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                Timeline
              </h3>
              <div className="space-y-0 text-sm">
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-muted-foreground">Submitted</span>
                  <span className="font-medium">{formatDateTime(submission.createdAt)}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span className="font-medium">{formatDateTime(submission.updatedAt)}</span>
                </div>
              </div>
            </div>

          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
