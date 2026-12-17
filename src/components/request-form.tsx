"use client";

import { useActionState } from "react";
import { submitRequest } from "@/app/actions";
import { emptyFormState } from "@/lib/validation";
import { FormField } from "@/components/form-field";
import { FormatRadioCards } from "@/components/format-radio-cards";

const EXAMPLE_TOPICS =
  "Examples: Using AI safely, Phishing and email scams, Password and account safety, Protecting data and privacy, Safe use of social media.";

export function RequestForm() {
  const [state, formAction, pending] = useActionState(
    submitRequest,
    emptyFormState(),
  );

  return (
    <form action={formAction} className="mt-6 space-y-8">
      {state.message ? (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.message}
        </div>
      ) : null}

      <section className="space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
          About you
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="requester_name"
            name="requester_name"
            label="Contact person"
            required
            placeholder="e.g. Aisyah Rahman"
            defaultValue={state.values.requester_name}
            error={state.errors.requester_name}
          />
          <FormField
            id="requester_email"
            name="requester_email"
            label="Email"
            required
            type="email"
            placeholder="name@example.com"
            defaultValue={state.values.requester_email}
            error={state.errors.requester_email}
          />
        </div>
        <FormField
          id="organisation"
          name="organisation"
          label="School or company"
          required
          placeholder="e.g. Bright Future School"
          defaultValue={state.values.organisation}
          error={state.errors.organisation}
        />
      </section>

      <section className="space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
          The session
        </p>
        <FormField
          id="preferred_topic"
          name="preferred_topic"
          label="Preferred topic"
          required
          placeholder="e.g. Phishing and email scams"
          helper={EXAMPLE_TOPICS}
          defaultValue={state.values.preferred_topic}
          error={state.errors.preferred_topic}
        />
        <FormatRadioCards
          defaultValue={state.values.format}
          error={state.errors.format}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {/* No browser min attribute: the real "today or later" check
              runs on the server (design §2 rule 3, AC-05). */}
          <FormField
            id="preferred_date"
            name="preferred_date"
            label="Preferred date"
            required
            type="date"
            defaultValue={state.values.preferred_date}
            error={state.errors.preferred_date}
          />
          <FormField
            id="attendees"
            name="attendees"
            label="Number of attendees"
            required
            type="number"
            placeholder="e.g. 25"
            helper="A number from 1 to 200."
            defaultValue={state.values.attendees}
            error={state.errors.attendees}
          />
        </div>
        <FormField
          id="notes"
          name="notes"
          label="Anything else we should know?"
          multiline
          placeholder="Short notes, for example the room or special needs."
          defaultValue={state.values.notes}
        />
      </section>

      {/* Honeypot: bots fill it, people never see it (design §2 rule 8). */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="border-t border-slate-200 pt-6">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600/40 disabled:opacity-60"
          >
            Send request
          </button>
          <p className="text-sm text-slate-500">
            You will see a thank you page after you send.
          </p>
        </div>
      </div>
    </form>
  );
}
