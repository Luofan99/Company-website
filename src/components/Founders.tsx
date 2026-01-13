"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";

const FOUNDERS = [
  {
    role: "CEO / 联合创始人",
    desc: "前BAT高级技术专家，深耕AI搜索领域10年。"
  },
  {
    role: "CTO / 联合创始人",
    desc: "大模型算法架构师，主导多个亿级用户AI产品研发。"
  },
  {
    role: "CMO / 联合创始人",
    desc: "资深数字营销专家，曾操盘数个知名品牌全案营销。"
  },
  {
    role: "COO / 联合创始人",
    desc: "连续创业者，拥有丰富的企业服务与运营管理经验。"
  }
];

export default function Founders() {
  return (
    <section id="founders" className="py-24 relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">核心团队</h2>
          <p className="text-slate-400">由四位行业资深专家联合创立，致力于重塑 AI 时代的品牌价值</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOUNDERS.map((f, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center hover:border-cyan-500/30 transition-all h-full flex flex-col items-center">
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <User className="w-10 h-10 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">联合创始人</h3>
                <p className="text-cyan-500 text-sm font-medium mb-4">{f.role}</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
