"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getNoteById, deleteNote, togglePin } from "../../../lib/api";
import DeleteModal from "../../../components/DeleteModal";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Spinner() {
  return (
    <div className="flex justify-center py-16" aria-label="Loading note" role="status">
      <svg className="h-8 w-8 animate-spin text-blue-500" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
        <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
    </div>
  );
}

export default function ViewNotePage() {
  const { id } = useParams();
  const router = useRouter();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [pinLoading, setPinLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getNoteById(id);
        setNote(data);
      } catch (err) {
        setError(err.message || "Failed to load note.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteNote(id);
      setDeleteOpen(false);
      router.push("/notes");
      router.refresh();
    } catch (err) {
      setError(err.message || "Failed to delete note.");
      setDeleting(false);
      setDeleteOpen(false);
    }
  }

  async function handleTogglePin() {
    setPinLoading(true);
    try {
      const updated = await togglePin(id);
      setNote(updated);
    } catch (err) {
      setError(err.message || "Failed to update pin.");
    } finally {
      setPinLoading(false);
    }
  }

  if (loading) return <Spinner />;

  if (error && !note) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <p className="text-red-600 font-medium mb-4">{error}</p>
        <Link href="/notes" className="text-blue-600 hover:underline text-sm">
          ← Back to notes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
        <Link href="/notes" className="hover:text-gray-700 transition-colors">
          Notes
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-gray-900 font-medium truncate max-w-[200px]">
          {note.title}
        </span>
      </nav>

      {/* Error banner */}
      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-4">
          {error}
        </div>
      )}

      <article className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
        {/* Title row */}
        <div className="flex items-start justify-between gap-4 mb-2">
          <h1 className="text-2xl font-bold text-gray-900 leading-snug">{note.title}</h1>

          {/* Pin button */}
          <button
            onClick={handleTogglePin}
            disabled={pinLoading}
            title={note.pinned ? "Unpin note" : "Pin note"}
            aria-label={note.pinned ? "Unpin note" : "Pin note"}
            className={`shrink-0 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              note.pinned
                ? "bg-blue-50 text-blue-600 hover:bg-blue-100"
                : "text-gray-400 hover:text-blue-500 hover:bg-gray-100"
            }`}
          >
            {pinLoading ? (
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill={note.pinned ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            )}
          </button>
        </div>

        {/* Pin badge */}
        {note.pinned && (
          <span className="inline-block text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full mb-4">
            Pinned
          </span>
        )}

        {/* Dates */}
        <div className="flex flex-wrap gap-x-6 text-xs text-gray-400 mb-6">
          <span>Created: {formatDate(note.createdAt)}</span>
          <span>Updated: {formatDate(note.updatedAt)}</span>
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed border-t border-gray-100 pt-4">
          {note.content}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-gray-100">
          <Link
            href={`/notes/${id}/edit`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </Link>

          <button
            onClick={() => setDeleteOpen(true)}
            className="inline-flex items-center gap-2 border border-red-300 text-red-600 hover:bg-red-50 text-sm font-medium px-5 py-2.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </button>

          <Link
            href="/notes"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            ← Back
          </Link>
        </div>
      </article>

      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        loading={deleting}
        noteTitle={note.title}
      />
    </div>
  );
}
