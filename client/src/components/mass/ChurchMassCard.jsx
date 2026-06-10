import { Link } from "react-router-dom";
import { createSlug } from "../../utils/slug";

function ChurchMassCard({ church }) {
  const firstKnownTime =
    church.schedules.find((schedule) => schedule.time !== "To be updated") ||
    church.schedules[0];
  const languages = [...new Set(church.schedules.map((schedule) => schedule.language))];
  const days = [...new Set(church.schedules.map((schedule) => schedule.day))];
  const massTypes = [...new Set(church.schedules.map((schedule) => schedule.massType))];

  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-950 px-3 py-1 text-sm font-semibold text-white">
          {church.churchType}
        </span>
        <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-800">
          {church.area}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-blue-950">
        {church.parishName}
      </h3>
      <p className="mt-2 font-semibold text-yellow-700">{church.location}</p>

      <div className="mt-5 rounded-lg bg-gray-50 p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
          First Listed Mass
        </p>
        <p className="mt-2 text-3xl font-bold text-blue-950">
          {firstKnownTime?.time || "To be updated"}
        </p>
        <p className="mt-2 text-sm text-gray-600">
          {firstKnownTime?.day} | {firstKnownTime?.massType}
        </p>
      </div>

      <dl className="mt-5 space-y-3 text-sm text-gray-700">
        <div>
          <dt className="font-semibold text-blue-950">Available Days</dt>
          <dd>{days.join(" | ")}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Mass Types</dt>
          <dd>{massTypes.join(" | ")}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Languages</dt>
          <dd>{languages.join(" | ")}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Schedules</dt>
          <dd>{church.schedules.length} listed</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          to={`/mass-times/${createSlug(church.parishName)}`}
          className="rounded-lg bg-blue-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
        >
          View Mass Times
        </Link>
        <a
          href={church.mapLink}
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

export default ChurchMassCard;
