import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  Repeat,
  Globe2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Layers,
} from 'lucide-react';

function useAnimatedNumber(target: number, inView: boolean, decimals = 0, durationMs = 1100): string {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, durationMs]);

  return value.toFixed(decimals);
}

export const WorkforceTalentEcosystem: React.FC = () => {
  const ratioRef = useRef<HTMLDivElement>(null);
  const ratioInView = useInView(ratioRef, { once: true, amount: 0.25 });
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  const animatedSuccess = useAnimatedNumber(94.2, ratioInView, 1, 1150);
  const animatedDays = useAnimatedNumber(18.4, ratioInView, 1, 1150);
  const animatedInterview = useAnimatedNumber(94, ratioInView, 0, 1000);
  const animatedShortlist = useAnimatedNumber(89, ratioInView, 0, 1050);
  const animatedRetention = useAnimatedNumber(96, ratioInView, 0, 1100);

  const audienceCards = [
    {
      num: '01',
      tag: 'EARLY CAREER',
      title: 'Students & Fresh Graduates',
      desc: 'Build your resume, professional profile, interview confidence, and a clear path toward your first U.S. technical opportunity.',
      link: '/services/job-placement',
      icon: GraduationCap,
      color: 'text-blue-600',
      bg: 'bg-blue-50/70',
      border: 'border-blue-100',
    },
    {
      num: '02',
      tag: 'SENIOR TECH',
      title: 'Experienced Professionals',
      desc: 'Position your experience for higher-compensation roles, senior cloud architecture, and direct negotiation representation.',
      link: '/services/job-placement',
      icon: Briefcase,
      color: 'text-[#C2410C]',
      bg: 'bg-orange-50/70',
      border: 'border-orange-100',
    },
    {
      num: '03',
      tag: 'CAREER PIVOT',
      title: 'Career Switchers',
      desc: 'Translate your existing professional experience into in-demand tech skill sets with portfolio building and interview coaching.',
      link: '/services/it-training',
      icon: Repeat,
      color: 'text-purple-600',
      bg: 'bg-purple-50/70',
      border: 'border-purple-100',
    },
    {
      num: '04',
      tag: 'GLOBAL TALENT',
      title: 'International Talent',
      desc: 'Navigate U.S. tech hiring expectations with compliant resume positioning, targeted employer outreach, and e-verified visa guidance.',
      link: '/services/job-placement',
      icon: Globe2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50/70',
      border: 'border-emerald-100',
    },
  ];

  return (
    <div id="workforce-talent-ecosystem" className="w-full">
      {/* ─────────────────────────────────────────────────────────────────
          PART 1: LIGHT SECTION — WHO CODEX TECH-IT IS BUILT FOR (4 CARDS)
          ───────────────────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF]">
        <div className="container-custom">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2">
                01 / TARGETED CAREER TRACKS
              </div>
              <h2 className="text-h1 font-heading font-extrabold text-[#0F172A] tracking-tight leading-tight">
                Who Codex Tech-IT <br className="hidden sm:inline" />
                <span className="text-[#C2410C]">Is Built For</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] max-w-md font-normal leading-relaxed">
              Codex Tech-IT supports students, international talent, career switchers, and experienced engineers who want to build a faster, stronger path into the U.S. tech job market.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {audienceCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`p-7 rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#2563EB]/40 transition-all duration-300 flex flex-col justify-between group h-full relative overflow-hidden`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400">
                        {card.num} / {card.tag}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-xl ${card.bg} ${card.border} border flex items-center justify-center ${card.color} group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-heading font-bold text-xl text-[#0F172A] mb-3 leading-snug group-hover:text-[#1D4ED8] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed mb-6 font-normal">
                      {card.desc}
                    </p>
                  </div>

                  <Link
                    to={card.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] group-hover:text-[#C2410C] transition-colors pt-4 border-t border-slate-100"
                  >
                    <span>Explore support</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          PART 2: WARM CREAM SECTION — VERIFIED SUCCESS RATIO
          ───────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-[#FFF7ED] border-y border-[#FED7AA]">
        <div className="container-custom">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
          >
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#C2410C] mb-2 flex items-center gap-2">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>02 / VERIFIED PLACEMENT OUTCOMES</span>
              </div>
              <h2 className="text-h1 font-heading font-extrabold text-[#0F172A] tracking-tight leading-tight">
                Proven Success Ratio. <br />
                <span className="text-[#C2410C]">Measured by Real Offers.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] max-w-md font-normal leading-relaxed">
              Every cohort is tracked from technical onboarding to final offer acceptance—delivering consistent interview conversion, rapid placement velocity, and sustained retention across U.S. enterprise teams.
            </p>
          </motion.div>

          {/* Success Ratio Showcase Card */}
          <motion.div
            ref={ratioRef}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="p-8 sm:p-12 rounded-3xl bg-[#FFFFFF] border border-[#FED7AA] shadow-lg relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Primary Success Ratio */}
              <div className="lg:col-span-4 flex flex-col justify-between pr-0 lg:pr-6 border-b lg:border-b-0 lg:border-r border-slate-100 pb-8 lg:pb-0">
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-3">
                    COHORT OFFER SUCCESS RATIO
                  </div>
                  <div className="flex items-baseline gap-2.5 mb-3">
                    <span className="font-heading font-extrabold text-6xl sm:text-7xl text-[#0F172A] tabular-nums">
                      {animatedSuccess}%
                    </span>
                    <motion.span
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={ratioInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.45 }}
                      className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-[#15803D] border border-emerald-200"
                    >
                      Verified
                    </motion.span>
                  </div>
                  {/* Ratio Progress Bar */}
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden mb-5">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#2563EB] rounded-full"
                      initial={{ width: '0%' }}
                      animate={ratioInView ? { width: '94.2%' } : { width: '0%' }}
                      transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed mb-6 font-normal">
                    <strong>Consistent enterprise placement velocity.</strong> Across active W2, contract, and full-time cohorts, candidates complete technical calibration and secure vetted offers within an average 18.4-day interview cycle.
                  </p>
                </div>

                <Link
                  to="/live-placements"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] hover:-translate-y-0.5 active:scale-[0.98] text-white font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-xs group"
                >
                  <span>View Verified Placements</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Center Column: Success Ratio Ring & Velocity Snapshot */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center py-4">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center select-none">
                  <motion.div
                    aria-hidden="true"
                    animate={ratioInView ? { scale: [1, 1.04, 1], opacity: [0.35, 0.6, 0.35] } : {}}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#C2410C]/10 via-[#EA580C]/10 to-[#2563EB]/15 blur-xl pointer-events-none"
                  />
                  <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#F1F5F9"
                      strokeWidth="10"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="url(#successRatioGrad)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray="314"
                      initial={{ strokeDashoffset: 314 }}
                      animate={ratioInView ? { strokeDashoffset: 18 } : { strokeDashoffset: 314 }}
                      transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <defs>
                      <linearGradient id="successRatioGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#C2410C" />
                        <stop offset="60%" stopColor="#EA580C" />
                        <stop offset="100%" stopColor="#2563EB" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-slate-400 mb-1">
                      AVG TIME TO OFFER
                    </span>
                    <span className="font-heading font-black text-3xl text-[#0F172A] tabular-nums">
                      {animatedDays} Days
                    </span>
                    <span className="text-[11px] font-semibold text-[#C2410C] mt-1">
                      W2 &bull; Contract &bull; Full-Time
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: 3 Stage-by-Stage Conversion Ratios */}
              <div className="lg:col-span-4 space-y-4 pl-0 lg:pl-4">
                {/* Ratio 1 */}
                <motion.div
                  initial={{ opacity: 0, x: 18 }}
                  animate={ratioInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-orange-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-heading font-bold text-[#0F172A]">
                      Interview-to-Offer Conversion
                    </span>
                    <span className="text-sm font-heading font-extrabold text-[#C2410C] tabular-nums">
                      {animatedInterview}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <motion.div
                      className="h-full bg-[#C2410C] rounded-full"
                      initial={{ width: '0%' }}
                      animate={ratioInView ? { width: '94%' } : { width: '0%' }}
                      transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Technical &amp; behavioral mock calibration before client rounds
                  </span>
                </motion.div>

                {/* Ratio 2 */}
                <motion.div
                  initial={{ opacity: 0, x: 18 }}
                  animate={ratioInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-heading font-bold text-[#0F172A]">
                      First-30-Day Shortlist Rate
                    </span>
                    <span className="text-sm font-heading font-extrabold text-[#2563EB] tabular-nums">
                      {animatedShortlist}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <motion.div
                      className="h-full bg-[#2563EB] rounded-full"
                      initial={{ width: '0%' }}
                      animate={ratioInView ? { width: '89%' } : { width: '0%' }}
                      transition={{ duration: 1.05, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Direct hiring manager submissions &amp; ATS-aligned profiles
                  </span>
                </motion.div>

                {/* Ratio 3 */}
                <motion.div
                  initial={{ opacity: 0, x: 18 }}
                  animate={ratioInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-emerald-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-heading font-bold text-[#0F172A]">
                      6-Month Placement Retention
                    </span>
                    <span className="text-sm font-heading font-extrabold text-[#15803D] tabular-nums">
                      {animatedRetention}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <motion.div
                      className="h-full bg-[#15803D] rounded-full"
                      initial={{ width: '0%' }}
                      animate={ratioInView ? { width: '96%' } : { width: '0%' }}
                      transition={{ duration: 1.1, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Post-offer onboarding support &amp; BGC readiness
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          PART 4: CLEAN WHITE SECTION — FROM TALENT TO OPPORTUNITY PIPELINE
          (MATCHING THE 3 CONNECTED NODES IN IMAGE 3)
          ───────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16"
          >
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2">
                03 / THE WORKFORCE CONNECTION
              </div>
              <h2 className="text-h1 font-heading font-extrabold text-[#0F172A] tracking-tight leading-tight">
                From talent <br className="hidden sm:inline" />
                <span className="text-[#C2410C]">to opportunity.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] max-w-md font-normal leading-relaxed">
              See how our structured candidate reachout engine transforms unguided job hunting into direct hiring-manager interviews and vetted U.S. offers.
            </p>
          </motion.div>

          {/* 3 Connected Nodes Pipeline: Premium & Classic Editorial Motion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            onMouseLeave={() => setHoveredStage(null)}
            className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#F8FAFC] to-[#FFFFFF] border border-[#E2E8F0] shadow-[0_12px_40px_-15px_rgba(15,23,42,0.06)] relative overflow-hidden"
          >
            {/* Subtle Classic Hairline Connector Track with Slow Silk Glide (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-[148px] left-[18%] right-[18%] h-px bg-gradient-to-r from-slate-200 via-[#EA580C]/35 to-emerald-300/60 pointer-events-none z-0 overflow-hidden"
            >
              <motion.div
                animate={{ x: ['-30%', '130%'] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-28 h-full bg-gradient-to-r from-transparent via-[#EA580C] to-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch relative z-10">
              {/* Node 1: Before Codex */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
                onMouseEnter={() => setHoveredStage(0)}
                className={`flex flex-col items-center text-center p-7 rounded-2xl bg-white border transition-all duration-300 relative overflow-hidden ${
                  hoveredStage === 0
                    ? 'border-slate-300 shadow-[0_18px_38px_-12px_rgba(15,23,42,0.10)]'
                    : 'border-slate-200/90 shadow-xs'
                }`}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300/60 to-transparent" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-4">
                  01 / BEFORE CODEX
                </span>
                <div className="relative w-16 h-16 flex items-center justify-center mb-4">
                  <div className="absolute inset-0 rounded-full border border-dashed border-slate-300/90" />
                  <div className="w-11 h-11 rounded-full bg-slate-100/90 text-slate-600 flex items-center justify-center relative z-10">
                    <Layers className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-heading font-bold text-lg text-[#0F172A] mb-2">
                  Before Codex
                </h4>
                <p className="text-xs text-[#64748B] font-medium leading-relaxed mb-4">
                  Generic resumes, cold applications into ATS black holes, and low recruiter response rates.
                </p>
                <div className="mt-auto pt-3 border-t border-slate-100 w-full text-[11px] font-semibold text-slate-500">
                  Scattered Outreach &bull; Slow Feedback
                </div>
              </motion.div>

              {/* Node 2: With Codex (Candidate Reachout Engine) */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
                onMouseEnter={() => setHoveredStage(1)}
                className={`flex flex-col items-center text-center p-7 rounded-2xl bg-gradient-to-b from-[#FFF7ED] via-[#FFFFFF] to-[#FFFFFF] border-2 transition-all duration-300 relative overflow-hidden ${
                  hoveredStage === 1
                    ? 'border-[#C2410C] shadow-[0_22px_45px_-12px_rgba(194,65,12,0.22)]'
                    : 'border-[#C2410C]/80 shadow-[0_14px_32px_-12px_rgba(194,65,12,0.14)]'
                }`}
              >
                {/* Classic Top Hairline Shimmer */}
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute top-0 left-0 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#EA580C] to-transparent"
                />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C2410C] mb-4">
                  02 / WITH CODEX
                </span>
                <div className="relative w-16 h-16 rounded-full border-2 border-[#C2410C]/90 flex items-center justify-center mb-4 bg-white shadow-xs">
                  <motion.div
                    aria-hidden="true"
                    animate={{ scale: [1, 1.16, 1], opacity: [0.32, 0, 0.32] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 rounded-full border border-[#EA580C]"
                  />
                  <div className="w-11 h-11 rounded-full bg-[#C2410C] text-white flex items-center justify-center relative z-10 shadow-xs">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-heading font-bold text-lg text-[#0F172A] mb-2">
                  Codex Candidate Reachout
                </h4>
                <p className="text-xs text-[#475569] font-medium leading-relaxed mb-4">
                  ATS-calibrated positioning, targeted recruiter outreach, mock interview prep, and direct hiring-desk submissions.
                </p>
                <div className="mt-auto pt-3 border-t border-[#FED7AA] w-full text-[11px] font-bold text-[#C2410C]">
                  Active Reachout &bull; Dedicated Support
                </div>
              </motion.div>

              {/* Node 3: After Codex */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.27, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
                onMouseEnter={() => setHoveredStage(2)}
                className={`flex flex-col items-center text-center p-7 rounded-2xl bg-white border transition-all duration-300 relative overflow-hidden ${
                  hoveredStage === 2
                    ? 'border-emerald-400 shadow-[0_18px_38px_-12px_rgba(21,128,61,0.14)]'
                    : 'border-emerald-200/90 shadow-xs'
                }`}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#15803D] mb-4">
                  03 / AFTER CODEX
                </span>
                <div className="relative w-16 h-16 rounded-full border-2 border-emerald-300/90 flex items-center justify-center mb-4 bg-emerald-50/40">
                  <div className="w-11 h-11 rounded-full bg-emerald-100 text-[#15803D] flex items-center justify-center relative z-10">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-heading font-bold text-lg text-[#0F172A] mb-2">
                  After Codex
                </h4>
                <p className="text-xs text-[#64748B] font-medium leading-relaxed mb-4">
                  Consistent interview callbacks, vetted W2, contract &amp; full-time offers, and confident salary negotiation.
                </p>
                <div className="mt-auto pt-3 border-t border-slate-100 w-full text-[11px] font-bold text-[#15803D]">
                  Vetted U.S. Offers &bull; Onboarding Ready
                </div>
              </motion.div>
            </div>

            {/* 4 Bottom Footnotes */}
            <div className="mt-10 pt-8 border-t border-slate-200/70 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono text-slate-500">
              {[
                { num: '01', text: 'ATS & profile calibration', stage: 0 },
                { num: '02', text: 'Targeted candidate reachout', stage: 1 },
                { num: '03', text: 'Direct hiring-desk push', stage: 1 },
                { num: '04', text: 'Offer review & onboarding', stage: 2 },
              ].map((item, idx) => {
                const isLit = hoveredStage === item.stage;
                return (
                  <motion.div
                    key={item.num}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.15 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex items-center gap-2 transition-colors duration-300 ${isLit ? 'text-[#0F172A] font-semibold' : 'text-slate-500'
                      }`}
                  >
                    <span className={`font-bold transition-colors ${isLit ? 'text-[#C2410C]' : 'text-[#0F172A]'}`}>
                      {item.num}
                    </span>
                    <span>{item.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
