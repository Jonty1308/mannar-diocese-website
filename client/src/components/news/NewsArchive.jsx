function NewsArchive({ years }) {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          News Archive
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Previous Announcements
        </h2>

        <div className="mt-8 flex flex-wrap gap-3">
          {years.map((year) => (
            <button
              key={year}
              type="button"
              className="rounded-full border border-blue-950 px-5 py-2 font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
            >
              {year}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NewsArchive;
