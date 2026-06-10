import madhuMatha from "../../assets/madhu-matha.jpg";

function MadhuShrineSchedule({ schedule }) {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <img
          src={madhuMatha}
          alt="Our Lady of Madhu Shrine"
          className="h-80 w-full rounded-lg object-cover shadow-xl"
        />

        <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-7">
          <p className="font-semibold uppercase tracking-wide text-yellow-700">
            Featured Shrine Mass Schedule
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Our Lady of Madhu Shrine Mass Schedule
          </h2>
          <p className="mt-5 leading-8 text-gray-700">
            The Shrine of Our Lady of Madhu is one of the most important
            Catholic pilgrimage sites in Sri Lanka. Pilgrims can view regular
            Mass times, feast Masses, novena schedules, and pilgrimage season
            updates here.
          </p>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-blue-950">Daily Mass</dt>
              <dd className="text-gray-700">To be updated</dd>
            </div>
            <div>
              <dt className="font-semibold text-blue-950">Sunday Mass</dt>
              <dd className="text-gray-700">{schedule?.time || "To be updated"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-blue-950">Novena Schedule</dt>
              <dd className="text-gray-700">To be updated</dd>
            </div>
            <div>
              <dt className="font-semibold text-blue-950">Feast Mass</dt>
              <dd className="text-gray-700">To be updated</dd>
            </div>
            <div>
              <dt className="font-semibold text-blue-950">Pilgrimage Season</dt>
              <dd className="text-gray-700">Confirm with the shrine office</dd>
            </div>
            <div>
              <dt className="font-semibold text-blue-950">Language</dt>
              <dd className="text-gray-700">{schedule?.language || "Tamil"}</dd>
            </div>
          </dl>

          <a
            href={schedule?.mapLink || "https://www.google.com/maps/search/National+Shrine+of+Our+Lady+of+Madhu"}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900 transition"
          >
            Open Map
          </a>
        </div>
      </div>
    </section>
  );
}

export default MadhuShrineSchedule;
