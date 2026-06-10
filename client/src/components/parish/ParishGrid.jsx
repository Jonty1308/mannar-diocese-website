import ParishCard from "./ParishCard";

function ParishGrid({ parishes }) {
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Parish Directory
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Parish and Church Cards
            </h2>
          </div>
          <p className="text-gray-600">{parishes.length} result(s)</p>
        </div>

        {parishes.length > 0 ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {parishes.map((parish) => (
              <ParishCard key={parish.id} parish={parish} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-gray-200 bg-white p-8 text-gray-700">
            No parishes matched your search. Try another parish, church, area,
            deanery, type, or Mass day.
          </div>
        )}
      </div>
    </section>
  );
}

export default ParishGrid;
