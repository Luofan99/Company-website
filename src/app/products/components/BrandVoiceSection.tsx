import { motion } from "framer-motion";
import VoiceRankTable, { type VoiceRankItem } from "./VoiceRankTable";

type BrandVoiceSectionProps = {
  brand: string;
  voiceRankData: Array<{
    voiceRank: number;
    brand: string;
    voiceIndex: number;
    totalMentionCount: number;
    mentionRate: number;
    top1Rate: number;
    positiveRate: number;
    negativeRate: number;
  }>;
};

export default function BrandVoiceSection({ brand, voiceRankData }: BrandVoiceSectionProps) {
  const rankData: VoiceRankItem[] = voiceRankData.map((item) => ({
    rank: item.voiceRank,
    brand: item.brand,
    voiceIndex: item.voiceIndex,
    totalMentionCount: item.totalMentionCount,
    mentionRate: item.mentionRate,
    top1Rate: item.top1Rate,
    positiveRate: item.positiveRate,
    negativeRate: item.negativeRate,
  }));

  return (
    <motion.div
      key={`${brand}-insight`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-semibold mb-2">{brand}品牌声量</h2>
        <p className="text-slate-400">从全域声量与口碑分布出发，识别影响品牌心智的关键触点。</p>
      </div>

      <VoiceRankTable data={rankData} />
    </motion.div>
  );
}
