import React, { useState } from 'react';
import AuraBackground from '@/components/aura/AuraBackground';
import GlowCard from '@/components/aura/GlowCard';
import BottomNav from '@/components/aura/BottomNav';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Area, AreaChart } from 'recharts';
import { Utensils, Smartphone, Home, ShoppingBag, Zap, Bus } from 'lucide-react';

const pieData = [
  { name: 'Food', value: 3500, color: '#f97316', icon: Utensils },
  { name: 'UPI', value: 4200, color: '#8b5cf6', icon: Smartphone },
  { name: 'EMI', value: 3200, color: '#06b6d4', icon: Home },
  { name: 'Shopping', value: 2800, color: '#ec4899', icon: ShoppingBag },
  { name: 'Utilities', value: 1200, color: '#10b981', icon: Zap },
  { name: 'Transport', value: 950, color: '#f59e0b', icon: Bus },
];

const trendData = [
  { month: 'Sep', amount: 14200 },
  { month: 'Oct', amount: 16800 },
  { month: 'Nov', amount: 13500 },
  { month: 'Dec', amount: 18200 },
  { month: 'Jan', amount: 15100 },
  { month: 'Feb', amount: 12450 },
];

const totalSpending = pieData.reduce((a, b) => a + b.value, 0);

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a1840] border border-white/10 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-xs text-white font-semibold">₹{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

export default function Transactions() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <AuraBackground>
      <div className="max-w-lg mx-auto px-4 pt-6 pb-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-white">Transaction Analysis</h1>
          <p className="text-sm text-slate-500 mt-1">February 2026 overview</p>
        </motion.div>

        {/* Total Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlowCard glow glowColor="violet" className="p-5 mb-6 text-center">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Spending</p>
            <p className="text-3xl font-bold text-white mt-1">₹{totalSpending.toLocaleString()}</p>
            <p className="text-xs text-emerald-400 mt-1">↓ 8% less than last month</p>
          </GlowCard>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlowCard className="p-5 mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Spending Breakdown</p>
            <div className="flex items-center">
              <div className="w-1/2">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                      onMouseEnter={(_, index) => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                    >
                      {pieData.map((entry, index) => (
                        <Cell 
                          key={index} 
                          fill={entry.color} 
                          opacity={activeIndex === null || activeIndex === index ? 1 : 0.3}
                          stroke="transparent"
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-1/2 space-y-2">
                {pieData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-[11px] text-slate-400 flex-1 truncate">{item.name}</span>
                    <span className="text-[11px] text-slate-300 font-medium">₹{item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </motion.div>

        {/* Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlowCard className="p-5 mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Monthly Trend</p>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={2} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </GlowCard>
        </motion.div>

        {/* Category Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Categories</p>
          <div className="grid grid-cols-2 gap-3">
            {pieData.map((cat, i) => {
              const Icon = cat.icon;
              const pct = Math.round((cat.value / totalSpending) * 100);
              return (
                <GlowCard key={i} className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${cat.color}15` }}>
                      <Icon className="w-4 h-4" style={{ color: cat.color }} />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">{cat.name}</span>
                  </div>
                  <p className="text-lg font-bold text-white">₹{cat.value.toLocaleString()}</p>
                  <div className="mt-2 w-full h-1 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{pct}% of total</p>
                </GlowCard>
              );
            })}
          </div>
        </motion.div>
      </div>
      <BottomNav currentPage="Transactions" />
    </AuraBackground>
  );
}