"use client"

import { ShieldCheck, Info, ExternalLink, Landmark, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { stripeDashboard, stripeOnBoarding } from "@/services/stripe.service";
import { Profile } from "@/types/profile.types";
import { WalletPayoutsSkeleton } from "@/components/skeleton/WalletPayoutsSkeleton";

interface WalletPayoutsProps {
  profile: Profile;
  isLoading?: boolean;
}

export function WalletPayouts({ profile, isLoading = false }: WalletPayoutsProps) {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: () => stripeOnBoarding(),
    onSuccess: (data) => {
      if (data?.data?.url) window.location.href = data.data.url;
    },
  });

  const { mutateAsync: stripeMutateAsync, isPending: stripeIsPending } = useMutation({
    mutationFn: () => stripeDashboard(),
    onSuccess: (data) => {
      if (data?.data?.url) window.location.href = data.data.url;
    },
  });

  const handleSetup = async () => {
    try { await mutateAsync(); } catch (error) { console.error(error); }
  };

  const handleStripeDashboard = async () => {
    try { await stripeMutateAsync(); } catch (error) { console.error(error); }
  };

  if (isLoading) return <WalletPayoutsSkeleton />;

  const isPayoutsEnabled = profile?.payoutsEnabled === true;

  return (
    <Card className="h-full overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
            <Landmark size={20} />
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-semibold tracking-tight">Payouts</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {isPayoutsEnabled
                ? "Your Stripe account is connected and ready."
                : "Connect your bank account via Stripe"}
            </p>
          </div>
        </div>

        {isPayoutsEnabled ? (
          <div className="space-y-4 border-t border-border/60 pt-5">
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck size={18} />
              <span className="text-sm font-semibold">Payouts Active</span>
            </div>

            <Button
              className="flex w-full cursor-pointer items-center gap-2 font-semibold"
              onClick={handleStripeDashboard}
              disabled={stripeIsPending}
            >
              {stripeIsPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ExternalLink size={16} />}
              Stripe Dashboard
            </Button>
          </div>
        ) : (
          <div className="space-y-4 border-t border-border/60 pt-5">
            <Alert className="border-primary/25 bg-primary/8 text-primary">
              <Info size={14} className="text-primary" />
              <AlertDescription className="text-sm font-semibold">
                Stripe Setup Required
              </AlertDescription>
            </Alert>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Complete a quick setup to receive bounty payouts directly to your bank.
            </p>

            <Button
              className="flex w-full cursor-pointer items-center gap-2 font-semibold"
              onClick={handleSetup}
              disabled={isPending}
            >
              {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ExternalLink size={16} />}
              Complete Stripe Setup
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
