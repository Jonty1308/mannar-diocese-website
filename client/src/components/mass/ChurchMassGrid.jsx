import ChurchMassCard from "./ChurchMassCard";

function ChurchMassGrid({ churches }) {
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Churches
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Select a Church for Mass Times
            </h2>
          </div>
          <p className="text-gray-600">{churches.length} church(es)</p>
        </div>

        {churches.length > 0 ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {churches.map((church) => (
              <ChurchMassCard key={church.parishName} church={church} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-gray-200 bg-white p-8 text-gray-700">
            No churches matched your search. Try another parish, location, day,
            Mass type, language, or time period.
          </div>
        )}
      </div>
    </section>
  );
}

export default ChurchMassGrid;
