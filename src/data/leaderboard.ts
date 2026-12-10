import { z } from "zod";

export type LabLogoId =
  | "anthropic"
  | "alibaba"
  | "meta"
  | "google"
  | "moonshot"
  | "openai"
  | "spacexai"
  | "zai"
  | "baidu"
  | "xiaomi"
  | "deepseek";

export interface LeaderboardEntry {
  id: string;
  logo: LabLogoId;
  lab: string;
  model: string;
  score: number;
  ci: number;
  modelRank: number;
  rankSpread: string;
  isHero?: boolean;
}

export const COMPETITOR_ENTRIES: LeaderboardEntry[] = [
  {
    id: "anthropic",
    logo: "anthropic",
    lab: "Anthropic",
    model: "claude-fable-5",
    score: 1509,
    ci: 6,
    modelRank: 1,
    rankSpread: "1 ↔ 4",
  },
  {
    id: "meta",
    logo: "meta",
    lab: "Meta",
    model: "muse-spark-1.1",
    score: 1490,
    ci: 6,
    modelRank: 9,
    rankSpread: "4 ↔ 18",
  },
  {
    id: "google",
    logo: "google",
    lab: "Google",
    model: "gemini-3-pro",
    score: 1486,
    ci: 4,
    modelRank: 11,
    rankSpread: "5 ↔ 19",
  },
  {
    id: "moonshot",
    logo: "moonshot",
    lab: "Moonshot",
    model: "kimi-k3-max",
    score: 1485,
    ci: 10,
    modelRank: 13,
    rankSpread: "4 ↔ 31",
  },
  {
    id: "openai",
    logo: "openai",
    lab: "OpenAI",
    model: "gpt-5.6-sol-xhigh",
    score: 1483,
    ci: 6,
    modelRank: 15,
    rankSpread: "5 ↔ 29",
  },
  {
    id: "spacexai",
    logo: "spacexai",
    lab: "SpaceXAI",
    model: "grok-4.20-beta1",
    score: 1474,
    ci: 5,
    modelRank: 25,
    rankSpread: "13 ↔ 40",
  },
  {
    id: "zai",
    logo: "zai",
    lab: "Z.ai",
    model: "glm-5.2-max",
    score: 1469,
    ci: 5,
    modelRank: 33,
    rankSpread: "18 ↔ 47",
  },
  {
    id: "baidu",
    logo: "baidu",
    lab: "Baidu",
    model: "ernie-5.1",
    score: 1468,
    ci: 5,
    modelRank: 38,
    rankSpread: "19 ↔ 48",
  },
  {
    id: "xiaomi",
    logo: "xiaomi",
    lab: "Xiaomi",
    model: "mimo-v2.5-pro",
    score: 1466,
    ci: 4,
    modelRank: 40,
    rankSpread: "21 ↔ 51",
  },
  {
    id: "deepseek",
    logo: "deepseek",
    lab: "DeepSeek",
    model: "deepseek-v4-pro",
    score: 1458,
    ci: 4,
    modelRank: 49,
    rankSpread: "39 ↔ 60",
  },
];

export const HERO_ENTRY: LeaderboardEntry = {
  id: "alibaba",
  logo: "alibaba",
  lab: "Alibaba",
  model: "qwen3.8-max",
  score: 1496,
  ci: 10,
  modelRank: 5,
  rankSpread: "1 ↔ 17",
  isHero: true,
};

export const rankingClimbSchema = z.object({
  title: z.string(),
  dateLabel: z.string(),
  votesLabel: z.string(),
  labsLabel: z.string(),
  heroLab: z.string(),
  heroModel: z.string(),
  heroScore: z.number(),
  heroCi: z.number(),
  targetRankIndex: z.number().min(0).max(10),
});

export type RankingClimbProps = z.infer<typeof rankingClimbSchema>;

export const defaultRankingClimbProps: RankingClimbProps = {
  title: "Text Arena",
  dateLabel: "Aug 1, 2026",
  votesLabel: "7,571,037 votes",
  labsLabel: "27 labs",
  heroLab: "Alibaba",
  heroModel: "qwen3.8-max",
  heroScore: 1496,
  heroCi: 10,
  targetRankIndex: 1, // 0-based index -> Lab Rank 2
};
