import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import foodyLogo from "../assets/foody-logo.jpg";

function Auth() {
  return (
    <div className="min-h-screen bg-[#fff7f7]">

      <div className="flex min-h-screen items-center justify-center px-5">

        <div
          className="
            w-full
            max-w-[460px]
            rounded-[24px]
            bg-white
            px-[35px]
            py-[40px]
            shadow-[0_15px_45px_rgba(35,20,30,0.08)]
            md:px-[45px]
          "
        >

          {/* LOGO */}
          <div className="flex justify-center">

            <img
              src={foodyLogo}
              alt="Foody"
              className="h-[55px] w-auto object-contain"
            />

          </div>


          {/* TITLE */}
          <div className="mt-[28px] text-center">

            <h1
              className="
                text-[32px]
                font-extrabold
                tracking-[-1px]
                text-[#211b2b]
              "
            >
              Welcome to Foody
            </h1>

            <p
              className="
                mt-[10px]
                text-[13px]
                font-medium
                leading-[1.6]
                text-[#77727a]
              "
            >
              Delicious food delivered fast
              <br />
              right to your doorstep.
            </p>

          </div>


          {/* BUTTONS */}
          <div className="mt-[35px] space-y-[14px]">

            <Link
              to="/login"
              className="
                flex
                h-[52px]
                w-full
                items-center
                justify-center
                gap-[8px]
                rounded-[11px]
                bg-[#ff474b]
                text-[14px]
                font-bold
                text-white
                shadow-[0_8px_20px_rgba(255,71,75,0.20)]
                transition
                hover:bg-[#ed3d42]
              "
            >
              Login

              <FiArrowRight size={17} />
            </Link>


            <Link
              to="/signup"
              className="
                flex
                h-[52px]
                w-full
                items-center
                justify-center
                gap-[8px]
                rounded-[11px]
                border
                border-[#ff474b]
                bg-white
                text-[14px]
                font-bold
                text-[#ff474b]
                transition
                hover:bg-[#fff0f0]
              "
            >
              Create Account

              <FiArrowRight size={17} />
            </Link>

          </div>


          {/* FOOTER TEXT */}
          <p
            className="
              mt-[28px]
              text-center
              text-[11px]
              font-medium
              text-[#aaa2a7]
            "
          >
            Order your favorite meals with Foody.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Auth;