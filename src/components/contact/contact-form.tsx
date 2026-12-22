"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useId, useState } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

const MIN_FILL_TIME_MS = 3000;
const timeOnPageMs = () => Math.round(performance.now());

const inputCls =
  "block w-full rounded-2xl border bg-surface-2 px-4 py-3 text-base text-heading placeholder:text-muted/80 transition-[border-color,box-shadow] duration-200 outline-none focus:border-accent focus:ring-4 focus:ring-accent/20";

function Field({
  id,
  label,
  optional,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: FieldError;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-heading">
        {label}
        {optional ? <span className="ml-1 font-normal text-muted">(optional)</span> : <span className="ml-0.5 text-accent-ink" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-[#B3261E] dark:text-[#FFB4AB]">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const uid = useId();
  const ids = { name: `${uid}-name`, email: `${uid}-email`, phone: `${uid}-phone`, message: `${uid}-message` };
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "", company: "" },
    mode: "onTouched",
  });

  const onSubmit = async ({ company, ...values }: ContactInput) => {
    setStatus({ kind: "idle" });
    // Honeypot filled or submitted instantly → almost certainly a bot: show success, send nothing.
    if (company || timeOnPageMs() < MIN_FILL_TIME_MS) {
      reset();
      setStatus({ kind: "success" });
      return;
    }
    if (!site.contact.formspreeId) {
      setStatus({ kind: "error", message: "The contact form isn't connected yet. Please email me directly:" });
      return;
    }
    try {
      const res = await fetch(`https://formspree.io/f/${site.contact.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, _replyto: values.email, _subject: `Portfolio enquiry from ${values.name}`, _gotcha: "" }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { errors?: { field?: string; message?: string }[] };
        data.errors?.forEach((e) => {
          if (e.field && e.field in ids && e.message) setError(e.field as keyof typeof ids, { message: e.message });
        });
        setStatus({ kind: "error", message: "Your message couldn't be sent right now. Please try again or email me directly:" });
        return;
      }
      reset();
      setStatus({ kind: "success" });
    } catch {
      setStatus({ kind: "error", message: "Network error — please check your connection and try again." });
    }
  };

  const describedBy = (key: keyof typeof ids, hasHint = false) =>
    errors[key] ? `${ids[key]}-error` : hasHint ? `${ids[key]}-hint` : undefined;

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      aria-describedby={`${uid}-required`}
    >
      <p id={`${uid}-required`} className="text-sm text-muted">
        Fields marked <span className="text-accent-ink">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={ids.name} label="Full Name" error={errors.name}>
          <input
            id={ids.name}
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            aria-required="true"
            className={cn(inputCls, errors.name ? "border-[#B3261E] dark:border-[#FFB4AB]" : "border-line")}
            {...register("name")}
          />
        </Field>
        <Field id={ids.phone} label="Phone Number" optional error={errors.phone} hint="Include your country code, e.g. +91 or +1.">
          <input
            id={ids.phone}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone", true)}
            className={cn(inputCls, errors.phone ? "border-[#B3261E] dark:border-[#FFB4AB]" : "border-line")}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field id={ids.email} label="Email Address" error={errors.email}>
        <input
          id={ids.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email")}
          aria-required="true"
          className={cn(inputCls, errors.email ? "border-[#B3261E] dark:border-[#FFB4AB]" : "border-line")}
          {...register("email")}
        />
      </Field>

      <Field id={ids.message} label="Message" error={errors.message}>
        <textarea
          id={ids.message}
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          aria-required="true"
          className={cn(inputCls, "resize-y", errors.message ? "border-[#B3261E] dark:border-[#FFB4AB]" : "border-line")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: hidden from sighted users and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input id={`${uid}-company`} type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting} className="min-w-44">
          {isSubmitting ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          {isSubmitting ? "Sending…" : "Send Message"}
        </Button>
      </div>

      <div aria-live="polite" role="status">
        {status.kind === "success" && (
          <p className="flex items-start gap-2 rounded-2xl bg-accent-soft p-4 text-sm font-medium text-heading">
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />
            Thank you — your message has been sent. I&apos;ll get back to you soon.
          </p>
        )}
        {status.kind === "error" && (
          <p className="flex items-start gap-2 rounded-2xl border border-[#B3261E]/40 bg-[#B3261E]/10 p-4 text-sm font-medium text-heading dark:border-[#FFB4AB]/40">
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-[#B3261E] dark:text-[#FFB4AB]" aria-hidden="true" />
            <span>
              {status.message}{" "}
              <a href={`mailto:${site.contact.email}`} className="font-semibold text-accent-ink underline">
                {site.contact.email}
              </a>
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
