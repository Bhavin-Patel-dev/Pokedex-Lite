"use client";

import { useRouter } from "next/navigation";

export default function Pagination({ currentPage, totalPages }) {
  const router = useRouter();

  const goToPage = (page) => {
    router.push(`/?page=${page}`);
    // Scroll back to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Build page numbers to show
  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 7) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      // Show dots if current page is far from start
      if (currentPage > 3) pages.push("...");

      // Show pages around current page
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // Show dots if current page is far from end
      if (currentPage < totalPages - 2) pages.push("...");

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap mt-8">
      {/* Prev button */}
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className={`
          px-4 py-2 rounded-xl text-sm font-inter font-semibold
          transition-all duration-200
          ${
            currentPage === 1
              ? "bg-gray-100 text-gray-300 cursor-not-allowed"
              : "bg-white text-gray-700 border border-gray-200 hover:border-red-400 hover:text-red-500 shadow-sm"
          }
        `}
      >
        ← Prev
      </button>

      {/* Page numbers */}
      {getPageNumbers().map((page, index) => (
        <button
          key={index}
          onClick={() => typeof page === "number" && goToPage(page)}
          disabled={page === "..."}
          className={`
            w-10 h-10 rounded-xl text-sm font-inter font-semibold
            transition-all duration-200
            ${
              page === currentPage
                ? "bg-red-500 text-white shadow-md scale-105"
                : page === "..."
                  ? "text-gray-400 cursor-default"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-red-400 hover:text-red-500 shadow-sm"
            }
          `}
        >
          {page}
        </button>
      ))}

      {/* Next button */}
      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`
          px-4 py-2 rounded-xl text-sm font-inter font-semibold
          transition-all duration-200
          ${
            currentPage === totalPages
              ? "bg-gray-100 text-gray-300 cursor-not-allowed"
              : "bg-white text-gray-700 border border-gray-200 hover:border-red-400 hover:text-red-500 shadow-sm"
          }
        `}
      >
        Next →
      </button>
    </div>
  );
}
