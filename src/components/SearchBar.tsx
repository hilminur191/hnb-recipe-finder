"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?query=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-xl mx-auto mt-6 bg-white rounded-full shadow-md overflow-hidden"
    >
      <input
        type="text"
        placeholder="Search recipes by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 px-6 py-3 text-gray-700 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-6 py-3 hover:bg-green-600 transition"
      >
        Search
      </button>
    </form>
  );
}
