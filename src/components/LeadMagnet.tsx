"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Captcha } from "./Captcha";
import { EmailInput } from "./EmailInput";
import { FormField, inputClassName } from "./FormField";
import { checklistSchema, type ChecklistFormData } from "@/lib/schemas";

export function LeadMagnet() {
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ChecklistFormData>({
    resolver: zodResolver(checklistSchema),
    defaultValues: {
      website: "",
      captcha_token: "",
      email_verified: undefined,
    },
  });

  const email = watch("email");

  const onSubmit = async (data: ChecklistFormData) => {
    setSubmitError("");

    try {
      const response = await fetch("/api/lead-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          lead_type: "checklist",
          captcha_token: captchaToken,
          email_verified: emailVerified,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error ?? "Submission failed. Please try again.");
        return;
      }

      setSuccess(true);
    } catch {
      setSubmitError("An unexpected error occurred. Please try again.");
    }
  };

  if (success) {
    return (
      <section className="border-y border-slate-800/60 bg-gradient-to-r from-blue-900/20 to-violet-900/20 py-20">
        <div className="mx-auto max-w-2xl px-6 text-center lg:px-8">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8">
            <h3 className="mb-2 text-xl font-semibold text-white">
              Checklist request received!
            </h3>
            <p className="text-slate-300">
              You will receive the AI Maturity Checklist by email shortly.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-y border-slate-800/60 bg-gradient-to-r from-blue-900/20 to-violet-900/20 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">
              Free AI Maturity Checklist
            </h2>
            <p className="text-lg text-slate-300">
              Get a practical checklist to evaluate your organization&apos;s readiness
              across data, people, tools, governance, and implementation.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6 space-y-4"
            noValidate
          >
            <input
              type="text"
              {...register("website")}
              className="absolute -left-[9999px] opacity-0"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <FormField label="Name" required error={errors.full_name?.message}>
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
            <FormField label="Company" required error={errors.company_name?.message}>
              <input {...register("company_name")} className={inputClassName} />
            </FormField>
            <FormField label="Company website" required error={errors.company_website?.message}>
              <input {...register("company_website")} className={inputClassName} placeholder="company.com" />
            </FormField>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-600"
              />
              <span className="text-sm text-slate-300">
                I agree to receive the checklist and related communications.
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
              className="w-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-medium text-white transition-all hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Get the Checklist"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
