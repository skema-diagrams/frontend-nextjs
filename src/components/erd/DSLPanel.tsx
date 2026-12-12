/**
 * DSLPanel Component
 *
 * A textarea component for editing ERD DSL (Domain Specific Language) code.
 * Provides syntax highlighting support through theme-aware styling.
 *
 * @module DSLPanel
 */

"use client";

import { getERDTheme } from "@/lib/erd/theme";
import { erdTemplates } from "@/lib/erd/templates";
import { ERDParseError, ThemeMode } from "@/lib/erd/types";

/**
 * Props for DSLPanel component
 * @typedef {Object} Props
 * @property {string} value - The current DSL code content
 * @property {(value: string) => void} onChange - Callback fired when DSL content changes
 * @property {ThemeMode} theme - Current theme mode (dark or light)
 * @property {ERDParseError[]} errors - Syntax errors in the current DSL (empty when valid)
 */
type Props = {
  value: string;
  onChange: (value: string) => void;
  theme: ThemeMode;
  errors: ERDParseError[];
};

/**
 * DSLPanel Component
 *
 * Renders a textarea for editing ERD DSL with theme-aware styling.
 * Disables spell check and resize functionality for a clean editing experience.
 *
 * @param {Props} props - Component props
 * @param {string} props.value - Current DSL code
 * @param {Function} props.onChange - Handler for DSL content changes
 * @param {ThemeMode} props.theme - Current theme mode
 * @returns {JSX.Element} Styled textarea element
 */
export default function DSLPanel({ value, onChange, theme, errors }: Props) {
  // Get theme colors based on current theme mode
  const erdTheme = getERDTheme(theme);

  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Example templates">
        <span className="text-xs font-medium" style={{ color: erdTheme.text }}>
          Examples:
        </span>
        {erdTemplates.map((template) => (
          <button
            key={template.id}
            type="button"
            onClick={() => onChange(template.dsl)}
            className="cursor-pointer rounded-lg border px-3 py-1 text-xs font-medium transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: erdTheme.border,
              backgroundColor: erdTheme.panelMuted,
              color: erdTheme.text,
            }}
          >
            {template.label}
          </button>
        ))}
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        aria-label="ERD DSL editor"
        aria-invalid={errors.length > 0}
        className="min-h-0 w-full flex-1 resize-none rounded-2xl border p-4 font-mono text-sm outline-none transition-colors focus-visible:ring-2"
        style={{
          borderColor: errors.length > 0 ? "#F97066" : erdTheme.border,
          backgroundColor: erdTheme.panelMuted,
          color: erdTheme.text,
        }}
      />

      {errors.length > 0 && (
        <div
          role="alert"
          className="max-h-32 overflow-auto rounded-xl border px-3 py-2 text-xs"
          style={{ borderColor: "#F97066", color: erdTheme.text, backgroundColor: erdTheme.panelMuted }}
        >
          <p className="font-semibold">
            {errors.length === 1 ? "1 problem" : `${errors.length} problems`} found. Showing the last valid diagram.
          </p>
          <ul className="mt-1 list-disc pl-4">
            {errors.map((error) => (
              <li key={`${error.line}-${error.message}`}>
                Line {error.line}: {error.message}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
