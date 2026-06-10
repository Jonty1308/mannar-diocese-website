function EventsFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  categories,
  statuses,
}) {
  return (
    <section className="bg-white py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search events, parish, location, or ministry..."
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

          <div className="mt-4 flex flex-wrap gap-3">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => onStatusChange(status)}
                className={`rounded-full px-4 py-2 font-semibold transition ${
                  selectedStatus === status
                    ? "bg-yellow-500 text-blue-950"
                    : "bg-white text-gray-700 hover:bg-slate-100"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventsFilters;
