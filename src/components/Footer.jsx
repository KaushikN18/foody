import {
  FiTwitter,
  FiFacebook,
  FiInstagram,
  FiGithub,
} from "react-icons/fi";

import foodyLogo from "../assets/foody-logo.jpg";

function Footer() {
  return (
    <footer className="w-full bg-white">

      {/* ================= TOP FOOTER ================= */}
      <div
        className="
          mx-auto
          flex
          min-h-[132px]
          w-full
          max-w-[1180px]
          items-center
          justify-between
          px-5
          lg:px-0
        "
      >

        {/* ================= FOODY LOGO ================= */}
        <div className="flex items-center">
          <img
            src={foodyLogo}
            alt="Foody"
            className="
              h-[58px]
              w-auto
              object-contain
            "
          />
        </div>


        {/* ================= NAVIGATION ================= */}
        <nav
          className="
            hidden
            items-center
            gap-[85px]
            lg:flex
          "
        >
          <a
            href="#"
            className="
              text-[17px]
              font-semibold
              text-[#24191f]
              transition
              hover:text-[#ff474b]
            "
          >
            About
          </a>

          <a
            href="#"
            className="
              text-[17px]
              font-semibold
              text-[#24191f]
              transition
              hover:text-[#ff474b]
            "
          >
            Service
          </a>

          <a
            href="#"
            className="
              text-[17px]
              font-semibold
              text-[#24191f]
              transition
              hover:text-[#ff474b]
            "
          >
            Blog
          </a>

          <a
            href="#"
            className="
              text-[17px]
              font-semibold
              text-[#24191f]
              transition
              hover:text-[#ff474b]
            "
          >
            Contact Us
          </a>
        </nav>


        {/* ================= SOCIAL ICONS ================= */}
        <div className="flex items-center gap-[34px]">

          <a
            href="#"
            className="text-[#24191f] transition hover:text-[#ff474b]"
          >
            <FiTwitter size={25} strokeWidth={2.5} />
          </a>

          <a
            href="#"
            className="text-[#24191f] transition hover:text-[#ff474b]"
          >
            <FiFacebook size={24} strokeWidth={2.5} />
          </a>

          <a
            href="#"
            className="text-[#24191f] transition hover:text-[#ff474b]"
          >
            <FiInstagram size={27} strokeWidth={2.5} />
          </a>

          <a
            href="#"
            className="text-[#24191f] transition hover:text-[#ff474b]"
          >
            <FiGithub size={27} strokeWidth={2.5} />
          </a>

        </div>

      </div>


      {/* ================= DIVIDER ================= */}
      <div className="border-t border-[#eee5e5]" />


      {/* ================= BOTTOM FOOTER ================= */}
      <div
        className="
          mx-auto
          flex
          min-h-[110px]
          w-full
          max-w-[1180px]
          items-center
          justify-between
          px-5
          lg:px-0
        "
      >

        {/* COPYRIGHT */}
        <p
          className="
            text-[15px]
            font-medium
            text-[#51474c]
          "
        >
          © Copyright 2022, All Rights Reserved
        </p>


        {/* RIGHT LINKS */}
        <div
          className="
            flex
            items-center
            gap-[55px]
          "
        >

          <a
            href="#"
            className="
              text-[15px]
              font-medium
              text-[#51474c]
              transition
              hover:text-[#ff474b]
            "
          >
            Privacy Policy
          </a>

          <a
            href="#"
            className="
              text-[15px]
              font-medium
              text-[#51474c]
              transition
              hover:text-[#ff474b]
            "
          >
            Terms & Conditions
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;