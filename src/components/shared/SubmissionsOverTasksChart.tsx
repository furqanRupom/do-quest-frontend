import { ITimeSeriesCount } from "@/types/dashboard.types"
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { DarkTooltip } from "./charts/DarkToolTip"
import { chartAxisProps, chartColors, chartGridProps } from "./charts/chartTheme"

interface Props {
  submissionData: ITimeSeriesCount[] | null
  taskData: ITimeSeriesCount[] | null
}

const SubmissionsOverTasksChart = ({ submissionData, taskData }: Props) => {
  // Merge the two datasets by date
  const mergedData = new Map<string, { date: string; submissions?: number; tasks?: number }>()

  submissionData?.forEach((item) => {
    mergedData.set(item.date, {
      date: item.date,
      submissions: item.count,
    })
  })

  taskData?.forEach((item) => {
    const existing = mergedData.get(item.date) || { date: item.date }
    mergedData.set(item.date, {
      ...existing,
      tasks: item.count,
    })
  })

  const formatted = Array.from(mergedData.values())

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submissions vs Tasks Created</CardTitle>
        <CardDescription>Submission volume against newly created tasks</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={formatted} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="date" {...chartAxisProps} />
            <YAxis yAxisId="left" label={{ value: "Submissions", angle: -90, position: "insideLeft", fill: "var(--muted-foreground)", fontSize: 11 }} {...chartAxisProps} />
            <YAxis
              yAxisId="right"
              orientation="right"
              label={{ value: "Tasks", angle: 90, position: "insideRight", fill: "var(--muted-foreground)", fontSize: 11 }}
              {...chartAxisProps}
            />
            <Tooltip content={DarkTooltip} cursor={{ fill: "var(--muted)", opacity: 0.35 }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            <Bar yAxisId="left" dataKey="submissions" fill={chartColors.primary} name="Submissions" radius={[6, 6, 0, 0]} maxBarSize={36} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="tasks"
              stroke={chartColors.secondary}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: chartColors.secondary }}
              name="Tasks Created"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default SubmissionsOverTasksChart
