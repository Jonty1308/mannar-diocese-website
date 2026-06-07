import Navbar from "../../components/common/Navbar";
import HeroSection from "../../components/home/HeroSection";
import QuickLinks from "../../components/home/QuickLinks";
import Footer from "../../components/common/Footer";

function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <HeroSection />
      <QuickLinks />
      <Footer />
    </div>
  );
}

export default Home;