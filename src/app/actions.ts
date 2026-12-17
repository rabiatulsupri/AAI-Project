"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import {
  emptyFormState,
  validateRequest,
  type FormState,
} from "@/lib/validation";

export async function submitRequest(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const input: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") input[key] = value;
  }

  // Rule 8: honeypot first. A filled hidden field means a bot — save
  // nothing and reveal nothing.
  const honeypot =
    typeof input.company_website === "string" ? input.company_website.trim() : "";
  if (honeypot !== "") {
    return emptyFormState();
  }

  const { errors, values } = validateRequest(input);
  if (Object.keys(errors).length > 0) {
    // Rule 6: all or nothing — save nothing, keep what was typed.
    return { values, errors };
  }

  try {
    await getDb().requests.create({
      data: {
        requester_name: values.requester_name,
        requester_email: values.requester_email,
        organisation: values.organisation,
        preferred_topic: values.preferred_topic,
        format: values.format,
        preferred_date: new Date(`${values.preferred_date}T00:00:00`),
        attendees: Number(values.attendees),
        notes: values.notes === "" ? null : values.notes,
      },
    });
  } catch {
    // Rule 11: one friendly message, never technical details.
    return { values, errors: {}, message: "Something went wrong. Please try again." };
  }

  // Rule 7: the thank-you page shows the just-saved summary. Carried in a
  // short-lived, path-scoped cookie so the URL never carries an id or data.
  const store = await cookies();
  store.set(
    "last_request",
    JSON.stringify({
      organisation: values.organisation,
      preferred_topic: values.preferred_topic,
      format: values.format,
      preferred_date: values.preferred_date,
      attendees: values.attendees,
    }),
    { httpOnly: true, sameSite: "lax", path: "/thank-you", maxAge: 60 },
  );

  redirect("/thank-you");
}
