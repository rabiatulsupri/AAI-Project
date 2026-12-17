import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getDb } from "@/lib/db";

// U8 (Low): the team's simple view. Names, emails and notes deliberately
// never reach this page (design §2 rule 12).

function formatDate(date: Date): string {
  // en-CA renders as YYYY-MM-DD, the same shape requesters typed.
  return date.toLocaleDateString("en-CA");
}

function formatDateTime(date: Date): string {
  return `${date.toLocaleDateString("en-CA")} ${date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

async function RequestRows() {
  // Read at request time so the list is never a stale prerender.
  await connection();
  const rows = await getDb().requests.findMany({
    orderBy: { created_at: "desc" },
  });

  if (rows.length === 0) {
    return (
      <p className="px-6 py-10 text-center text-sm text-slate-500">
        No requests yet.
      </p>
    );
  }

  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-teal-700">
          <th className="px-4 py-3">Organisation</th>
          <th className="px-4 py-3">Topic</th>
          <th className="px-4 py-3">Format</th>
          <th className="px-4 py-3">Preferred date</th>
          <th className="px-4 py-3">Attendees</th>
          <th className="px-4 py-3">Sent at</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.id}
            className="border-b border-slate-100 last:border-0"
          >
            <td className="px-4 py-3 font-medium text-slate-900">
              {row.organisation}
            </td>
            <td className="px-4 py-3 text-slate-700">{row.preferred_topic}</td>
            <td className="px-4 py-3 text-slate-700">{row.format}</td>
            <td className="px-4 py-3 text-slate-700">
              {formatDate(row.preferred_date)}
            </td>
            <td className="px-4 py-3 text-slate-700">{row.attendees}</td>
            <td className="px-4 py-3 whitespace-nowrap text-slate-500">
              {formatDateTime(row.created_at)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function RequestsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold text-slate-900">Saved requests</h1>
      <p className="mt-1 text-sm text-slate-500">
        Newest first. Contact details stay in the database.
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <Suspense
          fallback={
            <p className="px-6 py-10 text-center text-sm text-slate-500">
              Loading requests…
            </p>
          }
        >
          <RequestRows />
        </Suspense>
      </div>

      <p className="mt-6">
        <Link
          href="/"
          className="font-semibold text-teal-700 hover:text-teal-800 hover:underline"
        >
          Back to the form
        </Link>
      </p>
    </div>
  );
}
