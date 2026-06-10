import madhuMatha from "../../assets/madhu-matha.jpg";

function FeaturedShrine({ shrine }) {
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <img
          src={madhuMatha}
          alt="National Shrine of Our Lady of Madhu"
          className="h-80 w-full rounded-lg object-cover shadow-xl"
        />

        <div>
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Featured Shrine
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            {shrine.name}
          </h2>
          <p className="mt-5 leading-8 text-gray-700">{shrine.description}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={shrine.mapLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-blue-950 px-6 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
            >
              Open Map
            </a>
            <a
              href="/contact"
              className="rounded-lg border border-blue-950 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
            >
              Contact Diocese Office
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedShrine;
