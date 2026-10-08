import { z } from "zod";
import type { LeadPayload } from "../types";

/** Contact capture validation shared by quote / booking / contact forms. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s().-]{6,}$/, "Enter a valid phone number")
    .refine((v) => v.replace(/\D/g, "").length >= 7, "Enter a valid phone number"),
  email: z
    .string()
    .trim()
    .refine((v) => v === "" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), "Enter a valid email address"),
});

export type ContactValues = z.infer<typeof contactSchema>;

/**
 * Lead transport abstraction. Today it resolves locally (demo).
 * Tomorrow: point LEAD_ENDPOINT at a serverless proxy that holds CRM credentials.
 * API keys are NEVER stored client-side.
 */
const LEAD_ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT as string | undefined;

let lastSubmitAt = 0;
const DUPLICATE_WINDOW_MS = 4000;

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean; ref: string }> {
  // Duplicate-submission guard.
  const now = Date.now();
  if (now - lastSubmitAt < DUPLICATE_WINDOW_MS) {
    return { ok: false, ref: "" };
  }
  lastSubmitAt = now;

  if (LEAD_ENDPOINT) {
    const res = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("lead-rejected");
    const data = (await res.json()) as { ref?: string };
    return { ok: true, ref: data.ref ?? makeRef() };
  }

  // Demo mode: simulate latency, succeed without claiming anything real.
  await new Promise((r) => setTimeout(r, 700));
  return { ok: true, ref: makeRef() };
}

function makeRef(): string {
  return `JB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

/**
 * Photo/file transport abstraction (Phase 4A.3).
 * DEMO MODE: files are NOT uploaded anywhere — only the filename is recorded so
 * the UI can honestly say "photo selected, not uploaded". The UI must label this
 * as demo functionality and never claim a real upload occurred.
 * FUTURE: implement an MultipartLeadUploader that POSTs FormData to a serverless
 * proxy (presigned URL or direct multipart). Endpoint + credentials live only in
 * the proxy, never client-side.
 */
export interface FileUploader {
  /** Returns false when running in demo mode (no bytes leave the browser). */
  readonly isReal: boolean;
  upload(file: File, ref: string): Promise<{ ok: boolean; url?: string }>;
}

class DemoNoopUploader implements FileUploader {
  readonly isReal = false;
  async upload(_file: File, _ref: string): Promise<{ ok: boolean }> {
    // Intentionally does nothing: no network call, no storage, no fake success.
    return { ok: false };
  }
}

export const fileUploader: FileUploader = new DemoNoopUploader();
