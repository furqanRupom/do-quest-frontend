import LogoIcon from "@/components/logo/LogoIcon";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface AuthCenteredProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function AuthCentered({ title, description, children }: AuthCenteredProps) {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-12">
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.1] [mask-image:radial-gradient(ellipse_55%_50%_at_50%_45%,#000_62%,transparent_100%)] grid-bg"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 size-80 translate-y-1/2 rounded-full bg-secondary/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back home
          </Link>
          <Link href="/" className="inline-flex items-center gap-2">
            <LogoIcon width={26} height={26} />
            <span className="text-lg font-bold tracking-tight text-foreground">
              Do<span className="text-primary">.</span>Quest
            </span>
          </Link>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-3 duration-500">
          <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-7 shadow-[0_30px_80px_-50px_color-mix(in_oklab,var(--foreground)_60%,transparent)] backdrop-blur-xl sm:p-9">
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-60"
              aria-hidden="true"
            />

            <div className="mb-7 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {title}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </div>

            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthCentered;
