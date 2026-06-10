import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-20">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Page Not Found
        </p>
        <h1 className="mt-4 text-4xl font-bold text-blue-950">
          This page is not available
        </h1>
        <p className="mt-4 max-w-2xl text-gray-700">
          The page may have been moved, renamed, or is not part of the website yet.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900 transition"
        >
          Return Home
        </Link>
      </main>

      <Footer />
    </div>
  );
}

export default NotFound;
