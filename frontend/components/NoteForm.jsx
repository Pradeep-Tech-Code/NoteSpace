"use client";

import { useState } from "react";

export default function NoteForm({
  initialValues = { title: "", content: "" },
  onSubmit,
  submitLabel = "Save Note",
}) {
  const [title, setTitle]       = useState(initialValues.title);
  const [content, setContent]   = useState(initialValues.content);
  const [errors, setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  function validate() {
    const errs = {};
    if (!title.trim())   errs.title   = "Title is required.";
    if (!content.trim()) errs.content = "Content is required.";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError("");
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitting(true);
    try {
      await onSubmit({ title: title.trim(), content: content.trim() });
    } catch (err) {
      setApiError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputBase = "w-full bg-white border text-gray-800 placeholder-gray-400 rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-2";
  const inputOk   = "border-gray-300 focus:ring-blue-500/50 focus:border-blue-400";
  const inputErr  = "border-red-400 focus:ring-red-400/40";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">

      {apiError && (
        <div role="alert" className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm">
          <svg className="h-4 w-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {apiError}
        </div>
      )}

      <div>
        <label htmlFor="note-title" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Title <span className="text-red-400">*</span>
        </label>
        <input
          id="note-title" type="text" value={title}
          onChange={(e) => { setTitle(e.target.value); if (errors.title) setErrors(p => ({ ...p, title: "" })); }}
          placeholder="Give your note a title…"
          className={`${inputBase} ${errors.title ? inputErr : inputOk}`}
        />
        {errors.title && <p className="mt-1.5 text-xs text-red-400">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="note-content" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Content <span className="text-red-400">*</span>
        </label>
        <textarea
          id="note-content" value={content} rows={12}
          onChange={(e) => { setContent(e.target.value); if (errors.content) setErrors(p => ({ ...p, content: "" })); }}
          placeholder="Write your note here…"
          className={`${inputBase} resize-y ${errors.content ? inputErr : inputOk}`}
        />
        {errors.content && <p className="mt-1.5 text-xs text-red-400">{errors.content}</p>}
      </div>

      <button
        type="submit" disabled={submitting}
        className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm px-7 py-3 rounded-xl shadow-lg shadow-blue-500/20 transition-all"
      >
        {submitting && (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
            <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
        )}
        {submitting ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
