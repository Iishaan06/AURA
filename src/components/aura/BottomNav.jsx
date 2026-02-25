import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { LayoutDashboard, MessageSquareWarning, PieChart, Calculator, GraduationCap } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Home', page: 'Dashboard' },
  { icon: MessageSquareWarning, label: 'SMS', page: 'SMSFraud' },
  { icon: PieChart, label: 'Spending', page: 'Transactions' },
  { icon: Calculator, label: 'Planner', page: 'BudgetPlanner' },
  { icon: GraduationCap, label: 'Literacy', page: 'FinancialLiteracy' },
];

export default function BottomNav({ currentPage }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-lg">
        <div className="mx-3 mb-3 rounded-2xl bg-[#0d0b2e]/80 backdrop-blur-2xl border border-white/[0.08] shadow-[0_-4px_30px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-around py-2 px-1">
            {navItems.map(({ icon: Icon, label, page }) => {
              const isActive = currentPage === page;
              return (
                <Link
                  key={page}
                  to={createPageUrl(page)}
                  className={`flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'text-indigo-400' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className={`relative ${isActive ? '' : ''}`}>
                    {isActive && (
                      <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-lg scale-150" />
                    )}
                    <Icon className={`w-5 h-5 relative z-10 ${isActive ? 'drop-shadow-[0_0_8px_rgba(99,102,241,0.6)]' : ''}`} />
                  </div>
                  <span className={`text-[10px] font-medium ${isActive ? 'text-indigo-300' : ''}`}>{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}