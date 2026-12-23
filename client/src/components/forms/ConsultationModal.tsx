import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { consultationSchema, ConsultationInput } from '@codex/shared';
import {
  X,
  CheckCircle2,
  Calendar,
  Phone,
  User,
  Mail,
  Target,
  Star,
  CreditCard,
  Briefcase,
  Clock,
  MessageSquare,
} from 'lucide-react';
import { api } from '../../services/api';
import { siteConfig } from '../../config/site';
import {
  CodexFieldLabel,
  CodexFormHeader,
  CodexSubmitButton,
  codexInputBaseClass,
  codexInputErrorClass,
} from './CodexFormPrimitives';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlan?: string;
  defaultService?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  defaultPlan = '',
  defaultService = 'job-placement',
}) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      country_code: '+1',
      visa_status: 'NA',
      service_interest: defaultService,
      plan: defaultPlan,
      source: 'website_modal',
      consent: true,
      honeypot: '',
    },
  });

  if (!isOpen) return null;

  const onSubmit = async (values: ConsultationInput) => {
    setErrorMessage('');
    try {
      let refCode = '';
      try {
        refCode = sessionStorage.getItem('cx_referral_code') || '';
      } catch {}
      const pageSource =
        typeof window !== 'undefined' ? window.location.pathname || '/' : 'website_modal';
      await api.post('/leads', { ...values, source: pageSource, referral_code: refCode });
      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setErrorMessage(err.message || 'Submission failed. Please check the fields and try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 text-slate-400 hover:text-[#0F172A] hover:bg-slate-100 p-1.5 rounded-xl transition-colors focus:outline-none cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          <CodexFormHeader
            badgeIcon={Phone}
            badgeText="Free 30-Min Strategy Call"
            titleLead="Accelerate Your"
            titleAccent="Technical Career"
            subtitle="Speak directly with a senior talent advisor. Get a personalized profile roadmap and employer placement timeline."
            cornerIcon={Briefcase}
          />

          {isSuccess ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-heading font-bold text-xl text-[#0F172A] mb-2">
                Consultation Request Confirmed!
              </h4>
              <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                Thank you for reaching out. We have logged your request and sent a confirmation email. Our talent director will connect with you within 24 business hours.
              </p>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="bg-gradient-to-r from-[#EA580C] to-[#F97316] hover:from-[#C2410C] hover:to-[#EA580C] text-white font-heading font-semibold text-sm px-6 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 text-left">
              {/* Honeypot field (hidden from legitimate users) */}
              <input type="text" {...register('honeypot')} className="hidden" tabIndex={-1} autoComplete="off" />

              {errorMessage && (
                <div className="p-3.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                  {errorMessage}
                </div>
              )}

              {/* Full Name */}
              <div>
                <CodexFieldLabel icon={User} label="Full Name" required />
                <input
                  type="text"
                  placeholder="e.g. Alex Chen"
                  {...register('name')}
                  className={errors.name ? codexInputErrorClass : codexInputBaseClass}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CodexFieldLabel icon={Mail} label="Email Address" required />
                  <input
                    type="email"
                    placeholder="alex@example.com"
                    {...register('email')}
                    className={errors.email ? codexInputErrorClass : codexInputBaseClass}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <CodexFieldLabel icon={Phone} label="Phone Number" required />
                  <div className="flex gap-2">
                    <select
                      {...register('country_code')}
                      className="w-28 px-2.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15 transition-all"
                    >
                      <option value="+1">USA (+1)</option>
                      <option value="+91">IN (+91)</option>
                      <option value="+44">UK (+44)</option>
                      <option value="+1-CA">CA (+1)</option>
                    </select>
                    <input
                      type="tel"
                      placeholder="555-0199"
                      {...register('phone')}
                      className={`flex-1 ${errors.phone ? codexInputErrorClass : codexInputBaseClass}`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              {/* Current Role & Experience Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CodexFieldLabel icon={Target} label="Current / Target Role" required />
                  <input
                    type="text"
                    placeholder="e.g. Full Stack Developer"
                    {...register('current_role')}
                    className={errors.current_role ? codexInputErrorClass : codexInputBaseClass}
                  />
                  {errors.current_role && <p className="text-xs text-red-500 mt-1">{errors.current_role.message}</p>}
                </div>

                <div>
                  <CodexFieldLabel icon={Star} label="Experience Level" required />
                  <select
                    {...register('experience_level')}
                    className={codexInputBaseClass}
                  >
                    <option value="Fresh Graduate / Entry">Fresh Graduate / Entry (0-1 y)</option>
                    <option value="1-3 years">Junior Developer (1-3 yrs)</option>
                    <option value="3-5 years">Mid-Level Engineer (3-5 yrs)</option>
                    <option value="5-8 years">Senior Specialist (5-8 yrs)</option>
                    <option value="8+ years">Lead / Principal Architect (8+ yrs)</option>
                    <option value="Career Switcher">Career Switcher</option>
                  </select>
                </div>
              </div>

              {/* Visa / Work Authorization & Service Interest */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CodexFieldLabel icon={CreditCard} label="Visa / Work Status" required />
                  <select
                    {...register('visa_status')}
                    className={codexInputBaseClass}
                  >
                    <option value="US_CITIZEN_GC">US Citizen / Green Card</option>
                    <option value="F1">F-1 OPT / STEM OPT</option>
                    <option value="H1B_H4">H-1B / H-4 EAD</option>
                    <option value="OTHER">Other Authorization</option>
                    <option value="NA">Not Applicable</option>
                  </select>
                </div>

                <div>
                  <CodexFieldLabel icon={Briefcase} label="Service of Interest" required />
                  <select
                    {...register('service_interest')}
                    className={codexInputBaseClass}
                  >
                    {siteConfig.services.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.title}
                      </option>
                    ))}
                    <option value="general-career-consultation">General Career Strategy</option>
                  </select>
                </div>
              </div>

              {/* Preferred Time & Note */}
              <div>
                <CodexFieldLabel icon={Clock} label="Preferred Consultation Timing" />
                <input
                  type="text"
                  placeholder="e.g. Weekday afternoons or ASAP"
                  {...register('preferred_datetime')}
                  className={codexInputBaseClass}
                />
              </div>

              <div>
                <CodexFieldLabel icon={MessageSquare} label="Questions or Career Goals (Optional)" />
                <textarea
                  rows={2}
                  placeholder="Tell us what role or compensation tier you are aiming for..."
                  {...register('message')}
                  className={codexInputBaseClass}
                />
              </div>

              {/* Consent Checkbox */}
              <div className="flex items-start gap-2.5 mt-1">
                <input
                  type="checkbox"
                  id="modal-consent"
                  {...register('consent')}
                  className="mt-1 w-4 h-4 accent-[#2563EB] rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="modal-consent" className="text-xs text-slate-600 leading-normal cursor-pointer">
                  I agree to the <a href="/privacy-policy" target="_blank" className="text-[#2563EB] underline font-medium">Privacy Policy</a> and consent to receive communication from Codex Tech-IT regarding career consultations.
                </label>
              </div>
              {errors.consent && <p className="text-xs text-red-500">{errors.consent.message}</p>}

              {/* Submit CTA */}
              <div className="pt-1">
                <CodexSubmitButton
                  isSubmitting={isSubmitting}
                  loadingText="Booking Consultation..."
                  label="Confirm Free Consultation"
                  icon={Calendar}
                />
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
