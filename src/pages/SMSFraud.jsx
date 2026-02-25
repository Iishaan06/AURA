import React, { useState } from 'react';
import AuraBackground from '@/components/aura/AuraBackground';
import GlowCard from '@/components/aura/GlowCard';
import BottomNav from '@/components/aura/BottomNav';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, ShieldCheck, ShieldX, MessageSquare, X, AlertTriangle, ChevronRight } from 'lucide-react';

const smsMessages = [
  {
    id: 1,
    sender: 'VK-HDFC',
    preview: 'Your a/c XX1234 is debited ₹2,500 on 22-Feb. UPI Ref: 987654321. Not you? Call 1800XXXX',
    time: '2:30 PM',
    risk: 'low',
    riskScore: 12,
    fullText: 'Your a/c XX1234 is debited by ₹2,500.00 on 22-Feb-2026. UPI Ref No: 987654321. If not done by you, call 18002021234 immediately.',
    analysis: 'Legitimate transaction alert from HDFC Bank. Sender ID matches verified bank codes.',
  },
  {
    id: 2,
    sender: 'VM-AXISBK',
    preview: 'Dear Customer, your EMI of ₹3,200 for loan XXXX5678 is due on 28-Feb. Pay now to avoid penalty.',
    time: '11:15 AM',
    risk: 'low',
    riskScore: 8,
    fullText: 'Dear Customer, your EMI of ₹3,200 for loan account XXXX5678 is due on 28-Feb-2026. Pay now to avoid late charges. Axis Bank.',
    analysis: 'Standard EMI reminder from Axis Bank. No suspicious elements detected.',
  },
  {
    id: 3,
    sender: '+91-98765XXXXX',
    preview: 'URGENT: Your KYC has expired! Update now at http://bit.ly/kyc-upd8 or your account will be blocked in 24hrs',
    time: 'Yesterday',
    risk: 'high',
    riskScore: 94,
    fullText: 'URGENT: Your KYC has expired! Update now at http://bit.ly/kyc-upd8 or your account will be permanently blocked in 24 hours. Act NOW!',
    analysis: 'SCAM DETECTED: Unverified sender, shortened URL, urgency tactics, threatening language. Banks never send KYC links via SMS.',
  },
  {
    id: 4,
    sender: '+91-87654XXXXX',
    preview: 'Congratulations! You won ₹50,000 cashback! Claim now: http://prize-claim.xyz/win',
    time: 'Yesterday',
    risk: 'high',
    riskScore: 98,
    fullText: 'Congratulations! You have won ₹50,000 cashback on your recent transaction! To claim, visit http://prize-claim.xyz/win and enter your bank details.',
    analysis: 'SCAM DETECTED: Lottery/prize scam. Suspicious domain, asks for bank details. No legitimate entity uses such URLs.',
  },
  {
    id: 5,
    sender: 'JD-PAYTM',
    preview: 'You received ₹500 from Rahul K. to your Paytm Wallet. Current balance: ₹1,250.',
    time: '2 days ago',
    risk: 'low',
    riskScore: 5,
    fullText: 'You received ₹500.00 from Rahul K. to your Paytm Wallet. Current balance: ₹1,250.00. Paytm',
    analysis: 'Legitimate payment notification from Paytm. Verified sender ID.',
  },
  {
    id: 6,
    sender: '+91-76543XXXXX',
    preview: 'SBI Alert: Your card is about to expire. Share your OTP 837291 to renew instantly. Reply ASAP.',
    time: '3 days ago',
    risk: 'medium',
    riskScore: 72,
    fullText: 'SBI Alert: Your debit card ending XXXX is about to expire. Share your OTP 837291 to renew your card instantly. Reply ASAP to avoid service disruption.',
    analysis: 'SUSPICIOUS: Banks never ask for OTP sharing. Unverified sender number. Possible phishing attempt.',
  },
];

