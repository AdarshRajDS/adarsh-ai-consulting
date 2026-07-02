import { z } from "zod";
import { MATURITY_QUESTIONS } from "./maturity";

const workEmailSchema = z
  .string()
  .min(1, "Work email is required")
  .email("Please enter a valid email address")
  .refine(
    (email) => !email.includes("+"),
    "Please use your primary work email address",
  );

const honeypotSchema = z.string().max(0, "Invalid submission");

const captchaSchema = z.string().min(1, "Please complete the security check");

const consentSchema = z.literal(true, {
  error: "You must agree to be contacted about your request",
});

const maturityAnswersShape = MATURITY_QUESTIONS.reduce(
  (acc, question) => {
    acc[question.id] = z
      .number({ error: "Please rate this statement" })
      .min(1)
      .max(5);
    return acc;
  },
  {} as Record<string, z.ZodNumber>,
);

export const assessmentSchema = z
  .object({
    full_name: z.string().min(2, "Full name is required"),
    email: workEmailSchema,
    phone: z.string().min(6, "Phone number is required"),
    company_name: z.string().min(2, "Company name is required"),
    job_title: z.string().min(2, "Job title is required"),
    company_website: z
      .string()
      .min(3, "Company website is required")
      .refine(
        (val) => {
          try {
            const url = new URL(val.startsWith("http") ? val : `https://${val}`);
            return !!url.hostname.includes(".");
          } catch {
            return false;
          }
        },
        "Please enter a valid company website",
      ),
    linkedin_url: z
      .string()
      .url("Please enter a valid LinkedIn URL")
      .optional()
      .or(z.literal("")),
    country: z.string().min(2, "Country/timezone is required"),
    timezone: z.string().min(2, "Timezone is required"),
    preferred_contact_method: z.enum([
      "Email",
      "Phone",
      "LinkedIn",
      "Google Meet",
    ]),
    industry: z.string().min(2, "Industry is required"),
    company_size: z.string().min(1, "Company size is required"),
    department: z.string().min(2, "Department/team is required"),
    current_ai_usage: z.enum([
      "Not using AI yet",
      "Experimenting with tools",
      "Running pilots",
      "Some production AI workflows",
      "Mature AI practice",
    ]),
    main_goal: z.enum([
      "Improve productivity",
      "Automate workflows",
      "Improve analytics and decisions",
      "Build internal knowledge assistant",
      "Improve customer support",
      "Improve operations or supply chain",
      "Explore generative AI",
      "Other",
    ]),
    tools_used: z.string().min(2, "Please list tools you currently use"),
    maturity_answers: z.object(maturityAnswersShape),
    biggest_opportunity: z
      .string()
      .min(10, "Please describe your biggest AI opportunity"),
    biggest_blocker: z.string().min(10, "Please describe your biggest blocker"),
    success_in_90_days: z
      .string()
      .min(10, "Please describe what success looks like"),
    consultation_interest: z.enum([
      "Yes, I want to schedule a call",
      "Maybe, send me the results first",
      "Not now",
    ]),
    consultation_topic: z
      .string()
      .min(5, "Please describe what consultation you are looking for"),
    preferred_date: z.string().optional(),
    preferred_time: z.string().optional(),
    alternative_time: z.string().optional(),
    meeting_format: z.string().optional(),
    consent: consentSchema,
    website: honeypotSchema,
    captcha_token: captchaSchema,
    email_verified: z.literal(true, {
      error: "Please verify your work email before submitting",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.consultation_interest === "Yes, I want to schedule a call") {
      if (!data.preferred_date) {
        ctx.addIssue({
          code: "custom",
          message: "Preferred date is required",
          path: ["preferred_date"],
        });
      }
      if (!data.preferred_time) {
        ctx.addIssue({
          code: "custom",
          message: "Preferred time is required",
          path: ["preferred_time"],
        });
      }
    }
  });

export const contactSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  email: workEmailSchema,
  phone: z.string().min(6, "Phone number is required"),
  company_name: z.string().min(2, "Company name is required"),
  company_website: z
    .string()
    .min(3, "Company website is required")
    .refine(
      (val) => {
        try {
          const url = new URL(val.startsWith("http") ? val : `https://${val}`);
          return !!url.hostname.includes(".");
        } catch {
          return false;
        }
      },
      "Please enter a valid company website",
    ),
  message: z.string().min(10, "Please include a message"),
  consultation_topic: z
    .string()
    .min(5, "Please describe what consultation you are looking for"),
  preferred_time: z.string().min(3, "Preferred consultation time is required"),
  consent: consentSchema,
  website: honeypotSchema,
  captcha_token: captchaSchema,
  email_verified: z.literal(true, {
    error: "Please verify your work email before submitting",
  }),
});

export const checklistSchema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: workEmailSchema,
  company_name: z.string().min(2, "Company name is required"),
  company_website: z
    .string()
    .min(3, "Company website is required")
    .refine(
      (val) => {
        try {
          const url = new URL(val.startsWith("http") ? val : `https://${val}`);
          return !!url.hostname.includes(".");
        } catch {
          return false;
        }
      },
      "Please enter a valid company website",
    ),
  consent: consentSchema,
  website: honeypotSchema,
  captcha_token: captchaSchema,
  email_verified: z.literal(true, {
    error: "Please verify your work email before submitting",
  }),
});

export type AssessmentFormData = z.infer<typeof assessmentSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
export type ChecklistFormData = z.infer<typeof checklistSchema>;
