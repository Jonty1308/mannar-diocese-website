function ParishSearch({
  searchTerm,
  onSearchChange,
  selectedArea,
  onAreaChange,
  selectedDeanery,
  onDeaneryChange,
  selectedType,
  onTypeChange,
  selectedMassDay,
  onMassDayChange,
  filterOptions,
}) {
  return (
    <section className="bg-white py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search parish, church, location, or priest name..."
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
          />

          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <select
              value={selectedArea}
              onChange={(event) => onAreaChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.areas.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={selectedDeanery}
              onChange={(event) => onDeaneryChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.deaneries.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(event) => onTypeChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.types.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={selectedMassDay}
              onChange={(event) => onMassDayChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.massDays.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ParishSearch;
