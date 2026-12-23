import React from 'react';
import { ChevronRight, Loader2, LucideIcon } from 'lucide-react';

export const codexInputBaseClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15 transition-all';

export const codexInputErrorClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#FFF5F5] border border-red-400 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-500/15 transition-all';

interface CodexFieldLabelProps {
  icon: LucideIcon;
  label: string;
  required?: boolean;
  htmlFor?: string;
}

export const CodexFieldLabel: React.FC<CodexFieldLabelProps> = ({
  icon: Icon,
  label,
  required = false,
  htmlFor,
}) => (
  <label
    htmlFor={htmlFor}
    className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] mb-1.5"
  >
    <Icon className="w-3.5 h-3.5 text-[#0F172A] shrink-0" />
    <span>{label}</span>
    {required && <span className="text-red-500 font-bold">*</span>}
  </label>
);

interface CodexFormHeaderProps {
  badgeIcon: LucideIcon;
  badgeText: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  cornerIcon?: LucideIcon;
  onClose?: () => void;
}

export const CodexFormHeader: React.FC<CodexFormHeaderProps> = ({
  badgeIcon: BadgeIcon,
  badgeText,
  titleLead,
  titleAccent,
  subtitle,
  cornerIcon: CornerIcon,
}) => (
  <div className="relative pb-5 mb-5 border-b border-slate-100">
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#C2410C] border border-orange-200/80 text-[11px] font-bold uppercase tracking-wider mb-3">
          <BadgeIcon className="w-3.5 h-3.5 text-[#EA580C]" />
          <span>{badgeText}</span>
        </div>

        <h3 className="font-heading font-extrabold text-2xl sm:text-[26px] text-[#0F172A] tracking-tight leading-snug">
          {titleLead}{' '}
          <span className="text-[#EA580C]">{titleAccent}</span>
        </h3>

        <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed max-w-md">
          {subtitle}
        </p>

        <div className="w-10 h-1 rounded-full bg-[#EA580C] mt-3.5" />
      </div>

      {CornerIcon && (
        <div className="hidden sm:flex shrink-0 relative items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-50 via-white to-slate-100 border border-orange-100 shadow-sm mr-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1E293B] to-[#0F172A] flex items-center justify-center shadow-md">
            <CornerIcon className="w-5 h-5 text-[#FB923C]" />
          </div>
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#EA580C] border-2 border-white shadow-xs" />
        </div>
      )}
    </div>
  </div>
);

interface CodexSubmitButtonProps {
  isSubmitting?: boolean;
  loadingText?: string;
  label: string;
  icon?: LucideIcon;
  className?: string;
}

export const CodexSubmitButton: React.FC<CodexSubmitButtonProps> = ({
  isSubmitting = false,
  loadingText = 'Submitting...',
  label,
  icon: Icon,
  className = '',
}) => (
  <button
    type="submit"
    disabled={isSubmitting}
    className={`w-full bg-gradient-to-r from-[#EA580C] to-[#F97316] hover:from-[#C2410C] hover:to-[#EA580C] text-white font-heading font-bold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-lg shadow-orange-500/25 transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer ${className}`}
  >
    {isSubmitting ? (
      <>
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>{loadingText}</span>
      </>
    ) : (
      <>
        {Icon && <Icon className="w-4 h-4 shrink-0" />}
        <span>{label}</span>
        <ChevronRight className="w-4 h-4 shrink-0" />
      </>
    )}
  </button>
);
