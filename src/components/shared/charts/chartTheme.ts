/**
 * Shared Recharts theming.
 *
 * All colours resolve from the existing CSS design tokens so charts follow
 * the brand palette (and light/dark mode) without any hardcoded hex values.
 */
export const chartColors = {
  primary: "var(--primary)",
  secondary: "var(--secondary)",
  destructive: "var(--destructive)",
  warning: "var(--secondary)",
  muted: "var(--muted-foreground)",
  border: "var(--border)",
} as const;

export const chartGridProps = {
  stroke: "var(--border)",
  strokeDasharray: "4 4",
  strokeOpacity: 0.55,
  vertical: false,
} as const;

export const chartAxisProps = {
  tick: { fill: "var(--muted-foreground)", fontSize: 11 },
  tickLine: false,
  axisLine: false,
  stroke: "var(--border)",
} as const;
