const newsItems = [
  {
    category: "Mannar Diocese",
    title: "Manna.lk Diocese News Feed",
    date: "Updated by Mannar Catholic media",
    summary:
      "Local Diocese notices, parish events, ordinations, feast celebrations, and Mannar Catholic community updates.",
    link: "https://manna.lk/",
  },
  {
    category: "Sri Lankan Church",
    title: "New Apostolic Nuncio to Sri Lanka",
    date: "31 January 2026",
    summary:
      "Archbishop Andrzej Jozwowicz was appointed as the Holy See's diplomatic representative to Sri Lanka.",
    link: "https://archdioceseofcolombo.lk/article/New_Apostolic_Nuncio_to_Sri_Lanka/68",
  },
  {
    category: "Universal Church",
    title: "Pope Leo XIV General Audiences",
    date: "2026",
    summary:
      "Recent teachings and addresses from Pope Leo XIV, including weekly audiences and Vatican updates.",
    link: "https://www.vatican.va/content/leo-xiv/en/audiences/2026.html",
  },
];

function CatholicNewsSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Catholic News
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Trending Church Updates
            </h2>
          </div>
          <a
            href="https://manna.lk/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-blue-950 hover:text-yellow-700"
          >
            Visit Manna News
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {newsItems.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-yellow-700">
                {item.category}
              </p>
              <h3 className="mt-3 text-xl font-bold text-blue-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-gray-500">
                {item.date}
              </p>
              <p className="mt-4 leading-7 text-gray-600">{item.summary}</p>
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex font-semibold text-blue-950 hover:text-yellow-700"
              >
                Read More
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CatholicNewsSection;
