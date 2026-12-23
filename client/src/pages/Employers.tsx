import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { employerRequestSchema, EmployerRequestInput } from '@codex/shared';
import {
  Building2,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Star,
  Users,
  User,
  Mail,
  Phone,
  Briefcase,
  Cpu,
  Layers,
  MessageSquare,
} from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { api } from '../services/api';
import {
  CodexFieldLabel,
  CodexFormHeader,
  CodexSubmitButton,
  codexInputBaseClass,
  codexInputErrorClass,
} from '../components/forms/CodexFormPrimitives';

export const Employers: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EmployerRequestInput>({
    resolver: zodResolver(employerRequestSchema),
    defaultValues: {
      hiring_model: 'Contract to Hire',
      timeline: 'Immediate (1-2 weeks)',
      headcount: '1-3 Engineers',
      notes: '',
      honeypot: '',
    },
  });

  const onSubmit = async (values: EmployerRequestInput) => {
    setErrorMessage('');
    try {
      await api.post('/employer-requests', values);
      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setErrorMessage(err.message || 'Submission failed. Please check inputs.');
    }
  };

  return (
    <div className="bg-white">
      <SEO
        title="Technical Staffing for Employers | Hire Faster, Hire Right"
        description="Codex Tech-IT delivers pre-screened technical candidate shortlists within 48 to 72 hours. Contract, contract-to-hire, and direct-hire with a 90-day replacement policy."
        canonical="/employers"
      />

      {/* Hero */}
      <section className="pt-10 pb-16 bg-gradient-to-b from-gray-50 to-white border-b border-gray-100">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'For Employers' }]} />
          <div className="max-w-3xl mt-4">
            <div className="eyebrow">Enterprise IT Staffing</div>
            <h1 className="text-h1 text-navy-900 mb-6">
              Hire Faster. <span className="text-brand-gradient">Hire Right.</span>
            </h1>
            <p className="text-body-lg text-slate-800 font-medium leading-relaxed mb-8">
              Skip the flood of unqualified resumes. Codex Tech-IT delivers calibrated candidate shortlists of pre-screened software engineers, data architects, and cloud specialists within 48 to 72 hours.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-semibold text-slate-700">
              <span className="flex items-center gap-1.5 text-navy-900">
                <Clock className="w-4 h-4 text-orange-500" /> 48-Hour Shortlist SLA
              </span>
              <span className="flex items-center gap-1.5 text-navy-900">
                <ShieldCheck className="w-4 h-4 text-blue-600" /> 90-Day Replacement Policy
              </span>
              <span className="flex items-center gap-1.5 text-navy-900">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> In-House Technical Screening
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout: Form + Employer Value */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left 7 Columns: Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xl shadow-slate-900/5">
              <CodexFormHeader
                badgeIcon={Building2}
                badgeText="48-Hour Shortlist SLA"
                titleLead="Request"
                titleAccent="Technical Talent"
                subtitle="Tell us your headcount and stack requirements. An Account Director will respond within 4 business hours."
                cornerIcon={Users}
              />

              {isSuccess ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[#0F172A] mb-2">Talent Request Received!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                    Thank you. We have assigned a Senior Technical Recruiter to your requisition. You will receive an outreach within 4 business hours.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setIsSuccess(false)}>
                    Submit Another Requisition
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 text-xs sm:text-sm">
                  <input type="text" {...register('honeypot')} className="hidden" tabIndex={-1} autoComplete="off" />

                  {errorMessage && (
                    <div className="p-3.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <CodexFieldLabel icon={Building2} label="Company Name" required />
                      <input
                        type="text"
                        placeholder="e.g. CloudScale Tech"
                        {...register('company')}
                        className={errors.company ? codexInputErrorClass : codexInputBaseClass}
                      />
                      {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company.message}</p>}
                    </div>

                    <div>
                      <CodexFieldLabel icon={User} label="Contact Person Name" required />
                      <input
                        type="text"
                        placeholder="e.g. Jason Miller"
                        {...register('contact_person')}
                        className={errors.contact_person ? codexInputErrorClass : codexInputBaseClass}
                      />
                      {errors.contact_person && <p className="text-xs text-red-500 mt-1">{errors.contact_person.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <CodexFieldLabel icon={Mail} label="Work Email" required />
                      <input
                        type="email"
                        placeholder="jmiller@cloudscale.com"
                        {...register('email')}
                        className={errors.email ? codexInputErrorClass : codexInputBaseClass}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <CodexFieldLabel icon={Phone} label="Phone Number" required />
                      <input
                        type="tel"
                        placeholder="+1 (469) 555-0188"
                        {...register('phone')}
                        className={errors.phone ? codexInputErrorClass : codexInputBaseClass}
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <CodexFieldLabel icon={Briefcase} label="Roles Needed" required />
                      <input
                        type="text"
                        placeholder="e.g. Senior Java Microservices Dev"
                        {...register('roles_needed')}
                        className={errors.roles_needed ? codexInputErrorClass : codexInputBaseClass}
                      />
                      {errors.roles_needed && <p className="text-xs text-red-500 mt-1">{errors.roles_needed.message}</p>}
                    </div>

                    <div>
                      <CodexFieldLabel icon={Cpu} label="Target Tech Stack" required />
                      <input
                        type="text"
                        placeholder="e.g. Java, Spring Boot, Kafka, AWS"
                        {...register('tech_stack')}
                        className={errors.tech_stack ? codexInputErrorClass : codexInputBaseClass}
                      />
                      {errors.tech_stack && <p className="text-xs text-red-500 mt-1">{errors.tech_stack.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <CodexFieldLabel icon={Users} label="Headcount" required />
                      <select {...register('headcount')} className={codexInputBaseClass}>
                        <option value="1 Engineer">1 Engineer</option>
                        <option value="2-4 Engineers">2-4 Engineers</option>
                        <option value="5-10 Engineers">5-10 Engineers</option>
                        <option value="10+ Pod">10+ Dedicated Pod</option>
                      </select>
                    </div>

                    <div>
                      <CodexFieldLabel icon={Layers} label="Hiring Model" required />
                      <select {...register('hiring_model')} className={codexInputBaseClass}>
                        <option value="Contract to Hire">Contract to Hire</option>
                        <option value="Contract (W2/C2C)">Contract (W2 / C2C)</option>
                        <option value="Direct Hire Permanent">Direct Hire Permanent</option>
                        <option value="Embedded RPO Pod">Embedded RPO Pod</option>
                      </select>
                    </div>

                    <div>
                      <CodexFieldLabel icon={Clock} label="Hiring Timeline" required />
                      <select {...register('timeline')} className={codexInputBaseClass}>
                        <option value="Immediate (1-2 weeks)">Immediate (1-2 weeks)</option>
                        <option value="Within 30 Days">Within 30 Days</option>
                        <option value="Next Quarter">Next Quarter</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <CodexFieldLabel icon={MessageSquare} label="Additional Project Notes" />
                    <textarea
                      rows={3}
                      placeholder="Mention specific sprint deadlines, remote policies, or budget ranges..."
                      {...register('notes')}
                      className={codexInputBaseClass}
                    />
                  </div>

                  <div className="pt-1">
                    <CodexSubmitButton
                      isSubmitting={isSubmitting}
                      loadingText="Submitting Requisition..."
                      label="Request Pre-Screened Candidates"
                      icon={Users}
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Right 5 Columns: SLAs & Screening Standards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="p-8 rounded-3xl bg-navy-900 text-white shadow-xl">
                <div className="eyebrow text-orange-400">Our Service Standards</div>
                <h3 className="font-heading font-bold text-xl text-white mb-6">Staffing SLAs (SAMPLE)</h3>

                <div className="flex flex-col gap-4 text-xs sm:text-sm text-slate-300">
                  <div className="pb-3 border-b border-navy-800 flex justify-between items-center">
                    <span>First Shortlist Delivery</span>
                    <span className="font-bold text-orange-400">48 - 72 Hours</span>
                  </div>
                  <div className="pb-3 border-b border-navy-800 flex justify-between items-center">
                    <span>Candidate Interview-to-Offer</span>
                    <span className="font-bold text-blue-400">88%</span>
                  </div>
                  <div className="pb-3 border-b border-navy-800 flex justify-between items-center">
                    <span>Direct-Hire Replacement Window</span>
                    <span className="font-bold text-green-400">90 Days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Multi-State EOR Onboarding</span>
                    <span className="font-bold text-white">24 - 48 Hours</span>
                  </div>
                </div>
              </div>

              {/* Employer Testimonial (SAMPLE) */}
              <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-orange-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed mb-4">
                    "Most staffing agencies spam our engineering managers with 40 irrelevant resumes. Codex sent us 3 pre-vetted candidates who had already passed architecture screening, and we hired 2 within 10 days. Exceptional speed and precision."
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100">
                  <div className="font-heading font-bold text-sm text-navy-900">Jason Miller</div>
                  <div className="text-xs text-slate-400">VP of Engineering, CloudScale Systems (SAMPLE)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
