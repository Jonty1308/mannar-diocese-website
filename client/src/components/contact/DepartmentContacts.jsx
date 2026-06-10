function DepartmentContacts({ departments }) {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold uppercase tracking-wide text-yellow-600">
          Department Contacts
        </p>
        <h2 className="mt-3 text-3xl font-bold text-blue-950">
          Contact the Correct Office
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <article
              key={department.name}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-blue-950">
                {department.name}
              </h3>
              <dl className="mt-5 space-y-3 text-sm text-gray-700">
                <div>
                  <dt className="font-semibold text-blue-950">Contact Person</dt>
                  <dd>{department.contactPerson}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Phone</dt>
                  <dd>{department.phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Email</dt>
                  <dd>{department.email}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue-950">Office Hours</dt>
                  <dd>{department.hours}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DepartmentContacts;
