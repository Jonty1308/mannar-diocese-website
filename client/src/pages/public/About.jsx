import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-blue-950 mb-6">
          About the Diocese
        </h1>
        <p className="text-gray-700 leading-8 max-w-3xl">
          The Catholic Diocese of Mannar serves the faithful through pastoral care,
          worship, education, charity, and community service. This page will provide
          the history, mission, vision, and diocesan structure.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default About;