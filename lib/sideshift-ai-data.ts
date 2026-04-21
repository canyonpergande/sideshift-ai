export type BudgetBucketId = "starter" | "core" | "growth" | "scale";

export type CampaignTypeId =
  | "highVolumeUgc"
  | "influencerUgc"
  | "paidAdsUgc"
  | "unknown";

export type PlatformId = "tiktok" | "instagram" | "youtube" | "facebook" | "snapchat";

export type PaymentModelId = "fixed" | "mixed" | "cpm";

export type GoalId =
  | "views"
  | "signups"
  | "paidCreative"
  | "formats"
  | "dailyEngine";

export type RequirementId = "showProduct" | "clearCta" | "noClaims" | "brandSafe";

export type NicheId =
  | "social"
  | "fitness"
  | "wellness"
  | "travel"
  | "lifestyle"
  | "food"
  | "fashion"
  | "beauty"
  | "crypto"
  | "finance"
  | "education"
  | "gaming"
  | "entertainment"
  | "ecom"
  | "tech"
  | "editing"
  | "other";

export interface BudgetBucket {
  id: BudgetBucketId;
  label: string;
  creatorsLabel: string;
  postsLabel: string;
  livePlanCreators: string;
  livePlanPosts: string;
}

export interface CampaignType {
  id: CampaignTypeId;
  label: string;
  shortLabel: string;
  averageLabel: string;
  tooltip: string;
  recommended?: boolean;
  defaultPaymentModelId: PaymentModelId;
}

export interface Platform {
  id: PlatformId;
  label: string;
  recommended?: boolean;
}

export interface PaymentModel {
  id: PaymentModelId;
  label: string;
  detail: string;
}

export interface SelectableItem<TId extends string> {
  id: TId;
  label: string;
  detail: string;
  emoji?: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  detail: string;
  dateLabel: string;
  highVolumeOnly?: boolean;
}

export const budgetBuckets: BudgetBucket[] = [
  {
    id: "starter",
    label: "< $1k",
    creatorsLabel: "2-3 creators",
    postsLabel: "60-90 posts",
    livePlanCreators: "2-3 creators",
    livePlanPosts: "60-90 posts"
  },
  {
    id: "core",
    label: "$1k-$2k",
    creatorsLabel: "4-6 creators",
    postsLabel: "120-180 posts",
    livePlanCreators: "4-6 creators",
    livePlanPosts: "120-180 posts"
  },
  {
    id: "growth",
    label: "$2k-$5k",
    creatorsLabel: "7-14 creators",
    postsLabel: "200-400 posts",
    livePlanCreators: "7-14 creators",
    livePlanPosts: "200-400 posts"
  },
  {
    id: "scale",
    label: "$5k+",
    creatorsLabel: "15+ creators",
    postsLabel: "> 500 posts",
    livePlanCreators: "15+ creators",
    livePlanPosts: "> 500 posts"
  }
];

export const campaignTypes: CampaignType[] = [
  {
    id: "highVolumeUgc",
    label: "High Volume UGC",
    shortLabel: "High Volume UGC",
    averageLabel: "Average: $10-$20 per post + $1-$2 CPM (cost per 1k views)",
    tooltip:
      "High Volume UGC is when creators make brand new accounts and are posting 1-2x daily. Best for brands looking for viral moments and high velocity of content production.",
    recommended: true,
    defaultPaymentModelId: "mixed"
  },
  {
    id: "influencerUgc",
    label: "Influencer UGC",
    shortLabel: "Influencer UGC",
    averageLabel: "Average: $100-$1000 / video",
    tooltip:
      "Influencer UGC is when creators post to their personal channels. It is best for brands looking to do whitelisting or looking for higher quality videos. Prices can vary and you will typically pay a premium for audience size.",
    defaultPaymentModelId: "fixed"
  },
  {
    id: "paidAdsUgc",
    label: "Paid Ads UGC",
    shortLabel: "Paid Ads UGC",
    averageLabel: "Average: $50-$100 per raw asset",
    tooltip:
      "Paid Ads UGC is best for brands looking for creatives to run through Meta Ads Manager or to post to their brand pages. Creators will not post content to their channels.",
    defaultPaymentModelId: "fixed"
  },
  {
    id: "unknown",
    label: "I don't know",
    shortLabel: "I don't know",
    averageLabel: "Recommended path: High Volume UGC",
    tooltip: "If you are unsure, SideShift AI will recommend High Volume UGC.",
    defaultPaymentModelId: "mixed"
  }
];

