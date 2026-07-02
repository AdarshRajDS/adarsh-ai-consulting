"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Captcha } from "./Captcha";
import { EmailInput } from "./EmailInput";
import {
  FormField,
  inputClassName,
  selectClassName,
  textareaClassName,
} from "./FormField";
import { assessmentSchema, type AssessmentFormData } from "@/lib/schemas";
import { MATURITY_QUESTIONS, calculateMaturityScore, getMaturityStage, type MaturityAnswers } from "@/lib/maturity";

const defaultMaturityAnswers = MATURITY_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = 3;
    return acc;
  },
  {} as Record<string, number>,
);

export function AssessmentForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AssessmentFormData>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      maturity_answers: defaultMaturityAnswers as AssessmentFormData["maturity_answers"],
      consultation_interest: "Maybe, send me the results first",
      meeting_format: "Google Meet",
      consent: undefined,
      website: "",
      captcha_token: "",
      email_verified: undefined,
      linkedin_url: "",
    },
  });

  const consultationInterest = watch("consultation_interest");
  const email = watch("email");

  const onSubmit = async (data: AssessmentFormData) => {
    setSubmitError("");

    const maturityScore = calculateMaturityScore(
      data.maturity_answers as MaturityAnswers,
    );
    const maturityStage = getMaturityStage(maturityScore);

    try {
      const response = await fetch("/api/lead-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          lead_type: "ai_maturity_assessment",
          captcha_token: captchaToken,
          email_verified: emailVerified,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error ?? "Submission failed. Please try again.");
        return;
      }

      const params = new URLSearchParams({
        score: String(maturityScore),
        stage: maturityStage,
        call: consultationInterest === "Yes, I want to schedule a call" ? "yes" : "no",
      });

      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setSubmitError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        {...register("website")}
        className="absolute -left-[9999px] opacity-0"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {/* Lead Details */}
      <fieldset className="space-y-6">
        <legend className="mb-2 text-lg font-semibold text-white">
          Your details
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <FormField label="Full name" required error={errors.full_name?.message}>
            <input {...register("full_name")} className={inputClassName} placeholder="Jane Smith" />
          </FormField>
          <FormField label="Work email" required error={errors.email?.message}>
            <EmailInput
              value={email ?? ""}
              onChange={(v) => setValue("email", v, { shouldValidate: true })}
              onVerifiedChange={(v) => {
                setEmailVerified(v);
                setValue("email_verified", v ? true : (undefined as unknown as true));
              }}
              placeholder="jane@company.com"
            />
          </FormField>
          <FormField label="Phone number" required error={errors.phone?.message}>
            <input {...register("phone")} type="tel" className={inputClassName} placeholder="+49 ..." />
          </FormField>
          <FormField label="Company name" required error={errors.company_name?.message}>
            <input {...register("company_name")} className={inputClassName} />
          </FormField>
          <FormField label="Job title" required error={errors.job_title?.message}>
            <input {...register("job_title")} className={inputClassName} />
          </FormField>
          <FormField
            label="Company website"
            required
            error={errors.company_website?.message}
            hint="Used to personalize your assessment summary"
          >
            <input {...register("company_website")} className={inputClassName} placeholder="company.com" />
          </FormField>
          <FormField label="LinkedIn profile URL" error={errors.linkedin_url?.message}>
            <input {...register("linkedin_url")} className={inputClassName} placeholder="https://linkedin.com/in/..." />
          </FormField>
          <FormField label="Country" required error={errors.country?.message}>
            <input {...register("country")} className={inputClassName} placeholder="Germany" />
          </FormField>
          <FormField label="Timezone" required error={errors.timezone?.message}>
            <input {...register("timezone")} className={inputClassName} placeholder="CET (UTC+1)" />
          </FormField>
          <FormField label="Preferred contact method" required error={errors.preferred_contact_method?.message}>
            <select {...register("preferred_contact_method")} className={selectClassName}>
              <option value="">Select...</option>
              <option value="Email">Email</option>
              <option value="Phone">Phone</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Google Meet">Google Meet</option>
            </select>
          </FormField>
        </div>
      </fieldset>

      {/* Company Profile */}
      <fieldset className="space-y-6">
        <legend className="mb-2 text-lg font-semibold text-white">
          Company profile
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <FormField label="Industry" required error={errors.industry?.message}>
            <input {...register("industry")} className={inputClassName} placeholder="Manufacturing, SaaS, etc." />
          </FormField>
          <FormField label="Company size" required error={errors.company_size?.message}>
            <select {...register("company_size")} className={selectClassName}>
              <option value="">Select...</option>
              <option value="1-10">1–10</option>
              <option value="11-50">11–50</option>
              <option value="51-200">51–200</option>
              <option value="201-1000">201–1,000</option>
              <option value="1000+">1,000+</option>
            </select>
          </FormField>
          <FormField label="Department / team" required error={errors.department?.message}>
            <input {...register("department")} className={inputClassName} placeholder="Operations, IT, Data, etc." />
          </FormField>
          <FormField label="Current AI usage" required error={errors.current_ai_usage?.message}>
            <select {...register("current_ai_usage")} className={selectClassName}>
              <option value="">Select...</option>
              <option value="Not using AI yet">Not using AI yet</option>
              <option value="Experimenting with tools">Experimenting with tools</option>
              <option value="Running pilots">Running pilots</option>
              <option value="Some production AI workflows">Some production AI workflows</option>
              <option value="Mature AI practice">Mature AI practice</option>
            </select>
          </FormField>
          <FormField label="Main goal" required error={errors.main_goal?.message} className="sm:col-span-2">
            <select {...register("main_goal")} className={selectClassName}>
              <option value="">Select...</option>
              <option value="Improve productivity">Improve productivity</option>
              <option value="Automate workflows">Automate workflows</option>
              <option value="Improve analytics and decisions">Improve analytics and decisions</option>
              <option value="Build internal knowledge assistant">Build internal knowledge assistant</option>
              <option value="Improve customer support">Improve customer support</option>
              <option value="Improve operations or supply chain">Improve operations or supply chain</option>
              <option value="Explore generative AI">Explore generative AI</option>
              <option value="Other">Other</option>
            </select>
          </FormField>
        </div>
      </fieldset>

      {/* Maturity Questions */}
      <fieldset className="space-y-6">
        <legend className="mb-2 text-lg font-semibold text-white">
          AI maturity questions
        </legend>
        <p className="text-sm text-slate-400">
          Rate each statement from 1 (strongly disagree) to 5 (strongly agree).
        </p>
        <div className="space-y-5">
          {MATURITY_QUESTIONS.map((question) => (
            <div
              key={question.id}
              className="rounded-xl border border-slate-700/40 bg-slate-800/20 p-4"
            >
              <p className="mb-3 text-sm text-slate-200">{question.label}</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <label
                    key={value}
                    className="flex flex-1 cursor-pointer flex-col items-center"
                  >
                    <input
                      type="radio"
                      value={value}
                      {...register(`maturity_answers.${question.id}`, {
                        valueAsNumber: true,
                      })}
                      className="sr-only peer"
                    />
                    <span className="flex h-10 w-full items-center justify-center rounded-lg border border-slate-600 bg-slate-900/60 text-sm text-slate-400 transition-all peer-checked:border-blue-500 peer-checked:bg-blue-600/20 peer-checked:text-blue-300 hover:border-slate-500">
                      {value}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      {/* Open Questions */}
      <fieldset className="space-y-6">
        <legend className="mb-2 text-lg font-semibold text-white">
          Tell us more
        </legend>
        <FormField
          label="What is the biggest AI opportunity in your organization?"
          required
          error={errors.biggest_opportunity?.message}
        >
          <textarea {...register("biggest_opportunity")} className={textareaClassName} rows={3} />
        </FormField>
        <FormField
          label="What is the biggest blocker?"
          required
          error={errors.biggest_blocker?.message}
        >
          <textarea {...register("biggest_blocker")} className={textareaClassName} rows={3} />
        </FormField>
        <FormField
          label="Which tools do you currently use?"
          required
          error={errors.tools_used?.message}
          hint="e.g. Microsoft 365, SharePoint, Teams, Google Workspace, HubSpot, Salesforce, SAP, Jira, Notion, Slack"
        >
          <input {...register("tools_used")} className={inputClassName} />
        </FormField>
        <FormField
          label="What would a successful AI project look like in the next 90 days?"
          required
          error={errors.success_in_90_days?.message}
        >
          <textarea {...register("success_in_90_days")} className={textareaClassName} rows={3} />
        </FormField>
      </fieldset>

      {/* Consultation Interest */}
      <fieldset className="space-y-6">
        <legend className="mb-2 text-lg font-semibold text-white">
          Consultation interest
        </legend>
        <FormField
          label="What kind of consultation are you looking for?"
          required
          error={errors.consultation_topic?.message}
        >
          <textarea
            {...register("consultation_topic")}
            className={textareaClassName}
            rows={3}
            placeholder="e.g. RAG system for internal docs, AI maturity review for our ops team, workflow automation for customer support..."
          />
        </FormField>
        <FormField
          label="Would you like to discuss your AI maturity results in a consultation call?"
          required
          error={errors.consultation_interest?.message}
        >
          <div className="space-y-2">
            {[
              "Yes, I want to schedule a call",
              "Maybe, send me the results first",
              "Not now",
            ].map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700/40 bg-slate-800/20 px-4 py-3 transition-colors hover:border-slate-600"
              >
                <input
                  type="radio"
                  value={option}
                  {...register("consultation_interest")}
                  className="h-4 w-4 border-slate-600 bg-slate-900 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-slate-200">{option}</span>
              </label>
            ))}
          </div>
        </FormField>

        {consultationInterest === "Yes, I want to schedule a call" && (
          <div className="grid gap-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-6 sm:grid-cols-2">
            <FormField label="Preferred date" required error={errors.preferred_date?.message}>
              <input {...register("preferred_date")} type="date" className={inputClassName} />
            </FormField>
            <FormField label="Preferred time" required error={errors.preferred_time?.message}>
              <input {...register("preferred_time")} type="time" className={inputClassName} />
            </FormField>
            <FormField label="Alternative time option" error={errors.alternative_time?.message}>
              <input {...register("alternative_time")} className={inputClassName} placeholder="e.g. Next Tuesday afternoon" />
            </FormField>
            <FormField label="Meeting format">
              <input {...register("meeting_format")} className={inputClassName} readOnly />
            </FormField>
          </div>
        )}
      </fieldset>

      {/* Consent & Security */}
      <div className="space-y-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-slate-300">
            I agree to be contacted about my assessment and consultation request.
            Your information will be used to prepare a personalized AI maturity
            summary and follow up about consultation options.
          </span>
        </label>
        {errors.consent && (
          <p className="text-sm text-red-400">{errors.consent.message}</p>
        )}

        <FormField label="Security verification" required error={errors.captcha_token?.message}>
          <Captcha
            onVerify={(token) => {
              setCaptchaToken(token);
              setValue("captcha_token", token);
            }}
            onExpire={() => {
              setCaptchaToken("");
              setValue("captcha_token", "");
            }}
          />
        </FormField>

        {errors.email_verified && (
          <p className="text-sm text-red-400">{errors.email_verified.message}</p>
        )}

        {submitError && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting || !captchaToken || !emailVerified}
          className="w-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-base font-medium text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {isSubmitting ? "Submitting..." : "Submit AI Maturity Assessment"}
        </button>
      </div>
    </form>
  );
}
