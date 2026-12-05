"use client"
import { userLogout } from "@/services/auth.service";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { LogOut, Trash } from "lucide-react";
import React from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { deleteMyAccount } from "@/services/settings.service";
import { toast } from "sonner";

const DangerZone = () => {
  const [loggingOut, setLoggingOut] = React.useState<boolean>(false);
  const router = useRouter();

  const handleLogout = async () => {
    setLoggingOut(true);
    await userLogout();
    router.push("/sign-in");
  };

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteMyAccount,
    onSuccess: () => {
      toast.success("Account deleted successfully");
      router.push("/sign-in");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete account");
    },
  });

  return (
    <section className="divide-y divide-destructive/15">
      {/* Sign Out Row */}
      <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Sign Out</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign out of your account on this device.
          </p>
        </div>
        <Button
          onClick={handleLogout}
          disabled={loggingOut}
          variant="outline"
          className="w-full cursor-pointer sm:w-auto"
        >
          <LogOut className="h-4 w-4" />
          {loggingOut ? "Signing out…" : "Sign Out"}
        </Button>
      </div>

      {/* Delete Account Row */}
      <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Delete Account</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Permanently delete your account and all associated data.
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="w-full cursor-pointer sm:w-auto" variant="destructive">
              <Trash className="h-4 w-4" /> Delete Account
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="border-border/70 bg-card/95 backdrop-blur-xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-foreground">Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription className="text-muted-foreground">
                This action cannot be undone. Your account and all associated
                data will be permanently deleted.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="cursor-pointer border-border bg-muted text-foreground hover:bg-muted/80">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => mutateAsync()}
                disabled={isPending}
                className="flex cursor-pointer items-center gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {isPending ? "Deleting…" : "Yes, delete my account"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </section>
  );
};

export default DangerZone;
