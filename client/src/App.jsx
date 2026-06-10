import { Routes, Route } from "react-router-dom";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Parishes from "./pages/public/Parishes";
import MassTimes from "./pages/public/MassTimes";
import News from "./pages/public/News";
import NewsDetail from "./pages/public/NewsDetail";
import Events from "./pages/public/Events";
import EventDetail from "./pages/public/EventDetail";
import Contact from "./pages/public/Contact";
import Resources from "./pages/public/Resources";
import ChurchMassTimes from "./pages/public/ChurchMassTimes";
import StSebastianCathedral from "./pages/public/StSebastianCathedral";
import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import NotFound from "./pages/public/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/parishes" element={<Parishes />} />
      <Route path="/mass-times" element={<MassTimes />} />
      <Route path="/mass-times/:churchSlug" element={<ChurchMassTimes />} />
      <Route path="/news" element={<News />} />
      <Route path="/news/:newsSlug" element={<NewsDetail />} />
      <Route path="/events" element={<Events />} />
      <Route path="/events/:eventSlug" element={<EventDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/resources" element={<Resources />} />
      <Route
        path="/parishes/st-sebastians-cathedral"
        element={<StSebastianCathedral />}
      />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
