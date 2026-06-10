import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import madhuMatha from "../../assets/madhu-matha.jpg";

const importantChurches = [
  {
    name: "St. Sebastian's Cathedral",
    location: "Mannar",
    description:
      "The cathedral church and principal seat of the Bishop of Mannar.",
    to: "/parishes/st-sebastians-cathedral",
  },
  {
    name: "National Shrine of Our Lady of Madhu",
    location: "Madhu",
    description:
      "A major Marian shrine and spiritual heart of the Diocese, known for pilgrimage, prayer, and reconciliation.",
  },
  {
    name: "St. Mary's Church",
    location: "Mannar Cathedral Parish",
    description:
      "A historic church connected with the early Catholic story of the Mannar Diocese.",
  },
  {
    name: "St. Anne's Church",
    location: "Vankalai",
    description:
      "An important parish community serving the faithful of the Mannar coastal region.",
  },
  {
    name: "St. Lawrence Church",
    location: "Talaimannar",
    description:
      "A parish church serving families and fishing communities in the Talaimannar area.",
  },
  {
    name: "Christ the King Church",
    location: "Santhapuram",
    description:
      "A notable Catholic church within the wider pastoral life of Mannar.",
  },
];

const leadershipFlow = [
  {
    role: "Holy Father",
    name: "Pope Leo XIV",
    detail: "Universal shepherd of the Catholic Church.",
  },
  {
    role: "Metropolitan Archbishop",
    name: "Malcolm Cardinal Ranjith",
    detail: "Archbishop of Colombo, the metropolitan see for Mannar.",
  },
  {
    role: "Bishop of Mannar",
    name: "Bishop Gnanapragasam Anthonypillai",
    detail: "Appointed Bishop of Mannar on 14 December 2024.",
  },
  {
    role: "Local Pastoral Life",
    name: "Priests, religious, catechists, and parish communities",
    detail: "Serve parishes, shrines, schools, families, youth, and the poor.",
  },
];

const coreValues = [
  "Faithful worship",
  "Pastoral care",
  "Unity and reconciliation",
  "Service to the poor",
  "Catholic education",
  "Respect for human dignity",
];

const ministries = [
  "Parish pastoral care",
  "Catechism and faith formation",
  "Youth ministry",
  "Family apostolate",
  "Education and schools",
  "Charity and social service",
  "Shrine and pilgrimage ministry",
  "Vocations and seminary formation",
];

const stats = [
  { label: "Established", value: "24 Jan 1981" },
  { label: "Area", value: "3,998 km2" },
  { label: "Catholics", value: "94,111" },
  { label: "Total Population", value: "448,821" },
  { label: "Catholic Share", value: "21.0%" },
  { label: "Parishes", value: "50" },
  { label: "Priests", value: "77" },
  { label: "Religious", value: "233" },
];

