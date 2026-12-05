import { ICategoryStatsGraphResponse } from "@/types/dashboard.types"
import {
  BarChart,
  Bar,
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
  data: ICategoryStatsGraphResponse | null
}

const CategoryStatsBarChart = ({ data }: Props) => {
  const formatted = data?.map((item) => ({
    category: item.category || "Unknown",
    count: item.count || 0,
  })) || []

  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance by Category</CardTitle>
        <CardDescription>Tasks and submissions grouped by category</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={formatted} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
            <CartesianGrid {...chartGridProps} />
            <XAxis
              dataKey="category"
              angle={-45}
              textAnchor="end"
              height={100}
              {...chartAxisProps}
            />
            <YAxis {...chartAxisProps} />
            <Tooltip content={DarkTooltip} cursor={{ fill: "var(--muted)", opacity: 0.35 }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="tasks" fill={chartColors.secondary} name="Tasks" radius={[6, 6, 0, 0]} maxBarSize={32} />
            <Bar dataKey="submissions" fill={chartColors.primary} name="Submissions" radius={[6, 6, 0, 0]} maxBarSize={32} />
            <Bar dataKey="earnings" fill="color-mix(in oklab, var(--primary) 55%, var(--secondary))" name="Earnings" radius={[6, 6, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default CategoryStatsBarChart
