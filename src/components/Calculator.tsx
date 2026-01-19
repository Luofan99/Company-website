'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const PLATFORMS = ['豆包', '腾讯元宝', 'DeepSeek', '文心一言', '通义千问', 'Kimi'];

const DURATIONS = [
  { label: '1个月 (POC验证)', value: 1 },
  { label: '3个月 (季度覆盖)', value: 3 },
  { label: '6个月 (半年度)', value: 6 },
  { label: '12个月 (年度框架)', value: 12 },
];

export default function Calculator() {
  const [step, setStep] = useState<'form' | 'calculating' | 'result'>('form');
  const [formData, setFormData] = useState({
    keywords: '',
    target: 'top3', // top1 | top3
    platforms: [] as string[],
    duration: 1,
    contact: '', // 添加联系方式字段，以便后续联系
  });

  const togglePlatform = (p: string) => {
    setFormData((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(p)
        ? prev.platforms.filter((x) => x !== p)
        : [...prev.platforms, p],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.keywords || formData.platforms.length === 0) return;

    setStep('calculating');
    // Simulate calculation delay
    setTimeout(() => {
      setStep('result');
    }, 2000);
  };

  return (
    <section id="calculator" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">AI 算力成本测算</h2>
            <p className="text-slate-400">输入您的品牌需求，快速获取 GEO 投放预估方案</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] -z-10" />

            <AnimatePresence mode="wait">
              {step === 'form' && (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  {/* Keywords */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      目标关键词 (多个词用逗号分隔)
                    </label>
                    <input
                      type="text"
                      value={formData.keywords}
                      onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                      placeholder="例如：智能客服, AI营销, 响指智能"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                      required
                    />
                  </div>

                  {/* Target Ranking */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      预期排名目标
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, target: 'top1' })}
                        className={cn(
                          'px-4 py-3 rounded-xl border transition-all text-center font-medium',
                          formData.target === 'top1'
                            ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                            : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600',
                        )}
                      >
                        TOP 1 (首位推荐)
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, target: 'top3' })}
                        className={cn(
                          'px-4 py-3 rounded-xl border transition-all text-center font-medium',
                          formData.target === 'top3'
                            ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                            : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600',
                        )}
                      >
                        TOP 3 (前三展现)
                      </button>
                    </div>
                  </div>

                  {/* Platforms */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      覆盖平台 (多选)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {PLATFORMS.map((platform) => (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => togglePlatform(platform)}
                          className={cn(
                            'px-4 py-3 rounded-xl border transition-all text-sm font-medium flex items-center justify-center gap-2',
                            formData.platforms.includes(platform)
                              ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                              : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600',
                          )}
                        >
                          {formData.platforms.includes(platform) && <Check size={16} />}
                          {platform}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      投放周期
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {DURATIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, duration: opt.value })}
                          className={cn(
                            'px-2 py-3 rounded-xl border transition-all text-sm font-medium',
                            formData.duration === opt.value
                              ? 'bg-purple-600/20 border-purple-500 text-purple-400'
                              : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600',
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Info (Simulated requirement) */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      联系电话 (接收报价结果)
                    </label>
                    <input
                      type="tel"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="请输入手机号码"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={
                      formData.platforms.length === 0 || !formData.keywords || !formData.contact
                    }
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Sparkles size={20} />
                    开始测算
                  </button>
                </motion.form>
              )}

              {step === 'calculating' && (
                <motion.div
                  key="calculating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20"
                >
                  <Loader2 className="w-16 h-16 text-cyan-500 animate-spin mb-6" />
                  <h3 className="text-2xl font-bold text-slate-200 mb-2">
                    正在分析 AI 索引数据...
                  </h3>
                  <p className="text-slate-400">连接各大模型引擎接口中</p>
                </motion.div>
              )}

              {step === 'result' && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">测算完成</h3>
                  <p className="text-slate-300 mb-8 max-w-md mx-auto">
                    您的 POC 方案已生成。我们已将详细的报价和执行策略发送至您的手机：
                    <span className="text-cyan-400 font-mono ml-2">
                      {formData.contact.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}
                    </span>
                  </p>
                  <button
                    onClick={() => setStep('form')}
                    className="text-slate-400 hover:text-white underline underline-offset-4"
                  >
                    重新测算
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
