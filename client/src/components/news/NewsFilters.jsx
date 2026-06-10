function NewsFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}) {
  return (
    <section className="bg-white py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search news, announcements, events..."
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`rounded-full px-4 py-2 font-semibold transition ${
                  selectedCategory === category
                    ? "bg-blue-950 text-white"
                    : "bg-white text-blue-950 hover:bg-yellow-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsFilters;
