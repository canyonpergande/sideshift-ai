"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  defaultRecipients,
  sectionDescriptions,
  sectionLabels,
  teamRecipientOptions
} from "@/lib/data";
import { usePreferences } from "@/lib/preferences-store";
import type { FrequencyType, NotificationPreferences, SectionKey } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

type Step = 1 | 2 | 3 | 4;

const sectionOptionOrder: SectionKey[] = [
  "metrics",
  "leaderboard",
  "callouts",
  "payments",
  "topVideos"
];

const frequencyOptions: { value: FrequencyType; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "custom", label: "Custom (every x days)" }
];

export function NotificationsWizard() {
  const router = useRouter();
  const { notify } = useToast();
  const { preferences, setPreferences } = usePreferences();

  const [step, setStep] = useState<Step>(1);
  const [draft, setDraft] = useState<NotificationPreferences>(preferences);
  const [customEmail, setCustomEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const validCustomFrequency =
    draft.frequency.type !== "custom" ||
    (draft.frequency.customEveryDays !== undefined &&
      draft.frequency.customEveryDays >= 1 &&
      draft.frequency.customEveryDays <= 30);

  const selectedSections = useMemo(
    () => sectionOptionOrder.filter((key) => draft.sections[key]),
    [draft.sections]
  );

  const canContinue =
    (step === 1 && validCustomFrequency) ||
    (step === 2 && selectedSections.length > 0) ||
    (step === 3 && draft.recipients.length > 0) ||
    step === 4;

  function updateSection(section: SectionKey, checked: boolean) {
    setDraft((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [section]: checked
      }
    }));
  }

  function updateFrequency(type: FrequencyType) {
    setDraft((prev) => ({
      ...prev,
      frequency: {
        type,
        customEveryDays: type === "custom" ? prev.frequency.customEveryDays ?? 7 : undefined
      }
    }));
  }

  function handleNext() {
    if (step === 1 && !validCustomFrequency) {
      setError("Custom frequency must be between 1 and 30 days.");
      return;
    }

    if (step === 2 && selectedSections.length === 0) {
      setError("Select at least one email section.");
      return;
    }

    if (step === 3 && draft.recipients.length === 0) {
      setError("At least one recipient is required.");
      return;
    }

    setError(null);
    setStep((current) => Math.min(4, current + 1) as Step);
  }

  function handleBack() {
    setError(null);
    setStep((current) => Math.max(1, current - 1) as Step);
  }

  function addCustomRecipient() {
    const normalized = customEmail.trim().toLowerCase();
    if (!normalized) {
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(normalized)) {
      setError("Enter a valid email address.");
      return;
    }

    if (draft.recipients.includes(normalized)) {
      setError("Recipient already added.");
      return;
    }

    setDraft((prev) => ({
      ...prev,
      recipients: [...prev.recipients, normalized]
    }));
    setCustomEmail("");
    setError(null);
  }

  function toggleRecipient(email: string, checked: boolean) {
    setDraft((prev) => ({
      ...prev,
      recipients: checked
        ? [...prev.recipients, email]
        : prev.recipients.filter((recipient) => recipient !== email)
    }));
  }

  function savePreferences() {
    setPreferences(draft);
    notify("Notification preferences saved.");
  }

  function viewPreview() {
    setPreferences(draft);
    router.push("/campaign/email-preview");
  }

  return (
    <Card className="mx-auto w-full max-w-3xl p-6 md:p-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-slate-500">
            Campaign notification preferences
          </p>
          <h1 className="mt-2 font-[var(--font-sora)] text-2xl font-semibold text-brand-ink">
            Configure weekly operational signal emails
          </h1>
        </div>
        <Link href="/campaign" className="text-sm font-medium text-brand hover:underline">
          Back to campaign
        </Link>
      </div>

      <WizardProgress step={step} />

      <div className="mt-8">
        {step === 1 ? (
          <section className="space-y-4">
            <h2 className="font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
              Step 1: Frequency
            </h2>
            <p className="text-sm text-slate-500">
              Choose how often your team should receive this campaign recap.
            </p>

            <div className="grid gap-3">
              {frequencyOptions.map((option) => {
                const active = draft.frequency.type === option.value;
                return (
                  <button
                    key={option.value}
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors",
                      active
                        ? "border-brand bg-brand-soft"
                        : "border-border bg-white hover:bg-muted"
                    )}
                    onClick={() => updateFrequency(option.value)}
                  >
                    <span className="font-medium text-brand-ink">{option.label}</span>
                    <span
                      className={cn(
                        "size-4 rounded-full border",
                        active ? "border-brand bg-brand" : "border-slate-300"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {draft.frequency.type === "custom" ? (
              <div className="max-w-sm">
                <label className="mb-2 block text-sm font-medium text-brand-ink">
                  Every X days
                </label>
                <Input
                  type="number"
                  min={1}
                  max={30}
                  value={draft.frequency.customEveryDays ?? ""}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setDraft((prev) => ({
                      ...prev,
                      frequency: {
                        ...prev.frequency,
                        customEveryDays: Number.isNaN(value) ? undefined : value
                      }
                    }));
                  }}
                />
                <p className="mt-1 text-xs text-slate-500">Allowed range: 1-30 days.</p>
              </div>
            ) : null}
          </section>
        ) : null}

        {step === 2 ? (
          <section className="space-y-4">
            <h2 className="font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
              Step 2: Email Content Sections
            </h2>
            <p className="text-sm text-slate-500">
              Pick the sections that matter most for campaign health and payout visibility.
            </p>
            <div className="grid gap-3">
              {sectionOptionOrder.map((section) => (
                <Checkbox
                  key={section}
                  label={sectionLabels[section]}
                  description={sectionDescriptions[section]}
                  checked={draft.sections[section]}
                  onChange={(event) => updateSection(section, event.target.checked)}
                />
              ))}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-brand-ink">
                Any other metrics...
              </label>
              <Textarea
                placeholder="Example: add CAC payback trend and creator retention by platform"
                value={draft.notes}
                onChange={(event) =>
                  setDraft((prev) => ({
                    ...prev,
                    notes: event.target.value
                  }))
                }
              />
            </div>
          </section>
        ) : null}

        {step === 3 ? (
          <section className="space-y-4">
            <h2 className="font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
              Step 3: Recipients
            </h2>
            <p className="text-sm text-slate-500">
              Choose who receives this campaign digest. At least one recipient is required.
            </p>

            <div className="grid gap-3">
              {[...new Set([...teamRecipientOptions, ...draft.recipients])].map((email) => (
                <Checkbox
                  key={email}
                  label={email}
                  checked={draft.recipients.includes(email)}
                  onChange={(event) => toggleRecipient(email, event.target.checked)}
                />
              ))}
            </div>

            <div className="rounded-xl border border-border bg-muted p-4">
              <p className="mb-2 text-sm font-medium text-brand-ink">Add custom email</p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  placeholder="ops+campaign@sideshift.app"
                  type="email"
                  value={customEmail}
                  onChange={(event) => setCustomEmail(event.target.value)}
                />
                <Button variant="outline" className="sm:min-w-24" onClick={addCustomRecipient}>
                  Add
                </Button>
              </div>
            </div>

            {draft.recipients.length === 0 ? (
              <p className="text-xs text-danger">Select at least one recipient to continue.</p>
            ) : null}
          </section>
        ) : null}

        {step === 4 ? (
          <section className="space-y-4">
            <h2 className="font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
              Confirmation
            </h2>
            <p className="text-sm text-slate-500">
              Review your setup before saving or opening the live email preview.
            </p>

            <div className="grid gap-4 rounded-xl border border-border bg-muted p-4 md:grid-cols-3">
              <SummaryCard title="Frequency">
                {draft.frequency.type === "custom"
                  ? `Every ${draft.frequency.customEveryDays ?? 7} days`
                  : capitalize(draft.frequency.type)}
              </SummaryCard>
              <SummaryCard title="Sections">
                {selectedSections.map((section) => sectionLabels[section]).join(", ")}
              </SummaryCard>
              <SummaryCard title="Recipients">{draft.recipients.join(", ")}</SummaryCard>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={savePreferences}>Save Preferences</Button>
              <Button variant="secondary" onClick={viewPreview}>
                View Email Preview
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setDraft((prev) => ({ ...prev, recipients: [...defaultRecipients] }));
                  notify("Recipients reset to team defaults.");
                }}
              >
                Reset recipients
              </Button>
            </div>
          </section>
        ) : null}
      </div>

      {error ? <p className="mt-4 text-sm font-medium text-danger">{error}</p> : null}

      <div className="mt-8 flex justify-between gap-3">
        <Button variant="outline" onClick={handleBack} disabled={step === 1}>
          Back
        </Button>
        <Button onClick={handleNext} disabled={!canContinue || step === 4}>
          Continue
        </Button>
      </div>
    </Card>
  );
}

function WizardProgress({ step }: { step: Step }) {
  const labels = ["Frequency", "Sections", "Recipients", "Confirm"];

  return (
    <div className="grid gap-2 sm:grid-cols-4">
      {labels.map((label, index) => {
        const current = index + 1;
        const active = current === step;
        const done = current < step;

        return (
          <div
            key={label}
            className={cn(
              "rounded-xl border p-3 text-center text-sm font-medium",
              active
                ? "border-brand bg-brand-soft text-brand-ink"
                : done
                  ? "border-success/40 bg-green-50 text-success"
                  : "border-border bg-white text-slate-500"
            )}
          >
            <div className="text-xs uppercase tracking-[0.15em]">Step {current}</div>
            <div className="mt-1">{label}</div>
          </div>
        );
      })}
    </div>
  );
}

function SummaryCard({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="text-xs uppercase tracking-[0.12em] text-slate-500">{title}</p>
      <p className="mt-2 text-sm font-medium text-brand-ink">{children}</p>
    </div>
  );
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
