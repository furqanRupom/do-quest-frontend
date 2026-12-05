import { ITimeSeriesAmount } from "@/types/dashboard.types"
import {
  ComposedChart,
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
  earningsData: ITimeSeriesAmount[] | null
  spendingData: ITimeSeriesAmount[] | null
}

const EarningsVsSpendingChart = ({ earningsData, spendingData }: Props) => {
  // Merge the two datasets by date
  const mergedData = new Map<string, { date: string; earnings?: number; spending?: number }>()

  earningsData?.forEach((item) => {
    mergedData.set(item.date, {
      date: item.date,
      earnings: item.amount,
    })
  })

  spendingData?.forEach((item) => {
    const existing = mergedData.get(item.date) || { date: item.date }
    mergedData.set(item.date, {
      ...existing,
      spending: item.amount,
    })
  })

  const formatted = Array.from(mergedData.values())

  return (
    <Card>
      <CardHeader>
        <CardTitle>Earnings vs Spending</CardTitle>
        <CardDescription>Compare incoming earnings with outgoing spend</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={formatted} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="date" {...chartAxisProps} />
            <YAxis yAxisId="left" {...chartAxisProps} />
            <YAxis yAxisId="right" orientation="right" {...chartAxisProps} />
            <Tooltip content={DarkTooltip} cursor={{ fill: "var(--muted)", opacity: 0.35 }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            <Bar yAxisId="left" dataKey="earnings" fill={chartColors.primary} name="Earnings" radius={[6, 6, 0, 0]} maxBarSize={36} />
            <Bar yAxisId="left" dataKey="spending" fill={chartColors.secondary} name="Spending" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default EarningsVsSpendingChart
