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
};

export default function ContentAnalysisSection({ brand, brandInsights }: ContentAnalysisSectionProps) {
  const sourceTagCounts = (brandInsights?.evidence?.categoryTags ?? []).reduce((acc, tag) => {
    acc.set(tag, (acc.get(tag) ?? 0) + 1);
    return acc;
  }, new Map<string, number>());

  const sourceRank = Array.from(sourceTagCounts.entries())
    .map(([name, mentions]) => ({ name, mentions }))
    .sort((a, b) => b.mentions - a.mentions)
    .slice(0, 8);
  const totalMentions = sourceRank.reduce((sum, item) => sum + item.mentions, 0);

  const topArticles = (brandInsights?.insights?.topPrompts ?? []).slice(0, 5).map((prompt, index) => ({
    id: `${prompt.query}-${index}`,
    title: prompt.query,
    url: "暂无",
    tags: (brandInsights?.evidence?.categoryTags ?? []).slice(0, 3),
    cites: prompt.count,
  }));

  return (
    <motion.div
      key={`${brand}-reports`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-semibold mb-2">{brand}内容分析</h2>
        <p className="text-slate-400">围绕内容结构与触达效率，识别高表现素材与优化方向。</p>
      </div>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
          <div className="text-sm text-slate-400 mb-4">参考文章来源统计</div>
          <Table className="text-slate-200">
            <TableHeader>
              <TableRow className="border-slate-800">
                <TableHead className="text-slate-400">排名</TableHead>
                <TableHead className="text-slate-400">来源</TableHead>
                <TableHead className="text-slate-400">提及数</TableHead>
                <TableHead className="text-right text-slate-400">占比</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sourceRank.map((row, index) => (
                <TableRow key={row.name} className="border-slate-800">
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell>{row.mentions}</TableCell>
                  <TableCell className="text-right">
                    {totalMentions ? `${((row.mentions / totalMentions) * 100).toFixed(1)}%` : "--"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
          <div className="text-sm text-slate-400 mb-4">高频引用文章统计 TOP5</div>
          <div className="space-y-4">
            {topArticles.map((article) => (
              <div key={article.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="text-slate-100 font-medium">{article.title}</div>
                <div className="mt-2 block text-sm text-slate-400">URL：{article.url}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-full bg-slate-900/70 border border-slate-800 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-3 text-xs text-slate-400">引用数：{article.cites}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
