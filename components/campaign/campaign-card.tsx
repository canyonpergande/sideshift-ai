import Link from "next/link";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoCampaign } from "@/lib/data";
import { formatCompactNumber, formatCurrency } from "@/lib/utils";

export function CampaignCard() {
  return (
    <Card className="mx-auto w-full max-w-xl overflow-hidden">
      <div className="bg-mesh p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Campaign
            </p>
            <h1 className="mt-1 font-[var(--font-sora)] text-2xl font-semibold text-brand-ink">
              {demoCampaign.name}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Starts {new Date(demoCampaign.startDate).toLocaleDateString("en-US")} · Status
              : {" "}
              <span className="font-semibold text-success">{demoCampaign.status}</span>
            </p>
          </div>
          <Badge>{demoCampaign.status}</Badge>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Stat label="Creators" value={String(demoCampaign.metrics.activeCreators)} />
          <Stat label="Total views" value={formatCompactNumber(demoCampaign.metrics.views)} />
          <Stat label="Total posts" value={String(demoCampaign.metrics.posts)} />
          <Stat
            label="Total spend"
            value={formatCurrency(
              demoCampaign.payments.reduce((total, payment) => total + payment.amountOwed, 0)
            )}
          />
        </div>

        <div className="mt-6 rounded-xl border border-border/80 bg-white/80 p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-500">Campaign progress</span>
            <span className="font-semibold text-brand-ink">84%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200">
            <div className="h-full w-[84%] rounded-full bg-brand" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border/80 bg-white p-4">
        <Button variant="outline" className="min-w-32">
          View details
        </Button>
        <Link href="/campaign/notifications">
          <Button className="min-w-56">Notification Preferences</Button>
        </Link>
        <Link href="/campaign/email-preview" className="ml-auto text-sm text-brand hover:underline">
          Open email preview
        </Link>
      </div>

      <div className="grid grid-cols-6 gap-1 border-t border-border/80 bg-slate-50 p-2">
        <ToolbarItem label="Creators" icon={<UserIcon />} />
        <ToolbarItem label="Analytics" icon={<ChartIcon />} />
        <ToolbarItem label="Posts" icon={<DocIcon />} />
        <ToolbarItem label="Payouts" icon={<CardIcon />} />
        <Link
          href="/campaign/notifications"
          aria-label="Notification preferences"
          className="group flex h-11 items-center justify-center rounded-lg border border-transparent text-slate-500 transition hover:border-brand/20 hover:bg-brand-soft hover:text-brand"
        >
          <div className="relative">
            <BellIcon />
            <span className="absolute -right-1 -top-1 size-2 rounded-full bg-brand" />
          </div>
        </Link>
        <ToolbarItem label="More" icon={<DotsIcon />} />
      </div>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/90 bg-white/90 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-semibold text-brand-ink">{value}</p>
    </div>
  );
}

function ToolbarItem({ label, icon }: { label: string; icon: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-11 items-center justify-center rounded-lg border border-transparent text-slate-400"
    >
      {icon}
    </button>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="7.5" r="3.5" />
      <path d="M5 19.5c1.8-3 4-4.5 7-4.5s5.2 1.5 7 4.5" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 19.5h16" />
      <path d="M7 15V9" />
      <path d="M12 15V5" />
      <path d="M17 15v-7" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7 3.5h7l4 4v13H7z" />
      <path d="M14 3.5v4h4" />
      <path d="M9.5 12h5" />
      <path d="M9.5 15h5" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M3.5 10h17" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6.5 16.5H18l-1.4-1.7v-4.2A4.6 4.6 0 0 0 12 6a4.6 4.6 0 0 0-4.6 4.6v4.2z" />
      <path d="M10 18.5a2.1 2.1 0 0 0 4.2 0" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <circle cx="6" cy="12" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="18" cy="12" r="1.7" />
    </svg>
  );
}
