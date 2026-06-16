"use client";

import NoteCard   from "../../components/NoteCard";
import SearchBar  from "../../components/SearchBar";
import EmptyState from "../../components/EmptyState";
import { useNotes } from "../../hooks/useNotes";
import Link from "next/link";

function Spinner() {
  return (
    <div className="flex justify-center py-20" role="status" aria-label="Loading notes">
      <svg className="h-9 w-9 animate-spin text-blue-500" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
        <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
    </div>
  );
}

export default function NotesPage() {
  const { notes, loading, error, query, setQuery, refresh } = useNotes();

  return (
    <div className="animate-fade-in">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Notes</h1>
          {!loading && !error && (
            <p className="text-sm text-gray-500 mt-0.5">
              {notes.length} {notes.length === 1 ? "note" : "notes"}
              {query && <> matching <span className="font-medium text-gray-700">&quot;{query}&quot;</span></>}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <SearchBar value={query} onChange={setQuery} />
          <Link
            href="/notes/new"
            className="shrink-0 inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            New
          </Link>
        </div>
      </div>

      {/* ── Error ── */}
      {error && (
        <div role="alert" className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm mb-6">
          <svg className="h-4 w-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>
            {error}{" "}
            <button onClick={refresh} className="underline font-medium hover:no-underline">Retry</button>
          </span>
        </div>
      )}

      {/* ── Loading ── */}
      {loading && <Spinner />}

      {/* ── Notes grid ── */}
      {!loading && !error && notes.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} onPinToggle={refresh} />
          ))}
        </div>
      )}

      {/* ── Empty state ── */}
      {!loading && !error && notes.length === 0 && (
        <EmptyState isSearch={!!query} query={query} />
      )}

    </div>
  );
}
