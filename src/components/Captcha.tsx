"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { useCallback, useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";

interface CaptchaProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  className?: string;
}

function DevCaptcha({
  onVerify,
  className,
}: {
  onVerify: (token: string) => void;
  className?: string;
}) {
  const [answer, setAnswer] = useState("");
  const [operands, setOperands] = useState<{ a: number; b: number } | null>(
    null,
  );

  useEffect(() => {
    setOperands({
      a: Math.floor(Math.random() * 8) + 2,
      b: Math.floor(Math.random() * 8) + 2,
    });
  }, []);

  const handleVerify = () => {
    if (!operands) return;
    if (parseInt(answer, 10) === operands.a + operands.b) {
      onVerify(`dev-captcha-${Date.now()}`);
    }
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-slate-700 bg-slate-800/50 p-4",
        className,
      )}
    >
      {operands ? (
        <>
          <p className="mb-2 text-sm text-slate-300">
            Development security check: What is {operands.a} + {operands.b}?
          </p>
          <div className="flex gap-2">
            <input
              type="number"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-24 rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white"
              placeholder="?"
            />
            <button
              type="button"
              onClick={handleVerify}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
            >
              Verify
            </button>
          </div>
        </>
      ) : (
        <p className="text-sm text-slate-400">Loading security check...</p>
      )}
    </div>
  );
}

export function Captcha({ onVerify, onExpire, className }: CaptchaProps) {
  const id = useId();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleVerify = useCallback(
    (token: string) => {
      onVerify(token);
    },
    [onVerify],
  );

  if (!mounted) {
    return (
      <div
        className={cn(
          "rounded-xl border border-slate-700 bg-slate-800/50 p-4",
          className,
        )}
      >
        <p className="text-sm text-slate-400">Loading security check...</p>
      </div>
    );
  }

  if (!siteKey) {
    return <DevCaptcha onVerify={handleVerify} className={className} />;
  }

  return (
    <div className={className}>
      <Turnstile
        id={id}
        siteKey={siteKey}
        onSuccess={handleVerify}
        onExpire={() => onExpire?.()}
        options={{
          theme: "dark",
          size: "normal",
        }}
      />
    </div>
  );
}
