function ContactNotice() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-lg border-l-4 border-yellow-500 bg-white p-6 shadow-sm">
          <p className="font-semibold uppercase tracking-wide text-yellow-700">
            Emergency / Important Notice
          </p>
          <h2 className="mt-2 text-2xl font-bold text-blue-950">
            Contact the right office for urgent matters
          </h2>
          <p className="mt-4 leading-7 text-gray-700">
            For urgent parish-related matters, please contact the relevant
            parish office directly. For official Diocese matters, contact the
            Diocese office during working hours. Response times may vary during
            feast seasons, public holidays, and special diocesan events.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ContactNotice;
