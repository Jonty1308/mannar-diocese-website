function ParishAnnouncements({ items }) {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Parish Announcements
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Local Parish Updates
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-yellow-700">
                {item.parish} | {item.area}
              </p>
              <h3 className="mt-3 text-xl font-bold text-blue-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-gray-500">
                {item.displayDate}
              </p>
              <p className="mt-4 leading-7 text-gray-600">
                {item.shortDescription}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ParishAnnouncements;
