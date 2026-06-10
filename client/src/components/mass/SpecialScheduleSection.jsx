function SpecialScheduleSection({ schedules }) {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Liturgical Seasons
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Special Feast and Seasonal Schedules
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {schedules.map((schedule) => (
            <article
              key={schedule.title}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-blue-950">
                {schedule.title}
              </h3>
              <ul className="mt-5 space-y-3 text-gray-700">
                {schedule.items.map((item) => (
                  <li key={item} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SpecialScheduleSection;
