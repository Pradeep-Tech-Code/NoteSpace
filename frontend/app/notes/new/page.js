"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import NoteForm from "../../../components/NoteForm";
import { createNote } from "../../../lib/api";

export default function NewNotePage() {
  const router = useRouter();

  async function handleSubmit(values) {
    await createNote(values);
    // Redirect to the notes list on success
    router.push("/notes");
    router.refresh();
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
        <Link href="/notes" className="hover:text-gray-700 transition-colors">
          Notes
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-gray-900 font-medium">New Note</span>
      </nav>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-6">Create a new note</h1>
        <NoteForm onSubmit={handleSubmit} submitLabel="Create Note" />
      </div>
    </div>
  );
}
