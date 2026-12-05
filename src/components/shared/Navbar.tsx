"use client";

import * as React from "react";
import Logo from "../logo/Logo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, Menu, X, ChevronRight, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { Profile } from "@/types/profile.types";
import { ProfileSheet } from "../ui/profile-sheet";
import { ThemeToggle } from "../ui/theme-toggle";
import { cn } from "@/lib/utils";

type NavbarProps = {
  profile: Profile | null;
};

const navLinks = [
  { href: "/browse", label: "Browse" },
  { href: "/my-bounties", label: "My Bounties" },
  { href: "/submissions", label: "Submissions" },
  { href: "/wallet", label: "Wallet" },
];

const Navbar = ({ profile }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isAuthenticated = !!profile;

  const authMobileLinks = [
    { href: `/${profile?.role}/dashboard`, label: "Dashboard" },
    { href: "/profile", label: "Profile" },
    { href: "/settings", label: "Settings" },
  ];

  const firstLetter = profile?.name?.charAt(0)?.toUpperCase() ?? "?";
  const handleSignOut = async () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className="h-20" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-3">
        <nav
          className={cn(
            "flex h-14 w-full max-w-6xl items-center justify-between rounded-2xl px-4 transition-all duration-500 ease-out sm:px-5",
            isScrolled
              ? "glass-strong shadow-[0_18px_50px_-30px_color-mix(in_oklab,var(--foreground)_55%,transparent)]"
              : "border border-transparent bg-transparent"
          )}
          aria-label="Primary navigation"
        >
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-0 rounded-lg transition-opacity duration-200",
                      isActive
                        ? "bg-accent/70 opacity-100"
                        : "bg-accent/60 opacity-0 hover:opacity-100"
                    )}
                    aria-hidden="true"
                  />
                  <span className="relative">{link.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              className="h-9 px-4 text-sm font-semibold"
            >
              <Link href="/post-bounty" className="flex items-center gap-1.5">
                <Plus className="size-4" />
                Post Bounty
              </Link>
            </Button>

            {isAuthenticated ? (
              <ProfileSheet profile={profile!} firstLetter={firstLetter} />
            ) : (
              <Button asChild size="sm" variant="outline" className="h-9 px-4 font-semibold">
                <Link href="/sign-in">Sign In</Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-primary hover:bg-primary/10"
              onClick={() => setIsMobileMenuOpen((p) => !p)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <Menu
                className={cn(
                  "size-5 transition-all duration-300",
                  isMobileMenuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
              />
              <X
                className={cn(
                  "absolute size-5 transition-all duration-300",
                  isMobileMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                )}
              />
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={cn(
            "fixed inset-0 -z-10 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden",
            isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
          )}
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Mobile Menu Panel */}
        <div
          className={cn(
            "fixed inset-x-4 top-[76px] z-40 transition-all duration-300 ease-out md:hidden",
            isMobileMenuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0"
          )}
        >
          <div className="glass-strong max-h-[calc(100svh-100px)] overflow-y-auto rounded-2xl p-3 shadow-2xl">
            <div className="flex flex-col gap-0.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-foreground"
                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                    )}
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      className={cn(
                        "size-4",
                        isActive ? "text-primary" : "text-muted-foreground/40"
                      )}
                    />
                  </Link>
                );
              })}

              {isAuthenticated && (
                <>
                  <div className="my-2 h-px bg-border/70" />
                  {authMobileLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-foreground"
                            : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronRight
                          className={cn(
                            "size-4",
                            isActive ? "text-primary" : "text-muted-foreground/40"
                          )}
                        />
                      </Link>
                    );
                  })}
                </>
              )}
            </div>

            <div className="my-3 h-px bg-border/70" />
            <div className="flex items-center justify-between px-4 py-1.5">
              <span className="text-sm font-medium text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
            <div className="my-3 h-px bg-border/70" />

            <div className="flex flex-col gap-2">
              <Button asChild size="lg" className="w-full font-semibold">
                <Link
                  href="/post-bounty"
                  className="flex items-center justify-center gap-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Plus className="size-5" />
                  Post Bounty
                </Link>
              </Button>

              {isAuthenticated ? (
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full font-semibold text-destructive hover:border-destructive/40 hover:bg-destructive/10"
                  onClick={handleSignOut}
                >
                  <LogOut className="size-4" />
                  Sign Out
                </Button>
              ) : (
                <Button asChild variant="outline" size="lg" className="w-full font-semibold">
                  <Link href="/sign-in" onClick={() => setIsMobileMenuOpen(false)}>
                    Sign In
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
