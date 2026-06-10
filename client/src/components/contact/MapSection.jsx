function MapSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Find Us on Map
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Visit the Diocese Office
          </h2>
          <p className="mt-5 leading-8 text-gray-700">
            Visit the Diocese office using the map link below. For exact
            directions, open the location in Google Maps.
          </p>
          <a
            href="https://www.google.com/maps/search/Bishop%27s+House+Mannar+Sri+Lanka"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900 transition"
          >
            Open in Google Maps
          </a>
        </div>

        <div className="rounded-lg border border-gray-200 bg-slate-100 p-8 shadow-sm">
          <p className="font-semibold uppercase tracking-wide text-yellow-700">
            Map Placeholder
          </p>
          <h3 className="mt-3 text-2xl font-bold text-blue-950">
            Bishop's House, Mannar
          </h3>
          <p className="mt-4 leading-7 text-gray-600">
            A Google Map embed can be added later after performance testing. The
            first version uses a direct Google Maps link for speed and
            simplicity.
          </p>
        </div>
      </div>
    </section>
  );
}

export default MapSection;
