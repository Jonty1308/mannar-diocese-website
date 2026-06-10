import EventCard from "./EventCard";

function EventGrid({ title, eyebrow, events, emptyMessage }) {
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">{title}</h2>
          </div>
          <p className="text-gray-600">{events.length} event(s)</p>
        </div>

        {events.length > 0 ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-gray-200 bg-white p-8 text-gray-700">
            {emptyMessage}
          </div>
        )}
      </div>
    </section>
  );
}

export default EventGrid;
