import { Card, CardContent } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export function WalletPayoutsSkeleton() {
  return (
    <Card className="h-full border-border/70 bg-card/70 backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="mb-6 flex items-start gap-4">
          <Skeleton className="mt-1 size-11 shrink-0 rounded-xl" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <div className="space-y-4 border-t border-border/60 pt-5">
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      </CardContent>
    </Card>
  );
}
