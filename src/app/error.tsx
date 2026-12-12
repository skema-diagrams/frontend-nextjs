"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0B1020] px-6 text-center text-[#F5F7FF]">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Something went wrong</h1>
      <p role="alert" className="max-w-md text-[#A5AECB]">
        An unexpected error occurred. You can try again or head back to the home page.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-full px-6 py-3 font-bold text-white transition hover:brightness-110"
          style={{ background: "linear-gradient(135deg, #4F46E5 0%, #6D5AF0 55%, #0EA5E9 100%)" }}
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[#232B47] bg-[#111831] px-6 py-3 font-semibold transition hover:opacity-80"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
