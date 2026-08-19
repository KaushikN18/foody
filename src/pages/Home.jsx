import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SpecialMenu from "../components/SpecialMenu";
import MobileApp from "../components/MobileApp";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-[#fff7f7]">

      <Navbar />

      <Hero />

      <SpecialMenu />

      <MobileApp />

      <Testimonials />

      <Footer />

    </div>
  );
}

export default Home;