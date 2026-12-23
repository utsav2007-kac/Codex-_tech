import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, GraduationCap, MessageSquare, Briefcase, Activity, ArrowUpRight } from 'lucide-react';

interface LiveCounterCard {
  id: string;
  label: string;
  sublabel: string;
  value: number;
  deltaToday: number;
  unitSuffix: string;
  icon: React.ElementType;
  accentBar: string;
  iconBg: string;
  deltaBadge: string;
}

const initialCounters: LiveCounterCard[] = [
  {
    id: 'resumes',
    label: 'Resumes Optimized',
    sublabel: 'ATS-calibrated candidate profiles',
    value: 1482,
    deltaToday: 14,
    unitSuffix: '',
    icon: FileText,
    accentBar: 'from-[#C2410C] via-[#EA580C] to-[#F59E0B]',
    iconBg: 'bg-orange-50 text-[#C2410C] border-orange-200',
    deltaBadge: 'bg-orange-50 text-[#C2410C] border-orange-200',
  },
  {
    id: 'training',
    label: 'IT Training Sessions',
    sublabel: 'Live labs & technical workshops',
    value: 3284,
    deltaToday: 26,
    unitSuffix: '',
    icon: GraduationCap,
    accentBar: 'from-[#1F6AA5] via-[#2563EB] to-[#38BDF8]',
    iconBg: 'bg-blue-50 text-[#1D4ED8] border-blue-200',
    deltaBadge: 'bg-blue-50 text-[#1D4ED8] border-blue-200',
  },
  {
    id: 'interviews',
    label: 'Mock Interviews Run',
    sublabel: 'System design & behavioral prep',
    value: 946,
    deltaToday: 9,
    unitSuffix: '',
    icon: MessageSquare,
    accentBar: 'from-[#15803D] via-[#10B981] to-[#34D399]',
    iconBg: 'bg-emerald-50 text-[#15803D] border-emerald-200',
    deltaBadge: 'bg-emerald-50 text-[#15803D] border-emerald-200',
  },
  {
    id: 'submissions',
    label: 'Employer Outreach',
    sublabel: 'Screened candidate shortlists sent',
    value: 2158,
    deltaToday: 18,
    unitSuffix: '',
    icon: Briefcase,
    accentBar: 'from-[#EA580C] via-[#C2410C] to-[#2563EB]',
    iconBg: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]',
    deltaBadge: 'bg-emerald-50 text-[#15803D] border-emerald-200',
  },
];

export const DataVisualizations: React.FC = () => {
  const [counters, setCounters] = useState<LiveCounterCard[]>(initialCounters);
  const [lastTickId, setLastTickId] = useState<string | null>(null);
  const [lastTickStep, setLastTickStep] = useState<number>(1);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly pick a counter to increment so it looks like live real-time activity
      const pickIdx = Math.floor(Math.random() * initialCounters.length);
      const step = Math.random() > 0.75 ? 2 : 1;

      setCounters((prev) =>
        prev.map((item, idx) =>
          idx === pickIdx
            ? {
                ...item,
                value: item.value + step,
                deltaToday: item.deltaToday + step,
              }
            : item
        )
      );

      setLastTickId(initialCounters[pickIdx].id);
      setLastTickStep(step);
      setLastUpdated(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* 4 Live Auto-Updating Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {counters.map((card, idx) => {
          const Icon = card.icon;
          const isUpdating = lastTickId === card.id;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`group relative overflow-hidden rounded-3xl bg-white/95 backdrop-blur-md p-6 border transition-all duration-500 shadow-md hover:shadow-xl flex flex-col justify-between ${
                isUpdating
                  ? 'border-[#EA580C]/70 ring-2 ring-[#EA580C]/20 -translate-y-0.5'
                  : 'border-white/90 hover:border-[#EA580C]/40'
              }`}
            >
              {/* Top Gradient Accent Bar */}
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${card.accentBar}`} />

              {/* Subtle Shimmer Sweep on Live Tick */}
              {isUpdating && (
                <motion.div
                  key={`sweep-${card.value}`}
                  initial={{ x: '-100%', opacity: 0.45 }}
                  animate={{ x: '120%', opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-orange-200/35 to-transparent"
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-5 pt-1">
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform duration-300 ${card.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-mono font-bold uppercase tracking-wider text-[#15803D]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    LIVE
                  </span>
                </div>

                {/* Animated Live Number + Floating Increment Badge */}
                <div className="relative flex items-baseline gap-2 mb-1">
                  <motion.div
                    key={card.value}
                    initial={{ opacity: 0.55, y: -6, scale: 1.03 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl font-numbers font-black text-[#0F172A] tabular-nums tracking-tight"
                  >
                    {card.value.toLocaleString()}
                    {card.unitSuffix}
                  </motion.div>

                  <AnimatePresence mode="popLayout">
                    {isUpdating && (
                      <motion.span
                        key={`inc-${card.value}`}
                        initial={{ opacity: 0, y: 6, scale: 0.85 }}
                        animate={{ opacity: 1, y: -2, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.85 }}
                        transition={{ duration: 0.45 }}
                        className="px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[10px] font-mono font-bold text-[#15803D]"
                      >
                        +{lastTickStep}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <h4 className="font-heading font-bold text-sm text-[#0F172A] mb-1">
                  {card.label}
                </h4>
                <p className="text-xs text-[#64748B] leading-snug">
                  {card.sublabel}
                </p>
              </div>

              {/* Bottom Live Delta */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold font-numbers transition-transform ${isUpdating ? 'scale-105' : ''} ${card.deltaBadge}`}>
                  <ArrowUpRight className="w-3 h-3" />
                  +{card.deltaToday} today
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {isUpdating ? 'Updating...' : 'Active'}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Live Sync Footer Bar */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 px-5 py-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-[#FED7AA]/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#475569]"
      >
        <div className="flex items-center gap-2 font-medium">
          <Activity className="w-4 h-4 text-[#C2410C] animate-pulse" />
          <span>Live operational activity across US &amp; India career support desks</span>
        </div>
        <span className="font-mono text-[11px] text-[#64748B]">
          Last live update: <strong className="text-[#0F172A]">{lastUpdated}</strong>
        </span>
      </motion.div>
    </div>
  );
};
