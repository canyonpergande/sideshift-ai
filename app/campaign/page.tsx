import { CampaignCard } from "@/components/campaign/campaign-card";

export default function CampaignPage() {
  return (
    <main className="px-4 pb-16 pt-10 sm:px-8">
      <div className="mx-auto mb-6 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          SideShift Internal Prototype
        </p>
        <h1 className="mt-2 font-[var(--font-sora)] text-3xl font-semibold text-brand-ink">
          Campaign Notifications
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Configure campaign-level notification preferences for payouts, performance, and
          creator pacing risk.
        </p>
      </div>

      <CampaignCard />
    </main>
  );
}
