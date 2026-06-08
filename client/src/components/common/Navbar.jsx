import { Link } from "react-router-dom";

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
        <Link to="/">
          <div>
            <h1 className="text-2xl font-bold text-blue-950">
              Catholic Diocese of Mannar
            </h1>
            <p className="text-sm text-gray-500">Faith • Unity • Service</p>
          </div>
        </Link>

        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-950">Home</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-950">About</Link>
          </li>
          <li>
            <Link to="/parishes" className="hover:text-blue-950">Parishes</Link>
          </li>
          <li>
            <Link to="/mass-times" className="hover:text-blue-950">Mass Times</Link>
          </li>
          <li>
            <Link to="/news" className="hover:text-blue-950">News</Link>
          </li>
          <li>
            <Link to="/events" className="hover:text-blue-950">Events</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-950">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;