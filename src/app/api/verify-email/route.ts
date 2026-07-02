import { NextRequest, NextResponse } from "next/server";
import { verifyEmailDomain } from "@/lib/email-verifier";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        { valid: false, reason: "Email is required." },
        { status: 400 },
      );
    }

    const result = await verifyEmailDomain(email);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Email verification error:", error);
    return NextResponse.json(
      { valid: false, reason: "Email verification failed. Please try again." },
      { status: 500 },
    );
  }
}
