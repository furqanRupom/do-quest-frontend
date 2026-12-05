import { Card, CardContent } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export function WalletStatsSkeleton() {
  return (
    <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <Card key={i} className="relative overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
          <div className="absolute inset-y-0 left-0 w-[3px] bg-muted" />
          <CardContent className="space-y-4 p-6">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-8 w-36" />
            <Skeleton className="h-3 w-32" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
