import NewsCard from "./NewsCard";

function BishopMessages({ items }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Bishop Messages
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Pastoral Messages and Official Letters
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BishopMessages;
