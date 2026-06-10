import { Link } from "react-router-dom";

function NewsContactNotice() {
  return (
    <section className="bg-blue-950 py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            Official Updates
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Need to publish or update an announcement?
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-blue-100">
            Please contact the Diocese office to update news, parish notices,
            feast schedules, Bishop messages, event details, or official
            documents.
          </p>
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

export default NewsContactNotice;
