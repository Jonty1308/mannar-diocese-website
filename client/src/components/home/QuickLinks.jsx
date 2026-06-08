const links = [
  "Find a Parish",
  "Mass Times",
  "Latest News",
  "Upcoming Events",
  "Contact Office",
  "Resources",
];

function QuickLinks() {
  return (
    <section className="relative z-20 max-w-7xl mx-auto px-6 -mt-16 pb-16">
      <h2 className="text-3xl font-bold text-white mb-8">
        Quick Access
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {links.map((item) => (
          <div
            key={item}
            className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold text-blue-950">{item}</h3>
            <p className="text-gray-600 mt-2">
              Easily access important Diocese information.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default QuickLinks;
