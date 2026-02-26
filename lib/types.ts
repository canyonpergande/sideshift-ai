export type FrequencyType = "daily" | "weekly" | "monthly" | "custom";

export type SectionKey =
  | "metrics"
  | "leaderboard"
  | "callouts"
  | "payments"
  | "topVideos";

export interface NotificationFrequency {
  type: FrequencyType;
  customEveryDays?: number;
}

export interface NotificationPreferences {
  frequency: NotificationFrequency;
  sections: Record<SectionKey, boolean>;
  notes: string;
  recipients: string[];
}

export interface CampaignMetrics {
  views: number;
  viewsDelta: number;
  engagement: number;
  engagementDelta: number;
  posts: number;
  postsDelta: number;
  avgCPM: number;
  avgCPMDelta: number;
  activeCreators: number;
  activeCreatorsDelta: number;
  videosOver10k: number;
  videosOver10kDelta: number;
}

export interface CampaignCreator {
  id: string;
  name: string;
  avatarColor: string;
  views: number;
  posts: number;
  cpm: number;
  progressCount: number;
  postsRequired: number;
  trend: ("up" | "flat" | "down")[];
}

export interface CampaignPayment {
  id: string;
  creator: string;
  amountOwed: number;
  dueDate: string;
  status: "overdue" | "dueSoon" | "scheduled";
}

export interface TopVideo {
  id: string;
  creatorName: string;
  views: number;
  platform: "TikTok" | "Instagram" | "YouTube Shorts";
  postedDate: string;
  theme: string;
}

export interface Campaign {
  id: string;
  name: string;
  startDate: string;
  status: "Live" | "Completed" | "Draft";
  dateRangeLabel: string;
  metrics: CampaignMetrics;
  creators: CampaignCreator[];
  payments: CampaignPayment[];
  topVideos: TopVideo[];
}
