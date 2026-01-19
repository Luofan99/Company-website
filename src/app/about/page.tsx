'use client';

import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  ArrowUp,
  ArrowDown,
  Minus,
  RefreshCw,
  AlertCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MONITOR_DATA } from '@/lib/monitor-data';
import { cn } from '@/lib/utils';

export default function MonitorPage() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <div className="pt-32 pb-16 flex-grow">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">GEO 实时监测看板</h1>
              <p className="text-slate-400 text-sm">全网 AI 引擎品牌声量与排名监控???</p>
            </div>
            <div className="flex items-center gap-3 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800">
              <div className="relative">
                <span className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full animate-ping" />
                <span className="w-2 h-2 bg-green-500 rounded-full block" />
              </div>
              <span className="text-xs text-slate-400">
                最后更新:{' '}
                <span className="font-mono text-slate-300">{MONITOR_DATA.lastUpdated}</span>
              </span>
              <button className="ml-2 p-1 hover:bg-slate-800 rounded transition-colors">
                <RefreshCw size={14} className="text-slate-500 hover:text-cyan-400" />
              </button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {MONITOR_DATA.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-cyan-500/30 transition-all"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  {/* Icon placeholder based on index */}
                  {idx === 0 && <ShieldCheck size={48} />}
                  {idx === 1 && <Search size={48} />}
                  {idx === 2 && <ArrowUp size={48} />}
                  {idx === 3 && <AlertCircle size={48} />}
                </div>
                <h3 className="text-slate-400 text-sm font-medium mb-2">{metric.label}</h3>
                <div className="flex items-end gap-3">
                  <span className="text-3xl font-bold text-white font-mono">{metric.value}</span>
                  <div
                    className={cn(
                      'flex items-center text-xs font-medium px-2 py-1 rounded-full mb-1',
                      metric.trend === 'up'
                        ? 'bg-green-500/10 text-green-400'
                        : metric.trend === 'down'
                          ? 'bg-red-500/10 text-red-400'
                          : 'bg-slate-500/10 text-slate-400',
                    )}
                  >
                    {metric.trend === 'up' && <ArrowUp size={12} className="mr-1" />}
                    {metric.trend === 'down' && <ArrowDown size={12} className="mr-1" />}
                    {metric.trend === 'neutral' && <Minus size={12} className="mr-1" />}
                    {metric.change > 0 ? `${metric.change}%` : '持平'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Area */}
          <div className="grid lg:grid-cols-3 gap-8 mb-10">
            {/* Trend Chart */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-slate-900/50 border border-slate-800 p-6 rounded-2xl"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-4 bg-cyan-500 rounded-full" />
                GEO 综合指数趋势
              </h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MONITOR_DATA.trendData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis
                      dataKey="date"
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#1e293b',
                        color: '#f8fafc',
                      }}
                      itemStyle={{ color: '#06b6d4' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#06b6d4"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorScore)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Radar Chart */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span
                  className="w-1 h-4 bg-purple-500 
                rounded-full"
                />
                平台表现分布
              </h3>
              <div className="h-[300px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={MONITOR_DATA.radarData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="GEO Score"
                      dataKey="score"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      fill="#8b5cf6"
                      fillOpacity={0.3}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#1e293b',
                        color: '#f8fafc',
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* Keyword Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-1 h-4 bg-blue-500 rounded-full" />
                核心关键词排名监控
              </h3>
              <button className="text-sm text-cyan-500 hover:text-cyan-400">查看全部 &rarr;</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-900/50 text-slate-400 border-b border-slate-800">
                    <th className="p-4 font-medium">关键词</th>
                    <th className="p-4 font-medium">搜索热度</th>
                    <th className="p-4 font-medium">优化难度</th>
                    <th className="p-4 font-medium text-center">DeepSeek</th>
                    <th className="p-4 font-medium text-center">豆包</th>
                    <th className="p-4 font-medium text-center">腾讯元宝</th>
                    <th className="p-4 font-medium text-center">文心一言</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {MONITOR_DATA.keywords.map((kw) => (
                    <tr key={kw.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="p-4 font-medium text-slate-200">{kw.keyword}</td>
                      <td className="p-4 text-slate-400 font-mono">{kw.volume.toLocaleString()}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                              style={{ width: `${kw.difficulty}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">{kw.difficulty}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <RankingBadge rank={kw.platforms['DeepSeek']} />
                      </td>
                      <td className="p-4 text-center">
                        <RankingBadge rank={kw.platforms['豆包']} />
                      </td>
                      <td className="p-4 text-center">
                        <RankingBadge rank={kw.platforms['元宝']} />
                      </td>
                      <td className="p-4 text-center">
                        <RankingBadge rank={kw.platforms['文心']} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

function RankingBadge({ rank }: { rank: number }) {
  if (rank === 0) return <span className="text-slate-600">-</span>;
  if (rank === 1)
    return (
      <span className="inline-flex w-6 h-6 items-center justify-center bg-yellow-500/20 text-yellow-500 font-bold rounded-full text-xs border border-yellow-500/30">
        1
      </span>
    );
  if (rank <= 3)
    return (
      <span className="inline-flex w-6 h-6 items-center justify-center bg-slate-700 text-slate-200 font-bold rounded-full text-xs">
        TOP3
      </span>
    );
  return <span className="text-slate-500">{rank}</span>;
}
