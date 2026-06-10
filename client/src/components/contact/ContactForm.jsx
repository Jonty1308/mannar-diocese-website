function ContactForm({ inquiryTypes }) {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Send a Message
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Contact Form
          </h2>
          <p className="mt-5 leading-8 text-gray-700">
            Use this form to send inquiries to the Diocese office. In the first
            version this is a frontend form; later it can save messages to
            MongoDB and display them in the admin panel.
          </p>
          <p className="mt-5 rounded-lg bg-white p-5 text-sm leading-6 text-gray-600 shadow-sm">
            Your contact details will be used only to respond to your inquiry.
            Personal information submitted through this form will not be shared
            publicly.
          </p>
        </div>

        <form className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="font-semibold text-blue-950">Full Name</span>
              <input
                type="text"
                required
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-900"
              />
            </label>

            <label className="block">
              <span className="font-semibold text-blue-950">Email Address</span>
              <input
                type="email"
                required
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-900"
              />
            </label>

            <label className="block">
              <span className="font-semibold text-blue-950">Phone Number</span>
              <input
                type="tel"
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-900"
              />
            </label>

            <label className="block">
              <span className="font-semibold text-blue-950">Inquiry Type</span>
              <select
                required
                className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-900"
              >
                {inquiryTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="font-semibold text-blue-950">Subject</span>
            <input
              type="text"
              required
              className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-900"
            />
          </label>

          <label className="mt-4 block">
            <span className="font-semibold text-blue-950">Message</span>
            <textarea
              required
              rows="6"
              className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-900"
            ></textarea>
          </label>

          <button
            type="submit"
            className="mt-6 rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
