import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function News() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-blue-950 mb-6">
          News & Announcements
        </h1>
        <p className="text-gray-700">
          Diocese news, official notices, announcements, and updates will be displayed here.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default News;