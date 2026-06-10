function EventDownloads({ events }) {
  const downloadableEvents = events.filter((event) => event.poster);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Event Posters and Downloads
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Posters, Programs, Notices, and Forms
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {downloadableEvents.map((event) => (
            <article
              key={event.id}
              className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-blue-950">{event.title}</h3>
              <p className="mt-3 text-gray-600">File: {event.poster}</p>
              <button
                type="button"
                className="mt-5 rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white"
              >
                Download Poster
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EventDownloads;
