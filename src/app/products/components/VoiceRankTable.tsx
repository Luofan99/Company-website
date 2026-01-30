"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export type VoiceRankItem = {
  rank: number;
  brand: string;
  voiceIndex?: number;
  totalMentionCount?: number;
  mentionRate?: number;
  top1Rate?: number;
  positiveRate?: number;
  negativeRate?: number;
};

type VoiceRankTableProps = {
  data: VoiceRankItem[];
  onDetailClick?: (brand: string) => void;
};

export default function VoiceRankTable({ data, onDetailClick }: VoiceRankTableProps) {
  const toPercent = (value?: number) => (value === undefined ? "--" : `${(value * 100).toFixed(1)}%`);
  const toNumber = (value?: number) => (value === undefined ? "--" : value.toFixed(2));
  const toCount = (value?: number) => (value === undefined ? "--" : value);

  return (
    <div className="relative rounded-2xl border border-white/12 bg-white/4 p-5 backdrop-blur overflow-hidden">
      {/* Card Glow */}
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_0%_0%,rgba(56,189,248,0.06),transparent_40%)]" />

      <div className="relative">
        <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60" />
          最近 30 天声量排行
        </div>
        <div className="overflow-x-auto">
          <Table className="text-white/85">
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-white/50 font-normal">排名</TableHead>
                <TableHead className="text-white/50 font-normal">品牌</TableHead>
                <TableHead className="text-white/50 font-normal">声量指数</TableHead>
                <TableHead className="text-white/50 font-normal">提及次数</TableHead>
                <TableHead className="text-white/50 font-normal">提及率</TableHead>
                <TableHead className="text-white/50 font-normal">首位率</TableHead>
                <TableHead className="text-white/50 font-normal">正向率</TableHead>
                <TableHead className="text-white/50 font-normal">负向率</TableHead>
                <TableHead className="text-white/50 font-normal">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row) => (
                <TableRow
                  key={`${row.rank}-${row.brand}`}
                  className="border-white/8 hover:bg-white/4 transition-colors"
                >
                  <TableCell>
                    <span
                      className={`inline-flex items-center justify-center h-6 w-6 rounded-md text-xs font-medium ${
                        row.rank <= 3
                          ? "bg-linear-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-200"
                          : "bg-white/5 border border-white/10 text-white/60"
                      }`}
                    >
                      {row.rank}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium text-white">{row.brand}</TableCell>
                  <TableCell>
                    <span className="text-cyan-300">{toNumber(row.voiceIndex)}</span>
                  </TableCell>
                  <TableCell>{toCount(row.totalMentionCount)}</TableCell>
                  <TableCell>{toPercent(row.mentionRate)}</TableCell>
                  <TableCell>{toPercent(row.top1Rate)}</TableCell>
                  <TableCell>
                    <span className="text-emerald-400">{toPercent(row.positiveRate)}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-rose-400">{toPercent(row.negativeRate)}</span>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-cyan-300 hover:text-cyan-200 hover:bg-cyan-500/10"
                      onClick={() => onDetailClick?.(row.brand)}
                    >
                      详情
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
