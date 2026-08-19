import {
  FiSearch,
  FiShoppingBag,
  FiChevronDown,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import foodyLogo from "../assets/foody-logo.jpg";

function Navbar() {
  return (
    <nav
      className="
        relative
        z-50
        w-full
        bg-[#fff7f7]
      "
    >

      <div
        className="
          mx-auto
          flex
          h-[75px]
          w-full
          items-center
          justify-between
          px-[40px]
          xl:px-[70px]
        "
      >

        {/* ================= LOGO ================= */}

        <Link to="/home">

          <img
            src={foodyLogo}
            alt="Foody"
            className="
              h-[45px]
              w-auto
              object-contain
            "
          />

        </Link>


        {/* ================= MENU ================= */}

        <div
          className="
            hidden
            items-center
            gap-[35px]
            lg:flex
          "
        >

          <Link
            to="/home"
            className="
              text-[13px]
              font-medium
              text-[#211b2b]
              transition
              hover:text-[#ff474b]
            "
          >
            Home
          </Link>


          <Link
            to="/services"
            className="
              text-[13px]
              font-medium
              text-[#211b2b]
              transition
              hover:text-[#ff474b]
            "
          >
            Service
          </Link>


          <Link
            to="/menu"
            className="
              flex
              items-center
              gap-[5px]
              text-[13px]
              font-medium
              text-[#211b2b]
              transition
              hover:text-[#ff474b]
            "
          >
            Menu

            <FiChevronDown size={13} />

          </Link>


          <Link
            to="/help"
            className="
              text-[13px]
              font-medium
              text-[#211b2b]
              transition
              hover:text-[#ff474b]
            "
          >
            Help
          </Link>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div
          className="
            flex
            items-center
            gap-[22px]
          "
        >

          <button
            type="button"
            className="text-[#211b2b]"
          >
            <FiSearch size={19} />
          </button>


          <button
            type="button"
            className="text-[#211b2b]"
          >
            <FiShoppingBag size={19} />
          </button>


          <Link
            to="/login"
            className="
              flex
              h-[43px]
              w-[98px]
              items-center
              justify-center
              rounded-[12px]
              bg-[#ff474b]
              text-[12px]
              font-semibold
              text-white
              shadow-[0_7px_18px_rgba(255,71,75,0.18)]
              transition
              hover:bg-[#ed3d42]
            "
          >
            Login
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;