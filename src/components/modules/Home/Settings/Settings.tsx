"use client";

import { Card } from "@/components/ui/card";
import UserSettingsForm from "./UserSettingsForm";
import { Profile } from "@/types/profile.types";
import AccountSecurityForm from "./AccountSecurityForm";
import DangerZone from "./DangerZone";
import PageHeader from "@/components/shared/PageHeader";
import { UserRound, ShieldCheck, TriangleAlert } from "lucide-react";

interface SettingsProps {
  profile: Profile | null;
}

const Settings = ({ profile }: SettingsProps) => {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 pb-20 pt-20 sm:px-6">
      <PageHeader
        eyebrow="Account"
        title="Settings"
        description="Manage your profile, security, and account preferences."
      />

      <div className="space-y-6">
        <Card className="overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
          <div className="flex items-start gap-4 border-b border-border/60 p-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
              <UserRound className="size-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight">Profile Settings</h2>
              <p className="text-sm text-muted-foreground">
                Manage your personal information and public profile details.
              </p>
            </div>
          </div>

          <UserSettingsForm profile={profile} />
        </Card>

        <Card className="overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
          <div className="flex items-start gap-4 border-b border-border/60 p-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-secondary/25 bg-secondary/10 text-secondary">
              <ShieldCheck className="size-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight">Security</h2>
              <p className="text-sm text-muted-foreground">
                Update your password and keep your account secure.
              </p>
            </div>
          </div>

          <AccountSecurityForm />
        </Card>

        <Card className="overflow-hidden border-destructive/30 bg-destructive/5 backdrop-blur-sm">
          <div className="flex items-start gap-4 border-b border-destructive/20 p-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-destructive/30 bg-destructive/10 text-destructive">
              <TriangleAlert className="size-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight text-destructive">Danger Zone</h2>
              <p className="text-sm text-muted-foreground">
                These actions cannot be undone.
              </p>
            </div>
          </div>
          <DangerZone />
        </Card>
      </div>
    </section>
  );
};

export default Settings;
