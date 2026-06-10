import { Link } from "react-router-dom";

function EventNotice({ notices }) {
  return (
    <section className="bg-blue-950 py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            Important Notice
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Confirm event details before attending
          </h2>
          <ul className="mt-4 max-w-3xl space-y-2 leading-7 text-blue-100">
            {notices.map((notice) => (
              <li key={notice}>{notice}</li>
            ))}
          </ul>
        </div>
        <Link
          to="/contact"
          className="rounded-lg bg-yellow-400 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-yellow-300 transition"
        >
          Contact Diocese Office
        </Link>
      </div>
    </section>
  );
}

export default EventNotice;
