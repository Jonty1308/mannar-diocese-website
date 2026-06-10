import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import NewsCard from "../../components/news/NewsCard";
import { newsItems } from "../../data/news";
import { createSlug } from "../../utils/slug";

function NewsDetail() {
  const { newsSlug } = useParams();
  const item = newsItems.find((newsItem) => createSlug(newsItem.title) === newsSlug);
  const relatedItems = newsItems
    .filter((newsItem) => item && newsItem.id !== item.id && newsItem.category === item.category)
    .slice(0, 2);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            News & Announcements
          </p>
          <h1 className="mt-4 text-4xl font-bold text-blue-950">
            News article not found
          </h1>
          <p className="mt-4 text-gray-700">
            This announcement is not available yet.
          </p>
          <Link
            to="/news"
            className="mt-8 inline-flex rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900 transition"
          >
            Back to News
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            {item.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            {item.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Published on {item.displayDate} by {item.author}
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <article className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <p className="text-lg leading-8 text-gray-700">
              {item.shortDescription}
            </p>

            <div className="mt-8 space-y-5 leading-8 text-gray-700">
              {item.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {item.attachment && (
              <div className="mt-10 rounded-lg bg-slate-100 p-6">
                <p className="font-semibold uppercase tracking-wide text-yellow-700">
                  Attachment
                </p>
                <h2 className="mt-2 text-2xl font-bold text-blue-950">
                  {item.attachment.label}
                </h2>
                <p className="mt-2 text-gray-600">
                  File: {item.attachment.fileName}
                </p>
                <button
                  type="button"
                  className="mt-5 rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white"
                >
                  Download PDF
                </button>
              </div>
            )}

            {item.relatedLinks.length > 0 && (
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                {item.relatedLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="rounded-lg border border-blue-950 px-5 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </article>

          <aside className="space-y-5">
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-blue-950">Article Details</h2>
              <dl className="mt-5 space-y-3 text-sm text-gray-700">
                <div>
                  <dt className="font-semibold text-blue-950">Source</dt>
                  <dd>{item.source}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Parish</dt>
                  <dd>{item.parish}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Language</dt>
                  <dd>{item.language}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Status</dt>
                  <dd>{item.status}</dd>
                </div>
              </dl>
            </div>

            <Link
              to="/news"
              className="block rounded-lg bg-blue-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
            >
              Back to News
            </Link>
          </aside>
        </div>

        {relatedItems.length > 0 && (
          <section className="mt-16">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Related News
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              More from {item.category}
            </h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {relatedItems.map((relatedItem) => (
                <NewsCard key={relatedItem.id} item={relatedItem} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default NewsDetail;
