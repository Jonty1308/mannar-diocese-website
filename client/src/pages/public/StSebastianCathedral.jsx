import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const clergy = [
  {
    role: "Bishop of Mannar",
    name: "Most Rev. Dr. Gnanapragasam Anthonypillai",
    note: "Diocesan bishop and chief shepherd of the Diocese of Mannar.",
  },
  {
    role: "Cathedral Parish Priest",
    name: "To be updated",
    note: "Current parish priest details should be confirmed by the Cathedral parish office.",
  },
  {
    role: "Assistant Priests / Rev. Fathers",
    name: "To be updated",
    note: "Assistant clergy names and responsibilities can be added from the parish directory.",
  },
];

const parishStats = [
  { label: "Catholic Families", value: "To be updated" },
  { label: "Catholic Population", value: "To be updated" },
  { label: "Family Units / Anbiyams", value: "To be updated" },
  { label: "Sub-Churches", value: "To be updated" },
];

const schools = [
  {
    name: "Catholic Schools",
    detail:
      "School names, principals, contact details, and student statistics can be added after confirmation from the parish or Diocese education office.",
  },
  {
    name: "Catechism / Sunday School",
    detail:
      "Catechism classes, teachers, student numbers, and class schedules can be listed here.",
  },
];

const religiousCommunities = [
  {
    name: "Holy Family Convent",
    detail:
      "Mission, sisters in service, ministries, and contact details can be added after parish confirmation.",
  },
  {
    name: "Other Religious / Missionary Communities",
    detail:
      "Convents, brothers, missionary societies, and apostolic communities connected to the Cathedral area can be listed here.",
  },
];

const subChurches = [
  {
    name: "St. Mary's Church",
    location: "Mannar Cathedral Parish",
    detail:
      "A church connected with the Cathedral Parish and the Catholic history of Mannar.",
  },
  {
    name: "Other Sub-Churches",
    location: "Cathedral Parish Area",
    detail:
      "Sub-stations, chapels, and village churches can be added with Mass times and feast details.",
  },
];

const parishServices = [
  "Holy Mass and sacraments",
  "Catechism and faith formation",
  "Youth ministry",
  "Family visits and pastoral care",
  "Choir and liturgical ministries",
  "Charity and social outreach",
  "Feast celebrations",
  "School and convent collaboration",
];

function StSebastianCathedral() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            Cathedral Parish
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            St. Sebastian's Cathedral, Mannar
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            The cathedral church and principal seat of the Catholic Diocese of
            Mannar, serving as a center of worship, diocesan unity, pastoral
            leadership, and parish life.
          </p>
        </div>
      </section>

      <main>
        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-600">
                Church Details
              </p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                About the Cathedral
              </h2>
            </div>
            <div className="space-y-5 leading-8 text-gray-700">
              <p>
                St. Sebastian's Cathedral is located in Mannar and is the seat
                of the Roman Catholic Diocese of Mannar. As the cathedral, it is
                the church of the bishop's cathedra and a visible sign of unity
                for the Diocese.
              </p>
              <p>
                This page is prepared as a parish profile page. Exact parish
                statistics, clergy assignments, school details, and sub-church
                information can be updated later through the admin panel.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Clergy
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Bishop, Parish Priest, and Rev. Fathers
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {clergy.map((person) => (
                <article
                  key={person.role}
                  className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-yellow-700">
                    {person.role}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-blue-950">
                    {person.name}
                  </h3>
                  <p className="mt-4 leading-7 text-gray-600">{person.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Parish Statistics
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Catholic Families and Population
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {parishStats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                    {item.label}
                  </p>
                  <p className="mt-3 text-2xl font-bold text-blue-950">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">
            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-600">
                Catholic Schools
              </p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                Education and Faith Formation
              </h2>
              <div className="mt-8 space-y-5">
                {schools.map((school) => (
                  <article
                    key={school.name}
                    className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    <h3 className="text-xl font-bold text-blue-950">
                      {school.name}
                    </h3>
                    <p className="mt-4 leading-7 text-gray-600">
                      {school.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-600">
                Missionaries and Convents
              </p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                Religious Communities
              </h2>
              <div className="mt-8 space-y-5">
                {religiousCommunities.map((community) => (
                  <article
                    key={community.name}
                    className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    <h3 className="text-xl font-bold text-blue-950">
                      {community.name}
                    </h3>
                    <p className="mt-4 leading-7 text-gray-600">
                      {community.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Sub-Churches
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Churches in the Cathedral Parish Area
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {subChurches.map((church) => (
                <article
                  key={church.name}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
                >
                  <h3 className="text-xl font-bold text-blue-950">
                    {church.name}
                  </h3>
                  <p className="mt-2 font-semibold text-yellow-700">
                    {church.location}
                  </p>
                  <p className="mt-4 leading-7 text-gray-600">
                    {church.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Parish Life
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Ministries and Services
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {parishServices.map((service) => (
                <div
                  key={service}
                  className="rounded-lg border border-gray-200 bg-white p-5 text-gray-700 shadow-sm"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-950 py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-300">
                Parish Directory
              </p>
              <h2 className="mt-3 text-3xl font-bold">
                Explore other parishes and churches
              </h2>
            </div>
            <Link
              to="/parishes"
              className="rounded-lg bg-yellow-400 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-yellow-300 transition"
            >
              Back to Parishes
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default StSebastianCathedral;