export const paymentModels: PaymentModel[] = [
  {
    id: "fixed",
    label: "Fixed",
    detail: "Pay a fixed amount for each video."
  },
  {
    id: "mixed",
    label: "Mixed",
    detail: "Pay per video and add CPM to keep incentives aligned."
  },
  {
    id: "cpm",
    label: "CPM",
    detail: "Pay based only on views."
  }
];

export const platforms: Platform[] = [
  { id: "tiktok", label: "TikTok", recommended: true },
  { id: "instagram", label: "Instagram", recommended: true },
  { id: "youtube", label: "YouTube" },
  { id: "facebook", label: "Facebook" },
  { id: "snapchat", label: "Snapchat" }
];

export const campaignGoals: SelectableItem<GoalId>[] = [
  {
    id: "views",
    label: "Reach 1m+ views",
    detail: "Optimize content for virality and view performance."
  },
  {
    id: "signups",
    label: "Drive Signups",
    detail: "Optimize content for strong CTA's and engagement."
  },
  {
    id: "paidCreative",
    label: "Paid Ad Assets",
    detail: "Optimize content for quality and ad-ready production."
  },
  {
    id: "formats",
    label: "Find winning formats",
    detail: "Optimize for posting volume and creator testing."
  },
  {
    id: "dailyEngine",
    label: "Daily UGC Engine",
    detail: "Prioritize creator consistency and daily account activity."
  }
];

export const contentRequirements: SelectableItem<RequirementId>[] = [
  {
    id: "showProduct",
    label: "Show the product",
    detail: "Creators must include a visible product or website moment."
  },
  {
    id: "clearCta",
    label: "Include one CTA",
    detail: "Use one action such as sign up, try it, or visit the site."
  },
  {
    id: "noClaims",
    label: "No unsupported claims",
    detail: "Avoid unapproved performance, earnings, health, legal, or guarantee claims."
  },
  {
    id: "brandSafe",
    label: "Brand-safe content",
    detail: "No political, hateful, sexual, violent, or misleading content."
  }
];

export const niches: SelectableItem<NicheId>[] = [
  { id: "social", label: "Social Networks & Relationships", detail: "", emoji: "💬" },
  { id: "fitness", label: "Fitness", detail: "", emoji: "💪" },
  { id: "wellness", label: "Health & Wellness", detail: "", emoji: "🌿" },
  { id: "travel", label: "Travel", detail: "", emoji: "✈️" },
  { id: "lifestyle", label: "Lifestyle", detail: "", emoji: "✨" },
  { id: "food", label: "Food & Beverage", detail: "", emoji: "🍜" },
  { id: "fashion", label: "Fashion", detail: "", emoji: "👗" },
  { id: "beauty", label: "Beauty", detail: "", emoji: "💄" },
  { id: "crypto", label: "Crypto & Trading", detail: "", emoji: "₿" },
  { id: "finance", label: "Finance", detail: "", emoji: "💵" },
  { id: "education", label: "Education & Language", detail: "", emoji: "📚" },
  { id: "gaming", label: "Gaming", detail: "", emoji: "🎮" },
  { id: "entertainment", label: "Entertainment & Music", detail: "", emoji: "🎵" },
  { id: "ecom", label: "Ecom / CPG", detail: "", emoji: "📦" },
  { id: "tech", label: "Tech & AI", detail: "", emoji: "🤖" },
  { id: "editing", label: "Photo & Video Editing", detail: "", emoji: "🎬" },
  { id: "other", label: "Other", detail: "", emoji: "➕" }
];

export const timelineSteps: TimelineItem[] = [
  {
    id: "live",
    title: "Campaign Live",
    detail: "Campaign gets finalized and posted to the marketplace",
    dateLabel: "Apr 21"
  },
  {
    id: "message",
    title: "Message Applicants",
    detail: "Send the first outreach batch and schedule onboarding calls",
    dateLabel: "Apr 22"
  },
  {
    id: "brief",
    title: "Send the Brief",
    detail: "Send the campaign brief and deliverable rules to the accepted creators",
    dateLabel: "Apr 22"
  },
  {
    id: "handles",
    title: "Collect Handles",
    detail: "Add creators to the campaign (Campaigns -> Add Creators), creators submit their posting accounts",
    dateLabel: "Apr 23"
  },
  {
    id: "warmup",
    title: "Warm Up Accounts",
    detail: "Dedicated accounts spend time warming up before content goes live.",
    dateLabel: "Apr 24-27",
    highVolumeOnly: true
  },
  {
    id: "posting",
    title: "Posting Begins",
    detail: "Creators start the posting cadence and SideShift tracks output and performance",
    dateLabel: "Apr 27"
  }
];

