import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const resources = [
  "Diocese circulars",
  "Parish forms",
  "Prayer documents",
  "Catechism materials",
  "Pastoral letters",
  "Downloadable PDFs",
];

function Resources() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            Diocese Documents
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">Resources</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Access circulars, forms, prayers, catechism materials, pastoral
            letters, and other Diocese documents.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((item) => (
            <article
              key={item}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-bold text-blue-950">{item}</h2>
              <p className="mt-3 leading-7 text-gray-600">
                Documents and downloads will be added here as the Diocese
                resource library grows.
              </p>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Resources;
