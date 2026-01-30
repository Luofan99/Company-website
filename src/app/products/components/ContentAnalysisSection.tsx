import { motion } from "framer-motion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type ContentAnalysisSectionProps = {
  brand: string;
  brandInsights?: {
    insights?: {
      topPrompts?: Array<{ query: string; count: number }>;
    };
    evidence?: {
      categoryTags?: string[];
      uniqueSellingPoints?: string[];
      useCases?: string[];
    };
  };
  referenceStats?: {
    total_mentions: number;
    source_reference_stats: Array<{
      rank: number;
      web_site_name: string;
      mention_count: number;
      share: number;
    }>;
    top5_articles: Array<{
      rank: number;
      title: string;
      url: string;
      source: string;
      publish_time: string;
      mention_count: number;
      share: number;
      queries: string[];
    }>;
  };
};

export default function ContentAnalysisSection({ brand, brandInsights, referenceStats }: ContentAnalysisSectionProps) {
  const sourceTagCounts = (brandInsights?.evidence?.categoryTags ?? []).reduce((acc, tag) => {
    acc.set(tag, (acc.get(tag) ?? 0) + 1);
    return acc;
  }, new Map<string, number>());

  const fallbackSourceRank = Array.from(sourceTagCounts.entries())
    .map(([name, mentions]) => ({ name, mentions, share: undefined as number | undefined }))
    .sort((a, b) => b.mentions - a.mentions)
    .slice(0, 8);
  const referenceSourceRank =
    referenceStats?.source_reference_stats?.map((item) => ({
      name: item.web_site_name?.trim() ? item.web_site_name : "未知来源",
      mentions: item.mention_count,
      share: item.share,
      rank: item.rank,
    })) ?? [];
  const sourceRank = referenceSourceRank.length
    ? [...referenceSourceRank].sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0)).slice(0, 8)
    : fallbackSourceRank;
  const totalMentions = referenceStats?.total_mentions ?? sourceRank.reduce((sum, item) => sum + item.mentions, 0);

  const referenceArticles =
    referenceStats?.top5_articles?.map((article, index) => ({
      id: `${article.title}-${index}`,
      title: article.title,
      url: article.url || "暂无",
      tags: article.queries ?? [],
      cites: article.mention_count,
      source: article.source,
      publishTime: article.publish_time,
      rank: article.rank,
    })) ?? [];
  const fallbackArticles = (brandInsights?.insights?.topPrompts ?? []).slice(0, 5).map((prompt, index) => ({
    id: `${prompt.query}-${index}`,
    title: prompt.query,
    url: "暂无",
    tags: (brandInsights?.evidence?.categoryTags ?? []).slice(0, 3),
    cites: prompt.count,
  }));
  const topArticles = referenceArticles.length ? referenceArticles : fallbackArticles;

  return (
    <motion.div
      key={`${brand}-reports`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="h-7 w-1 rounded-full bg-linear-to-b from-purple-400 to-pink-500" />
          <h2 className="text-2xl font-semibold text-white">{brand}内容分析</h2>
        </div>
        <p className="text-white/60 ml-4">围绕内容结构与触达效率，识别高表现素材与优化方向。</p>
      </div>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
        {/* Source Statistics Table */}
        <div className="relative rounded-2xl border border-white/12 bg-white/4 p-5 backdrop-blur">
          <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_0%_100%,rgba(168,85,247,0.06),transparent_50%)]" />
          <div className="relative">
            <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400/60" />
              参考文章来源统计
            </div>
            <div className="overflow-x-auto">
              <Table className="text-white/85">
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-transparent">
                    <TableHead className="text-white/50 font-normal">排名</TableHead>
                    <TableHead className="text-white/50 font-normal">来源</TableHead>
                    <TableHead className="text-white/50 font-normal">提及数</TableHead>
                    <TableHead className="text-right text-white/50 font-normal">占比</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sourceRank.map((row, index) => (
                    <TableRow key={row.name} className="border-white/8 hover:bg-white/4 transition-colors">
                      <TableCell>
                        <span
                          className={`inline-flex items-center justify-center h-5 w-5 rounded text-xs font-medium ${
                            index < 3
                              ? "bg-linear-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-200"
                              : "bg-white/5 border border-white/10 text-white/60"
                          }`}
                        >
                          {index + 1}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium text-white">{row.name}</TableCell>
                      <TableCell>{row.mentions}</TableCell>
                      <TableCell className="text-right">
                        <span className="text-purple-300">
                          {row.share !== undefined
                            ? `${(row.share * 100).toFixed(1)}%`
                            : totalMentions
                              ? `${((row.mentions / totalMentions) * 100).toFixed(1)}%`
                              : "--"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>

        {/* Top Articles */}
        <div className="relative rounded-2xl border border-white/12 bg-white/4 p-5 backdrop-blur">
          <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_100%_0%,rgba(236,72,153,0.06),transparent_50%)]" />
          <div className="relative">
            <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-pink-400/60" />
              高频引用文章统计 TOP5
            </div>
            <div className="space-y-3">
              {topArticles.map((article, idx) => (
                <div
                  key={article.id}
                  className="group relative rounded-xl border border-white/10 bg-black/30 p-4 hover:border-white/20 transition-all duration-200"
                >
                  <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_0%_50%,rgba(236,72,153,0.04),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-start gap-3">
                      <span
                        className={`shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-md text-xs font-medium ${
                          idx < 3
                            ? "bg-linear-to-br from-pink-500/20 to-rose-500/20 border border-pink-500/30 text-pink-200"
                            : "bg-white/5 border border-white/10 text-white/60"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-white font-medium truncate">{article.title}</div>
                        <div className="mt-1.5 text-sm text-white/40">URL：{article.url}</div>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {article.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/60"
                            >
                              {tag}
                            </span>
                          ))}
                          <span className="text-xs text-pink-300/80 ml-auto">引用数：{article.cites}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
