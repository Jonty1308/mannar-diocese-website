import { Link } from "react-router-dom";

function ParishCard({ parish }) {
  const sundayMass = parish.sundayMass.join(" | ");
  const weekdayMass = parish.weekdayMass.join(" | ");

  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-950 px-3 py-1 text-sm font-semibold text-white">
          {parish.churchType}
        </span>
        <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-800">
          {parish.deanery}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-blue-950">{parish.name}</h3>
      <p className="mt-2 font-semibold text-yellow-700">{parish.location}</p>
      <p className="mt-4 leading-7 text-gray-600">{parish.description}</p>

      <dl className="mt-5 space-y-3 text-sm text-gray-700">
        <div>
          <dt className="font-semibold text-blue-950">Parish Priest</dt>
          <dd>{parish.parishPriest}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Sunday Mass</dt>
          <dd>{sundayMass}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Weekday Mass</dt>
          <dd>{weekdayMass}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Feast Day</dt>
          <dd>{parish.feastDay}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {parish.detailsPath ? (
          <Link
            to={parish.detailsPath}
            className="rounded-lg bg-blue-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
          >
            View Details
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="rounded-lg bg-gray-200 px-5 py-3 text-center font-semibold text-gray-500"
          >
            Details Soon
          </button>
        )}

        <a
          href={parish.mapLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-blue-950 px-5 py-3 text-center font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
        >
          Open Map
        </a>
      </div>
    </article>
  );
}

export default ParishCard;
