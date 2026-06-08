import { Routes, Route } from "react-router-dom";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Parishes from "./pages/public/Parishes";
import MassTimes from "./pages/public/MassTimes";
import News from "./pages/public/News";
import Events from "./pages/public/Events";
import Contact from "./pages/public/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/parishes" element={<Parishes />} />
      <Route path="/mass-times" element={<MassTimes />} />
      <Route path="/news" element={<News />} />
      <Route path="/events" element={<Events />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;