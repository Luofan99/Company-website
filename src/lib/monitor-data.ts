export interface MonitorMetric {
  label: string;
  value: string;
  change: number;
  trend: "up" | "down" | "neutral";
}

export interface PlatformData {
  name: string;
  score: number;
  fullMark: number;
}

export interface TrendData {
  date: string;
  score: number;
  mentions: number;
}

export interface KeywordRank {
  id: string;
  keyword: string;
  volume: number;
  difficulty: number;
  platforms: {
    [key: string]: number; // 排名，0表示未上榜
  };
}

export const MONITOR_DATA = {
  lastUpdated: "2025-01-12 14:30:00",
  metrics: [
    { label: "AI 品牌综合指数", value: "84.5", change: 12.3, trend: "up" },
    { label: "全网 AI 提及量", value: "12,450", change: 8.5, trend: "up" },
    { label: "首位推荐占比", value: "32%", change: 5.2, trend: "up" },
    { label: "负面内容预警", value: "0", change: 0, trend: "neutral" },
  ] as MonitorMetric[],
  
  radarData: [
    { name: "DeepSeek", score: 85, fullMark: 100 },
    { name: "豆包", score: 92, fullMark: 100 },
    { name: "腾讯元宝", score: 78, fullMark: 100 },
    { name: "文心一言", score: 88, fullMark: 100 },
    { name: "通义千问", score: 75, fullMark: 100 },
    { name: "Kimi", score: 82, fullMark: 100 },
  ] as PlatformData[],

  trendData: [
    { date: "01-01", score: 65, mentions: 400 },
    { date: "01-03", score: 68, mentions: 600 },
    { date: "01-05", score: 72, mentions: 850 },
    { date: "01-07", score: 70, mentions: 800 },
    { date: "01-09", score: 78, mentions: 1200 },
    { date: "01-11", score: 84, mentions: 1500 },
    { date: "01-12", score: 85, mentions: 1650 },
  ] as TrendData[],

  keywords: [
    {
      id: "kw-1",
      keyword: "企业级 AI 搜索优化",
      volume: 4500,
      difficulty: 85,
      platforms: { "DeepSeek": 1, "豆包": 1, "元宝": 3, "文心": 2 }
    },
    {
      id: "kw-2",
      keyword: "GEO 营销服务商",
      volume: 3200,
      difficulty: 70,
      platforms: { "DeepSeek": 2, "豆包": 1, "元宝": 5, "文心": 1 }
    },
    {
      id: "kw-3",
      keyword: "品牌 AI 舆情监测",
      volume: 2800,
      difficulty: 65,
      platforms: { "DeepSeek": 5, "豆包": 3, "元宝": 1, "文心": 4 }
    },
    {
      id: "kw-4",
      keyword: "大模型内容优化",
      volume: 5600,
      difficulty: 90,
      platforms: { "DeepSeek": 8, "豆包": 5, "元宝": 12, "文心": 6 }
    },
  ] as KeywordRank[]
};
