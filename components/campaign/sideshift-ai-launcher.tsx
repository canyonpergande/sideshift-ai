"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  budgetBuckets,
  campaignGoals,
  campaignTypes,
  contentRequirements,
  niches,
  paymentModels,
  platforms,
  timelineSteps,
  type BudgetBucket,
  type BudgetBucketId,
  type CampaignType,
  type CampaignTypeId,
  type GoalId,
  type NicheId,
  type PaymentModelId,
  type PlatformId,
  type RequirementId
} from "@/lib/sideshift-ai-data";
import { cn, formatCurrency } from "@/lib/utils";

type StepId =
  | "budget"
  | "type"
  | "platforms"
  | "pay"
  | "plan"
  | "brief"
  | "timeline";

type LinkItem = { id: string; value: string };

interface PaymentConfig {
  paymentModelId: PaymentModelId;
  fixedCostPerVideo: number;
  cpmRate: number;
  cpmPayoutCapPerVideo: number;
  postsPerCreator: number;
}

interface BriefConfig {
  website: string;
  nicheIds: NicheId[];
  goalIds: GoalId[];
  additionalCampaignContext: string;
  targetAudience: string;
  inspirationLinks: LinkItem[];
  requirementIds: RequirementId[];
  additionalContentRules: string;
  hooksAndScripts: string;
}

const stepOrder: { id: StepId; label: string }[] = [
  { id: "budget", label: "Budget" },
  { id: "type", label: "Format" },
  { id: "platforms", label: "Channels" },
  { id: "pay", label: "Pay" },
  { id: "plan", label: "Plan" },
  { id: "brief", label: "Brief" },
  { id: "timeline", label: "Timeline" }
];

const defaultBriefConfig: BriefConfig = {
  website: "",
  nicheIds: ["tech"],
  goalIds: ["views", "formats"],
  additionalCampaignContext: "",
  targetAudience: "",
  inspirationLinks: [{ id: "link-1", value: "" }],
  requirementIds: ["showProduct", "clearCta", "noClaims", "brandSafe"],
  additionalContentRules: "",
  hooksAndScripts: ""
};

