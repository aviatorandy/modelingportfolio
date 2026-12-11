"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="border border-ink px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-ink hover:text-white"
    >
      Save as PDF / Print
    </button>
  );
}
