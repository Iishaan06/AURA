import React from 'react';
import AuraBackground from '@/components/aura/AuraBackground';
import GlowCard from '@/components/aura/GlowCard';
import CircularProgress from '@/components/aura/CircularProgress';
import BottomNav from '@/components/aura/BottomNav';
import { Shield, TrendingDown, CreditCard, AlertTriangle, ChevronRight, Bell, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const summaryCards = [
  {
    label: 'Monthly Spending',
    value: '₹12,450',
    change: '-8% vs last month',
    positive: true,
    icon: CreditCard,
    color: 'cyan',
    glowColor: 'cyan',
  },
  {
    label: 'EMI Due',
    value: '₹3,200',
    change: 'Due in 5 days',
    positive: false,
    icon: TrendingDown,
    color: 'amber',
    glowColor: 'amber',
  },
  {
    label: 'Fraud Alerts',
    value: '2',
    change: 'Detected this month',
    positive: false,
    icon: AlertTriangle,
    color: 'red',
    glowColor: 'red',
  },
];

export default function Dashboard() {
  return (
    <AuraBackground>
      <div className="max-w-lg mx-auto px-4 pt-6 pb-28">
        {/* Header */}
        <motion.div 
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="text-slate-500 text-sm">Good evening</p>
            <h1 className="text-2xl font-bold text-white mt-0.5">Welcome back, Gowri</h1>
          </div>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center">
              <Bell className="w-5 h-5 text-slate-300" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 border-2 border-[#0d0b2e]" />
          </div>
        </motion.div>

        {/* Financial Health Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GlowCard glow glowColor="indigo" className="p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold tracking-wider uppercase text-indigo-300">Financial Health Score</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Your financial health is <span className="text-emerald-400 font-semibold">excellent</span>. Keep up with your smart spending habits.
                </p>
                <Link 
                  to={createPageUrl('FinancialLiteracy')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  View details <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <CircularProgress 
                value={78} 
                size={130} 
                strokeWidth={8} 
                color="auto"
                label="out of 100"
              />
            </div>
          </GlowCard>
        </motion.div>

        {/* Risk Alert Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlowCard glow glowColor="green" className="p-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  <span className="text-sm font-semibold text-white">All Systems Safe</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">Risk level: Low · Last scan: 2 min ago</p>
              </div>
              <Link to={createPageUrl('SMSFraud')}>
                <ChevronRight className="w-5 h-5 text-slate-500" />
              </Link>
            </div>
          </GlowCard>
        </motion.div>

        {/* Summary Cards */}
        <div className="space-y-3">
          {summaryCards.map((card, i) => {
            const Icon = card.icon;
            const colorMap = {
              cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400' },
              amber: { bg: 'bg-amber-500/10', text: 'text-amber-400' },
              red: { bg: 'bg-red-500/10', text: 'text-red-400' },
            };
            const colors = colorMap[card.color];
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              >
                <GlowCard glow glowColor={card.glowColor} className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${colors.text}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 font-medium">{card.label}</p>
                      <p className="text-xl font-bold text-white mt-0.5">{card.value}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-[11px] ${card.positive ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {card.change}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
      <BottomNav currentPage="Dashboard" />
    </AuraBackground>
  );
}