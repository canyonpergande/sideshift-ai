import type { Campaign, NotificationPreferences, SectionKey } from "@/lib/types";

export const defaultRecipients = [
  "support@sideshift.app",
  "nick@sideshift.app",
  "canyon@sideshift.app"
];

export const sectionLabels: Record<SectionKey, string> = {
  metrics: "Campaign Metrics",
  leaderboard: "Creator Leaderboard",
  callouts: "Creators Missing Posts / Callouts",
  payments: "Overdue / Upcoming Payments",
  topVideos: "Top Videos"
};

export const sectionDescriptions: Record<SectionKey, string> = {
  metrics: "Views, engagement, posts, CPM, active creators",
  leaderboard: "Top creators ranked by week-over-week momentum",
  callouts: "Creators behind on posting requirements",
  payments: "Overdue and upcoming payment obligations",
  topVideos: "Top performing content this week"
};

export const defaultPreferences: NotificationPreferences = {
  frequency: {
    type: "weekly"
  },
  sections: {
    metrics: true,
    leaderboard: false,
    callouts: true,
    payments: true,
    topVideos: true
  },
  notes: "",
  recipients: [...defaultRecipients]
};

export const teamRecipientOptions = [...defaultRecipients];

export const demoCampaign: Campaign = {
  id: "camp_nova_feb",
  name: "Nova Launch UGC Sprint",
  startDate: "2026-02-19",
  status: "Live",
  dateRangeLabel: "Week in Review: Feb 23 -> Mar 1",
  metrics: {
    views: 1500000,
    viewsDelta: 18,
    engagement: 200000,
    engagementDelta: 18,
    posts: 812,
    postsDelta: 18,
    avgCPM: 2.25,
    avgCPMDelta: -18,
    activeCreators: 11,
    activeCreatorsDelta: 18,
    videosOver10k: 18,
    videosOver10kDelta: 18
  },
  creators: [
    {
      id: "creator_1",
      name: "Canyon Pergande",
      avatarColor: "bg-sky-100",
      views: 2800000,
      posts: 17,
      cpm: 0.8,
      progressCount: 12,
      postsRequired: 60,
      trend: ["up", "up", "down", "down", "down"]
    },
    {
      id: "creator_2",
      name: "Nia Holt",
      avatarColor: "bg-orange-100",
      views: 2600000,
      posts: 19,
      cpm: 0.69,
      progressCount: 15,
      postsRequired: 60,
      trend: ["up", "up", "down", "up", "down"]
    },
    {
      id: "creator_3",
      name: "Jenny An",
      avatarColor: "bg-emerald-100",
      views: 2400000,
      posts: 36,
      cpm: 4.2,
      progressCount: 16,
      postsRequired: 60,
      trend: ["up", "down", "down", "up", "down"]
    },
    {
      id: "creator_4",
      name: "Vikasini Nandakumar",
      avatarColor: "bg-violet-100",
      views: 2200000,
      posts: 22,
      cpm: 1.25,
      progressCount: 16,
      postsRequired: 60,
      trend: ["up", "up", "down", "up", "up"]
    },
    {
      id: "creator_5",
      name: "Elena Tachek",
      avatarColor: "bg-rose-100",
      views: 2000000,
      posts: 11,
      cpm: 0.55,
      progressCount: 18,
      postsRequired: 60,
      trend: ["down", "up", "up", "up", "down"]
    }
  ],
  payments: [
    {
      id: "pay_1",
      creator: "Canyon Pergande",
      amountOwed: 180.25,
      dueDate: "2026-03-01",
      status: "overdue"
    },
    {
      id: "pay_2",
      creator: "Nia Holt",
      amountOwed: 150,
      dueDate: "2026-03-02",
      status: "dueSoon"
    },
    {
      id: "pay_3",
      creator: "Jenny An",
      amountOwed: 100,
      dueDate: "2026-03-02",
      status: "scheduled"
    },
    {
      id: "pay_4",
      creator: "Vikasini Nandakumar",
      amountOwed: 25,
      dueDate: "2026-03-04",
      status: "scheduled"
    },
    {
      id: "pay_5",
      creator: "Elena Tachek",
      amountOwed: 10,
      dueDate: "2026-03-05",
      status: "scheduled"
    }
  ],
  topVideos: [
    {
      id: "video_1",
      creatorName: "Nia Holt",
      views: 3200000,
      platform: "TikTok",
      postedDate: "2026-02-25",
      theme: "from-pink-200 to-orange-200"
    },
    {
      id: "video_2",
      creatorName: "Nia Holt",
      views: 2500000,
      platform: "TikTok",
      postedDate: "2026-02-26",
      theme: "from-rose-200 to-amber-200"
    },
    {
      id: "video_3",
      creatorName: "Elena Tachek",
      views: 1900000,
      platform: "Instagram",
      postedDate: "2026-02-26",
      theme: "from-lime-200 to-emerald-200"
    },
    {
      id: "video_4",
      creatorName: "Jenny An",
      views: 1570000,
      platform: "TikTok",
      postedDate: "2026-02-26",
      theme: "from-sky-200 to-cyan-200"
    },
    {
      id: "video_5",
      creatorName: "Vikasini Nandakumar",
      views: 1030000,
      platform: "TikTok",
      postedDate: "2026-02-26",
      theme: "from-fuchsia-200 to-pink-300"
    },
    {
      id: "video_6",
      creatorName: "@vgamergirl",
      views: 1280000,
      platform: "TikTok",
      postedDate: "2026-02-26",
      theme: "from-indigo-200 to-purple-200"
    }
  ]
};
