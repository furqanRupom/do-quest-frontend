import AuthShell from "@/components/modules/Auth/AuthShell";
import SignUpForm from "@/components/modules/Auth/Sign-Up-Form";
import { Metadata } from "next";

interface SignUpParams {
  searchParams: Promise<{ redirect?: string }>;
}

export const metadata: Metadata = {
  title: "Sign Up - Do.Quest",
  description: "Do.Quest sign up page",
};

const signUpPage = async ({ searchParams }: SignUpParams) => {
  const params = await searchParams;
  const redirectPath = params.redirect;

  return (
    <AuthShell
      eyebrow="Join the movement"
      headline={
        <>
          Join the{" "}
          <span className="text-gradient">meritocracy</span>
        </>
      }
      description="Forge your path in the frontier of digital achievement. Earn high-value rewards by applying elite skills to real-world quests."
      points={[
        "Get matched with real projects",
        "Build a verifiable portfolio",
        "Get paid securely and fast",
      ]}
      title="Create your account"
      subtitle="Forge your digital identity and start your first quest today."
      variant="secondary"
    >
      <SignUpForm redirectPath={redirectPath} />
    </AuthShell>
  );
};

export default signUpPage;
