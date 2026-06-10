import Navbar from "../../components/common/Navbar";
import HeroSection from "../../components/home/HeroSection";
import QuickLinks from "../../components/home/QuickLinks";
import LeadershipFlow from "../../components/home/LeadershipFlow";
import CatholicNewsSection from "../../components/home/CatholicNewsSection";
import Footer from "../../components/common/Footer";

function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <HeroSection />
      <QuickLinks />
      <LeadershipFlow />
      <CatholicNewsSection />
      <Footer />
    </div>
  );
}

export default Home;
