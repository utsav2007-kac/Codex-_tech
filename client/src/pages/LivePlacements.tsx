import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { consultationSchema, ConsultationInput } from '@codex/shared';
import {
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
import { SEO } from '../components/ui/SEO';
import { api } from '../services/api';
import { siteConfig } from '../config/site';
import {
  CodexFieldLabel,
  CodexFormHeader,
  CodexSubmitButton,
  codexInputBaseClass,
  codexInputErrorClass,
} from '../components/forms/CodexFormPrimitives';

export const LivePlacements: React.FC = () => {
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
      service_interest: 'job-placement',
      plan: '',
      source: 'live_placements_form',
      consent: true,
      honeypot: '',
    },
  });

  const onSubmit = async (values: ConsultationInput) => {
    setErrorMessage('');
    try {
      let refCode = '';
      try {
        refCode = sessionStorage.getItem('cx_referral_code') || '';
      } catch {}
      const pageSource =
        typeof window !== 'undefined' ? window.location.pathname || '/live-placements' : '/live-placements';
      await api.post('/leads', { ...values, source: pageSource, referral_code: refCode });
      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setErrorMessage(err.message || 'Submission failed. Please check the fields and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8F2FF] via-[#FFF7ED]/70 to-[#FFFFFF] pt-28 pb-20 px-4">
      <SEO
        title="Placement & Career Request Form | Codex Tech-IT"
        description="Submit your career profile and placement request with Codex Tech-IT."
        canonical="/live-placements"
      />

      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-8">
        <CodexFormHeader
          badgeIcon={Phone}
          badgeText="Placement Support Request"
          titleLead="Accelerate Your"
          titleAccent="Technical Career"
          subtitle="Speak directly with a senior talent advisor. Get a personalized profile roadmap and employer placement timeline."
          cornerIcon={Briefcase}
        />

        {isSuccess ? (
          <div className="py-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="font-heading font-bold text-xl text-[#0F172A] mb-2">
              Request Submitted Successfully!
            </h2>
            <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
              Thank you for reaching out. Our talent advisor will review your profile and connect with you within 24 business hours.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="bg-gradient-to-r from-[#EA580C] to-[#F97316] hover:from-[#C2410C] hover:to-[#EA580C] text-white font-heading font-semibold text-sm px-6 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 text-left">
            <input type="text" {...register('honeypot')} className="hidden" tabIndex={-1} autoComplete="off" />

            {errorMessage && (
              <div className="p-3.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                {errorMessage}
              </div>
            )}

            <div>
              <CodexFieldLabel icon={User} label="Full Name" required htmlFor="lp-name" />
              <input
                id="lp-name"
                type="text"
                placeholder="e.g. Alex Chen"
                {...register('name')}
                className={errors.name ? codexInputErrorClass : codexInputBaseClass}
              />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <CodexFieldLabel icon={Mail} label="Email Address" required htmlFor="lp-email" />
                <input
                  id="lp-email"
                  type="email"
                  placeholder="alex@example.com"
                  {...register('email')}
                  className={errors.email ? codexInputErrorClass : codexInputBaseClass}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <CodexFieldLabel icon={Phone} label="Phone Number" required htmlFor="lp-phone" />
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
                    id="lp-phone"
                    type="tel"
                    placeholder="555-0199"
                    {...register('phone')}
                    className={`flex-1 ${errors.phone ? codexInputErrorClass : codexInputBaseClass}`}
                  />
                </div>
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <CodexFieldLabel icon={Target} label="Current / Target Role" required htmlFor="lp-role" />
                <input
                  id="lp-role"
                  type="text"
                  placeholder="e.g. Full Stack Developer"
                  {...register('current_role')}
                  className={errors.current_role ? codexInputErrorClass : codexInputBaseClass}
                />
                {errors.current_role && <p className="text-xs text-red-500 mt-1">{errors.current_role.message}</p>}
              </div>

              <div>
                <CodexFieldLabel icon={Star} label="Experience Level" required htmlFor="lp-exp" />
                <select
                  id="lp-exp"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <CodexFieldLabel icon={CreditCard} label="Visa / Work Status" required htmlFor="lp-visa" />
                <select
                  id="lp-visa"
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
                <CodexFieldLabel icon={Briefcase} label="Service of Interest" required htmlFor="lp-service" />
                <select
                  id="lp-service"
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

            <div>
              <CodexFieldLabel icon={Clock} label="Preferred Consultation Timing" htmlFor="lp-timing" />
              <input
                id="lp-timing"
                type="text"
                placeholder="e.g. Weekday afternoons or ASAP"
                {...register('preferred_datetime')}
                className={codexInputBaseClass}
              />
            </div>

            <div>
              <CodexFieldLabel icon={MessageSquare} label="Questions or Career Goals (Optional)" htmlFor="lp-message" />
              <textarea
                id="lp-message"
                rows={3}
                placeholder="Tell us what role or compensation tier you are aiming for..."
                {...register('message')}
                className={codexInputBaseClass}
              />
            </div>

            <div className="flex items-start gap-2.5 mt-1">
              <input
                type="checkbox"
                id="lp-consent"
                {...register('consent')}
                className="mt-1 w-4 h-4 accent-[#2563EB] rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="lp-consent" className="text-xs text-slate-600 leading-normal cursor-pointer">
                I agree to the <a href="/privacy-policy" target="_blank" className="text-[#2563EB] underline font-medium">Privacy Policy</a> and consent to receive communication from Codex Tech-IT regarding career consultations.
              </label>
            </div>
            {errors.consent && <p className="text-xs text-red-500">{errors.consent.message}</p>}

            <div className="pt-1">
              <CodexSubmitButton
                isSubmitting={isSubmitting}
                loadingText="Submitting Request..."
                label="Submit Placement Request"
                icon={Calendar}
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
