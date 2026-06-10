import { Link } from "react-router-dom";

function QuickHelpSection({ links }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Quick Help
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Find Common Information Quickly
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {links.map((link) => (
            <article
              key={link.title}
              className="rounded-lg border border-gray-200 bg-slate-100 p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-blue-950">{link.title}</h3>
              <p className="mt-4 leading-7 text-gray-600">{link.description}</p>
              <Link
                to={link.to}
                className="mt-6 inline-flex rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white hover:bg-blue-900 transition"
              >
                {link.buttonLabel}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuickHelpSection;
