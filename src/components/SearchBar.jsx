const SearchBar = ({ query, onChange }) => (
  <div className="relative w-full max-w-md">
    <div
      className="absolute inset-y-0 left-3 flex items-center pointer-events-none"
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        className="w-4 h-4 text-stone-400"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
        />
      </svg>
    </div>

    <input
      type="search"
      value={query}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by author…"
      aria-label="Search photos by author name"
      className="w-full pl-9 pr-4 py-2.5 text-sm text-stone-800
                 bg-white border border-stone-200 rounded-lg
                 placeholder:text-stone-400
                 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent
                 transition-all duration-200"
    />
  </div>
);

export default SearchBar;
