import Link from "next/link";

export default function EmptyState({ isSearch = false, query = "" }) {
  return (
    <div className="flex flex-col items-center justify-center py-28 text-center px-4">
      <div className="mb-6 relative">
        <div className="h-24 w-24 rounded-3xl bg-gray-100 border border-gray-200 flex items-center justify-center">
          {isSearch ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-11 w-11 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-11 w-11 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          )}
        </div>
      </div>

      {isSearch ? (
        <>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No results found</h2>
          <p className="text-sm text-gray-500 max-w-xs">
            No notes matched <span className="text-gray-700 font-medium">&quot;{query}&quot;</span>. Try a different keyword.
          </p>
        </>
      ) : (
        <>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No notes yet</h2>
          <p className="text-sm text-gray-500 max-w-xs mb-8">
            Start capturing your ideas. Create your first note to get going.
          </p>
          <Link
            href="/notes/new"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-lg shadow-blue-500/20 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Create your first note
          </Link>
        </>
      )}
    </div>
  );
}
