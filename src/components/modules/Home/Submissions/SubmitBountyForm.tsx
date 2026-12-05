
"use client";

import { submitBountyAction } from "@/app/(home)/submissions/[id]/_action";
import AppSubmitButton from "@/components/shared/form/AppSubmitButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { CheckCircle2, Circle, Plus, Trash2, Diamond, Rocket, LinkIcon } from "lucide-react";
import { ITaskAndBounty } from "@/types/bounty.types";
import { useRouter } from "next/navigation";

interface SubmitBountyFormProps {
  id: string;
  bounty: ITaskAndBounty;
}

const SubmitBountyForm = ({ id, bounty }: SubmitBountyFormProps) => {
  const router = useRouter()
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: any) => submitBountyAction(id, payload),
  });

  const form = useForm({
    defaultValues: {
      message: "",
      attachments: [""] as string[], // Start with one empty input
    },
    onSubmit: async ({ value }) => {
      const filteredAttachments = value.attachments
        .filter((link) => link?.trim() !== "")
        .map((link) => link.trim());

      const res = await mutateAsync({
        message: value.message.trim(),
        attachments: filteredAttachments,
      });

      if (!res?.success) {
        toast.error(res?.message || "Submission failed");
        return;
      }
      toast.success("Quest submitted successfully!");
      router.push('/submissions')
    },
  });

  return (
    <main className="relative mx-auto min-h-screen w-full max-w-7xl flex-grow px-4 py-20 md:px-8">
      <div
        className="pointer-events-none absolute left-1/4 top-0 -z-10 h-[360px] w-[560px] -translate-x-1/2 rounded-full bg-primary/8 blur-[150px]"
        aria-hidden="true"
      />

      {/* Header */}
      <div className="mb-8">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
          Deliver
        </p>
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground">
          Submit Quest
        </h1>
        <p className="text-sm text-muted-foreground">
          Finalize your work and claim your bounty reward.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Bounty Summary Card */}
          <Card className="relative overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-secondary" />
            <CardContent className="p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                  Target Bounty
                </span>
                <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <Diamond className="h-3.5 w-3.5" />
                  <span>{bounty.budget ? `${bounty.budget} USDC` : "Bounty"}</span>
                </div>
              </div>
              <h2 className="mb-2 text-xl font-semibold">{bounty.title}</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {bounty.description}
              </p>
            </CardContent>
          </Card>

          {/* Submission Form */}
          <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  form.handleSubmit();
                }}
                className="space-y-6"
              >
                {/* Submission Message */}
                <div className="space-y-2">
                  <Label className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Submission Message
                  </Label>
                  <form.Field name="message">
                    {(field) => (
                      <Textarea
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Provide a detailed description of your technical approach, implementation details, key features..."
                        rows={10}
                        className="resize-none"
                      />
                    )}
                  </form.Field>
                </div>

                {/* ==================== ATTACHMENTS SECTION ==================== */}
                <form.Field name="attachments">
                  {(field) => {
                    const attachments = field.state.value || [""];

                    const addLink = () => {
                      field.setValue([...attachments, ""]);
                      setTimeout(() => {
                        const inputs = document.querySelectorAll('input[name^="attachments"]');
                        (inputs[inputs.length - 1] as HTMLInputElement)?.focus();
                      }, 10);
                    };

                    const removeLink = (index: number) => {
                      if (attachments.length === 1) {
                        field.setValue([""]); // Keep at least one input
                        return;
                      }
                      const updated = attachments.filter((_, i) => i !== index);
                      field.setValue(updated);
                    };

                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <Label className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                            Technical Attachments &amp; Proof
                          </Label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="cursor-pointer"
                            onClick={addLink}
                          >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Another Link
                          </Button>
                        </div>

                        <div className="space-y-3">
                          {attachments.map((_, i) => (
                            <form.Field key={i} name={`attachments[${i}]`}>
                              {(subField) => (
                                <div className="group flex items-center gap-3 rounded-xl border border-border/70 bg-muted/30 p-2 transition-all focus-within:border-primary/50 hover:border-border">
                                  <div className="pl-2">
                                    <LinkIcon className="h-5 w-5 shrink-0 text-primary" />
                                  </div>

                                  <Input
                                    value={subField.state.value}
                                    onBlur={subField.handleBlur}
                                    onChange={(e) => subField.handleChange(e.target.value)}
                                    placeholder="https://github.com/username/repo or live demo link"
                                    className="flex-1 border-0 bg-transparent text-base focus-visible:ring-0 placeholder:text-muted-foreground/60"
                                  />

                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="cursor-pointer text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                    onClick={() => removeLink(i)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              )}
                            </form.Field>
                          ))}
                        </div>

                        <p className="pl-1 text-xs text-muted-foreground/70">
                          Add GitHub repos, deployment links, screenshots, or any proof of work.
                        </p>
                      </div>
                    );
                  }}
                </form.Field>

                {/* Submit Button */}
                <div className="flex justify-end border-t border-border/60 pt-4">
                  <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
                    {([canSubmit, isSubmitting]) => (
                      <AppSubmitButton
                        isPending={isSubmitting || isPending}
                        disabled={!canSubmit}
                        className="flex items-center gap-2"
                      >
                        Submit Quest
                        <Rocket className="h-4 w-4" />
                      </AppSubmitButton>
                    )}
                  </form.Subscribe>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Submission Rules</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Verified Identity</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">Your wallet must be linked to a verified developer profile.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Open Source Code</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">All submissions must include a link to a public GitHub repository.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-muted-foreground/60">
                  <Circle className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Technical Review</p>
                    <p className="text-xs leading-relaxed">Expect a 48-hour window for manual validation by the DAO.</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default SubmitBountyForm;
