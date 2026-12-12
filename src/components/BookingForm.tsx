"use client";

import { useState } from "react";
import { FaCircleCheck, FaPaperPlane } from "react-icons/fa6";
import { site } from "@/config/site";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const times = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

type Status = "idle" | "sending" | "sent" | "error";

export default function BookingForm({ defaultService, defaultDentist }: { defaultService?: string; defaultDentist?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);

    // Demo mode: no endpoint configured, so just pretend it worked.
    if (!ENDPOINT) {
      await new Promise((r) => setTimeout(r, 700));
      setStatus("sent");
      return;
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center py-12 text-center">
        <FaCircleCheck className="h-14 w-14 text-brand" />
        <h2 className="mt-5 text-2xl font-bold">Request received!</h2>
        <p className="mt-2 max-w-md text-muted">
          Thank you. We will text or call you shortly to confirm your appointment.
          {!ENDPOINT && " (Demo mode: no message was actually sent.)"}
        </p>
        <button onClick={() => setStatus("idle")} className="btn-outline mt-8">
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">Full name</span>
        <input name="name" required className="field" placeholder="Juan Dela Cruz" autoComplete="name" />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Mobile number</span>
        <input name="mobile" required type="tel" className="field" placeholder="09XX XXX XXXX" autoComplete="tel" pattern="[0-9+ ]{10,15}" />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Email (optional)</span>
        <input name="email" type="email" className="field" placeholder="you@email.com" autoComplete="email" />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Service</span>
        <select name="service" required className="field" defaultValue={defaultService ?? ""}>
          <option value="" disabled>
            Choose a service
          </option>
          {site.services.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
          <option>Not sure yet / Check-up</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Preferred dentist</span>
        <select name="dentist" className="field" defaultValue={defaultDentist ?? "No preference"}>
          <option>No preference</option>
          {site.dentists.map((d) => (
            <option key={d.name}>{d.name}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Preferred date</span>
        <input name="date" type="date" required min={today} className="field" />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Preferred time</span>
        <select name="time" required className="field" defaultValue="">
          <option value="" disabled>
            Choose a time
          </option>
          {times.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium">Have you visited us before?</legend>
        <div className="flex gap-3">
          {["New patient", "Returning patient"].map((v, i) => (
            <label key={v} className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border border-line px-4 py-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-soft">
              <input type="radio" name="patientType" value={v} defaultChecked={i === 0} className="accent-[var(--color-brand)]" />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">Notes (optional)</span>
        <textarea name="notes" rows={4} className="field resize-none" placeholder="Tell us about any pain, concerns or your HMO provider." />
      </label>

      {status === "error" && (
        <p className="text-sm text-red-600 sm:col-span-2">
          Something went wrong sending your request. Please message us on Messenger or call {site.contact.phone}.
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
          <FaPaperPlane /> {status === "sending" ? "Sending..." : "Request appointment"}
        </button>
        <p className="mt-3 text-xs text-muted">This is a request, not a confirmed booking. We will contact you to confirm.</p>
      </div>
    </form>
  );
}
