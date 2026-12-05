import LogoIcon from "@/components/logo/LogoIcon";
import Link from "next/link";
import { ArrowLeft, Check, Sparkles } from "lucide-react";

interface AuthShellProps {
  /** Small label above the form title */
  eyebrow: string;
  /** Big marketing headline shown on the visual panel */
  headline: React.ReactNode;
  /** Supporting copy on the visual panel */
  description: string;
  /** Bullet points reinforcing the value proposition */
  points: string[];
  /** Form heading + supporting line */
  title: string;
  subtitle: string;
  /** Visual variant for the accent treatment */
  variant?: "primary" | "secondary";
  /** Optional footer under the form */
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export function AuthShell({
  eyebrow,
  headline,
  description,
  points,
  title,
  subtitle,
  variant = "primary",
  footer,
  children,
}: AuthShellProps) {
  const accent =
    variant === "primary"
      ? "from-primary to-secondary"
      : "from-secondary to-primary";

  return (
    <section className="relative flex min-h-svh flex-col md:flex-row">
      {/* =========================================
          LEFT — Visual / Marketing panel
          ========================================= */}
      <div className="relative hidden overflow-hidden border-r border-border/60 bg-card/30 md:flex md:w-1/2 lg:w-[54%]">
        {/* Ambient mesh */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.16] [mask-image:radial-gradient(ellipse_62%_55%_at_50%_45%,#000_60%,transparent_100%)] grid-bg"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-1/4 size-[28rem] rounded-full bg-primary/20 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-1/4 size-[26rem] rounded-full bg-secondary/20 blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-full flex-col justify-between p-10 lg:p-14">
          <Link
            href="/"
            className="group inline-flex w-fit items-center gap-2.5 rounded-xl text-foreground"
          >
            <span className="flex size-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
              <LogoIcon width={22} height={22} />
            </span>
            <span className="text-lg font-bold tracking-tight">
              Do<span className="text-primary">.</span>Quest
            </span>
          </Link>

          <div className="max-w-md">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="size-3.5" />
              {eyebrow}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight lg:text-5xl">
              {headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>

            <ul className="mt-8 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="size-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Do.Quest</span>
            <span className="uppercase tracking-[0.2em]">Digital Meritocracy</span>
          </div>
        </div>
      </div>

      {/* =========================================
          RIGHT — Form area
          ========================================= */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-10 sm:px-8 md:px-10 lg:px-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)] grid-bg"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-md">
          {/* Back to home + mobile logo */}
          <div className="mb-6 flex items-center justify-between md:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Home
            </Link>
            <div className="inline-flex items-center gap-2">
              <LogoIcon width={24} height={24} />
              <span className="text-lg font-bold tracking-tight">
                Do<span className="text-primary">.</span>Quest
              </span>
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-3 duration-500">
            <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-7 shadow-[0_30px_80px_-50px_color-mix(in_oklab,var(--foreground)_60%,transparent)] backdrop-blur-xl sm:p-9">
              <div
                className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent} opacity-60`}
                aria-hidden="true"
              />

              <div className="mb-7">
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
              </div>

              {children}
            </div>

            {footer && <div className="mt-6 text-center">{footer}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthShell;
