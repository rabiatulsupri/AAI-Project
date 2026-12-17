import { Suspense } from "react";
import { cookies } from "next/headers";
import Link from "next/link";

type RequestSummary = {
  organisation: string;
  preferred_topic: string;
  format: string;
  preferred_date: string;
  attendees: string;
};

async function readSummary(): Promise<RequestSummary | null> {
  const raw = (await cookies()).get("last_request")?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as RequestSummary;
    if (
      typeof parsed?.organisation === "string" &&
      typeof parsed?.preferred_topic === "string" &&
      typeof parsed?.format === "string" &&
      typeof parsed?.preferred_date === "string" &&
      typeof parsed?.attendees === "string"
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

async function SummaryRows() {
  const summary = await readSummary();
  if (!summary) return null;

  const rows: Array<[string, string]> = [
    ["Organisation", summary.organisation],
    ["Topic", summary.preferred_topic],
    ["Format", summary.format],
    ["Preferred date", summary.preferred_date],
    ["Attendees", summary.attendees],
  ];

  return (
    <dl className="mt-6 border-t border-slate-200">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex justify-between gap-4 border-b border-slate-100 py-2.5 text-sm"
        >
          <dt className="font-semibold text-slate-500">{label}</dt>
          <dd className="text-right font-medium text-slate-900">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Request received
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you. We will get back to you by email.
        </p>

        {/* The summary is per-request (cookie), so it streams inside Suspense. */}
        <Suspense fallback={null}>
          <SummaryRows />
        </Suspense>

        <p className="mt-6">
          <Link
            href="/"
            className="font-semibold text-teal-700 hover:text-teal-800 hover:underline"
          >
            Send another request
          </Link>
        </p>
      </div>
    </div>
  );
}
