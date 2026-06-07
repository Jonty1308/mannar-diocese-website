function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-blue-950 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <p className="text-yellow-400 font-semibold mb-4">
          Welcome to the Official Website
        </p>

        <h2 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
          Catholic Diocese of Mannar
        </h2>

        <p className="mt-6 text-lg max-w-2xl text-blue-100">
          Serving God and His people through faith, love, unity, and pastoral mission.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-yellow-400 text-blue-950 px-6 py-3 rounded-lg font-semibold">
            View Parishes
          </button>

          <button className="border border-white px-6 py-3 rounded-lg font-semibold">
            Find Mass Times
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;