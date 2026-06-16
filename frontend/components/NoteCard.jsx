"use client";

import Link from "next/link";
import { useState } from "react";
import { togglePin } from "../lib/api";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });
}

// Assign a soft accent color per note based on its id
const ACCENTS = [
  "from-blue-50 to-blue-100/50 border-blue-200",
  "from-violet-50 to-violet-100/50 border-violet-200",
  "from-emerald-50 to-emerald-100/50 border-emerald-200",
  "from-amber-50 to-amber-100/50 border-amber-200",
  "from-pink-50 to-pink-100/50 border-pink-200",
  "from-cyan-50 to-cyan-100/50 border-cyan-200",
];

const DOT_COLORS = [
  "bg-blue-400", "bg-violet-400", "bg-emerald-400",
  "bg-amber-400", "bg-pink-400", "bg-cyan-400",
];

function getAccent(id) {
  const hash = id ? id.charCodeAt(id.length - 1) % ACCENTS.length : 0;
  return { accent: ACCENTS[hash], dot: DOT_COLORS[hash] };
}

export default function NoteCard({ note, onPinToggle }) {
  const [pinLoading, setPinLoading] = useState(false);
  const { accent, dot } = getAccent(note._id);

  async function handlePin(e) {
    e.preventDefault();
    e.stopPropagation();
    setPinLoading(true);
    try {
      await togglePin(note._id);
      if (onPinToggle) onPinToggle();
    } catch { /* ignore */ }
    finally { setPinLoading(false); }
  }

  const preview = note.content.length > 110 ? note.content.slice(0, 110) + "…" : note.content;
  const title   = note.title.length > 55 ? note.title.slice(0, 55) + "…" : note.title;

  return (
    <Link href={`/notes/${note._id}`} className="group block h-full">
      <article
        className={`relative h-full flex flex-col bg-gradient-to-br ${accent} border rounded-2xl p-5 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-gray-200/80 ${
          note.pinned ? "ring-1 ring-blue-400/40" : ""
        }`}
      >
        {/* Top row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          {/* Accent dot */}
          <span className={`mt-1.5 shrink-0 h-2 w-2 rounded-full ${dot}`} />

          {/* Pin button */}
          <button
            onClick={handlePin}
            disabled={pinLoading}
            aria-label={note.pinned ? "Unpin" : "Pin"}
            className={`shrink-0 p-1.5 rounded-lg transition-colors focus:outline-none ${
              note.pinned
                ? "text-blue-600 bg-blue-100 hover:bg-blue-200"
                : "text-gray-400 hover:text-blue-500 hover:bg-blue-50"
            }`}
          >
            {pinLoading ? (
              <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24"
                fill={note.pinned ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            )}
          </button>
        </div>

        {/* Title */}
        <h2 className="text-sm font-semibold text-gray-800 leading-snug mb-2">{title}</h2>

        {/* Preview */}
        <p className="flex-1 text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">
          {preview}
        </p>

        {/* Footer */}
        <div className="flex flex-col gap-1 mt-auto">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-gray-400">Created:</span>
            <span>{formatDate(note.createdAt)}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span className="text-gray-400">Updated:</span>
              <span>{formatDate(note.updatedAt)}</span>
            </div>
            {note.pinned && (
              <span className="text-[10px] font-medium text-blue-600 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                Pinned
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
