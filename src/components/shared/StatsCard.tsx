import { getIconComponent } from "@/lib/iconMapper";
import { cn } from "@/lib/utils";
import { createElement } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface StatsCardProps {
    title : string;
    value : string | number;
    iconName : string;
    description ?: string
    className ?: string;
}


const StatsCard = ({title, value, iconName, description, className}: StatsCardProps) => {
  return (
    <Card className={cn("hover-lift hover:border-primary/30 hover:shadow-[0_24px_60px_-44px_color-mix(in_oklab,var(--primary)_60%,transparent)]", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          {createElement(getIconComponent(iconName), { className: "w-5 h-5" })}
        </div>
      </CardHeader>

      <CardContent className="space-y-1">
        <div className="text-3xl font-semibold tracking-tight text-foreground">{value}</div>
        {
            description && (
                <p className="text-xs font-medium text-muted-foreground">
                    {description}
                </p>
            )
        }
      </CardContent>
    </Card>
  );
}

export default StatsCard
