function DeaneryGroups({ parishes }) {
  const groups = parishes.reduce((currentGroups, parish) => {
    const deanery = parish.deanery || "Other";
    return {
      ...currentGroups,
      [deanery]: [...(currentGroups[deanery] || []), parish],
    };
  }, {});

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Deanery Grouping
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Parishes by Diocese Area
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {Object.entries(groups).map(([deanery, items]) => (
            <article
              key={deanery}
              className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-blue-950">{deanery}</h3>
              <ul className="mt-5 space-y-3 text-gray-700">
                {items.map((item) => (
                  <li key={item.id} className="border-b border-gray-200 pb-3 last:border-0 last:pb-0">
                    <span className="font-semibold">{item.name}</span>
                    <span className="block text-sm text-gray-500">
                      {item.location} | {item.churchType}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DeaneryGroups;
