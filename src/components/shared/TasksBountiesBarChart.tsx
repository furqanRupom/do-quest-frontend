import { BarChartData } from "@/types/dashboard.types"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { DarkTooltip } from "./charts/DarkToolTip"
import { chartAxisProps, chartColors, chartGridProps } from "./charts/chartTheme"



interface TasksBountiesBarChartProps {
  data: BarChartData[]
}

// Format in UTC so SSR and the browser render identical month labels.
const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "short",
  year: "numeric",
})

function formatMonth(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value)
  if (isNaN(date.getTime())) return "—"
  return MONTH_FORMATTER.format(date)
}

const TasksBountiesBarChart = ({ data }: TasksBountiesBarChartProps) => {

  if (!data || !Array.isArray(data)) {
    return (
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Tasks and Bounties Trends</CardTitle>
          <CardDescription>Monthly Tasks and Bounties Statistics</CardDescription>
        </CardHeader>
        <CardContent className="flex h-75 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Invalid data provided for the chart.
          </p>
        </CardContent>
      </Card>
    )
  }


  const formattedData = data.map((item) => ({
    month: formatMonth(item.month),
    tasks: Number(item.count)
  }))


  if (!formattedData.length || formattedData.every(item => item.tasks === 0)) {
    return (
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Tasks and Bounties Trends</CardTitle>
          <CardDescription>Monthly Tasks and Bounties Statistics</CardDescription>
        </CardHeader>
        <CardContent className="flex h-75 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            No tasks and bounties data available.
          </p>
        </CardContent>
      </Card>
    );
  }
  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Tasks and Bounties Trends</CardTitle>
        <CardDescription>Monthly Tasks and Bounties Statistics</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={formattedData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="month" {...chartAxisProps} />
            <YAxis
              allowDecimals={false}
              {...chartAxisProps}
            />
            <Tooltip content={DarkTooltip} cursor={{ fill: "var(--muted)", opacity: 0.35 }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            <Bar
              dataKey="tasks"
              name="Tasks & Bounties"
              fill={chartColors.primary}
              radius={[6, 6, 0, 0]}
              maxBarSize={56}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default TasksBountiesBarChart
