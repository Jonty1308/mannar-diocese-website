function DownloadNotices({ items }) {
  const attachments = items.filter((item) => item.attachment);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Download Attachments
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Circulars, Forms, Schedules, and Notices
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {attachments.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-blue-950">
                {item.attachment.label}
              </h3>
              <p className="mt-3 text-gray-600">{item.title}</p>
              <p className="mt-2 text-sm text-gray-500">
                File: {item.attachment.fileName}
              </p>
              <button
                type="button"
                className="mt-5 rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white"
              >
                Download PDF
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DownloadNotices;