function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            About the Diocese
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Catholic Diocese of Mannar
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            A Roman Catholic Diocese in northwestern Sri Lanka, dedicated to
            serving the faithful through worship, pastoral care, education,
            charity, and the mission of the Gospel.
          </p>
        </div>
      </section>

      <main>
        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-600">
                Short Introduction
              </p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                A Diocese Rooted in Faith and Service
              </h2>
              <p className="mt-5 leading-8 text-gray-700">
                The Catholic Diocese of Mannar serves communities across Mannar
                and surrounding mission areas with a special devotion to Our
                Lady of Madhu. The Diocese brings together parishes, shrines,
                schools, religious communities, ministries, and social services
                to support the spiritual and human needs of the people.
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-2xl font-bold text-blue-950">
                St. Sebastian's Cathedral
              </h3>
              <p className="mt-4 leading-7 text-gray-700">
                St. Sebastian's Cathedral in Mannar is the cathedral church of
                the Diocese. As the bishop's principal church, it stands as a
                sign of diocesan unity, worship, and pastoral leadership.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="font-semibold uppercase tracking-wide text-yellow-600">
                  History
                </p>
                <h2 className="mt-3 text-3xl font-bold text-blue-950">
                  From Mission Roots to Diocese
                </h2>
              </div>
              <div className="space-y-5 leading-8 text-gray-700">
                <p>
                  The Diocese of Mannar was established on 24 January 1981 from
                  territory connected with the Diocese of Jaffna, and became a
                  suffragan diocese of the Archdiocese of Colombo.
                </p>
                <p>
                  Mannar has a deep Catholic heritage shaped by coastal parish
                  communities, missionary history, the witness of the faithful,
                  and the continuing devotion to Our Lady of Madhu.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">
            <div className="rounded-lg border border-gray-200 p-8">
              <p className="font-semibold uppercase tracking-wide text-yellow-600">
                Mission
              </p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                Proclaiming Christ Through Service
              </h2>
              <p className="mt-5 leading-8 text-gray-700">
                To serve God and His people by strengthening faith, celebrating
                the sacraments, forming disciples, caring for families, and
                standing close to the poor and vulnerable.
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 p-8">
              <p className="font-semibold uppercase tracking-wide text-yellow-600">
                Vision
              </p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                A Faithful and United Diocese
              </h2>
              <p className="mt-5 leading-8 text-gray-700">
                To build a peaceful, prayerful, and missionary Catholic
                community where every parish and ministry reflects the love,
                mercy, and hope of Christ.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Core Values
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Values That Guide the Diocese
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {coreValues.map((value) => (
                <div
                  key={value}
                  className="rounded-lg border border-gray-200 bg-white p-5 font-semibold text-blue-950 shadow-sm"
                >
                  {value}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Bishop and Leadership
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Flow of Leadership
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-4">
              {leadershipFlow.map((item, index) => (
                <article
                  key={item.role}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-950 font-bold text-yellow-300">
                    {index + 1}
                  </div>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-yellow-700">
                    {item.role}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-blue-950">
                    {item.name}
                  </h3>
                  <p className="mt-4 leading-7 text-gray-600">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-600">
                Pastoral Mission
              </p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                Serving Every Parish Community
              </h2>
            </div>
            <p className="leading-8 text-gray-700">
              The pastoral mission of the Diocese includes sacramental life,
              evangelization, catechism, youth formation, family support,
              education, social care, reconciliation, and accompaniment of
              communities affected by poverty, migration, and social hardship.
            </p>
          </div>
        </section>

        <section className="bg-blue-950 py-16 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-center">
            <img
              src={madhuMatha}
              alt="National Shrine of Our Lady of Madhu"
              className="h-80 w-full rounded-lg object-cover shadow-2xl"
            />
            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-300">
                Our Lady of Madhu
              </p>
              <h2 className="mt-3 text-3xl font-bold">
                Spiritual Heart of the Diocese
              </h2>
              <p className="mt-5 leading-8 text-blue-100">
                The National Shrine of Our Lady of Madhu is one of Sri Lanka's
                most beloved Catholic pilgrimage places. It is a place of
                prayer, healing, thanksgiving, and unity for Catholics and
                visitors from across the country.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Important Churches
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Cathedral, Shrine, and Parish Communities
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {importantChurches.map((church) => (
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
                    {church.description}
                  </p>
                  {church.to && (
                    <Link
                      to={church.to}
                      className="mt-5 inline-flex font-semibold text-blue-950 hover:text-yellow-700"
                    >
                      View Church Details
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Ministries and Services
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Serving Faith, Family, and Society
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ministries.map((ministry) => (
                <div
                  key={ministry}
                  className="rounded-lg border border-gray-200 bg-white p-5 text-gray-700 shadow-sm"
                >
                  {ministry}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold uppercase tracking-wide text-yellow-600">
              Diocese Statistics
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              Mannar Diocese at a Glance
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                    {item.label}
                  </p>
                  <p className="mt-3 text-3xl font-bold text-blue-950">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-gray-500">
              Statistics shown from recent public Catholic directory data.
            </p>
          </div>
        </section>

        <section className="bg-blue-950 py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold uppercase tracking-wide text-yellow-300">
                Visit and Connect
              </p>
              <h2 className="mt-3 text-3xl font-bold">
                Find a parish, Mass time, or Diocese contact
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/parishes"
                className="rounded-lg bg-yellow-400 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-yellow-300 transition"
              >
                View Parishes
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-white px-6 py-3 text-center font-semibold text-white hover:bg-white hover:text-blue-950 transition"
              >
                Contact Office
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default About;
