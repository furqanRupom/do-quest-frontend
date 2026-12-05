import { IFinanceOverviewResponse } from "@/types/dashboard.types"
import {
  AreaChart,
  Area,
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
  earningsData: IFinanceOverviewResponse["earnings"] | null
  spendingData: IFinanceOverviewResponse["spending"] | null
}

const FinanceOverviewAreaChart = ({ earningsData, spendingData }: Props) => {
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
        <CardDescription>Net financial flow across the selected period</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={formatted} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorSpending" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="date" {...chartAxisProps} />
            <YAxis {...chartAxisProps} />
            <Tooltip content={DarkTooltip} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            <Area
              type="monotone"
              dataKey="earnings"
              stroke={chartColors.primary}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorEarnings)"
              name="Earnings"
            />
            <Area
              type="monotone"
              dataKey="spending"
              stroke={chartColors.secondary}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorSpending)"
              name="Spending"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default FinanceOverviewAreaChart
