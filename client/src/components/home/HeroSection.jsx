import madhuMatha from "../../assets/madhu-matha.jpg";;

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-blue-950 bg-cover bg-center text-white"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(23, 37, 84, 0.96) 0%, rgba(30, 58, 138, 0.86) 48%, rgba(30, 64, 175, 0.72) 100%), url(${madhuMatha})`,
      }}
    >
      {/* Decorative background circle */}
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-yellow-400/10"></div>
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-white/5"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side Text */}
        <div>
          <p className="text-yellow-400 font-semibold mb-4 tracking-wide uppercase">
            Welcome to the Official Website
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Catholic Diocese of Mannar
          </h1>

          <p className="mt-6 text-lg md:text-xl max-w-2xl text-blue-100 leading-8">
            Serving God and His people through faith, love, unity, and pastoral mission.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="bg-yellow-400 text-blue-950 px-7 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
              View Parishes
            </button>

            <button className="border border-white px-7 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-950 transition">
              Find Mass Times
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
