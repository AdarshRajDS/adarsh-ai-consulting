"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface EmailInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onChange: (value: string) => void;
  onVerifiedChange: (verified: boolean) => void;
  error?: string;
}

type VerificationStatus = "idle" | "checking" | "valid" | "invalid";

export function EmailInput({
  value,
  onChange,
  onVerifiedChange,
  error,
  className,
  ...props
}: EmailInputProps) {
  const [status, setStatus] = useState<VerificationStatus>("idle");
  const [message, setMessage] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetVerification = useCallback(() => {
    setStatus("idle");
    setMessage("");
    onVerifiedChange(false);
  }, [onVerifiedChange]);

  const verifyEmail = useCallback(
    async (email: string) => {
      if (!email || !email.includes("@")) {
        resetVerification();
        return;
      }

      setStatus("checking");
      setMessage("Verifying email...");

      try {
        const response = await fetch("/api/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });

        const result = (await response.json()) as {
          valid: boolean;
          reason?: string;
          isWorkEmail?: boolean;
        };

        if (result.valid) {
          setStatus("valid");
          setMessage(
            result.isWorkEmail
              ? "Work email verified"
              : "Email verified (personal email detected — work email preferred)",
          );
          onVerifiedChange(true);
        } else {
          setStatus("invalid");
          setMessage(result.reason ?? "Invalid email address");
          onVerifiedChange(false);
        }
      } catch {
        setStatus("invalid");
        setMessage("Could not verify email. Please try again.");
        onVerifiedChange(false);
      }
    },
    [onVerifiedChange, resetVerification],
  );

  const handleChange = (nextValue: string) => {
    onChange(nextValue);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!nextValue) {
      resetVerification();
      return;
    }

    debounceRef.current = setTimeout(() => {
      verifyEmail(nextValue);
    }, 600);
  };

  const statusColors = {
    idle: "text-slate-400",
    checking: "text-blue-400",
    valid: "text-emerald-400",
    invalid: "text-red-400",
  };

  return (
    <div>
      <input
        type="email"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className={cn(
          "w-full rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20",
          status === "invalid" && "border-red-500/50",
          status === "valid" && "border-emerald-500/50",
          className,
        )}
        {...props}
      />
      {message && (
        <p className={cn("mt-1.5 text-sm", statusColors[status])}>{message}</p>
      )}
      {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
    </div>
  );
}
