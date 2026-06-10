function ImportantNotice({ notices }) {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-lg border-l-4 border-yellow-500 bg-slate-100 p-6">
          <p className="font-semibold uppercase tracking-wide text-yellow-700">
            Important Notice
          </p>
          <h2 className="mt-2 text-2xl font-bold text-blue-950">
            Please check latest updates before visiting
          </h2>
          <ul className="mt-5 space-y-3 text-gray-700">
            {notices.map((notice) => (
              <li key={notice}>{notice}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ImportantNotice;
