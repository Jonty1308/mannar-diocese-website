function Footer() {
  return (
    <footer className="bg-blue-950 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-xl font-bold">Catholic Diocese of Mannar</h2>
          <p className="text-blue-100 mt-3">
            Serving the faithful through prayer, service, and mission.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <p>About</p>
          <p>Parishes</p>
          <p>Mass Times</p>
          <p>Contact</p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p>Mannar, Sri Lanka</p>
          <p>info@mannardiocese.lk</p>
          <p>+94 XX XXX XXXX</p>
        </div>
      </div>

      <div className="text-center border-t border-blue-800 py-4 text-blue-200 text-sm">
        © 2026 Catholic Diocese of Mannar. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;