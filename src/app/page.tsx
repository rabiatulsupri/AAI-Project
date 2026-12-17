import { RequestForm } from "@/components/request-form";

const NEXT_STEPS = [
  {
    title: "You send the form",
    body: "You see a thank you page.",
  },
  {
    title: "We read it",
    body: "The awareness team gets your request.",
  },
  {
    title: "We run the session",
    body: "We confirm the date with you by email.",
  },
];

export default function Home() {
  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Request an awareness session
        </h1>
        <p className="mt-4 text-base text-slate-600">
          Tell us about your school or company and the topic you would like.
          We will get back to you.
        </p>

        <div className="mt-8 rounded-2xl bg-emerald-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            What happens next
          </p>
          <ol className="mt-4 space-y-4">
            {NEXT_STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white"
                >
                  {index + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-900">
                    {step.title}
                  </span>
                  <span className="block text-sm text-slate-600">
                    {step.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="lg:col-span-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Session request</h2>
          <p className="mt-1 text-sm text-slate-600">
            Fields marked{" "}
            <span aria-hidden="true" className="font-semibold text-red-600">
              *
            </span>{" "}
            are required.
          </p>

          <RequestForm />
        </div>
      </div>
    </div>
  );
}
