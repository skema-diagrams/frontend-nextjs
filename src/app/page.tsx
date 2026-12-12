"use client";

import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";

import { useTheme } from "@/providers/ThemeProvider";
import { ThemeMap } from "../types/theme-types";

const themes: ThemeMap = {
  dark: {
    background: "#0B1020",
    panel: "#111831",
    panelMuted: "#0E1428",
    border: "#232B47",
    text: "#F5F7FF",
    muted: "#A5AECB",
    edgeSelected: "#22D3EE",
    shadow: "0 18px 48px rgba(0, 0, 0, 0.40)",
  },

  light: {
    background: "#F6F7FB",
    panel: "#FFFFFF",
    panelMuted: "#F1F3F9",
    border: "#DDE1EE",
    text: "#0B1020",
    muted: "#5B6482",
    edgeSelected: "#4F46E5",
    shadow: "0 10px 30px rgba(16, 24, 40, 0.08)",
  },
};

const GRADIENT = "linear-gradient(135deg, #4F46E5 0%, #6D5AF0 55%, #0EA5E9 100%)";

const features = [
  {
    href: "/draw",
    tag: "Canvas",
    title: "Draw diagrams freely",
    body: "A full draw.io editor built in. Flowcharts, system design and whiteboarding, with export when you're done.",
    cta: "Open canvas",
  },
  {
    href: "/erd",
    tag: "DSL",
    title: "Write schemas as code",
    body: "Describe entities and relationships in a concise, Eraser-style DSL. The diagram updates as you type.",
    cta: "Try the DSL",
    code: `users [icon: user] {\n  id uuid pk\n  email text uq\n}\nposts.user_id > users.id`,
  },
  {
    href: "/erd",
    tag: "ERD",
    title: "Generate ERDs instantly",
    body: "Crow's foot notation, automatic ELK layout, light and dark themes, and one-click image export.",
    cta: "Generate an ERD",
  },
];

const chips = ["Flowcharts", "System design", "ERDs", "Dev-first"];

