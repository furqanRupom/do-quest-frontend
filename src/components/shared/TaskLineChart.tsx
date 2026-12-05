import { ITimeSeriesCount } from "@/types/dashboard.types"
import {
  LineChart,
  Line,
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

const TaskLineChart = ({ data }: Props) => {
  const formatted = data.map((d) => ({
    date: d.date,
    tasks: d.count,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tasks Created</CardTitle>
        <CardDescription>New tasks created over time</CardDescription>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formatted} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="date" {...chartAxisProps} />
            <YAxis allowDecimals={false} {...chartAxisProps} />
            <Tooltip content={DarkTooltip} />
            <Line
              type="monotone"
              dataKey="tasks"
              stroke={chartColors.secondary}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: chartColors.secondary }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default TaskLineChart
