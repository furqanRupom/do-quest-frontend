
export const DarkTooltip = (
  { active, payload, label }: any
) => {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-border/70 bg-popover/95 px-3 py-2 shadow-xl backdrop-blur-xl">
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {String(label)}
      </p>

      {payload.map((item: any, index: number) => (
        <p key={index} className="text-sm text-popover-foreground">
          <span style={{ color: item.color }}>
            {item.name}:
          </span>{" "}
          <span className="font-medium">{item.value}</span>
        </p>
      ))}
    </div>
  )
}
