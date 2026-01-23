"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export type VoiceRankItem = {
  rank: number;
  brand: string;
  voiceIndex: number;
  totalMentionCount: number;
  mentionRate: number;
  top1Rate: number;
  positiveRate: number;
  negativeRate: number;
};

type VoiceRankTableProps = {
  data: VoiceRankItem[];
};

export default function VoiceRankTable({ data }: VoiceRankTableProps) {
  const toPercent = (value: number) => `${(value * 100).toFixed(1)}%`;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
      <div className="text-sm text-slate-400 mb-3">最近 30 天声量排行</div>
      <Table className="text-slate-200">
        <TableHeader>
          <TableRow className="border-slate-800">
            <TableHead className="text-slate-400">排名</TableHead>
            <TableHead className="text-slate-400">品牌</TableHead>
            <TableHead className="text-slate-400">声量指数</TableHead>
            <TableHead className="text-slate-400">提及次数</TableHead>
            <TableHead className="text-slate-400">提及率</TableHead>
            <TableHead className="text-slate-400">首位率</TableHead>
            <TableHead className="text-slate-400">正向率</TableHead>
            <TableHead className="text-slate-400">负向率</TableHead>
            <TableHead className="text-slate-400">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow key={`${row.rank}-${row.brand}`} className="border-slate-800">
              <TableCell>{row.rank}</TableCell>
              <TableCell className="font-medium">{row.brand}</TableCell>
              <TableCell>{row.voiceIndex.toFixed(2)}</TableCell>
              <TableCell>{row.totalMentionCount}</TableCell>
              <TableCell>{toPercent(row.mentionRate)}</TableCell>
              <TableCell>{toPercent(row.top1Rate)}</TableCell>
              <TableCell>{toPercent(row.positiveRate)}</TableCell>
              <TableCell>{toPercent(row.negativeRate)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" className="text-cyan-200">
                  详情
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
