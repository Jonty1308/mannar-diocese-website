import { Link } from "react-router-dom";
import { createSlug } from "../../utils/slug";

function FeaturedEvent({ event }) {
  if (!event) return null;

  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <article className="rounded-lg border border-yellow-300 bg-yellow-50 p-8 shadow-sm">
          <p className="font-semibold uppercase tracking-wide text-yellow-700">
            Featured Event
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            {event.title}
          </h2>
          <p className="mt-3 font-semibold text-gray-600">
            {event.displayDate} | {event.venue}
          </p>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            {event.description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to={`/events/${createSlug(event.title)}`}
              className="rounded-lg bg-blue-950 px-6 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
            >
              View Details
            </Link>
            <Link
              to="/mass-times"
              className="rounded-lg border border-blue-950 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
            >
              View Mass Schedule
            </Link>
            <a
              href={event.mapLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-blue-950 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
            >
              Open Map
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

export default FeaturedEvent;
