import Navbar from "../components/Navbar";
import SpecialMenu from "../components/SpecialMenu";
import Footer from "../components/Footer";

function Menu() {
  return (
    <div className="min-h-screen bg-[#fff7f7]">

      <Navbar />

      <div className="pt-[80px]">
        <SpecialMenu />
      </div>

      <Footer />

    </div>
  );
}

export default Menu;