import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import EventCard from "../../components/events/EventCard";
import { events } from "../../data/events";
import { createSlug } from "../../utils/slug";

function EventDetail() {
  const { eventSlug } = useParams();
  const event = events.find((eventItem) => createSlug(eventItem.title) === eventSlug);
  const relatedEvents = events
    .filter((eventItem) => event && eventItem.id !== event.id && eventItem.category === event.category)
    .slice(0, 2);

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Events
          </p>
          <h1 className="mt-4 text-4xl font-bold text-blue-950">
            Event not found
          </h1>
          <p className="mt-4 text-gray-700">
            This event is not available yet.
          </p>
          <Link
            to="/events"
            className="mt-8 inline-flex rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900 transition"
          >
            Back to Events
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            {event.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            {event.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            {event.displayDate} | {event.startTime} - {event.endTime} |{" "}
            {event.venue}
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <article className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <p className="text-lg leading-8 text-gray-700">
              {event.description}
            </p>

            <div className="mt-8 space-y-5 leading-8 text-gray-700">
              {event.fullDescription.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 rounded-lg bg-slate-100 p-6">
              <p className="font-semibold uppercase tracking-wide text-yellow-700">
                Important Instructions
              </p>
              <ul className="mt-4 space-y-3 text-gray-700">
                {event.instructions.map((instruction) => (
                  <li key={instruction}>{instruction}</li>
                ))}
              </ul>
            </div>

            {event.poster && (
              <div className="mt-10 rounded-lg bg-slate-100 p-6">
                <p className="font-semibold uppercase tracking-wide text-yellow-700">
                  Download
                </p>
                <h2 className="mt-2 text-2xl font-bold text-blue-950">
                  Event Poster or Program
                </h2>
                <p className="mt-2 text-gray-600">File: {event.poster}</p>
                <button
                  type="button"
                  className="mt-5 rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white"
                >
                  Download Poster
                </button>
              </div>
            )}
          </article>

          <aside className="space-y-5">
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-blue-950">Event Details</h2>
              <dl className="mt-5 space-y-3 text-sm text-gray-700">
                <div>
                  <dt className="font-semibold text-blue-950">Organizer</dt>
                  <dd>{event.organizer}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Contact Person</dt>
                  <dd>{event.contactPerson}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Phone</dt>
                  <dd>{event.contactNumber}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Email</dt>
                  <dd>{event.email}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Audience</dt>
                  <dd>{event.audience.join(" | ")}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Language</dt>
                  <dd>{event.language}</dd>
                </div>
              </dl>
            </div>

            <a
              href={event.mapLink}
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg border border-blue-950 px-5 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
            >
              Open Map
            </a>
            <Link
              to="/events"
              className="block rounded-lg bg-blue-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
            >
              Back to Events
            </Link>
          </aside>
        </div>

        {relatedEvents.length > 0 && (
          <section className="mt-16">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Related Events
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              More from {event.category}
            </h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {relatedEvents.map((relatedEvent) => (
                <EventCard key={relatedEvent.id} event={relatedEvent} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default EventDetail;
