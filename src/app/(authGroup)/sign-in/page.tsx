import AuthShell from "@/components/modules/Auth/AuthShell";
import SignInForm from "@/components/modules/Auth/Sign-In-Form";
import { Metadata } from "next";

interface SignInParams {
  searchParams: Promise<{ redirect?: string }>;
}
export const metadata: Metadata = {
  title: "Sign In - Do.Quest",
  description: "Do.Quest sign in page",
};

const signInPage = async ({ searchParams }: SignInParams) => {
  const params = await searchParams;
  const redirectPath = params.redirect;

  return (
    <AuthShell
      eyebrow="Welcome back"
      headline={
        <>
          Access the{" "}
          <span className="text-gradient">Frontier</span>
        </>
      }
      description="Reconnect to track your progress, claim high-value bounties, and climb the global meritocracy leaderboard."
      points={[
        "Track every bounty and submission",
        "Secure wallet and payouts",
        "Verified, merit-based rewards",
      ]}
      title="Sign In"
      subtitle="Access your dashboard and active bounties."
      variant="primary"
    >
      <SignInForm redirectPath={redirectPath} />
    </AuthShell>
  );
};

export default signInPage;
