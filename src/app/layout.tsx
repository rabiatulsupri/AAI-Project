import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Request an awareness session",
  description:
    "Tell us about your school or company and the topic you would like.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-6 py-4">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M9 12.75 11.25 15 15 9.75" />
                <path d="M12 2.7 4.5 5.3v5.4c0 4.6 3.2 8.5 7.5 9.6 4.3-1.1 7.5-5 7.5-9.6V5.3L12 2.7Z" />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-slate-900">Awareness Team</p>
              <p className="text-sm text-slate-500">Request a session</p>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
          {children}
        </main>

        <footer className="mx-auto w-full max-w-6xl px-6 py-8 text-sm text-slate-500">
          Awareness Team · Questions? Contact the awareness team.
        </footer>
      </body>
    </html>
  );
}
