function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="bg-blue-950 text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between">
          <p>Email: info@mannardiocese.lk</p>
          <p>Call: +94 XX XXX XXXX</p>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-blue-950">
            Catholic Diocese of Mannar
          </h1>
          <p className="text-sm text-gray-500">Faith • Unity • Service</p>
        </div>

        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li>Home</li>
          <li>About</li>
          <li>Parishes</li>
          <li>Mass Times</li>
          <li>News</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;