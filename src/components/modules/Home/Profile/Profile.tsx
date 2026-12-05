"use client"

import { Profile } from "@/types/profile.types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Mail,
  MapPin,
  Building2,
  Globe,
  Shield,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Link2,
  Plus,
  CheckCircle,
  AlertCircle,
  Settings,
  Lock,
} from "lucide-react"
import Link from "next/link"

interface ProfileCardProps {
  profile: Profile
}

const ProfileCard = ({ profile }: ProfileCardProps) => {
  if (!profile) return null

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      timeZone: "UTC",
      month: "long",
      day: "numeric",
      year: "numeric"
    })
  }

  const getSocialIcon = (link: string) => {
    const url = link.toLowerCase()
    if (url.includes("github")) return Github
    if (url.includes("twitter") || url.includes("x.com")) return Twitter
    if (url.includes("linkedin")) return Linkedin
    if (url.includes("instagram")) return Instagram
    if (url.includes("youtube")) return Youtube
    return Globe
  }

  const getSocialPlatform = (link: string) => {
    const url = link.toLowerCase()
    if (url.includes("github")) return "GitHub"
    if (url.includes("twitter") || url.includes("x.com")) return "Twitter / X"
    if (url.includes("linkedin")) return "LinkedIn"
    if (url.includes("instagram")) return "Instagram"
    if (url.includes("youtube")) return "YouTube"
    return "Website"
  }

  const metaRows = [
    { label: "Joined At", value: formatDate(profile.createdAt) },
    { label: "Last Updated", value: formatDate(profile.updatedAt) },
  ]

  return (
    <div className="relative min-h-screen px-4 py-16 sm:px-6 lg:px-8">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/3 top-0 -z-10 h-[360px] w-[560px] -translate-x-1/2 rounded-full bg-primary/8 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* =========================================
            LEFT COLUMN — Identity & Account Details
            ========================================= */}
        <section className="space-y-6 lg:col-span-8">
          {/* Identity Card */}
          <Card className="relative overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-secondary" />

            <CardContent className="p-7 sm:p-8">
              <div className="flex flex-col items-center gap-8 pl-2 md:flex-row md:items-start">
                {/* Avatar */}
                <Avatar className="size-32 shrink-0 rounded-2xl ring-2 ring-primary/25 sm:size-36">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${profile.name}`} />
                  <AvatarFallback className="rounded-2xl bg-muted text-4xl text-muted-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>

                {/* Info */}
                <div className="flex-grow text-center md:text-left">
                  <Badge
                    variant="outline"
                    className="mb-4 border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary"
                  >
                    {profile.role}
                  </Badge>
                  <h2 className="mb-1 text-3xl font-bold tracking-tight text-foreground">{profile.name}</h2>
                  <p className="mb-6 font-mono text-sm text-muted-foreground">@{profile.username}</p>

                  <div className="flex flex-wrap justify-center gap-2.5 md:justify-start">
                    <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2 text-sm text-muted-foreground">
                      <Mail className="size-4 text-primary" />
                      <span>{profile.email}</span>
                    </div>
                    {profile.location && (
                      <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2 text-sm text-muted-foreground">
                        <MapPin className="size-4 text-secondary" />
                        <span>{profile.location}</span>
                      </div>
                    )}
                    {profile.company && (
                      <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2 text-sm text-muted-foreground">
                        <Building2 className="size-4 text-secondary" />
                        <span>{profile.company}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detail Panels */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Account Metadata */}
            <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3 border-b border-border/50 pb-4">
                  <Settings className="size-5 text-secondary" />
                  <h3 className="text-base font-semibold text-foreground">Account Metadata</h3>
                </div>
                <div className="space-y-4">
                  {metaRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {row.label}
                      </span>
                      <span className="text-sm font-medium text-foreground">{row.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Platform Role
                    </span>
                    <div className="flex items-center gap-2 text-primary">
                      <Shield className="size-4" />
                      <span className="text-sm font-semibold">{profile.role}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security & Payouts */}
            <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3 border-b border-border/50 pb-4">
                  <Lock className="size-5 text-primary" />
                  <h3 className="text-base font-semibold text-foreground">Security & Payouts</h3>
                </div>
                <div className="space-y-4">
                  {/* Stripe Payouts Status */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Stripe Connect
                    </span>
                    {profile.payoutsEnabled ? (
                      <span className="flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary">
                        <CheckCircle className="size-3" />
                        Enabled
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 rounded-full border border-destructive/25 bg-destructive/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-destructive">
                        <AlertCircle className="size-3" />
                        Setup Required
                      </span>
                    )}
                  </div>

                  {/* Security/Password Status */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Security Status
                    </span>
                    {profile.needPasswordChange ? (
                      <span className="flex items-center gap-1.5 rounded-full border border-destructive/25 bg-destructive/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-destructive">
                        <AlertCircle className="size-3" />
                        Update Needed
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary">
                        <CheckCircle className="size-3" />
                        Secured
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      2FA Status
                    </span>
                    <span className="text-sm font-medium text-foreground">Active</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* =========================================
            RIGHT COLUMN — Connections & Stats
            ========================================= */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Connected Accounts */}
          <Card className="relative overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary to-secondary" />

            <CardContent className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Connections</h3>
                <Link2 className="size-5 text-muted-foreground" />
              </div>

              <div className="space-y-3">
                {profile.socialLinks && profile.socialLinks.length > 0 ? (
                  profile.socialLinks.map((link, index) => {
                    const Icon = getSocialIcon(link)
                    const platform = getSocialPlatform(link)

                    return (
                      <a
                        key={index}
                        href={link.startsWith("http") ? link : `https://${link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-border/60 bg-card/60 p-3.5 transition-all hover:border-primary/40 hover:bg-card"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex size-10 items-center justify-center rounded-lg border border-border/60 bg-muted/60 text-foreground">
                            <Icon className="size-5" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{platform}</p>
                            <p className="max-w-[140px] truncate text-xs text-muted-foreground">
                              {link.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                            </p>
                          </div>
                        </div>
                        <CheckCircle className="size-5 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    )
                  })
                ) : (
                  <p className="py-4 text-center text-sm text-muted-foreground">No accounts linked.</p>
                )}

                <Button
                  asChild
                  variant="outline"
                  className="mt-2 h-11 w-full cursor-pointer border-dashed border-border/70 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Link href="/settings">
                    <Plus className="size-4" />
                    Link New Platform
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Ecosystem Influence / Stats */}
          <Card className="border-primary/15 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Ecosystem Influence
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border/50 bg-background/30 p-4">
                  <p className="text-2xl font-bold tracking-tight text-primary">124</p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">Quests Won</p>
                </div>
                <div className="rounded-xl border border-border/50 bg-background/30 p-4">
                  <p className="text-2xl font-bold tracking-tight text-secondary">98%</p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">Reliability</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}

export default ProfileCard
