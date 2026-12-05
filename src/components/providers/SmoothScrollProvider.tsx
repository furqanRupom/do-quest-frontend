"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Global smooth scrolling powered by Lenis, synchronised with GSAP's
 * ScrollTrigger on a single GSAP ticker. Both libraries are already
 * used elsewhere for motion, so this keeps one shared clock and avoids
 * jitter between the two.
 *
 * When the visitor prefers reduced motion we leave the native scroll
 * behaviour completely untouched.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;

    const syncScrollTrigger = () => ScrollTrigger.update();
    lenis.on("scroll", syncScrollTrigger);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Recalculate trigger positions once fonts and layout settle.
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 420);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(raf);
      lenis.off("scroll", syncScrollTrigger);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return <>{children}</>;
}
