import { Link } from "react-router-dom";
import madhuMatha from "../../assets/madhu-matha.jpg";

function MadhuEventsHighlight({ events }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <img
          src={madhuMatha}
          alt="Our Lady of Madhu events"
          className="h-80 w-full rounded-lg object-cover shadow-xl"
        />

        <div>
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Our Lady of Madhu Events
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Shrine Events and Pilgrimage Updates
          </h2>
          <p className="mt-5 leading-8 text-gray-700">
            The Shrine of Our Lady of Madhu welcomes thousands of pilgrims every
            year for prayer, devotion, and feast celebrations. This section
            highlights important shrine events and pilgrimage updates.
          </p>

          <div className="mt-6 space-y-3">
            {events.map((event) => (
              <div key={event.id} className="rounded-lg bg-slate-100 p-4">
                <p className="font-bold text-blue-950">{event.title}</p>
                <p className="text-sm text-gray-600">
                  {event.displayDate} | {event.status}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/mass-times"
              className="rounded-lg bg-blue-950 px-6 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
            >
              View Mass Times
            </Link>
            <a
              href="https://www.google.com/maps/search/National+Shrine+of+Our+Lady+of+Madhu"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-blue-950 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
            >
              Open Map
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MadhuEventsHighlight;
