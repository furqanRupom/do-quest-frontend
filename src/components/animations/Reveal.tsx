"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

let registered = false;

function registerScrollTrigger() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Vertical offset in px to travel from. */
  y?: number;
  /** Horizontal offset in px to travel from. */
  x?: number;
  /** Delay in seconds. */
  delay?: number;
  /** Duration in seconds. */
  duration?: number;
  /** Stagger each direct child instead of the wrapper itself. */
  stagger?: number;
  /** Animate immediately on mount instead of when scrolled into view. */
  immediate?: boolean;
  /** Optional scale start. */
  scale?: number;
  as?: "div" | "section" | "ul" | "article" | "span";
};

/**
 * Declarative GSAP reveal used across the product. Every animation is
 * opt-in and skipped entirely for visitors who prefer reduced motion.
 */
export function Reveal({
  children,
  className,
  y = 22,
  x = 0,
  delay = 0,
  duration = 0.85,
  stagger,
  immediate = false,
  scale = 1,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    registerScrollTrigger();

    const ctx = gsap.context(() => {
      const targets =
        stagger !== undefined ? Array.from(element.children) : [element];

      if (!targets.length) return;

      gsap.fromTo(
        targets,
        {
          autoAlpha: 0,
          y,
          x,
          scale,
        },
        {
          autoAlpha: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          ease: "power3.out",
          stagger: stagger ?? 0,
          scrollTrigger: immediate
            ? undefined
            : {
                trigger: element,
                start: "top 88%",
                once: true,
              },
        }
      );
    }, element);

    return () => ctx.revert();
  }, [y, x, delay, duration, stagger, immediate, scale]);

  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children}
    </Tag>
  );
}

export default Reveal;
