import React, { useState, useMemo } from 'react';
import AuraBackground from '@/components/aura/AuraBackground';
import GlowCard from '@/components/aura/GlowCard';
import BottomNav from '@/components/aura/BottomNav';
import { motion } from 'framer-motion';
import { Calculator, PiggyBank, TrendingDown, Sparkles, IndianRupee, Calendar, Percent, ChevronDown, ChevronUp } from 'lucide-react';

const budgetItems = [
  { label: 'Rent / Hostel', allocated: 5000, spent: 5000, color: '#8b5cf6' },
  { label: 'Food & Dining', allocated: 4000, spent: 3500, color: '#f97316' },
  { label: 'EMI Payment', allocated: 3200, spent: 3200, color: '#06b6d4' },
  { label: 'Transport', allocated: 1500, spent: 950, color: '#f59e0b' },
  { label: 'Entertainment', allocated: 2000, spent: 1200, color: '#ec4899' },
  { label: 'Savings', allocated: 2000, spent: 2000, color: '#10b981' },
];

export default function BudgetPlanner() {
  const [loanAmount, setLoanAmount] = useState(50000);
  const [interestRate, setInterestRate] = useState(12);
  const [tenure, setTenure] = useState(12);
  const [showEarlyRepay, setShowEarlyRepay] = useState(false);

  const emi = useMemo(() => {
    const r = interestRate / 12 / 100;
    const n = tenure;
    if (r === 0) return loanAmount / n;
    return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [loanAmount, interestRate, tenure]);

  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - loanAmount;

  const earlyEmi = useMemo(() => {
    const r = interestRate / 12 / 100;
    const n = tenure - 3;
    if (r === 0 || n <= 0) return 0;
    return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [loanAmount, interestRate, tenure]);

  const earlyTotalPayable = earlyEmi * (tenure - 3);
  const earlySavings = totalPayable - earlyTotalPayable;

  const totalBudget = budgetItems.reduce((a, b) => a + b.allocated, 0);
  const totalSpent = budgetItems.reduce((a, b) => a + b.spent, 0);

  return (
    <AuraBackground>
      <div className="max-w-lg mx-auto px-4 pt-6 pb-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-white">Budget & Loan Planner</h1>
          <p className="text-sm text-slate-500 mt-1">Plan smarter, spend wiser</p>
        </motion.div>

        {/* EMI Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlowCard glow glowColor="indigo" className="p-5 mb-6">
            <div className="flex items-center gap-2 mb-5">
              <Calculator className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold tracking-wider uppercase text-indigo-300">EMI Calculator</span>
            </div>

            <div className="space-y-5">
              {/* Loan Amount */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <IndianRupee className="w-3 h-3" /> Loan Amount
                  </label>
                  <span className="text-sm font-semibold text-white">₹{loanAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={500000}
                  step={5000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-1 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #6366f1 ${((loanAmount - 10000) / 490000) * 100}%, rgba(255,255,255,0.06) ${((loanAmount - 10000) / 490000) * 100}%)`,
                  }}
                />
              </div>

              {/* Interest Rate */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Percent className="w-3 h-3" /> Interest Rate
                  </label>
                  <span className="text-sm font-semibold text-white">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={24}
                  step={0.5}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-1 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #8b5cf6 ${((interestRate - 5) / 19) * 100}%, rgba(255,255,255,0.06) ${((interestRate - 5) / 19) * 100}%)`,
                  }}
                />
              </div>

              {/* Tenure */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Tenure (months)
                  </label>
                  <span className="text-sm font-semibold text-white">{tenure} months</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={60}
                  step={1}
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full h-1 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #06b6d4 ${((tenure - 3) / 57) * 100}%, rgba(255,255,255,0.06) ${((tenure - 3) / 57) * 100}%)`,
                  }}
                />
              </div>
            </div>

            {/* Results */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="bg-white/[0.04] rounded-xl p-3 text-center border border-white/[0.06]">
                <p className="text-[10px] text-slate-500 uppercase font-medium">Monthly EMI</p>
                <p className="text-lg font-bold text-white mt-1">₹{Math.round(emi).toLocaleString()}</p>
              </div>
              <div className="bg-white/[0.04] rounded-xl p-3 text-center border border-white/[0.06]">
                <p className="text-[10px] text-slate-500 uppercase font-medium">Total Interest</p>
                <p className="text-lg font-bold text-amber-400 mt-1">₹{Math.round(totalInterest).toLocaleString()}</p>
              </div>
              <div className="bg-white/[0.04] rounded-xl p-3 text-center border border-white/[0.06]">
                <p className="text-[10px] text-slate-500 uppercase font-medium">Total Payable</p>
                <p className="text-lg font-bold text-white mt-1">₹{Math.round(totalPayable).toLocaleString()}</p>
              </div>
            </div>
          </GlowCard>
        </motion.div>

        {/* Early Repayment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlowCard glow glowColor="green" className="p-5 mb-6">
            <button className="w-full" onClick={() => setShowEarlyRepay(!showEarlyRepay)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-emerald-300">Early Repayment Suggestion</span>
                </div>
                {showEarlyRepay ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
              </div>
            </button>
            {showEarlyRepay && tenure > 3 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4"
              >
                <p className="text-sm text-slate-300 leading-relaxed mb-3">
                  By repaying <span className="text-emerald-400 font-semibold">3 months early</span>, you could save:
                </p>
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-emerald-300">Total Savings</p>
                    <p className="text-2xl font-bold text-emerald-400">₹{Math.max(0, Math.round(earlySavings)).toLocaleString()}</p>
                  </div>
                  <PiggyBank className="w-10 h-10 text-emerald-400/30" />
                </div>
                <p className="text-[11px] text-slate-500 mt-3">
                  New EMI: ₹{Math.round(earlyEmi).toLocaleString()}/month for {tenure - 3} months
                </p>
              </motion.div>
            )}
          </GlowCard>
        </motion.div>

        {/* Monthly Budget Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlowCard className="p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-semibold tracking-wider uppercase text-violet-300">Monthly Budget</span>
              </div>
              <span className="text-xs text-slate-500">₹{totalSpent.toLocaleString()} / ₹{totalBudget.toLocaleString()}</span>
            </div>

            <div className="space-y-4">
              {budgetItems.map((item, i) => {
                const pct = Math.round((item.spent / item.allocated) * 100);
                const isOver = pct > 100;
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-slate-300 font-medium">{item.label}</span>
                      <span className="text-[11px] text-slate-500">
                        ₹{item.spent.toLocaleString()} / ₹{item.allocated.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: isOver ? '#ef4444' : item.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(pct, 100)}%` }}
                        transition={{ duration: 0.8, delay: 0.4 + i * 0.08 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </GlowCard>
        </motion.div>
      </div>
      <BottomNav currentPage="BudgetPlanner" />
    </AuraBackground>
  );
}