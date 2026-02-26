"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoCampaign } from "@/lib/data";
import { usePreferences } from "@/lib/preferences-store";
import { formatCompactNumber, formatCurrency, formatDateLabel } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import type { CampaignPayment, TopVideo } from "@/lib/types";

export function EmailPreview() {
  const { preferences } = usePreferences();
  const { notify } = useToast();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 pb-16 pt-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Campaign email preview
          </p>
          <h1 className="mt-1 font-[var(--font-sora)] text-2xl font-semibold text-brand-ink">
            Week in Review Email
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Live preview based on current notification preferences.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/campaign/notifications">
            <Button variant="outline">Edit preferences</Button>
          </Link>
          <Button onClick={() => notify("Test email sent successfully.")}>Send test email</Button>
        </div>
      </div>

      <Card className="mx-auto w-full max-w-[700px] overflow-hidden border border-border bg-[#f2f8ff]">
        <div className="border-b border-border bg-gradient-to-r from-[#eaf4ff] via-[#f6fbff] to-[#ebf8f1] px-8 py-7">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink">
              SideShift
            </p>
            <h2 className="mt-4 font-[var(--font-sora)] text-3xl font-semibold text-brand-ink">
              {demoCampaign.dateRangeLabel.replace("->", "→")}
            </h2>
          </div>
        </div>

        <div className="space-y-8 px-5 py-7 sm:px-8">
          {preferences.sections.metrics ? <MetricsSection /> : null}
          {preferences.sections.leaderboard ? <LeaderboardSection /> : null}
          {preferences.sections.callouts ? <CalloutsSection /> : null}
          {preferences.sections.payments ? <PaymentsSection /> : null}
          {preferences.sections.topVideos ? <TopVideosSection /> : null}
          {preferences.notes.trim() ? <NotesSection notes={preferences.notes} /> : null}

          <div className="rounded-xl border border-dashed border-border bg-white/70 p-4 text-sm text-slate-600">
            Recipients: <span className="font-medium text-brand-ink">{preferences.recipients.join(", ")}</span>
            <br />
            Frequency:{" "}
            <span className="font-medium text-brand-ink">
              {preferences.frequency.type === "custom"
                ? `Every ${preferences.frequency.customEveryDays ?? 7} days`
                : capitalize(preferences.frequency.type)}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}

