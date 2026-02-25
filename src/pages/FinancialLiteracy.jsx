import React from 'react';
import AuraBackground from '@/components/aura/AuraBackground';
import GlowCard from '@/components/aura/GlowCard';
import CircularProgress from '@/components/aura/CircularProgress';
import BottomNav from '@/components/aura/BottomNav';
import { motion } from 'framer-motion';
import { GraduationCap, TrendingUp, AlertTriangle, CheckCircle2, ArrowRight, BookOpen, ShieldCheck, Lightbulb } from 'lucide-react';

const suggestions = [
  {
    icon: BookOpen,
    title: 'Understand Credit Scores',
    desc: 'Learn how credit scores work and how to improve yours over time.',
    color: '#6366f1',
  },
  {
    icon: ShieldCheck,
    title: 'Enable 2FA on UPI',
    desc: 'Add extra security to your payment apps to prevent unauthorized access.',
    color: '#10b981',
  },
  {
    icon: Lightbulb,
    title: 'Start an Emergency Fund',
    desc: 'Save at least 3 months of expenses for unexpected situations.',
    color: '#f59e0b',
  },
  {
    icon: TrendingUp,
    title: 'Explore SIP Investments',
    desc: 'Start with as little as ₹500/month in mutual funds through SIP.',
    color: '#8b5cf6',
  },
];

const riskBehaviors = [
  { label: 'Impulse Spending', level: 'low', score: 22, color: '#10b981' },
  { label: 'Late Payments', level: 'low', score: 8, color: '#10b981' },
  { label: 'Scam Vulnerability', level: 'medium', score: 45, color: '#f59e0b' },
  { label: 'Over-borrowing', level: 'low', score: 15, color: '#10b981' },
  { label: 'Insufficient Savings', level: 'high', score: 72, color: '#ef4444' },
];

export default function FinancialLiteracy() {
  const literacyScore = 65;

  return (
    <AuraBackground>
      <div className="max-w-lg mx-auto px-4 pt-6 pb-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-white">Financial Literacy</h1>
          <p className="text-sm text-slate-500 mt-1">Your knowledge & risk profile</p>
        </motion.div>

        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlowCard glow glowColor="violet" className="p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-4 h-4 text-violet-400" />
              <span className="text-xs font-semibold tracking-wider uppercase text-violet-300">Literacy Score</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-slate-400 text-sm leading-relaxed mb-2">
                  Your financial literacy is <span className="text-amber-400 font-semibold">above average</span>. There's room for improvement in savings & investment knowledge.
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                    <TrendingUp className="w-3 h-3" /> +5 pts this month
                  </div>
                </div>
              </div>
              <CircularProgress
                value={literacyScore}
                size={120}
                strokeWidth={8}
                color="auto"
                label="out of 100"
              />
            </div>
          </GlowCard>
        </motion.div>

        {/* Risk Behavior Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlowCard className="p-5 mb-6">
            <div className="flex items-center gap-2 mb-5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold tracking-wider uppercase text-amber-300">Risk Behavior Indicators</span>
            </div>

            <div className="space-y-4">
              {riskBehaviors.map((item, i) => {
                const levelConfig = {
                  low: { text: 'Low', bg: 'bg-emerald-500/10', color: 'text-emerald-400', border: 'border-emerald-500/20' },
                  medium: { text: 'Medium', bg: 'bg-amber-500/10', color: 'text-amber-400', border: 'border-amber-500/20' },
                  high: { text: 'High', bg: 'bg-red-500/10', color: 'text-red-400', border: 'border-red-500/20' },
                };
                const config = levelConfig[item.level];
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-slate-300 font-medium">{item.label}</span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${config.bg} ${config.color} ${config.border} border`}>
                        {config.text} Risk
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </GlowCard>
        </motion.div>

        {/* Improvement Suggestions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Improvement Suggestions</p>
          <div className="space-y-3">
            {suggestions.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                >
                  <GlowCard className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${item.color}15` }}>
                        <Icon className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-600 flex-shrink-0 mt-1" />
                    </div>
                  </GlowCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
      <BottomNav currentPage="FinancialLiteracy" />
    </AuraBackground>
  );
}