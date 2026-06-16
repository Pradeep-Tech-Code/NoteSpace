"use client";

export default function Pagination({ pagination, page, goToPage, nextPage, prevPage }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { totalPages, hasNextPage, hasPrevPage, total, limit } = pagination;
  const from = (page - 1) * limit + 1;
  const to   = Math.min(page * limit, total);

  function getPages() {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
        pages.push(i);
      } else if ((i === 2 && page > 3) || (i === totalPages - 1 && page < totalPages - 2)) {
        pages.push("...");
      }
    }
    return pages.filter((v, i, arr) => !(v === "..." && arr[i - 1] === "..."));
  }

  return (
    <div className="mt-12 flex flex-col items-center gap-5">
      <p className="text-xs text-gray-400">
        Showing <span className="text-gray-600 font-medium">{from}–{to}</span> of{" "}
        <span className="text-gray-600 font-medium">{total}</span> notes
      </p>

      <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-2xl p-1 shadow-sm">
        {getPages().map((p, i) =>
          p === "..." ? (
            <span key={`e${i}`} className="px-2 text-sm text-gray-400 select-none">…</span>
          ) : (
            <button
              key={p}
              onClick={() => goToPage(p)}
              aria-current={p === page ? "page" : undefined}
              className={`min-w-[38px] h-9 px-2 rounded-xl text-sm font-semibold transition-all ${
                p === page
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/20"
                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
              }`}
            >
              {p}
            </button>
          )
        )}
      </div>
    </div>
  );
}
