function OfficeContactCards({ details }) {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Diocese Office Contact Details
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Catholic Diocese of Mannar
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((detail) => (
            <article
              key={detail.label}
              className="rounded-lg border border-gray-200 bg-slate-100 p-6 shadow-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-yellow-700">
                {detail.label}
              </p>
              <h3 className="mt-3 text-xl font-bold text-blue-950">
                {detail.value}
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                {detail.helper}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OfficeContactCards;
