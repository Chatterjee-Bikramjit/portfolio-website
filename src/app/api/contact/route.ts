import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";

const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const MIN_FILL_TIME_MS = 3000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT.max;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendWithResend(data: { name: string; email: string; phone: string; message: string }) {
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  if (!to) throw new Error("CONTACT_TO_EMAIL is not set");
  const text = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "—"}\n\n${data.message}`;
  const html = `<h2>New portfolio enquiry</h2>
<p><strong>Name:</strong> ${escapeHtml(data.name)}<br><strong>Email:</strong> ${escapeHtml(data.email)}<br><strong>Phone:</strong> ${escapeHtml(data.phone || "—")}</p>
<p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: `Portfolio enquiry from ${data.name}`, text, html }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}`);
}

async function sendWithFormspree(data: { name: string; email: string; phone: string; message: string }) {
  const res = await fetch(`https://formspree.io/f/${process.env.FORMSPREE_FORM_ID}`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, _replyto: data.email, _subject: `Portfolio enquiry from ${data.name}` }),
  });
  if (!res.ok) throw new Error(`Formspree error ${res.status}`);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const elapsedMs = Number((body as { elapsedMs?: unknown })?.elapsedMs) || 0;
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors }, { status: 400 });
  }

  // Spam: honeypot filled or submitted implausibly fast → pretend success so bots learn nothing.
  if (parsed.data.company || elapsedMs < MIN_FILL_TIME_MS) {
    return NextResponse.json({ ok: true });
  }

  const data = { name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone, message: parsed.data.message };
  try {
    if (process.env.RESEND_API_KEY) await sendWithResend(data);
    else if (process.env.FORMSPREE_FORM_ID) await sendWithFormspree(data);
    else {
      console.error("[contact] No email provider configured. Set RESEND_API_KEY or FORMSPREE_FORM_ID.");
      return NextResponse.json({ error: "The contact form isn't connected yet. Please email me directly." }, { status: 503 });
    }
  } catch (err) {
    console.error("[contact] delivery failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Your message couldn't be sent right now. Please try again or email me directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
