import { Link } from "react-router-dom";
import { createSlug } from "../../utils/slug";

function NewsCard({ item }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-950 px-3 py-1 text-sm font-semibold text-white">
          {item.category}
        </span>
        {item.isImportant && (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-800">
            Important
          </span>
        )}
      </div>

      <h3 className="mt-5 text-2xl font-bold text-blue-950">{item.title}</h3>
      <p className="mt-2 text-sm font-semibold text-gray-500">
        {item.displayDate} | {item.author}
      </p>
      <p className="mt-4 leading-7 text-gray-600">{item.shortDescription}</p>

      <div className="mt-5 text-sm text-gray-600">
        <p>
          <span className="font-semibold text-blue-950">Parish:</span>{" "}
          {item.parish}
        </p>
        <p>
          <span className="font-semibold text-blue-950">Language:</span>{" "}
          {item.language}
        </p>
      </div>

      <Link
        to={`/news/${createSlug(item.title)}`}
        className="mt-6 inline-flex font-semibold text-blue-950 hover:text-yellow-700"
      >
        Read More
      </Link>
    </article>
  );
}

export default NewsCard;
