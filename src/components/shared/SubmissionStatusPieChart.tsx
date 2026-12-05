import { ISubmissionStatusGraphResponse } from "@/types/dashboard.types"
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { DarkTooltip } from "./charts/DarkToolTip"

interface Props {
  data: ISubmissionStatusGraphResponse | null
}

const SubmissionStatusPieChart = ({ data }: Props) => {
  const COLORS: Record<string, string> = {
    PENDING: "var(--secondary)",
    APPROVED: "var(--primary)",
    REJECTED: "var(--destructive)",
    REVISION_REQUESTED: "color-mix(in oklab, var(--primary) 60%, var(--secondary))",
    EXPIRED: "var(--muted-foreground)",
  }

  const formatted = data?.map((item) => ({
    name: item._id || "Unknown",
    value: item.count || 0,
  })) || []

  const getColor = (name: string) => {
    return COLORS[name] || "var(--primary)"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submission Status Distribution</CardTitle>
        <CardDescription>Breakdown of submissions by current status</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={formatted}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={100}
              innerRadius={54}
              paddingAngle={2}
              stroke="var(--card)"
              strokeWidth={2}
              fill="var(--primary)"
              dataKey="value"
            >
              {formatted.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.name)} />
              ))}
            </Pie>
            <Tooltip content={DarkTooltip} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default SubmissionStatusPieChart
