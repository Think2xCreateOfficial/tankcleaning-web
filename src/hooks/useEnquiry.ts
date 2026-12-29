"use client";

import { useCallback, useRef, useState } from "react";
import {
  prepareWhatsAppEnquiry,
  type BuiltWhatsAppEnquiry,
} from "@/lib/whatsapp";
import type { EnquiryPayload } from "@/types";

export type EnquiryStatus =
  | { state: "idle" }
  | { state: "ready_whatsapp"; result: BuiltWhatsAppEnquiry }
  | { state: "awaiting_configuration"; result: BuiltWhatsAppEnquiry }
  | { state: "rate_limited"; secondsRemaining: number };

const SUBMISSION_COOLDOWN_MS = 4000;

export function useEnquiry() {
  const [status, setStatus] = useState<EnquiryStatus>({ state: "idle" });
  const lastSubmittedAtRef = useRef<number>(0);

  const submitEnquiry = useCallback((payload: EnquiryPayload) => {
    const now = Date.now();
    const elapsed = now - lastSubmittedAtRef.current;

    if (lastSubmittedAtRef.current > 0 && elapsed < SUBMISSION_COOLDOWN_MS) {
      const secondsRemaining = Math.ceil(
        (SUBMISSION_COOLDOWN_MS - elapsed) / 1000
      );
      setStatus({ state: "rate_limited", secondsRemaining });
      return null;
    }

    lastSubmittedAtRef.current = now;
    const prepared = prepareWhatsAppEnquiry(payload);

    if (prepared.whatsappConfigured && prepared.url) {
      window.open(prepared.url, "_blank", "noopener,noreferrer");
      setStatus({ state: "ready_whatsapp", result: prepared });
    } else {
      setStatus({ state: "awaiting_configuration", result: prepared });
    }

    return prepared;
  }, []);

  const resetStatus = useCallback(() => {
    setStatus({ state: "idle" });
  }, []);

  return {
    status,
    submitEnquiry,
    resetStatus,
  };
}
