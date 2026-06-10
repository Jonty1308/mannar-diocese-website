import NewsCard from "./NewsCard";

function NewsGrid({ items }) {
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Latest Updates
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              News Cards
            </h2>
          </div>
          <p className="text-gray-600">{items.length} update(s)</p>
        </div>

        {items.length > 0 ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {items.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-gray-200 bg-white p-8 text-gray-700">
            No news matched your search. Try another title, category, parish,
            date, or keyword.
          </div>
        )}
      </div>
    </section>
  );
}

export default NewsGrid;
