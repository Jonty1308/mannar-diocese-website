function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-yellow-300">
            Admin Panel
          </p>
          <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {["Parishes", "News Posts", "Events"].map((item) => (
            <div key={item} className="rounded-lg border bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-gray-500">{item}</p>
              <p className="mt-3 text-3xl font-bold text-blue-950">0</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
