"use client";
import React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q")?.toString() || "";

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const inputSearchValue = formData.get("inputSearchValue") as string;
    const params = new URLSearchParams();
    if (inputSearchValue) {
      params.set("q", inputSearchValue);
    } else {
      params.delete("q");
    }

    router.replace(`${pathname}?${params.toString()}`);
  }
  return (
    <form onSubmit={onSubmit} className="mb-16 max-w-2xl mx-auto relative">
      <div className="flex items-center gap-2 rounded-xl overflow-hidden bg-white border-2 border-black/10 focus-within:border-blue-500/50">
        <div className="flex items-center justify-center pl-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6 text-gray-400"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.25" y2="16.65"></line>
          </svg>
        </div>
        <input
          type="text"
          name="inputSearchValue"
          placeholder="Search for recipes or ingredients..."
          defaultValue={initialQuery}
          className="flex-1 px-3 py-5 border-none focus:outline-none focus:ring-0 text-lg text-gray-700 placeholder:text-zinc-400"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:shadow-inner m-1 rounded-lg"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
