import { format } from "date-fns";

interface DateCellProps{
    date : string | Date;
    formatString ?: string;
}

/**
 * Format dates in UTC so the server and the browser always produce the same
 * string. Formatting in the runtime's local timezone can differ between the
 * server and the visitor and triggers React hydration mismatches.
 */
const UTC_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "2-digit",
    year: "numeric",
});

const DateCell = ({ date, formatString }: DateCellProps) => {

    if(!date) return <span className="text-sm text-muted-foreground">-</span>

    const parsed = new Date(date);
    if (isNaN(parsed.getTime())) {
        return <span className="text-sm text-muted-foreground">-</span>
    }

    const formattedDate =
        !formatString || formatString === "MMM dd, yyyy"
            ? UTC_DATE_FORMATTER.format(parsed)
            : format(parsed, formatString);

  return (
    <span className="text-sm">{formattedDate}</span>
  )
}

export default DateCell
