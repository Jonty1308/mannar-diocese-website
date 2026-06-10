function LiturgicalEvents({ items }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Special Liturgical Events
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Seasons and Devotions
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-gray-200 bg-gray-50 p-5 font-semibold text-blue-950 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LiturgicalEvents;
