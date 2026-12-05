import { ITimeSeriesCount } from "@/types/dashboard.types"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { DarkTooltip } from "./charts/DarkToolTip"
import { chartAxisProps, chartColors, chartGridProps } from "./charts/chartTheme"

interface Props {
  data: ITimeSeriesCount[]
}

const SubmissionsBarChart = ({ data }: Props) => {
  const formatted = data.map((d) => ({
    date: d.date,
    submissions: d.count,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submissions</CardTitle>
        <CardDescription>Submission activity over the last 30 days</CardDescription>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={formatted} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="date" {...chartAxisProps} />
            <YAxis allowDecimals={false} {...chartAxisProps} />
            <Tooltip content={DarkTooltip} cursor={{ fill: "var(--muted)", opacity: 0.35 }} />
            <Bar
              dataKey="submissions"
              fill={chartColors.primary}
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default SubmissionsBarChart
