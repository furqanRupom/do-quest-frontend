import { ITimeSeriesAmount } from "@/types/dashboard.types"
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
  data: ITimeSeriesAmount[]
}

const EarningsLineChart = ({ data }: Props) => {
  const formatted = data.map((d) => ({
    date: d.date,
    earnings: d.amount,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Earnings</CardTitle>
        <CardDescription>Earnings trend over the last 30 days</CardDescription>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formatted} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="date" {...chartAxisProps} />
            <YAxis {...chartAxisProps} />
            <Tooltip content={DarkTooltip} />
            <Line
              type="monotone"
              dataKey="earnings"
              stroke={chartColors.primary}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: chartColors.primary }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default EarningsLineChart
