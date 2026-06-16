"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import NoteForm from "../../../../components/NoteForm";
import { getNoteById, updateNote } from "../../../../lib/api";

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

export default function EditNotePage() {
  const { id } = useParams();
  const router = useRouter();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setFetchError("");
      try {
        const data = await getNoteById(id);
        setNote(data);
      } catch (err) {
        setFetchError(err.message || "Failed to load note.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleSubmit(values) {
    await updateNote(id, values);
    router.push(`/notes/${id}`);
    router.refresh();
  }

  if (loading) return <Spinner />;

  if (fetchError) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <p className="text-red-600 font-medium mb-4">{fetchError}</p>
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
        <Link
          href={`/notes/${id}`}
          className="hover:text-gray-700 transition-colors truncate max-w-[160px]"
        >
          {note.title}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-gray-900 font-medium">Edit</span>
      </nav>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-6">Edit note</h1>
        <NoteForm
          initialValues={{ title: note.title, content: note.content }}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
