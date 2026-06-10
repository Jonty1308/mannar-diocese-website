import { Link } from "react-router-dom";

const links = [
  {
    title: "Find a Parish",
    description: "Search parishes, churches, shrines, and mission stations.",
    to: "/parishes",
  },
  {
    title: "Mass Times",
    description: "View Sunday, weekday, feast, and special Mass schedules.",
    to: "/mass-times",
  },
  {
    title: "Latest News",
    description: "Read official Diocese announcements and Catholic updates.",
    to: "/news",
  },
  {
    title: "Upcoming Events",
    description: "Explore retreats, feasts, youth programs, and meetings.",
    to: "/events",
  },
  {
    title: "Contact Office",
    description: "Find Diocese office contact details and send a message.",
    to: "/contact",
  },
  {
    title: "Resources",
    description: "Access circulars, forms, prayers, and pastoral documents.",
    to: "/resources",
  },
];

function QuickLinks() {
  return (
    <section className="relative z-20 max-w-7xl mx-auto px-6 -mt-16 pb-16">
      <h2 className="text-3xl font-bold text-white mb-8">Quick Access</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {links.map((item) => (
          <Link
            key={item.title}
            to={item.to}
            className="group rounded-lg border border-gray-300 bg-slate-100 p-6 shadow-sm transition hover:-translate-y-1 hover:border-yellow-400 hover:bg-white hover:shadow-lg"
          >
            <div className="mb-5 h-1 w-16 rounded-full bg-yellow-500 transition group-hover:w-24"></div>
            <h3 className="text-xl font-semibold text-blue-950">
              {item.title}
            </h3>
            <p className="text-gray-600 mt-3 leading-7">{item.description}</p>
            <span className="mt-5 inline-flex font-semibold text-blue-950 group-hover:text-yellow-700">
              Open Page
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default QuickLinks;
