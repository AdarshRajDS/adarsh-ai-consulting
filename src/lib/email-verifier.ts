import { promises as dns } from "dns";

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "throwaway.email",
  "yopmail.com",
  "10minutemail.com",
  "trashmail.com",
  "fakeinbox.com",
  "sharklasers.com",
  "getnada.com",
  "maildrop.cc",
  "dispostable.com",
  "temp-mail.org",
  "emailondeck.com",
]);

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "icloud.com",
  "protonmail.com",
  "proton.me",
  "aol.com",
  "gmx.com",
  "gmx.de",
  "web.de",
  "t-online.de",
]);

export interface EmailVerificationResult {
  valid: boolean;
  reason?: string;
  isWorkEmail?: boolean;
  hasMxRecords?: boolean;
}

export function validateEmailFormat(email: string): boolean {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return pattern.test(email.trim().toLowerCase());
}

export function getEmailDomain(email: string): string {
  return email.trim().toLowerCase().split("@")[1] ?? "";
}

export function isDisposableEmail(email: string): boolean {
  const domain = getEmailDomain(email);
  return DISPOSABLE_DOMAINS.has(domain);
}

export function isFreeEmailProvider(email: string): boolean {
  const domain = getEmailDomain(email);
  return FREE_EMAIL_DOMAINS.has(domain);
}

export async function verifyEmailDomain(
  email: string,
): Promise<EmailVerificationResult> {
  const normalized = email.trim().toLowerCase();

  if (!validateEmailFormat(normalized)) {
    return { valid: false, reason: "Please enter a valid email address." };
  }

  if (isDisposableEmail(normalized)) {
    return {
      valid: false,
      reason: "Disposable email addresses are not accepted. Please use a work email.",
    };
  }

  const domain = getEmailDomain(normalized);
  const isWorkEmail = !isFreeEmailProvider(normalized);

  try {
    const mxRecords = await dns.resolveMx(domain);
    const hasMxRecords = mxRecords.length > 0;

    if (!hasMxRecords) {
      return {
        valid: false,
        reason: "This email domain does not appear to accept mail. Please check for typos.",
        isWorkEmail,
        hasMxRecords: false,
      };
    }

    return {
      valid: true,
      isWorkEmail,
      hasMxRecords: true,
    };
  } catch {
    return {
      valid: false,
      reason:
        "We could not verify this email domain. Please use a valid work email address.",
      isWorkEmail,
      hasMxRecords: false,
    };
  }
}
