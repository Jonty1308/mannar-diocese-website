import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function Events() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-blue-950 mb-6">
          Events
        </h1>
        <p className="text-gray-700">
          Upcoming diocesan events, feast celebrations, retreats, and youth programs will be shown here.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default Events;