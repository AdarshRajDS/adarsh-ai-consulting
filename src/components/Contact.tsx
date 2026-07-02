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
  textareaClassName,
} from "./FormField";
import { contactSchema, type ContactFormData } from "@/lib/schemas";

export function Contact() {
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
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      website: "",
      captcha_token: "",
      email_verified: undefined,
    },
  });

  const email = watch("email");

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError("");

    try {
      const response = await fetch("/api/lead-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          lead_type: "consultation_request",
          captcha_token: captchaToken,
          email_verified: emailVerified,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error ?? "Submission failed. Please try again.");
        return;
      }

      router.push("/thank-you?call=yes&type=consultation");
    } catch {
      setSubmitError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <section id="contact" className="border-t border-slate-800/60 bg-slate-900/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to identify your best AI opportunities?
          </h2>
          <p className="mb-8 text-lg text-slate-400">
            Complete the AI Maturity Assessment or request a consultation call
            directly.
          </p>
          <div className="mb-12 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#assessment"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 font-medium text-white shadow-lg shadow-blue-500/25"
            >
              Complete the AI Maturity Assessment
            </a>
          </div>
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-700/50 bg-slate-800/20 p-6 sm:p-10">
          <h3 className="mb-6 text-xl font-semibold text-white">
            Request a consultation call
          </h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <input
              type="text"
              {...register("website")}
              className="absolute -left-[9999px] opacity-0"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Full name" required error={errors.full_name?.message}>
                <input {...register("full_name")} className={inputClassName} />
              </FormField>
              <FormField label="Work email" required error={errors.email?.message}>
                <EmailInput
                  value={email ?? ""}
                  onChange={(v) => setValue("email", v, { shouldValidate: true })}
                  onVerifiedChange={(v) => {
                    setEmailVerified(v);
                    setValue("email_verified", v ? true : (undefined as unknown as true));
                  }}
                />
              </FormField>
              <FormField label="Phone number" required error={errors.phone?.message}>
                <input {...register("phone")} type="tel" className={inputClassName} />
              </FormField>
              <FormField label="Company" required error={errors.company_name?.message}>
                <input {...register("company_name")} className={inputClassName} />
              </FormField>
            </div>

            <FormField label="Company website" required error={errors.company_website?.message}>
              <input {...register("company_website")} className={inputClassName} placeholder="company.com" />
            </FormField>

            <FormField
              label="What kind of consultation are you looking for?"
              required
              error={errors.consultation_topic?.message}
            >
              <textarea
                {...register("consultation_topic")}
                className={textareaClassName}
                rows={3}
                placeholder="Describe your AI goals, challenges, or specific areas where you need help..."
              />
            </FormField>

            <FormField label="Message" required error={errors.message?.message}>
              <textarea {...register("message")} className={textareaClassName} rows={4} />
            </FormField>

            <FormField
              label="Preferred consultation time"
              required
              error={errors.preferred_time?.message}
            >
              <input
                {...register("preferred_time")}
                className={inputClassName}
                placeholder="e.g. Weekdays 2–4 PM CET"
              />
            </FormField>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-600"
              />
              <span className="text-sm text-slate-300">
                I agree to be contacted about my consultation request.
              </span>
            </label>
            {errors.consent && (
              <p className="text-sm text-red-400">{errors.consent.message}</p>
            )}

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

            {submitError && (
              <p className="text-sm text-red-400">{submitError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !captchaToken || !emailVerified}
              className="w-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 font-medium text-white shadow-lg shadow-blue-500/25 disabled:opacity-50 sm:w-auto"
            >
              {isSubmitting ? "Submitting..." : "Request Consultation"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
