import { motion } from "framer-motion";
import VoiceRankTable, { type VoiceRankItem } from "./VoiceRankTable";

type BrandVoiceSectionProps = {
  brand: string;
  voiceRankData: Array<{
    voiceRank: number;
    brand: string;
    voiceIndex?: number;
    totalMentionCount?: number;
    mentionRate?: number;
    top1Rate?: number;
    positiveRate?: number;
    negativeRate?: number;
  }>;
  onBrandDetail?: (brand: string) => void;
};

export default function BrandVoiceSection({ brand, voiceRankData, onBrandDetail }: BrandVoiceSectionProps) {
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
        <div className="flex items-center gap-3 mb-3">
          <div className="h-7 w-1 rounded-full bg-linear-to-b from-cyan-400 to-indigo-500" />
          <h2 className="text-2xl font-semibold text-white">{brand}品牌声量</h2>
        </div>
        <p className="text-white/60 ml-4">从全域声量与口碑分布出发，识别影响品牌心智的关键触点。</p>
      </div>

      <VoiceRankTable data={rankData} onDetailClick={onBrandDetail} />
    </motion.div>
  );
}
