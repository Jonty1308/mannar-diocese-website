import { Link } from "react-router-dom";
import { createSlug } from "../../utils/slug";

function EventCard({ event }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-950 px-3 py-1 text-sm font-semibold text-white">
          {event.category}
        </span>
        <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-800">
          {event.status}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-blue-950">{event.title}</h3>
      <p className="mt-2 font-semibold text-yellow-700">
        {event.displayDate} | {event.startTime} - {event.endTime}
      </p>
      <p className="mt-2 text-sm font-semibold text-gray-500">
        Venue: {event.venue}
      </p>
      <p className="mt-4 leading-7 text-gray-600">{event.description}</p>

      <dl className="mt-5 space-y-2 text-sm text-gray-700">
        <div>
          <dt className="font-semibold text-blue-950">Organizer</dt>
          <dd>{event.organizer}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Audience</dt>
          <dd>{event.audience.join(" | ")}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          to={`/events/${createSlug(event.title)}`}
          className="rounded-lg bg-blue-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
        >
          View Details
        </Link>
        <a
          href={event.mapLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-blue-950 px-5 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
        >
          Open Map
        </a>
      </div>
    </article>
  );
}

export default EventCard;
