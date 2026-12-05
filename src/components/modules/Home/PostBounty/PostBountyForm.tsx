"use client"

import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { useForm } from "@tanstack/react-form"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Rocket,
  Coins,
  ListChecks,
  Tags,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import AppField from "@/components/shared/form/AppField"
import AppSubmitButton from "@/components/shared/form/AppSubmitButton"
import ChipInput from "@/components/shared/form/ChipInput"
import { createNewBountyAction } from "@/app/(home)/post-bounty/_action"
import {
  bountyTaskFormSchema,
  ICreateBountyTaskPayload,
} from "@/zod/bounty.validation"
import { toast } from "sonner"
import BountyPaymentForm from "./BountyPaymentForm"

const STEPS = [
  { number: 1, label: "Details" },
  { number: 2, label: "Review & Pay" },
]

const PostBountyForm = () => {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [clientSecret, setClientSecret] = useState<string | null>(null)

  // Managed outside tanstack-form (array-based inputs)
  const [requirements, setRequirements] = useState<string[]>([])
  const [requirementInput, setRequirementInput] = useState("")

  const [categories, setCategories] = useState<string[]>([])
  const [categoryInput, setCategoryInput] = useState("")

  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: ICreateBountyTaskPayload) =>
      createNewBountyAction(payload),
  })

  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      budget: "",
      deadline: "",
      maxSubmissions: "1",
    },
    onSubmit: async ({ value }) => {
      try {
        const payload: ICreateBountyTaskPayload = {
          title: value.title,
          description: value.description,
          budget: Number(value.budget),
          deadline: value.deadline,
          maxSubmissions: Number(value.maxSubmissions),
          categories: categories,
          tags: tags.length > 0 ? tags : [],
          successRequirements: requirements,
          attachments: "",
        }

        const result = (await mutateAsync(payload)) as any

        // ✅ Task created in DB. Save secret and show Stripe form
        if (result?.data?.clientSecret) {
          setClientSecret(result?.data.clientSecret)
        } else {
          toast.error("Failed to initialize payment", {
            description: result?.message || "Something went wrong. Please try again.",
          })
        }
      } catch (error: any) {
        toast.error("Submission failed", {
          description: error.message || "An unexpected error occurred.",
        })
      }
    },
  })

  /* ── Strict Validation for Final Submit ── */
  const isFormValid = (): boolean => {
    const v = form.state.values
    return (
      v.title.trim().length >= 3 &&
      v.description.trim().length >= 10 &&
      requirements.length > 0 &&
      categories.length > 0 &&
      !!v.budget &&
      Number(v.budget) > 0 &&
      !!v.deadline &&
      new Date(v.deadline) > new Date() &&
      Number(v.maxSubmissions) >= 1
    )
  }

  const formatDeadline = (dateStr: string) => {
    if (!dateStr) return "—"
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    } catch {
      return dateStr
    }
  }

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center px-4 py-20 md:py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-primary/8 blur-[150px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-6xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
            Create
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Post a Bounty</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Define the mission, set the reward, and attract the best talent to your quest.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="relative mx-auto flex max-w-sm items-center justify-between">
          <div className="absolute left-0 top-5 h-0.5 w-full bg-border" />
          <div
            className="absolute left-0 top-5 h-0.5 bg-primary transition-all duration-500"
            style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
          />

          {STEPS.map((s) => (
            <div key={s.number} className="relative z-10 flex flex-col items-center gap-2">
              <div
                className={`flex size-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors ${
                  step >= s.number
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-muted text-muted-foreground"
                }`}
              >
                {step > s.number ? <CheckCircle2 className="size-5" /> : s.number}
              </div>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wide ${
                  step >= s.number ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <form
          noValidate
          onKeyDown={(e) => {
            if (e.key === "Enter" && step !== 2) e.preventDefault()
          }}
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="space-y-8"
        >
          {/* ──────── Step 1: All Form Details ──────── */}
          {step === 1 && (
            <div className="space-y-6">
              {/* Basics */}
              <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
                <CardHeader className="border-b border-border/60 p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                      <ListChecks className="size-4" />
                    </span>
                    <div>
                      <CardTitle className="text-lg font-semibold">Quest Basics</CardTitle>
                      <CardDescription>Give your bounty a clear title and brief.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5 p-6">
                  <form.Field name="title" validators={{ onChange: bountyTaskFormSchema.shape.title }}>
                    {(field) => (
                      <AppField field={field} label="Bounty Title" type="text" placeholder="e.g., Optimize Solidity Smart Contract" />
                    )}
                  </form.Field>

                  <form.Field name="description" validators={{ onChange: bountyTaskFormSchema.shape.description }}>
                    {(field) => (
                      <AppField field={field} label="Mission Description" type="textarea" rows={8} placeholder="Outline the requirements, technical specs, and deliverables..." />
                    )}
                  </form.Field>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
                <CardHeader className="border-b border-border/60 p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-secondary/25 bg-secondary/10 text-secondary">
                      <ListChecks className="size-4" />
                    </span>
                    <div>
                      <CardTitle className="text-lg font-semibold">Acceptance Criteria</CardTitle>
                      <CardDescription>What must a submission satisfy to qualify?</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <ChipInput
                    label="Success Requirements"
                    items={requirements}
                    setItems={setRequirements}
                    inputVal={requirementInput}
                    setInputVal={setRequirementInput}
                    placeholder="Add a specific requirement..."
                  />
                </CardContent>
              </Card>

              {/* Rewards & Timeline */}
              <Card className="border-border/70 bg-card/70 backdrop-blur-sm">
                <CardHeader className="border-b border-border/60 p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                      <Coins className="size-4" />
                    </span>
                    <div>
                      <CardTitle className="text-lg font-semibold">Rewards &amp; Timeline</CardTitle>
                      <CardDescription>Set the budget, deadline, and submission limits.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5 p-6">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <form.Field name="budget" validators={{ onChange: bountyTaskFormSchema.shape.budget }}>
                      {(field) => (
                        <AppField field={field} label="Total Budget ($ - USD)" type="number" placeholder="0.00" prepend={<span className="text-sm font-semibold text-muted-foreground">$</span>} />
                      )}
                    </form.Field>

                    <form.Field name="deadline" validators={{ onChange: bountyTaskFormSchema.shape.deadline }}>
                      {(field) => (
                        <AppField field={field} label="Deadline" type="date" />
                      )}
                    </form.Field>
                  </div>

                  <form.Field name="maxSubmissions" validators={{ onChange: bountyTaskFormSchema.shape.maxSubmissions }}>
                    {(field) => (
                      <AppField field={field} label="Max Submissions" type="number" placeholder="1" />
                    )}
                  </form.Field>

                  <Separator />

                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-muted/50 text-muted-foreground">
                      <Tags className="size-4" />
                    </span>
                    <p className="text-sm font-semibold">Classification</p>
                  </div>

                  <ChipInput
                    label="Categories"
                    items={categories}
                    setItems={setCategories}
                    inputVal={categoryInput}
                    setInputVal={setCategoryInput}
                    placeholder="e.g. Smart Contracts, UI/UX"
                  />

                  <ChipInput
                    label="Technical Tags"
                    items={tags}
                    setItems={setTags}
                    inputVal={tagInput}
                    setInputVal={setTagInput}
                    placeholder="e.g. react, nodejs, zero-knowledge"
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* ──────── Step 2: Review & Pay ──────── */}
          {step === 2 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Column: Details */}
              <div className="space-y-6 lg:col-span-8">
                <Card className="overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 p-6">
                    <div>
                      <CardTitle className="text-lg font-semibold">Quest Identity</CardTitle>
                      <CardDescription>General information</CardDescription>
                    </div>
                    <Button type="button" variant="ghost" size="sm" className="gap-1 text-primary" onClick={() => setStep(1)}>
                      <ArrowLeft className="size-4" /> Edit
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4 p-6">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Bounty Title</p>
                      <p className="mt-1 text-xl font-semibold">{form.state.values.title || "—"}</p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Description</p>
                      <p className="mt-1 min-h-[40px] whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">{form.state.values.description || "—"}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {categories.map((cat) => (
                        <Badge key={cat} variant="default">{cat}</Badge>
                      ))}
                      {tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-primary/25 bg-primary/5 text-primary">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden border-border/70 bg-card/70 backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 p-6">
                    <div>
                      <CardTitle className="text-lg font-semibold">Acceptance Criteria</CardTitle>
                      <CardDescription>Validation rules</CardDescription>
                    </div>
                    <Button type="button" variant="ghost" size="sm" className="gap-1 text-primary" onClick={() => setStep(1)}>
                      <ArrowLeft className="size-4" /> Edit
                    </Button>
                  </CardHeader>
                  <CardContent className="p-6">
                    {requirements.length > 0 ? (
                      <ul className="space-y-3">
                        {requirements.map((req, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                            <span className="text-sm leading-relaxed text-muted-foreground">{req}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground">No requirements added.</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Budget & Actions */}
              <div className="space-y-6 lg:col-span-4">
                <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 p-6">
                    <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                      <Coins className="size-4 text-primary" /> Budget
                    </CardTitle>
                    <Button type="button" variant="ghost" size="icon" className="size-8 text-primary" onClick={() => setStep(1)}>
                      <ArrowLeft className="size-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-6 p-6">
                    <div>
                      <p className="text-4xl font-bold tracking-tight text-primary">
                        ${form.state.values.budget || "0"}
                      </p>
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Total Bounty Value
                      </p>
                    </div>
                    <Separator />
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="size-4" /> Deadline
                        </span>
                        <span className="font-medium">{formatDeadline(form.state.values.deadline)}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-muted-foreground">Max Submissions</span>
                        <span className="font-medium">{form.state.values.maxSubmissions}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-3">
                  {/* ✅ Conditional Render: Show Stripe Form if Secret exists, else show Submit button */}
                  {clientSecret ? (
                    <BountyPaymentForm
                      clientSecret={clientSecret}
                      onSuccessAction={() => {
                        toast.success("Bounty submitted successfully! 🚀", {
                          description: "Funds authorized. Your quest is now live.",
                        })
                        router.push('/my-bounties')
                      }}
                    />
                  ) : (
                    <form.Subscribe selector={(s) => [s.isSubmitting] as const}>
                      {([isSubmitting]) => (
                        <AppSubmitButton
                          className="h-14 w-full cursor-pointer text-base"
                          isPending={isSubmitting || isPending}
                          pendingLabel="Saving Draft..."
                          disabled={!isFormValid()}
                        >
                          <Rocket className="mr-2 size-5" /> Continue to Payment
                        </AppSubmitButton>
                      )}
                    </form.Subscribe>
                  )}

                  <p className="mt-2 px-2 text-center text-xs leading-relaxed text-muted-foreground">
                    By submitting, you agree to lock the reward amount in the DoQuest escrow contract.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ── Navigation ── */}
          {step === 1 && (
            <div className="flex items-center justify-end border-t border-border/60 pt-6">
              <Button type="button" size="lg" className="cursor-pointer" onClick={() => setStep(2)}>
                Review Quest <ArrowRight className="ml-2 size-5" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="flex items-center justify-start border-t border-border/60 pt-6">
              <Button type="button" className="cursor-pointer" variant="ghost" size="lg" onClick={() => { setStep(1); setClientSecret(null); }}>
                <ArrowLeft className="mr-2 size-5" /> Back to Editing
              </Button>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default PostBountyForm
