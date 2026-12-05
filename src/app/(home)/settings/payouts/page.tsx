// app/settings/payouts/page.tsx

import { PayoutsActivated } from "@/components/modules/Home/Settings/Payouts/PayoutsActivated";

interface PayoutsPageProps {
  // In Next.js 15+, searchParams is a Promise
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const PayoutsPage = async ({ searchParams }: PayoutsPageProps) => {
  // 1. Await the searchParams promise first
  const params = await searchParams;

  // 2. Now safely access the properties from the resolved object
  const success = typeof params.success === "string" ? params.success : null;
  const refresh = typeof params.refresh === "string" ? params.refresh : null;

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-5 pb-20 pt-28 sm:px-6">
      <div className="mb-10 text-center">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
          Finance
        </p>
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Payout Status
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your Stripe connection and payout status.
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        <PayoutsActivated success={success} refresh={refresh} />
      </div>
    </main>
  );
};

export default PayoutsPage;
