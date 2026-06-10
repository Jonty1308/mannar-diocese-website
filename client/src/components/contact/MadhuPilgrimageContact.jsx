import { Link } from "react-router-dom";
import madhuMatha from "../../assets/madhu-matha.jpg";

function MadhuPilgrimageContact() {
  return (
    <section className="bg-blue-950 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <img
          src={madhuMatha}
          alt="Our Lady of Madhu Shrine"
          className="h-80 w-full rounded-lg object-cover shadow-2xl"
        />

        <div>
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            Pilgrimage Information
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Our Lady of Madhu Shrine Contact Help
          </h2>
          <p className="mt-5 leading-8 text-blue-100">
            For pilgrimage-related information, feast schedules, novena details,
            shrine updates, and travel-related guidance, please refer to the
            official Diocese announcements or contact the Diocese office.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/events"
              className="rounded-lg bg-yellow-400 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-yellow-300 transition"
            >
              View Madhu Events
            </Link>
            <Link
              to="/mass-times"
              className="rounded-lg border border-white px-6 py-3 text-center font-semibold text-white hover:bg-white hover:text-blue-950 transition"
            >
              View Mass Times
            </Link>
            <a
              href="https://www.google.com/maps/search/National+Shrine+of+Our+Lady+of+Madhu"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white px-6 py-3 text-center font-semibold text-white hover:bg-white hover:text-blue-950 transition"
            >
              Open Map
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MadhuPilgrimageContact;
