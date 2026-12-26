"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { contact, host } from "@/lib/content";
import { emptyEnquiry, eventTimes, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { colomboToday } from "@/lib/booking-rules";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { DatePicker } from "@/components/ui/DatePicker";
import { Button } from "@/components/ui/Button";

const { form } = host;

const labelClass = "mb-2 block text-xs font-medium uppercase tracking-[0.08em] text-muted";
const inputClass =
  "w-full border border-ink/15 bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted transition-colors focus:border-olive focus:outline-none";

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-[#9a3b2a]">
      {message}
    </p>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && <span className="ml-1 normal-case tracking-normal text-muted-light">(optional)</span>}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const earliest = addDays(colomboToday(), form.noticeDays);

  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleSpace = (space: string) =>
    set("spaces", values.spaces.includes(space) ? values.spaces.filter((s) => s !== space) : [...values.spaces, space]);

  const isWorkshop = values.eventType === "Workshop";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next = validateEnquiry(values);
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ticketPrice: isWorkshop ? values.ticketPrice : "" }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="border border-ink/10 bg-[#fbfaf5] p-8 md:p-10">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-olive text-cream-text">
          <Check size={20} strokeWidth={2} />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-ink">{form.confirmTitle}</h3>
        <p className="mt-2 text-base leading-relaxed text-muted">{form.confirmBody}</p>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {form.confirmWhatsapp}{" "}
          <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-olive underline underline-offset-2">
            {contact.whatsappDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const describedBy = (key: keyof Enquiry) => (errors[key] ? `enquiry-${key}-error` : undefined);

  return (
    <form noValidate onSubmit={handleSubmit} className="border border-ink/10 bg-[#fbfaf5] p-6 md:p-10">
      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <Field id="enquiry-name" label="Name" error={errors.name}>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={inputClass}
          />
        </Field>
        <Field id="enquiry-company" label="Company or organisation" optional error={errors.company}>
          <input
            id="enquiry-company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field id="enquiry-email" label="Email" error={errors.email}>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={inputClass}
          />
        </Field>
        <Field id="enquiry-phone" label="Phone / WhatsApp" error={errors.phone}>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={inputClass}
          />
        </Field>

        <Field id="enquiry-eventType" label="Type of event" error={errors.eventType} className="sm:col-span-2">
          <CustomSelect
            id="enquiry-eventType"
            value={values.eventType}
            onChange={(v) => set("eventType", v)}
            placeholder="Choose the type of event"
            options={form.eventTypes.map((t) => ({ value: t, label: t }))}
          />
        </Field>

        <Field id="enquiry-date" label="Preferred date" error={errors.date}>
          <DatePicker id="enquiry-date" value={values.date} onChange={(v) => set("date", v)} min={earliest} />
        </Field>
        <Field id="enquiry-altDate" label="Second option" optional error={errors.altDate}>
          <DatePicker id="enquiry-altDate" value={values.altDate} onChange={(v) => set("altDate", v)} min={earliest} />
        </Field>
        <p className="-mt-3 text-xs leading-relaxed text-muted sm:col-span-2">
          We need at least two weeks&apos; notice, so the earliest date is two weeks from today.
        </p>

        <div className="sm:col-span-2">
          <p className={labelClass}>Start and end time</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <CustomSelect
                id="enquiry-startTime"
                value={values.startTime}
                onChange={(v) => set("startTime", v)}
                placeholder="Start"
                options={eventTimes.map((t) => ({ value: t, label: t }))}
              />
              <FieldError id="enquiry-startTime-error" message={errors.startTime} />
            </div>
            <div>
              <CustomSelect
                id="enquiry-endTime"
                value={values.endTime}
                onChange={(v) => set("endTime", v)}
                placeholder="End"
                options={eventTimes.map((t) => ({ value: t, label: t }))}
              />
              <FieldError id="enquiry-endTime-error" message={errors.endTime} />
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">Include your set-up and clearing time.</p>
        </div>

        <Field id="enquiry-guests" label="Number of guests" error={errors.guests} className={isWorkshop ? "" : "sm:col-span-2"}>
          <input
            id="enquiry-guests"
            type="number"
            inputMode="numeric"
            min={1}
            value={values.guests}
            onChange={(e) => set("guests", e.target.value)}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={describedBy("guests")}
            className={inputClass}
          />
        </Field>
        {isWorkshop && (
          <Field id="enquiry-ticketPrice" label="Ticket price" optional error={errors.ticketPrice}>
            <input
              id="enquiry-ticketPrice"
              type="text"
              placeholder="e.g. LKR 5,000"
              value={values.ticketPrice}
              onChange={(e) => set("ticketPrice", e.target.value)}
              className={inputClass}
            />
          </Field>
        )}

        <fieldset className="sm:col-span-2" aria-describedby={describedBy("spaces")}>
          <legend className={labelClass}>Spaces needed</legend>
          <div id="enquiry-spaces" tabIndex={-1} className="grid gap-2 outline-none sm:grid-cols-2">
            {form.spaceOptions.map((space) => {
              const checked = values.spaces.includes(space);
              return (
                <label
                  key={space}
                  className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-colors ${
                    checked ? "border-olive bg-olive/5 text-ink" : "border-ink/15 bg-cream text-ink hover:border-ink/30"
                  }`}
                >
                  <input type="checkbox" checked={checked} onChange={() => toggleSpace(space)} className="peer sr-only" />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive ${
                      checked ? "border-olive bg-olive text-cream-text" : "border-ink/30"
                    }`}
                  >
                    {checked && <Check size={12} strokeWidth={3} />}
                  </span>
                  {space}
                </label>
              );
            })}
          </div>
          <FieldError id="enquiry-spaces-error" message={errors.spaces} />
        </fieldset>

        <fieldset className="sm:col-span-2" aria-describedby={describedBy("catering")}>
          <legend className={labelClass}>Coffee and snacks for guests?</legend>
          <div id="enquiry-catering" tabIndex={-1} className="flex flex-wrap gap-2 outline-none">
            {form.cateringOptions.map((option) => {
              const checked = values.catering === option;
              return (
                <label
                  key={option}
                  className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive ${
                    checked ? "border-olive bg-olive text-cream-text" : "border-ink/15 bg-cream text-ink hover:border-ink/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="catering"
                    value={option}
                    checked={checked}
                    onChange={() => set("catering", option)}
                    className="sr-only"
                  />
                  {option}
                </label>
              );
            })}
          </div>
          <FieldError id="enquiry-catering-error" message={errors.catering} />
        </fieldset>

        <Field id="enquiry-notes" label="Anything else we should know" optional error={errors.notes} className="sm:col-span-2">
          <textarea
            id="enquiry-notes"
            rows={4}
            value={values.notes}
            onChange={(e) => set("notes", e.target.value)}
            className={`${inputClass} resize-y`}
          />
        </Field>
      </div>

      {status === "failed" && (
        <div role="alert" className="mt-6 flex flex-col gap-3 border border-[#9a3b2a]/30 bg-[#9a3b2a]/5 p-4 text-sm leading-relaxed text-ink sm:flex-row sm:items-center sm:justify-between">
          <p>{form.error}</p>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 font-medium text-olive underline underline-offset-2"
          >
            <MessageCircle size={16} strokeWidth={1.75} />
            {contact.whatsappDisplay}
          </a>
        </div>
      )}

      <div className="mt-8">
        <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto sm:px-10">
          {status === "sending" ? form.submitting : form.submit}
        </Button>
      </div>
    </form>
  );
}