function MetricsSection() {
  const metrics = demoCampaign.metrics;

  const metricCards = [
    { label: "Views", value: formatCompactNumber(metrics.views), delta: metrics.viewsDelta },
    {
      label: "Engagement",
      value: formatCompactNumber(metrics.engagement),
      delta: metrics.engagementDelta
    },
    { label: "Posts", value: String(metrics.posts), delta: metrics.postsDelta },
    { label: "Avg. CPM", value: formatCurrency(metrics.avgCPM), delta: metrics.avgCPMDelta },
    {
      label: "Active creators",
      value: String(metrics.activeCreators),
      delta: metrics.activeCreatorsDelta
    },
    {
      label: "Videos > 10k",
      value: String(metrics.videosOver10k),
      delta: metrics.videosOver10kDelta
    }
  ];

  return (
    <section>
      <h3 className="mb-4 font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
        Campaign Metrics
      </h3>
      <div className="grid gap-3 sm:grid-cols-3">
        {metricCards.map((card) => (
          <article key={card.label} className="rounded-xl border border-border bg-white p-3 shadow-sm">
            <p className="text-sm text-slate-600">{card.label}</p>
            <p className="mt-1 text-2xl font-semibold text-brand-ink">{card.value}</p>
            <p className={card.delta >= 0 ? "text-sm text-success" : "text-sm text-danger"}>
              {card.delta > 0 ? "+" : ""}
              {card.delta}%
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function LeaderboardSection() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
          Creator Leaderboard
        </h3>
        <a href="#" className="text-sm font-semibold text-brand-accent hover:underline">
          See more (deeplink to analytics)
        </a>
      </div>

      <div className="space-y-2 rounded-xl border border-border bg-white p-3">
        {demoCampaign.creators.slice(0, 5).map((creator, index) => (
          <div
            key={creator.id}
            className="grid grid-cols-[auto_auto_1fr_auto_auto_auto] items-center gap-3 rounded-lg px-2 py-2 text-sm"
          >
            <span className="font-semibold text-slate-600">{index + 1}{ordinal(index + 1)}</span>
            <span className={`size-9 rounded-full ${creator.avatarColor} border border-border`} />
            <span className="truncate font-semibold text-brand-ink">{creator.name}</span>
            <span className="font-medium text-slate-700">{formatCompactNumber(creator.views)} views</span>
            <span className="font-medium text-slate-700">{creator.posts} posts</span>
            <span className="font-semibold text-brand-ink">{formatCurrency(creator.cpm)} CPM</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function CalloutsSection() {
  return (
    <section>
      <h3 className="mb-4 font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
        Creator Callouts
      </h3>
      <div className="space-y-3 rounded-xl border border-border bg-white p-4">
        {demoCampaign.creators.slice(0, 5).map((creator) => {
          const behind = creator.postsRequired - creator.progressCount;
          return (
            <div key={creator.id} className="flex items-center gap-3 rounded-lg bg-muted p-2.5">
              <span className={`size-10 rounded-full ${creator.avatarColor} border border-border`} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-brand-ink">{creator.name}</p>
                <p className="text-sm font-semibold text-slate-700">
                  {creator.progressCount}/{creator.postsRequired} posts
                </p>
                <p className="text-xs text-danger">({behind} posts behind)</p>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Recent trends
                </p>
                <div className="flex gap-1.5">
                  {creator.trend.map((trend, index) => (
                    <span
                      key={`${creator.id}-${index}`}
                      className={`h-4 w-4 rounded ${
                        trend === "up"
                          ? "bg-emerald-300"
                          : trend === "down"
                            ? "bg-orange-300"
                            : "bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PaymentsSection() {
  const total = demoCampaign.payments.reduce((sum, payment) => sum + payment.amountOwed, 0);

  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h3 className="font-[var(--font-sora)] text-xl font-semibold text-brand-ink">
            Upcoming Payments
          </h3>
          <p className="text-sm font-semibold text-brand-accent">
            Total owed {"->"} {formatCurrency(total)}
          </p>
        </div>
        <a href="#" className="text-sm font-semibold text-brand-accent hover:underline">
          See more (deeplink to payouts)
        </a>
      </div>

      <div className="space-y-2 rounded-xl border border-border bg-white p-3">
        {demoCampaign.payments.map((payment) => (
          <PaymentRow key={payment.id} payment={payment} />
        ))}
      </div>
    </section>
  );
}

function PaymentRow({ payment }: { payment: CampaignPayment }) {
  const statusLabel =
    payment.status === "overdue"
      ? "Overdue"
      : payment.status === "dueSoon"
        ? "Due soon"
        : `Due ${formatDateLabel(payment.dueDate)}`;

  const statusClass =
    payment.status === "overdue"
      ? "text-danger"
      : payment.status === "dueSoon"
        ? "text-warning"
        : "text-success";

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2.5">
      <div>
        <p className="font-semibold text-brand-ink">{payment.creator}</p>
        <p className={`text-sm font-semibold ${statusClass}`}>{statusLabel}</p>
      </div>
      <p className="text-lg font-semibold text-brand-ink">{formatCurrency(payment.amountOwed)}</p>
    </div>
  );
}

function TopVideosSection() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-[var(--font-sora)] text-xl font-semibold text-brand-ink">Top Videos</h3>
        <a href="#" className="text-sm font-semibold text-brand-accent hover:underline">
          See more (deeplink to analytics)
        </a>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {demoCampaign.topVideos.slice(0, 6).map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}

function VideoCard({ video }: { video: TopVideo }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-white">
      <div className={`h-28 bg-gradient-to-br ${video.theme} p-2`}>
        <div className="inline-flex rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
          {video.platform}
        </div>
      </div>
      <div className="space-y-1 p-3">
        <p className="truncate text-sm font-semibold text-brand-ink">{video.creatorName}</p>
        <p className="text-xs text-slate-600">{formatCompactNumber(video.views)} views</p>
        <p className="text-xs text-slate-500">Posted {formatDateLabel(video.postedDate)}</p>
      </div>
    </article>
  );
}

function NotesSection({ notes }: { notes: string }) {
  return (
    <section>
      <h3 className="mb-2 font-[var(--font-sora)] text-xl font-semibold text-brand-ink">Notes</h3>
      <div className="rounded-xl border border-border bg-white p-4 text-sm leading-relaxed text-slate-700">
        {notes}
      </div>
    </section>
  );
}

function ordinal(value: number) {
  if (value % 10 === 1 && value % 100 !== 11) {
    return "st";
  }

  if (value % 10 === 2 && value % 100 !== 12) {
    return "nd";
  }

  if (value % 10 === 3 && value % 100 !== 13) {
    return "rd";
  }

  return "th";
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
