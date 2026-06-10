function AdminLogin() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-lg border bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-yellow-600">
          Admin Panel
        </p>
        <h1 className="mt-3 text-3xl font-bold text-blue-950">Admin Login</h1>
        <p className="mt-3 text-gray-600">
          Authorized Diocese staff will use this page to manage website content.
        </p>

        <div className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-900"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-900"
          />
          <button className="w-full rounded-lg bg-blue-950 px-4 py-3 font-semibold text-white hover:bg-blue-900 transition">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
