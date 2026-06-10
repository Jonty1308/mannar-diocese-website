function PrayerScheduleSection({ schedules }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Sacraments and Prayer
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Confession, Adoration, Rosary, and Novena
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {schedules.map((schedule) => (
            <article
              key={schedule.title}
              className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-blue-950">
                {schedule.title}
              </h3>
              <p className="mt-4 leading-7 text-gray-600">{schedule.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PrayerScheduleSection;
