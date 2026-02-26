import Link from "next/link";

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
