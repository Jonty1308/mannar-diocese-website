function MassSearchFilters({
  searchTerm,
  onSearchChange,
  selectedDay,
  onDayChange,
  selectedMassType,
  onMassTypeChange,
  selectedLanguage,
  onLanguageChange,
  selectedArea,
  onAreaChange,
  selectedTimePeriod,
  onTimePeriodChange,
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
            placeholder="Search by parish, church, or location..."
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
          />

          <div className="mt-4 grid gap-3 md:grid-cols-5">
            <select
              value={selectedDay}
              onChange={(event) => onDayChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.days.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={selectedMassType}
              onChange={(event) => onMassTypeChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.massTypes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={selectedLanguage}
              onChange={(event) => onLanguageChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.languages.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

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
              value={selectedTimePeriod}
              onChange={(event) => onTimePeriodChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
            >
              {filterOptions.timePeriods.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MassSearchFilters;