const riskConfig = {
  low: { 
    color: 'text-emerald-400', 
    bg: 'bg-emerald-500/10', 
    border: 'border-emerald-500/20',
    icon: ShieldCheck,
    label: 'Safe',
  },
  medium: { 
    color: 'text-amber-400', 
    bg: 'bg-amber-500/10', 
    border: 'border-amber-500/20',
    icon: ShieldAlert,
    label: 'Suspicious',
  },
  high: { 
    color: 'text-red-400', 
    bg: 'bg-red-500/10', 
    border: 'border-red-500/20',
    icon: ShieldX,
    label: 'Scam Alert',
  },
};

export default function SMSFraud() {
  const [selectedSMS, setSelectedSMS] = useState(null);

  const highRiskCount = smsMessages.filter(m => m.risk === 'high').length;
  const mediumRiskCount = smsMessages.filter(m => m.risk === 'medium').length;

  return (
    <AuraBackground>
      <div className="max-w-lg mx-auto px-4 pt-6 pb-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-white">SMS Fraud Detection</h1>
          <p className="text-sm text-slate-500 mt-1">AI-powered scam analysis</p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <GlowCard className="p-3 text-center" glow glowColor="green">
            <p className="text-xl font-bold text-emerald-400">{smsMessages.length - highRiskCount - mediumRiskCount}</p>
            <p className="text-[10px] text-slate-500 mt-1 font-medium">Safe</p>
          </GlowCard>
          <GlowCard className="p-3 text-center" glow glowColor="amber">
            <p className="text-xl font-bold text-amber-400">{mediumRiskCount}</p>
            <p className="text-[10px] text-slate-500 mt-1 font-medium">Suspicious</p>
          </GlowCard>
          <GlowCard className="p-3 text-center" glow glowColor="red">
            <p className="text-xl font-bold text-red-400">{highRiskCount}</p>
            <p className="text-[10px] text-slate-500 mt-1 font-medium">Scam Alerts</p>
          </GlowCard>
        </motion.div>

        {/* SMS List */}
        <div className="space-y-3">
          {smsMessages.map((msg, i) => {
            const config = riskConfig[msg.risk];
            const RiskIcon = config.icon;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
              >
                <GlowCard 
                  className={`p-4 cursor-pointer ${msg.risk === 'high' ? 'border-red-500/20' : ''}`}
                  glow={msg.risk !== 'low'}
                  glowColor={msg.risk === 'high' ? 'red' : msg.risk === 'medium' ? 'amber' : 'green'}
                >
                  <button className="w-full text-left" onClick={() => setSelectedSMS(msg)}>
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <RiskIcon className={`w-4 h-4 ${config.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-white truncate">{msg.sender}</span>
                          <span className="text-[10px] text-slate-600 flex-shrink-0 ml-2">{msg.time}</span>
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{msg.preview}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${config.bg} ${config.color} ${config.border} border`}>
                            {config.label} · {msg.riskScore}%
                          </span>
                          <ChevronRight className="w-3 h-3 text-slate-600 ml-auto" />
                        </div>
                      </div>
                    </div>
                  </button>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedSMS && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedSMS(null)} />
            <motion.div
              className="relative w-full max-w-lg mx-3 mb-3 rounded-2xl bg-[#12103a] border border-white/[0.1] overflow-hidden"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {selectedSMS.risk === 'high' && (
                <div className="bg-red-500/10 border-b border-red-500/20 px-5 py-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span className="text-xs font-semibold text-red-400">Warning: This message is flagged as a scam</span>
                </div>
              )}
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm font-semibold text-white">{selectedSMS.sender}</span>
                  </div>
                  <button onClick={() => setSelectedSMS(null)} className="text-slate-500 hover:text-slate-300 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="bg-white/[0.03] rounded-xl p-4 mb-4 border border-white/[0.06]">
                  <p className="text-sm text-slate-300 leading-relaxed">{selectedSMS.fullText}</p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">AI Analysis</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{selectedSMS.analysis}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const config = riskConfig[selectedSMS.risk];
                      return (
                        <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${config.bg} ${config.color} ${config.border} border`}>
                          Risk Score: {selectedSMS.riskScore}%
                        </span>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav currentPage="SMSFraud" />
    </AuraBackground>
  );
}