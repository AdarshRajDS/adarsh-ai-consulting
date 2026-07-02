import { NextRequest, NextResponse } from "next/server";
import { verifyCaptchaToken } from "@/lib/captcha";
import {
  calculateMaturityScore,
  getMaturityStage,
  type MaturityAnswers,
} from "@/lib/maturity";
import { verifyEmailDomain } from "@/lib/email-verifier";
import { normalizeUrl } from "@/lib/utils";

interface LeadPayload {
  source: string;
  lead_type: string;
  submitted_at: string;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  job_title: string;
  company_website: string;
  linkedin_url: string;
  country: string;
  timezone: string;
  preferred_contact_method: string;
  industry: string;
  company_size: string;
  department: string;
  current_ai_usage: string;
  main_goal: string;
  tools_used: string[];
  maturity_answers: MaturityAnswers;
  maturity_score: number;
  maturity_stage: string;
  biggest_opportunity: string;
  biggest_blocker: string;
  success_in_90_days: string;
  consultation_interest: string;
  consultation_topic: string;
  preferred_date: string;
  preferred_time: string;
  alternative_time: string;
  meeting_format: string;
  consent: boolean;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body.website) {
      return NextResponse.json({ success: true });
    }

    const captchaValid = await verifyCaptchaToken(body.captcha_token ?? "");
    if (!captchaValid) {
      return NextResponse.json(
        { error: "Security verification failed. Please try again." },
        { status: 400 },
      );
    }

    const emailResult = await verifyEmailDomain(body.email ?? "");
    if (!emailResult.valid) {
      return NextResponse.json(
        { error: emailResult.reason ?? "Invalid email address." },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.LANGDOCK_LEAD_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("LANGDOCK_LEAD_WEBHOOK_URL is not configured");
      return NextResponse.json(
        { error: "Lead submission is temporarily unavailable." },
        { status: 503 },
      );
    }

    const leadType = body.lead_type ?? "ai_maturity_assessment";
    let payload: LeadPayload;

    if (leadType === "ai_maturity_assessment") {
      const maturityAnswers = body.maturity_answers as MaturityAnswers;
      const maturityScore = calculateMaturityScore(maturityAnswers);
      const maturityStage = getMaturityStage(maturityScore);

      payload = {
        source: "ai-consulting-website",
        lead_type: "ai_maturity_assessment",
        submitted_at: new Date().toISOString(),
        full_name: body.full_name,
        email: body.email,
        phone: body.phone,
        company_name: body.company_name,
        job_title: body.job_title,
        company_website: normalizeUrl(body.company_website),
        linkedin_url: body.linkedin_url ?? "",
        country: body.country,
        timezone: body.timezone,
        preferred_contact_method: body.preferred_contact_method,
        industry: body.industry,
        company_size: body.company_size,
        department: body.department,
        current_ai_usage: body.current_ai_usage,
        main_goal: body.main_goal,
        tools_used: (body.tools_used ?? "")
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean),
        maturity_answers: maturityAnswers,
        maturity_score: maturityScore,
        maturity_stage: maturityStage,
        biggest_opportunity: body.biggest_opportunity,
        biggest_blocker: body.biggest_blocker,
        success_in_90_days: body.success_in_90_days,
        consultation_interest: body.consultation_interest,
        consultation_topic: body.consultation_topic,
        preferred_date: body.preferred_date ?? "",
        preferred_time: body.preferred_time ?? "",
        alternative_time: body.alternative_time ?? "",
        meeting_format: body.meeting_format ?? "Google Meet",
        consent: body.consent === true,
      };
    } else if (leadType === "consultation_request") {
      payload = {
        source: "ai-consulting-website",
        lead_type: "consultation_request",
        submitted_at: new Date().toISOString(),
        full_name: body.full_name,
        email: body.email,
        phone: body.phone,
        company_name: body.company_name,
        job_title: "",
        company_website: normalizeUrl(body.company_website),
        linkedin_url: "",
        country: "",
        timezone: "",
        preferred_contact_method: "Google Meet",
        industry: "",
        company_size: "",
        department: "",
        current_ai_usage: "",
        main_goal: "",
        tools_used: [],
        maturity_answers: {} as MaturityAnswers,
        maturity_score: 0,
        maturity_stage: "",
        biggest_opportunity: "",
        biggest_blocker: "",
        success_in_90_days: "",
        consultation_interest: "Yes, I want to schedule a call",
        consultation_topic: body.consultation_topic,
        preferred_date: "",
        preferred_time: body.preferred_time ?? "",
        alternative_time: "",
        meeting_format: "Google Meet",
        consent: body.consent === true,
        message: body.message,
      };
    } else if (leadType === "checklist") {
      payload = {
        source: "ai-consulting-website",
        lead_type: "checklist",
        submitted_at: new Date().toISOString(),
        full_name: body.full_name,
        email: body.email,
        phone: "",
        company_name: body.company_name,
        job_title: "",
        company_website: normalizeUrl(body.company_website),
        linkedin_url: "",
        country: "",
        timezone: "",
        preferred_contact_method: "Email",
        industry: "",
        company_size: "",
        department: "",
        current_ai_usage: "",
        main_goal: "",
        tools_used: [],
        maturity_answers: {} as MaturityAnswers,
        maturity_score: 0,
        maturity_stage: "",
        biggest_opportunity: "",
        biggest_blocker: "",
        success_in_90_days: "",
        consultation_interest: "Not now",
        consultation_topic: "AI Maturity Checklist download",
        preferred_date: "",
        preferred_time: "",
        alternative_time: "",
        meeting_format: "",
        consent: body.consent === true,
      };
    } else {
      return NextResponse.json({ error: "Invalid lead type." }, { status: 400 });
    }

    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!webhookResponse.ok) {
      console.error(
        "Webhook forwarding failed:",
        webhookResponse.status,
        await webhookResponse.text(),
      );
      return NextResponse.json(
        { error: "Failed to submit your request. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      maturity_score: payload.maturity_score,
      maturity_stage: payload.maturity_stage,
    });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 },
    );
  }
}
