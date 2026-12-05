import React from "react";
import { Button } from "@/components/ui/button";
import { Star, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/animations/Reveal";

const Cta = () => {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="ring-glow relative overflow-hidden rounded-3xl border border-border/70 bg-card/70 p-10 text-center backdrop-blur-xl md:p-16">
            {/* Accent top glow */}
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[90px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 translate-x-1/3 translate-y-1/3 rounded-full bg-secondary/10 blur-[100px]"
              aria-hidden="true"
            />

            <h2 className="relative mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              Ready to Elevate Your{" "}
              <span className="text-gradient">Development Workflow</span>?
            </h2>

            <p className="relative mx-auto mt-5 mb-9 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Join top developers building high-performance applications. Start
              your journey today and accelerate your projects with modern tools.
            </p>

            <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 gap-2 px-8 text-base font-semibold">
                <Link href="/browse">
                  <Rocket className="size-5" />
                  Get Started
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 gap-2 border-border/80 bg-transparent px-8 text-base font-semibold hover:border-primary/40"
              >
                <Link href="/post-bounty">
                  Explore Features
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="relative mt-12 flex flex-col items-center justify-center gap-6 border-t border-border/70 pt-8 text-sm text-muted-foreground sm:flex-row sm:gap-10">
              <div className="flex items-center gap-2">
                <Star className="size-4 fill-primary text-primary" />
                <span className="font-semibold text-foreground">4.9/5</span> Rating
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">10,000+</span>{" "}
                Active Developers
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">99.9%</span> Uptime
                SLA
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Cta;