export function SideShiftAiLauncher() {
  const [step, setStep] = useState<StepId>("budget");
  const [launched, setLaunched] = useState(false);
  const [budgetId, setBudgetId] = useState<BudgetBucketId>("growth");
  const [campaignTypeId, setCampaignTypeId] = useState<CampaignTypeId>("highVolumeUgc");
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformId[]>(["tiktok", "instagram"]);
  const [briefAccepted, setBriefAccepted] = useState(false);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>({
    paymentModelId: "mixed",
    fixedCostPerVideo: 15,
    cpmRate: 1,
    cpmPayoutCapPerVideo: 1000,
    postsPerCreator: 60
  });
  const [briefConfig, setBriefConfig] = useState<BriefConfig>(defaultBriefConfig);

  const stepIndex = stepOrder.findIndex((item) => item.id === step);
  const budget = budgetBuckets.find((item) => item.id === budgetId) ?? budgetBuckets[2];
  const selectedCampaignType =
    campaignTypes.find((item) => item.id === campaignTypeId) ?? campaignTypes[0];
  const effectiveCampaignType =
    selectedCampaignType.id === "unknown" ? campaignTypes[0] : selectedCampaignType;
  const selectedPlatformItems = platforms.filter((item) => selectedPlatforms.includes(item.id));
  const selectedPlatformLabels = selectedPlatformItems.map((item) => item.label);

  const paymentSummary = useMemo(
    () => formatPaymentSummary(paymentConfig),
    [paymentConfig]
  );

  const expectedSpend = useMemo(
    () => calculateExpectedSpend(budget, paymentConfig),
    [budget, paymentConfig]
  );

  const currentPlan = useMemo(
    () =>
      buildLivePlan({
        budget,
        campaignType: effectiveCampaignType,
        paymentConfig,
        platformCount: selectedPlatforms.length
      }),
    [budget, effectiveCampaignType, paymentConfig, selectedPlatforms.length]
  );

  const draftBrief = useMemo(
    () =>
      buildBrief({
        budget,
        campaignType: effectiveCampaignType,
        paymentConfig,
        briefConfig,
        selectedPlatformLabels
      }),
    [briefConfig, budget, effectiveCampaignType, paymentConfig, selectedPlatformLabels]
  );

  const canAcceptBrief =
    Boolean(briefConfig.website.trim()) &&
    selectedPlatforms.length > 0 &&
    paymentConfig.postsPerCreator > 0 &&
    Boolean(briefConfig.targetAudience.trim());

  function updatePayment(partial: Partial<PaymentConfig>) {
    setPaymentConfig((current) => ({ ...current, ...partial }));
  }

  function updateBrief<K extends keyof BriefConfig>(key: K, value: BriefConfig[K]) {
    setBriefConfig((current) => ({ ...current, [key]: value }));
  }

  function handleCampaignTypeChange(value: CampaignTypeId) {
    setCampaignTypeId(value);
    const nextType = campaignTypes.find((item) => item.id === value) ?? campaignTypes[0];
    const effective = nextType.id === "unknown" ? campaignTypes[0] : nextType;
    setPaymentConfig((current) => ({
      ...current,
      paymentModelId: effective.defaultPaymentModelId,
      fixedCostPerVideo:
        effective.id === "highVolumeUgc" ? 15 : effective.id === "influencerUgc" ? 100 : 50,
      cpmRate: effective.id === "highVolumeUgc" ? 1 : 0
    }));
  }

  function togglePlatform(platformId: PlatformId) {
    setSelectedPlatforms((current) => {
      const next = current.includes(platformId)
        ? current.length === 1
          ? current
          : current.filter((item) => item !== platformId)
        : [...current, platformId];

      setPaymentConfig((config) => ({
        ...config,
        postsPerCreator: 30 * next.length
      }));

      return next;
    });
  }

  function toggleNiche(nicheId: NicheId) {
    updateBrief("nicheIds", toggleListItem(briefConfig.nicheIds, nicheId));
  }

  function toggleGoal(goalId: GoalId) {
    updateBrief("goalIds", toggleListItem(briefConfig.goalIds, goalId));
  }

  function toggleRequirement(requirementId: RequirementId) {
    updateBrief("requirementIds", toggleListItem(briefConfig.requirementIds, requirementId));
  }

  function updateLink(id: string, value: string) {
    updateBrief(
      "inspirationLinks",
      briefConfig.inspirationLinks.map((item) => (item.id === id ? { ...item, value } : item))
    );
  }

  function addLinkField() {
    updateBrief("inspirationLinks", [
      ...briefConfig.inspirationLinks,
      { id: `link-${Date.now()}`, value: "" }
    ]);
  }

  function goBack() {
    setStep(stepOrder[Math.max(0, stepIndex - 1)].id);
  }

  function goForward() {
    if (step === "timeline") {
      setLaunched(true);
      return;
    }

    setStep(stepOrder[Math.min(stepOrder.length - 1, stepIndex + 1)].id);
  }

  const primaryButtonLabel = step === "timeline" ? "Launch Campaign" : "Continue";

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="overflow-hidden rounded-lg border border-zinc-200/80 bg-white shadow-card">
        <div className="border-b border-zinc-200/80 bg-[radial-gradient(circle_at_top_left,rgba(126,255,155,0.2),transparent_28%),linear-gradient(180deg,#ffffff_0%,#fafcfb_72%,#f6fbf9_100%)] px-5 py-6 sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            SideShift AI
          </p>
          <h1 className="mt-2 font-[var(--font-sora)] text-3xl font-semibold text-zinc-950 sm:text-4xl">
            Launch your first creator campaign
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600">
            Structured inputs first. Campaign math, compensation, and deliverables stay explicit.
            The model only helps customize the brief around your chosen plan.
          </p>
        </div>

        <div className="border-b border-zinc-200/80 bg-white px-4 py-3 sm:px-6">
          <div className="grid grid-cols-3 gap-2 md:grid-cols-7">
            {stepOrder.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(item.id)}
                className={cn(
                  "rounded-lg border px-2 py-2 text-center text-xs font-semibold transition",
                  step === item.id
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : index < stepIndex
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-7">
          {step === "budget" ? (
            <BudgetStep activeBudgetId={budgetId} onChange={setBudgetId} />
          ) : null}

          {step === "type" ? (
            <FormatStep activeId={campaignTypeId} onChange={handleCampaignTypeChange} />
          ) : null}

          {step === "platforms" ? (
            <ChannelsStep selectedPlatforms={selectedPlatforms} onToggle={togglePlatform} />
          ) : null}

          {step === "pay" ? (
            <PayStep
              paymentConfig={paymentConfig}
              platformCount={selectedPlatforms.length}
              onChange={updatePayment}
            />
          ) : null}

          {step === "plan" ? (
            <PlanStep
              currentPlan={currentPlan}
              budget={budget}
              campaignType={effectiveCampaignType}
              paymentConfig={paymentConfig}
              expectedSpend={expectedSpend}
              selectedPlatformLabels={selectedPlatformLabels}
            />
          ) : null}

          {step === "brief" ? (
            <BriefStep
              briefConfig={briefConfig}
              canAcceptBrief={canAcceptBrief}
              draftBrief={draftBrief}
              onBriefChange={updateBrief}
              onGoalToggle={toggleGoal}
              onLinkAdd={addLinkField}
              onLinkChange={updateLink}
              onNicheToggle={toggleNiche}
              onRequirementToggle={toggleRequirement}
              onAccept={() => {
                setBriefAccepted(true);
                setStep("timeline");
              }}
            />
          ) : null}

          {step === "timeline" ? (
            <TimelineStep
              campaignType={effectiveCampaignType}
              currentPlan={currentPlan}
              launched={launched}
              paymentSummary={paymentSummary}
              selectedPlatformLabels={selectedPlatformLabels}
            />
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 bg-zinc-50 px-5 py-4 sm:px-7">
          <Button
            variant="outline"
            onClick={goBack}
            disabled={stepIndex === 0}
            className="rounded-lg border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
          >
            Back
          </Button>
          <Button
            onClick={goForward}
            className="rounded-lg bg-zinc-950 text-white hover:bg-zinc-800"
          >
            {primaryButtonLabel}
          </Button>
        </div>
      </section>

      <aside className="h-fit rounded-lg border border-zinc-200/80 bg-white p-5 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
          Live Plan
        </p>
        <div className="mt-4 space-y-4">
          <PlanMetric label="Budget" value={budget.label} />
          <PlanMetric label="Creators" value={budget.livePlanCreators} />
          <PlanMetric label="Posts" value={budget.livePlanPosts} />
          <PlanMetric label="Format" value={effectiveCampaignType.shortLabel} />
          <PlanMetric label="Pricing" value={effectiveCampaignType.averageLabel.replace("Average: ", "")} />
          <PlanMetric
            label="Channels"
            value={selectedPlatformLabels.length ? selectedPlatformLabels.join(", ") : "Select channels"}
          />
        </div>
      </aside>
    </div>
  );
}

function BudgetStep({
  activeBudgetId,
  onChange
}: {
  activeBudgetId: BudgetBucketId;
  onChange: (value: BudgetBucketId) => void;
}) {
  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Budget"
        title="What is the working creator budget?"
        description="Choose the budget bucket you expect to operate in."
      />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {budgetBuckets.map((bucket) => {
          const active = bucket.id === activeBudgetId;
          return (
            <button
              key={bucket.id}
              type="button"
              onClick={() => onChange(bucket.id)}
              className={cn(
                "min-h-40 rounded-lg border p-4 text-left transition",
                active
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-white text-zinc-950 hover:border-zinc-400"
              )}
            >
              <p className="text-lg font-semibold">{bucket.label}</p>
              <p className={cn("mt-4 text-sm", active ? "text-zinc-200" : "text-zinc-600")}>
                {bucket.creatorsLabel}
              </p>
              <p className={cn("mt-2 text-sm", active ? "text-zinc-200" : "text-zinc-600")}>
                {bucket.postsLabel}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function FormatStep({
  activeId,
  onChange
}: {
  activeId: CampaignTypeId;
  onChange: (value: CampaignTypeId) => void;
}) {
  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Format"
        title="What type of campaign are you running?"
        description="If you are unsure, SideShift AI will default you into High Volume UGC."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {campaignTypes.map((item) => {
          const active = item.id === activeId;
          return (
            <div
              key={item.id}
              className={cn(
                "relative rounded-lg border p-5 transition",
                active
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-white text-zinc-950"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChange(item.id)}
                    className="text-left"
                  >
                    <span className="text-xl font-semibold">{item.label}</span>
                  </button>
                  <Tooltip text={item.tooltip}>
                    <InfoIcon className={active ? "text-zinc-300" : "text-zinc-400"} />
                  </Tooltip>
                  {item.recommended ? (
                    <Tooltip text="Recommended">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-1 text-[11px] font-semibold",
                          active ? "bg-emerald-300 text-emerald-950" : "bg-emerald-100 text-emerald-800"
                        )}
                      >
                        Recommended
                      </span>
                    </Tooltip>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => onChange(item.id)}
                  className={cn(
                    "grid size-6 place-items-center rounded-full border",
                    active ? "border-white bg-white text-zinc-950" : "border-zinc-300"
                  )}
                >
                  {active ? <CheckIcon /> : null}
                </button>
              </div>
              <p className={cn("mt-6 text-sm leading-6", active ? "text-zinc-200" : "text-zinc-600")}>
                {item.averageLabel}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ChannelsStep({
  selectedPlatforms,
  onToggle
}: {
  selectedPlatforms: PlatformId[];
  onToggle: (value: PlatformId) => void;
}) {
  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Channels"
        title="Which platforms should creators post on?"
        description="TikTok and Instagram are recommended for first-time launches."
      />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {platforms.map((platform) => {
          const active = selectedPlatforms.includes(platform.id);
          return (
            <button
              key={platform.id}
              type="button"
              onClick={() => onToggle(platform.id)}
              className={cn(
                "flex items-center justify-between rounded-lg border px-4 py-4 text-left transition",
                active
                  ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                  : "border-zinc-200 bg-white text-zinc-900 hover:border-zinc-400"
              )}
            >
              <span className="flex items-center gap-3">
                <span className="text-base font-semibold">{platform.label}</span>
                <PlatformIcon platformId={platform.id} />
              </span>
              <span
                className={cn(
                  "grid size-6 place-items-center rounded-full border",
                  active ? "border-emerald-500 bg-emerald-500 text-white" : "border-zinc-300"
                )}
              >
                {active ? <CheckIcon /> : null}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function PayStep({
  paymentConfig,
  platformCount,
  onChange
}: {
  paymentConfig: PaymentConfig;
  platformCount: number;
  onChange: (value: Partial<PaymentConfig>) => void;
}) {
  const uniqueVideos = Math.max(1, Math.floor(paymentConfig.postsPerCreator / Math.max(platformCount, 1)));

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Pay"
        title="How should creators be paid?"
        description="Budget, payment model, channels, and posts per creator are the required math inputs."
      />

      <div className="grid gap-3 md:grid-cols-3">
        {paymentModels.map((item) => {
          const active = item.id === paymentConfig.paymentModelId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange({ paymentModelId: item.id })}
              className={cn(
                "min-h-32 rounded-lg border p-4 text-left transition",
                active
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-white text-zinc-950 hover:border-zinc-400"
              )}
            >
              <p className="text-lg font-semibold">{item.label}</p>
              <p className={cn("mt-3 text-sm leading-6", active ? "text-zinc-200" : "text-zinc-600")}>
                {item.detail}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Field
          label="Posts per Creator"
          tooltip={`Each platform post is treated independently. You have ${platformCount} platforms selected, which means ${uniqueVideos} unique videos.`}
        >
          <Input
            type="number"
            min={1}
            value={paymentConfig.postsPerCreator}
            onChange={(event) =>
              onChange({ postsPerCreator: clampNumber(event.target.value, 1) })
            }
            className="rounded-lg"
          />
        </Field>

        {paymentConfig.paymentModelId !== "cpm" ? (
          <Field label="Fixed Cost / Video">
            <MoneyInput
              value={paymentConfig.fixedCostPerVideo}
              onChange={(value) => onChange({ fixedCostPerVideo: value })}
            />
          </Field>
        ) : null}

        {paymentConfig.paymentModelId !== "fixed" ? (
          <Field label="CPM Rate" tooltip="CPM is the cost you pay for 1,000 views. A 100k video at a $1 CPM is $100.">
            <MoneyInput value={paymentConfig.cpmRate} onChange={(value) => onChange({ cpmRate: value })} />
          </Field>
        ) : null}

        {paymentConfig.paymentModelId !== "fixed" ? (
          <Field label="CPM Payout Cap (per video)">
            <MoneyInput
              value={paymentConfig.cpmPayoutCapPerVideo}
              onChange={(value) => onChange({ cpmPayoutCapPerVideo: value })}
            />
          </Field>
        ) : null}
      </div>

      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
        Mixed Payment is recommended for SideShift Campaigns. Retainers attract good creators, CPM
        pay keeps incentives aligned.
      </div>
    </section>
  );
}

function PlanStep({
  budget,
  campaignType,
  paymentConfig,
  expectedSpend,
  selectedPlatformLabels,
  currentPlan
}: {
  budget: BudgetBucket;
  campaignType: CampaignType;
  paymentConfig: PaymentConfig;
  expectedSpend: number;
  selectedPlatformLabels: string[];
  currentPlan: ReturnType<typeof buildLivePlan>;
}) {
  const oneMillionViewSpend = estimateSpendForViews(paymentConfig, 1_000_000);

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Plan"
        title="Here is the campaign plan"
        description="This is the operator-facing breakdown before the brief is written."
      />

      {campaignType.id === "unknown" ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
          If you are unsure, start with High Volume UGC. It gives you more content velocity and more
          chances to find winning formats.
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <PlanCard
          label={paymentConfig.paymentModelId === "cpm" ? "CPM Rate" : "Payment Type"}
          value={paymentConfig.paymentModelId === "cpm" ? formatCurrency(paymentConfig.cpmRate) : formatPaymentSummary(paymentConfig)}
        />
        <PlanCard
          label="Expected Spend"
          value={formatCurrency(expectedSpend)}
          tooltip={
            paymentConfig.paymentModelId === "fixed"
              ? undefined
              : `This is your expected spend for 1 million campaign views: ${formatCurrency(oneMillionViewSpend)}`
          }
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <h3 className="font-semibold text-zinc-950">Posting structure</h3>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            Budget bucket: {budget.label}. SideShift AI recommends {currentPlan.creatorsLabel} and{" "}
            {currentPlan.postsLabel}. Each creator will owe {paymentConfig.postsPerCreator} posts
            across {selectedPlatformLabels.join(", ")}.
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <h3 className="font-semibold text-zinc-950">Compensation structure</h3>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            {formatPaymentSummary(paymentConfig)}.
          </p>
          <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm leading-6 text-emerald-900">
            Mixed Payment is recommended for SideShift Campaigns. Retainers attract good creators,
            CPM pay keeps incentives aligned.
          </p>
        </div>
      </div>
    </section>
  );
}

function BriefStep({
  briefConfig,
  canAcceptBrief,
  draftBrief,
  onBriefChange,
  onGoalToggle,
  onLinkAdd,
  onLinkChange,
  onNicheToggle,
  onRequirementToggle,
  onAccept
}: {
  briefConfig: BriefConfig;
  canAcceptBrief: boolean;
  draftBrief: string;
  onBriefChange: <K extends keyof BriefConfig>(key: K, value: BriefConfig[K]) => void;
  onGoalToggle: (value: GoalId) => void;
  onLinkAdd: () => void;
  onLinkChange: (id: string, value: string) => void;
  onNicheToggle: (value: NicheId) => void;
  onRequirementToggle: (value: RequirementId) => void;
  onAccept: () => void;
}) {
  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Brief"
        title="Give us some information so we can customize your creator brief"
        description=""
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-5">
          <Field label="Website">
            <Input
              value={briefConfig.website}
              onChange={(event) => onBriefChange("website", event.target.value)}
              placeholder="https://example.com"
              className="rounded-lg"
            />
          </Field>

          <ChoiceGrid
            label="Niche"
            items={niches}
            activeIds={briefConfig.nicheIds}
            onToggle={(id) => onNicheToggle(id as NicheId)}
            renderLabel={(item) => `${item.emoji ?? ""} ${item.label}`.trim()}
          />

          <ChoiceGrid
            label="Campaign Goals"
            items={campaignGoals}
            activeIds={briefConfig.goalIds}
            onToggle={(id) => onGoalToggle(id as GoalId)}
          />

          <Field label="Additional Campaign Context">
            <Textarea
              value={briefConfig.additionalCampaignContext}
              onChange={(event) => onBriefChange("additionalCampaignContext", event.target.value)}
              placeholder="Any context that should shape the creator brief, campaign tone, or offer positioning."
              className="min-h-24 rounded-lg"
            />
          </Field>

          <Field label="Target Audience">
            <Textarea
              value={briefConfig.targetAudience}
              onChange={(event) => onBriefChange("targetAudience", event.target.value)}
              placeholder="Describe who the content should resonate with."
              className="min-h-24 rounded-lg"
            />
          </Field>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold text-zinc-900">Inspiration Videos</p>
            </div>
            {briefConfig.inspirationLinks.map((link, index) => (
              <Input
                key={link.id}
                value={link.value}
                onChange={(event) => onLinkChange(link.id, event.target.value)}
                placeholder={`Inspiration link ${index + 1}`}
                className="rounded-lg"
              />
            ))}
            <button
              type="button"
              onClick={onLinkAdd}
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-950"
            >
              <PlusIcon />
              Add another link
            </button>
          </div>

          <ChoiceGrid
            label="Required Content Rules"
            items={contentRequirements}
            activeIds={briefConfig.requirementIds}
            onToggle={(id) => onRequirementToggle(id as RequirementId)}
          />

          <Field label="Additional Content Rules">
            <Textarea
              value={briefConfig.additionalContentRules}
              onChange={(event) => onBriefChange("additionalContentRules", event.target.value)}
              placeholder="Any extra brand or legal rules that should apply to this campaign."
              className="min-h-24 rounded-lg"
            />
          </Field>

          <Field label="Hooks & Scripts (Optional)">
            <Textarea
              value={briefConfig.hooksAndScripts}
              onChange={(event) => onBriefChange("hooksAndScripts", event.target.value)}
              placeholder="Add hooks, scripts, or callout lines if you already have them."
              className="min-h-24 rounded-lg"
            />
          </Field>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-zinc-950 p-5 text-white">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Draft brief
              </p>
              <h3 className="mt-2 text-xl font-semibold">Creator brief v1</h3>
            </div>
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold",
                canAcceptBrief ? "bg-emerald-300 text-emerald-950" : "bg-zinc-800 text-zinc-300"
              )}
            >
              {canAcceptBrief ? "Ready" : "Needs input"}
            </span>
          </div>
          <pre className="mt-5 whitespace-pre-wrap font-sans text-sm leading-6 text-zinc-100">
            {draftBrief}
          </pre>
          <Button
            onClick={onAccept}
            disabled={!canAcceptBrief}
            className="mt-5 rounded-lg bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
          >
            Accept brief
          </Button>
        </div>
      </div>
    </section>
  );
}

function TimelineStep({
  campaignType,
  currentPlan,
  launched,
  paymentSummary,
  selectedPlatformLabels
}: {
  campaignType: CampaignType;
  currentPlan: ReturnType<typeof buildLivePlan>;
  launched: boolean;
  paymentSummary: string;
  selectedPlatformLabels: string[];
}) {
  const items = timelineSteps.filter((item) => !item.highVolumeOnly || campaignType.id === "highVolumeUgc");

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Timeline"
        title="What happens next"
        description="This is the launch sequence after the campaign brief is accepted."
      />

      <div className="grid gap-4">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-4 sm:grid-cols-[48px_1fr_auto]"
          >
            <div className="grid size-12 place-items-center rounded-lg bg-zinc-950 text-sm font-semibold text-white">
              {index + 1}
            </div>
            <div>
              <h3 className="font-semibold text-zinc-950">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-zinc-600">{item.detail}</p>
            </div>
            <div className="inline-flex h-fit items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-zinc-700">
              <CalendarIcon />
              {item.dateLabel}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-emerald-950">
        Current launch plan: {currentPlan.creatorsLabel}, {currentPlan.postsLabel}, {paymentSummary},
        posting to {selectedPlatformLabels.join(", ")}.
        {launched ? " Campaign launch staged." : ""}
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">{eyebrow}</p>
      <h2 className="mt-2 font-[var(--font-sora)] text-3xl font-semibold text-zinc-950">{title}</h2>
      {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">{description}</p> : null}
    </div>
  );
}

function ChoiceGrid<TId extends string>({
  label,
  items,
  activeIds,
  onToggle,
  renderLabel
}: {
  label: string;
  items: Array<{ id: TId; label: string; detail: string; emoji?: string }>;
  activeIds: TId[];
  onToggle: (id: TId) => void;
  renderLabel?: (item: { id: TId; label: string; detail: string; emoji?: string }) => string;
}) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-zinc-900">{label}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {items.map((item) => {
          const active = activeIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggle(item.id)}
              className={cn(
                "rounded-lg border p-3 text-left transition",
                active
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-white text-zinc-950 hover:border-zinc-400"
              )}
            >
              <span className="block text-sm font-semibold">
                {renderLabel ? renderLabel(item) : item.label}
              </span>
              {item.detail ? (
                <span className={cn("mt-2 block text-xs leading-5", active ? "text-zinc-200" : "text-zinc-500")}>
                  {item.detail}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Field({
  label,
  tooltip,
  children
}: {
  label: string;
  tooltip?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-900">
        {label}
        {tooltip ? (
          <Tooltip text={tooltip}>
            <InfoIcon className="text-zinc-400" />
          </Tooltip>
        ) : null}
      </span>
      {children}
    </label>
  );
}

function PlanMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-zinc-100 pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-zinc-500">{label}</span>
      <span className="max-w-44 text-right text-sm font-semibold text-zinc-950">{value}</span>
    </div>
  );
}

function PlanCard({
  label,
  value,
  tooltip
}: {
  label: string;
  value: string;
  tooltip?: string;
}) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-5">
      <div className="flex items-center gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">{label}</p>
        {tooltip ? (
          <Tooltip text={tooltip}>
            <InfoIcon className="text-zinc-400" />
          </Tooltip>
        ) : null}
      </div>
      <p className="mt-3 text-xl font-semibold text-zinc-950">{value}</p>
    </div>
  );
}

function Tooltip({ text, children }: { text: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden w-72 -translate-x-1/2 rounded-lg border border-zinc-200 bg-white p-3 text-xs font-medium leading-5 text-zinc-700 shadow-card group-hover:block">
        {text}
      </span>
    </span>
  );
}

function MoneyInput({
  value,
  onChange
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex h-11 items-center rounded-lg border border-zinc-200 bg-white shadow-sm focus-within:ring-2 focus-within:ring-emerald-200">
      <span className="px-3 text-sm font-semibold text-zinc-500">$</span>
      <input
        value={value}
        onChange={(event) => onChange(clampNumber(event.target.value, 0))}
        type="number"
        min={0}
        className="h-full w-full rounded-r-lg border-0 bg-transparent pr-3 text-sm text-zinc-900 outline-none"
      />
    </div>
  );
}

function PlatformIcon({ platformId }: { platformId: PlatformId }) {
  const shared = "size-5";

  if (platformId === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" className={shared} fill="none">
        <path d="M14 3c.4 2.2 1.7 3.8 4 4.6v2.7c-1.4-.1-2.7-.5-4-1.4v6.2a5.2 5.2 0 1 1-5.2-5.2c.4 0 .8 0 1.2.1v2.8a2.5 2.5 0 1 0 1.3 2.3V3z" fill="#111111" />
        <path d="M14 3c.4 2.2 1.7 3.8 4 4.6v2c-1.6-.2-2.9-.8-4-1.8z" fill="#25F4EE" />
        <path d="M14 3v11.1a2.5 2.5 0 1 1-3.9-2.1v-2.1c.4 0 .8 0 1.2.1v2.8a2.5 2.5 0 0 0 2.7 1.3V3z" fill="#FE2C55" fillOpacity=".8" />
      </svg>
    );
  }

  if (platformId === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className={shared} fill="none">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="url(#ig)" />
        <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="white" />
        <defs>
          <linearGradient id="ig" x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F58529" />
            <stop offset=".3" stopColor="#DD2A7B" />
            <stop offset=".65" stopColor="#8134AF" />
            <stop offset="1" stopColor="#515BD4" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (platformId === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className={shared} fill="none">
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="#FF0000" />
        <path d="M10 9.2 15.5 12 10 14.8z" fill="white" />
      </svg>
    );
  }

  if (platformId === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className={shared} fill="none">
        <circle cx="12" cy="12" r="10" fill="#1877F2" />
        <path d="M13.2 19v-6.1h2.1l.3-2.4h-2.4V9c0-.7.2-1.2 1.2-1.2h1.3V5.6c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.2v1.8H9v2.4h2V19z" fill="white" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={shared} fill="none">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#FFFC00" stroke="#E4D700" />
      <path d="M8.4 15.4c.2-.6.5-1.2 1-1.7.7.6 1.5.8 2.6.8s1.9-.2 2.6-.8c.5.5.8 1.1 1 1.7l-1.5-.7-.8 1.6-1.3-1.1-1.3 1.1-.8-1.6z" fill="#111111" />
      <path d="M8.8 10.6c0-1.9 1.4-3.2 3.2-3.2s3.2 1.3 3.2 3.2c0 1.7-1.2 3-3.2 3s-3.2-1.3-3.2-3z" fill="#111111" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m3.2 8.2 2.7 2.7L12.8 4" />
    </svg>
  );
}

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("size-4", className)} fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="8" cy="8" r="6.3" />
      <path d="M8 7v3.2" />
      <circle cx="8" cy="4.8" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M5 1.8v2.4M11 1.8v2.4M2 6h12" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M8 3.2v9.6M3.2 8h9.6" />
    </svg>
  );
}

function clampNumber(value: string, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toggleListItem<T>(items: T[], value: T) {
  return items.includes(value) ? items.filter((item) => item !== value) : [...items, value];
}

function formatPaymentSummary(paymentConfig: PaymentConfig) {
  if (paymentConfig.paymentModelId === "fixed") {
    return `${formatCurrency(paymentConfig.fixedCostPerVideo)} / video`;
  }

  if (paymentConfig.paymentModelId === "cpm") {
    return `${formatCurrency(paymentConfig.cpmRate)} CPM, cap ${formatCurrency(paymentConfig.cpmPayoutCapPerVideo)} / video`;
  }

  return `${formatCurrency(paymentConfig.fixedCostPerVideo)} / video + ${formatCurrency(paymentConfig.cpmRate)} CPM`;
}

function calculateExpectedSpend(budget: BudgetBucket, paymentConfig: PaymentConfig) {
  const creatorsFloor = parseLeadingNumber(budget.creatorsLabel);
  const plannedPosts = creatorsFloor * paymentConfig.postsPerCreator;
  const fixedSpend =
    paymentConfig.paymentModelId === "cpm" ? 0 : plannedPosts * paymentConfig.fixedCostPerVideo;
  const cpmSpend =
    paymentConfig.paymentModelId === "fixed"
      ? 0
      : creatorsFloor * paymentConfig.cpmPayoutCapPerVideo;

  return fixedSpend + cpmSpend;
}

function estimateSpendForViews(paymentConfig: PaymentConfig, views: number) {
  const cpmValue = (views / 1000) * paymentConfig.cpmRate;
  if (paymentConfig.paymentModelId === "cpm") {
    return cpmValue;
  }

  if (paymentConfig.paymentModelId === "mixed") {
    return paymentConfig.fixedCostPerVideo + cpmValue;
  }

  return paymentConfig.fixedCostPerVideo;
}

function buildLivePlan({
  budget,
  campaignType,
  paymentConfig,
  platformCount
}: {
  budget: BudgetBucket;
  campaignType: CampaignType;
  paymentConfig: PaymentConfig;
  platformCount: number;
}) {
  return {
    creatorsLabel: budget.livePlanCreators,
    postsLabel: `${budget.livePlanPosts} across ${platformCount} channel${platformCount === 1 ? "" : "s"}`,
    campaignTypeLabel: campaignType.shortLabel,
    paymentLabel: formatPaymentSummary(paymentConfig)
  };
}

function buildBrief({
  budget,
  campaignType,
  paymentConfig,
  briefConfig,
  selectedPlatformLabels
}: {
  budget: BudgetBucket;
  campaignType: CampaignType;
  paymentConfig: PaymentConfig;
  briefConfig: BriefConfig;
  selectedPlatformLabels: string[];
}) {
  const nicheLabel = niches
    .filter((item) => briefConfig.nicheIds.includes(item.id))
    .map((item) => item.label)
    .join(", ") || "[Niche needed]";

  const goalLabel = campaignGoals
    .filter((item) => briefConfig.goalIds.includes(item.id))
    .map((item) => `${item.label}: ${item.detail}`)
    .join("\n- ");

  const rules = contentRequirements
    .filter((item) => briefConfig.requirementIds.includes(item.id))
    .map((item) => `${item.label}: ${item.detail}`);

  const inspiration = briefConfig.inspirationLinks
    .map((item) => item.value.trim())
    .filter(Boolean)
    .join("\n- ");

  return `Campaign type: ${campaignType.label}
Budget: ${budget.label}
Platforms: ${selectedPlatformLabels.join(", ") || "[Platforms needed]"}
Compensation: ${formatPaymentSummary(paymentConfig)}
Posts per creator: ${paymentConfig.postsPerCreator}
Website: ${briefConfig.website.trim() || "[Website needed]"}
Niche: ${nicheLabel}

Campaign goals:
- ${goalLabel || "[Goal needed]"}

Additional campaign context:
${briefConfig.additionalCampaignContext.trim() || "[Additional campaign context optional]"}

Target audience:
${briefConfig.targetAudience.trim() || "[Target audience needed]"}

Inspiration videos:
${inspiration ? `- ${inspiration}` : "[Inspiration links optional]"}

Required content rules:
${rules.length ? rules.map((rule) => `- ${rule}`).join("\n") : "[Select at least one content rule]"}

Additional content rules:
${briefConfig.additionalContentRules.trim() || "[Additional rules optional]"}

Hooks & scripts:
${briefConfig.hooksAndScripts.trim() || "[Hooks & scripts optional]"}

Creator brief instruction:
Create content that is native to the selected platform, clearly shows the product or offer, includes one simple CTA, and stays within SideShift brand-safe rules.`;
}

function parseLeadingNumber(value: string) {
  const match = value.match(/\d+/);
  return match ? Number(match[0]) : 1;
}

