function SocialLinks({ links }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Social Media
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Follow Official Diocese Updates
        </h2>

        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full border border-blue-950 px-5 py-2 font-semibold text-blue-950 hover:bg-blue-950 hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SocialLinks;
