import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.CONTACT_API_BASE_URL;
const TURNSTILE_SECRET_KEY =
  process.env.NODE_ENV === "production" ? process.env.TURNSTILE_SECRET_KEY : undefined;

const ALLOWED_PROJECT_TYPES = new Set([
  "Website / Web Platform",
  "Mobile App (iOS / Android)",
  "SaaS Product Engineering",
  "Autonomous AI Agents",
  "HotelOS Onboarding Demo",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory sliding-window rate limiter per IP (5 requests / 60s)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp =
      req.headers.get("cf-connecting-ip")?.trim() ||
      req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip")?.trim() ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { success: false, message: "Invalid content type." },
        { status: 415 }
      );
    }

    const body = (await req.json()) as Record<string, unknown>;

    // Honeypot check: if a bot fills the hidden `website` field, silently succeed
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: "Thank you for connecting with us! Our team will contact you soon." },
        { status: 201 }
      );
    }

    // Optional Cloudflare Turnstile verification when TURNSTILE_SECRET_KEY is configured
    if (TURNSTILE_SECRET_KEY) {
      const turnstileToken =
        typeof body.turnstileToken === "string" ? body.turnstileToken.trim() : "";
      if (!turnstileToken) {
        return NextResponse.json(
          { success: false, message: "Please complete the human verification challenge." },
          { status: 400 }
        );
      }

      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: TURNSTILE_SECRET_KEY,
            response: turnstileToken,
            ...(clientIp !== "unknown" ? { remoteip: clientIp } : {}),
          }),
        }
      );
      const verifyData = (await verifyRes.json().catch(() => null)) as {
        success?: boolean;
      } | null;
      if (!verifyRes.ok || !verifyData?.success) {
        return NextResponse.json(
          { success: false, message: "Verification failed. Please try again." },
          { status: 400 }
        );
      }
    }

    const rawProjectType = body.projectType;
    let projectType: string | string[];
    if (typeof rawProjectType === "string") {
      const trimmed = rawProjectType.trim();
      if (!ALLOWED_PROJECT_TYPES.has(trimmed)) {
        return NextResponse.json(
          { success: false, message: "Please select a valid project type." },
          { status: 400 }
        );
      }
      projectType = trimmed;
    } else if (
      Array.isArray(rawProjectType) &&
      rawProjectType.length > 0 &&
      rawProjectType.every((t) => typeof t === "string" && ALLOWED_PROJECT_TYPES.has(t.trim()))
    ) {
      projectType = rawProjectType.map((t) => (t as string).trim());
    } else {
      return NextResponse.json(
        { success: false, message: "Project type is required." },
        { status: 400 }
      );
    }

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { success: false, message: "Full name must be between 2 and 120 characters." },
        { status: 400 }
      );
    }

    const workEmail = typeof body.workEmail === "string" ? body.workEmail.trim() : "";
    if (!EMAIL_REGEX.test(workEmail) || workEmail.length > 254) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    const company = typeof body.company === "string" ? body.company.trim().slice(0, 120) : "";

    const projectScope = typeof body.projectScope === "string" ? body.projectScope.trim() : "";
    if (projectScope.length < 5 || projectScope.length > 5000) {
      return NextResponse.json(
        { success: false, message: "Project scope must be between 5 and 5000 characters." },
        { status: 400 }
      );
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10_000);

    try {
      const upstream = await fetch(`${BACKEND_BASE_URL}/api/v1/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType,
          fullName,
          workEmail,
          ...(company ? { company } : {}),
          projectScope,
        }),
        signal: controller.signal,
      });

      const data = (await upstream.json().catch(() => null)) as Record<string, unknown> | null;

      if (!upstream.ok) {
        return NextResponse.json(
          {
            success: false,
            message:
              typeof data?.message === "string"
                ? data.message
                : "Unable to submit your inquiry right now. Please try again.",
          },
          { status: upstream.status >= 400 && upstream.status < 500 ? upstream.status : 502 }
        );
      }

      return NextResponse.json(data, { status: 201 });
    } finally {
      clearTimeout(timeoutId);
    }
  } catch {
    return NextResponse.json(
      { success: false, message: "Service temporarily unavailable. Please try again shortly." },
      { status: 503 }
    );
  }
}
