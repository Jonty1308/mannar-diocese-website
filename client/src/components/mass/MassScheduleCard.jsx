import { Link } from "react-router-dom";

function MassScheduleCard({ schedule }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-950 px-3 py-1 text-sm font-semibold text-white">
          {schedule.massType}
        </span>
        <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-800">
          {schedule.day}
        </span>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-700">
          {schedule.language}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-blue-950">
        {schedule.parishName}
      </h3>
      <p className="mt-2 font-semibold text-yellow-700">
        {schedule.location} | {schedule.churchType}
      </p>

      <div className="mt-5 rounded-lg bg-gray-50 p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
          Mass Time
        </p>
        <p className="mt-2 text-3xl font-bold text-blue-950">
          {schedule.time}
        </p>
      </div>

      <dl className="mt-5 space-y-3 text-sm text-gray-700">
        <div>
          <dt className="font-semibold text-blue-950">Church</dt>
          <dd>{schedule.churchName}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Priest</dt>
          <dd>{schedule.priest}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Contact</dt>
          <dd>{schedule.contactNumber}</dd>
        </div>
        <div>
          <dt className="font-semibold text-blue-950">Last Updated</dt>
          <dd>{schedule.lastUpdated}</dd>
        </div>
      </dl>

      <p className="mt-4 text-sm leading-6 text-gray-500">{schedule.notes}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {schedule.parishPath ? (
          <Link
            to={schedule.parishPath}
            className="rounded-lg bg-blue-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
          >
            View Parish
          </Link>
        ) : (
          <Link
            to="/parishes"
            className="rounded-lg bg-blue-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-900 transition"
          >
            View Parishes
          </Link>
        )}

        <a
          href={schedule.mapLink}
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

export default MassScheduleCard;
