const leaders = [
  {
    role: "Universal Church",
    title: "Pope Leo XIV",
    subtitle: "267th Pope of the Catholic Church",
    details:
      "Born Robert Francis Prevost in Chicago. His pontificate began on 18 May 2025.",
    link: "https://www.vatican.va/content/leo-xiv/en.html",
  },
  {
    role: "Sri Lanka",
    title: "Malcolm Cardinal Ranjith",
    subtitle: "Archbishop of Colombo",
    details:
      "Cardinal-Priest of San Lorenzo in Lucina and the 9th Archbishop of Colombo.",
    link: "https://archdioceseofcolombo.lk/bishops/malcolm_cardinal_ranjith",
  },
  {
    role: "Diocese of Mannar",
    title: "Bishop Gnanapragasam Anthonypillai",
    subtitle: "Bishop of Mannar",
    details:
      "Appointed Bishop of Mannar on 14 December 2024. Born in Adampan in the Diocese of Mannar.",
    link: "https://www.catholic-hierarchy.org/diocese/dmann.html",
  },
];

function LeadershipFlow() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Church Leadership
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Catholic Leadership Flow
          </h2>
          <p className="mt-4 text-gray-700 leading-7">
            From the Holy Father to the Church in Sri Lanka and the Diocese of
            Mannar, this section gives visitors a quick view of the pastoral
            leadership connected to the Diocese.
          </p>
        </div>

        <div className="relative mt-10 max-w-4xl">
          <div className="absolute bottom-0 left-7 top-0 w-px bg-yellow-500/60"></div>

          {leaders.map((leader, index) => (
            <div key={leader.title} className="relative flex gap-6 pb-8 last:pb-0">
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-950 text-lg font-bold text-yellow-300 shadow-sm">
                  {index + 1}
              </div>

              <article className="flex-1 rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-yellow-700">
                      {leader.role}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-blue-950">
                      {leader.title}
                    </h3>
                    <p className="mt-2 font-semibold text-gray-700">
                      {leader.subtitle}
                    </p>
                  </div>

                  <a
                    href={leader.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex font-semibold text-blue-950 hover:text-yellow-700"
                  >
                    View Profile
                  </a>
                </div>

                <p className="mt-4 leading-7 text-gray-600">{leader.details}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LeadershipFlow;
