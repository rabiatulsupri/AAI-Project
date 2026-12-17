// Server-side validation rules for the session request form.
// Rules 1–5 of docs/specs/02-design.md §2, as plain functions shared by
// the server action and the automated checks in tests/validation.test.ts.

export const FORMAT_VALUES = ["In person", "Online"] as const;

export type FieldName =
  | "requester_name"
  | "requester_email"
  | "organisation"
  | "preferred_topic"
  | "format"
  | "preferred_date"
  | "attendees";

export type FieldValues = Record<FieldName, string> & { notes: string };

export type FieldErrors = Partial<Record<FieldName, string>>;

// What the server action returns to useActionState: the typed values (so the
// form keeps them), per-field errors, and an optional top-level message.
export type FormState = {
  values: FieldValues;
  errors: FieldErrors;
  message?: string;
};

export function emptyFormState(): FormState {
  return {
    values: {
      requester_name: "",
      requester_email: "",
      organisation: "",
      preferred_topic: "",
      format: "",
      preferred_date: "",
      attendees: "",
      notes: "",
    },
    errors: {},
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function serverTodayString(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function validateRequest(
  input: Record<string, unknown>,
  today: string = serverTodayString(),
): { errors: FieldErrors; values: FieldValues } {
  const read = (key: string): string =>
    typeof input[key] === "string" ? (input[key] as string).trim() : "";

  const values: FieldValues = {
    requester_name: read("requester_name"),
    requester_email: read("requester_email"),
    organisation: read("organisation"),
    preferred_topic: read("preferred_topic"),
    format: read("format"),
    preferred_date: read("preferred_date"),
    attendees: read("attendees"),
    notes: read("notes"),
  };

  const errors: FieldErrors = {};

  // Rule 1: every field required except notes.
  const requiredMessages: Array<[FieldName, string]> = [
    ["requester_name", "Please enter the contact person's name."],
    ["requester_email", "Please enter an email address."],
    ["organisation", "Please enter the school or company name."],
    ["preferred_topic", "Please enter the topic you would like."],
    ["format", "Please choose In person or Online."],
    ["preferred_date", "Please choose a preferred date."],
    ["attendees", "Please enter a whole number from 1 to 200."],
  ];
  for (const [field, message] of requiredMessages) {
    if (values[field] === "") errors[field] = message;
  }

  // Rule 2: the email must look like an email address.
  if (values.requester_email !== "" && !EMAIL_PATTERN.test(values.requester_email)) {
    errors.requester_email =
      "Please enter an email address that looks like name@example.com.";
  }

  // Rule 3: the preferred date is the server's today or later.
  if (values.preferred_date !== "") {
    if (!isIsoDate(values.preferred_date)) {
      errors.preferred_date = "Please enter the date as year-month-day.";
    } else if (values.preferred_date < today) {
      // ISO YYYY-MM-DD strings compare correctly as plain strings.
      errors.preferred_date = "The date must be today or later.";
    }
  }

  // Rule 4: attendees is a whole number from 1 to 200.
  if (values.attendees !== "") {
    if (!/^\d+$/.test(values.attendees)) {
      errors.attendees = "Please enter a whole number from 1 to 200.";
    } else {
      const count = Number(values.attendees);
      if (count < 1 || count > 200) {
        errors.attendees = "The number of attendees must be from 1 to 200.";
      }
    }
  }

  // Rule 5: format is exactly one of the two fixed values.
  if (
    values.format !== "" &&
    !(FORMAT_VALUES as readonly string[]).includes(values.format)
  ) {
    errors.format = "Please choose In person or Online.";
  }

  return { errors, values };
}