export default function HomePage() {
  const { mode, toggleTheme } = useTheme();
  const theme = themes[mode];

  const vars = {
    "--bg": theme.background,
    "--panel": theme.panel,
    "--panel-muted": theme.panelMuted,
    "--border": theme.border,
    "--text": theme.text,
    "--muted": theme.muted,
    "--accent": theme.edgeSelected,
    "--shadow": theme.shadow,
    background: theme.background,
    color: theme.text,
  } as CSSProperties;

  return (
    <main className="relative min-h-screen overflow-hidden font-sans" style={vars}>
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px]"
        style={{
          background:
            mode === "dark"
              ? "radial-gradient(60% 60% at 15% 0%, rgba(79,70,229,0.35), transparent 70%), radial-gradient(40% 40% at 90% 10%, rgba(124,58,237,0.22), transparent 70%)"
              : "radial-gradient(60% 60% at 15% 0%, rgba(79,70,229,0.14), transparent 70%), radial-gradient(40% 40% at 90% 10%, rgba(14,165,233,0.12), transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col px-6 pb-16 pt-6 sm:px-10">
        {/* Nav */}
        <header className="flex items-center justify-between">
          <Link href="/" aria-label="Skema home">
            <Image
              src={mode === "dark" ? "/brand/skema-logo-lockup-dark.svg" : "/brand/skema-logo-lockup-light.svg"}
              alt="Skema"
              width={156}
              height={51}
              priority
              unoptimized
              className="h-10 w-auto sm:h-12"
            />
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/draw"
              className="hidden rounded-lg px-3 py-2 text-sm font-medium opacity-80 transition hover:opacity-100 sm:block"
            >
              Draw
            </Link>
            <Link
              href="/erd"
              className="hidden rounded-lg px-3 py-2 text-sm font-medium opacity-80 transition hover:opacity-100 sm:block"
            >
              ERD
            </Link>
            <a
              href="https://github.com/skema-diagrams/frontend-nextjs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Skema source code on GitHub"
              title="View source on GitHub"
              className="flex items-center justify-center rounded-lg p-2 transition hover:opacity-80"
              style={{ background: theme.panel, border: `1px solid ${theme.border}` }}
            >
              <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
            <button
              onClick={toggleTheme}
              className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition hover:opacity-80"
              style={{ background: theme.panel, border: `1px solid ${theme.border}` }}
            >
              {mode === "dark" ? "Light mode" : "Dark mode"}
            </button>
          </nav>
        </header>

        {/* Hero */}
        <section className="grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Build diagrams
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #8B7CFF 0%, #6D8DFF 50%, #22D3EE 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                effortlessly.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed" style={{ color: theme.muted }}>
              Draw freely on a canvas, or turn a schema into an ERD in seconds. One tool, built for developers.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/erd"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                style={{ background: GRADIENT, boxShadow: "0 10px 30px rgba(79,70,229,0.4)" }}
              >
                Start diagramming <span aria-hidden>→</span>
              </Link>
              <Link
                href="/draw"
                className="inline-flex items-center rounded-full px-7 py-3.5 text-base font-semibold transition hover:-translate-y-0.5"
                style={{ background: theme.panel, border: `1px solid ${theme.border}` }}
              >
                Open canvas
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <li
                  key={c}
                  className="rounded-full px-4 py-1.5 text-sm font-medium"
                  style={{ background: theme.panelMuted, border: `1px solid ${theme.border}`, color: theme.muted }}
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Product preview: crop of the banner's app mockup (x 1425-2445, y 165-1275 of 2560x1440) */}
          <div
            className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl"
            style={{
              aspectRatio: "1020 / 1110",
              border: `1px solid ${theme.border}`,
              boxShadow: theme.shadow,
              background: "#0B1020",
            }}
          >
            <Image
              src="/brand/skema-banner-2560x1440.png"
              alt="Skema preview: an ERD with users, posts and comments tables next to a flowchart"
              width={2560}
              height={1440}
              priority
              sizes="(min-width: 1024px) 1300px, 250vw"
              style={{
                position: "absolute",
                maxWidth: "none",
                width: "251%",
                height: "auto",
                left: "-139.7%",
                top: "-14.9%",
              }}
            />
          </div>
        </section>

        {/* Features */}
        <section aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to diagram fast
          </h2>
          <p className="mt-3 max-w-xl" style={{ color: theme.muted }}>
            Pick the freeform canvas, or let the DSL do the drawing.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <Link
                key={f.title}
                href={f.href}
                className="group flex flex-col rounded-2xl p-7 transition hover:-translate-y-1"
                style={{ background: theme.panel, border: `1px solid ${theme.border}`, boxShadow: theme.shadow }}
              >
                <span
                  className="w-fit rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white"
                  style={{ background: GRADIENT }}
                >
                  {f.tag}
                </span>
                <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed" style={{ color: theme.muted }}>
                  {f.body}
                </p>
                {f.code && (
                  <pre
                    className="mt-4 overflow-x-auto rounded-lg p-3 font-mono text-xs leading-relaxed"
                    style={{ background: theme.panelMuted, border: `1px solid ${theme.border}` }}
                  >
                    {f.code}
                  </pre>
                )}
                <span
                  className="mt-auto pt-6 text-sm font-semibold transition group-hover:translate-x-1"
                  style={{ color: theme.edgeSelected }}
                >
                  {f.cta} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer
          className="mt-20 flex flex-col items-center justify-between gap-3 pt-8 text-sm sm:flex-row"
          style={{ borderTop: `1px solid ${theme.border}`, color: theme.muted }}
        >
          <span className="flex items-center gap-2">
            <Image src="/brand/skema-logo-icon.svg" alt="" width={24} height={24} unoptimized />
            Skema
          </span>
          <span>Fast • Minimal • Developer-first</span>
        </footer>
      </div>
    </main>
  );
}
