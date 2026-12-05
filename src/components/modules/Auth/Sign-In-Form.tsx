"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { ILoginPayload, loginValidationZodSchema } from "@/zod/auth.validation";
import { loginAction } from "@/app/(authGroup)/sign-in/_action";
import { useForm } from "@tanstack/react-form";
import AppField from "@/components/shared/form/AppField";
import AppSubmitButton from "@/components/shared/form/AppSubmitButton";
import { toast } from "sonner";

interface SignInFormProps {
  redirectPath?: string;
}

const DEMO_CREDENTIALS = {
  user: { usernameOrEmail: "tilan_nuez", password: "Tilan@12345" },
  admin: { usernameOrEmail: "do@quest", password: "Do.quest@12345" },
};

const SignInForm = ({ redirectPath }: SignInFormProps) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: ILoginPayload) => loginAction(payload, redirectPath),
    onSuccess: (result: any) => {
      if (result?.success) {
        toast.success("Signed in successfully! Welcome back.");
      } else {
        toast.error(result?.message || "Invalid credentials. Please try again.");
      }
    },
    onError: (error: any) => {
      if (error?.digest?.startsWith("NEXT_REDIRECT")) {
        toast.success("Signed in successfully!");
        return;
      }
      toast.error(error?.message || "Something went wrong. Please try again.");
    },
  });

  const form = useForm({
    defaultValues: {
      usernameOrEmail: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      try {
        await mutateAsync(value);
      } catch (error: any) {
        console.error("Sign in failed:", error);
      }
    },
  });

  const fillDemoCredentials = (role: "user" | "admin") => {
    const creds = DEMO_CREDENTIALS[role];
    form.setFieldValue("usernameOrEmail", creds.usernameOrEmail);
    form.setFieldValue("password", creds.password);
  };

  return (
    <section>

      {/* Demo credentials */}
      <div className="mb-6 rounded-xl border border-border/60 bg-muted/30 p-3">
        <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Demo Credentials
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => fillDemoCredentials("user")}
            className="flex h-auto cursor-pointer flex-col items-start gap-0.5 border-border/70 bg-card/60 px-3 py-2.5 hover:border-primary/40 hover:bg-primary/5"
          >
            <span className="text-xs font-semibold text-foreground">Sign in as User</span>
            <span className="text-[11px] font-normal text-muted-foreground">tilan_nuez</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => fillDemoCredentials("admin")}
            className="flex h-auto cursor-pointer flex-col items-start gap-0.5 border-border/70 bg-card/60 px-3 py-2.5 hover:border-primary/40 hover:bg-primary/5"
          >
            <span className="text-xs font-semibold text-foreground">Sign in as Admin</span>
            <span className="text-[11px] font-normal text-muted-foreground">do@quest</span>
          </Button>
        </div>
      </div>

      <form
        method="POST"
        action="#"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-6"
      >
        <form.Field name="usernameOrEmail" validators={{ onChange: loginValidationZodSchema.shape.usernameOrEmail }}>
          {(field) => (
            <AppField
              field={field}
              label="Username or Email"
              type="text"
              placeholder="Enter username or email"
              autoComplete="username"
            />
          )}
        </form.Field>

        <form.Field name="password" validators={{ onChange: loginValidationZodSchema.shape.password }}>
          {(field) => (
            <AppField
              field={field}
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              append={
                <Button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  variant="ghost"
                  size="icon"
                  className="hover:bg-transparent"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </Button>
              }
            />
          )}
        </form.Field>

        <div className="text-right mt-2">
          <Link
            href="/forgot-password"
            className="text-sm text-primary hover:underline underline-offset-4"
          >
            Forgot password?
          </Link>
        </div>

        <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
          {([canSubmit, isSubmitting]) => (
            <AppSubmitButton
              className="cursor-pointer w-full"
              isPending={isSubmitting || isPending}
              pendingLabel="Signing In..."
              disabled={!canSubmit}
            >
              Sign In
            </AppSubmitButton>
          )}
        </form.Subscribe>
      </form>

      <p className="text-center text-sm text-muted-foreground py-3">
        Don't have an account?{" "}
        <Link href="/sign-up" className="font-medium text-primary hover:underline">
          Sign Up
        </Link>
      </p>
    </section>
  );
};

export default SignInForm;
