import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function Parishes() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-blue-950 mb-6">
          Parishes & Churches
        </h1>
        <p className="text-gray-700">
          Parish details, locations, priests, contacts, and Mass schedules will be shown here.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default Parishes;