import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
} from "react-icons/fi";

import toast from "react-hot-toast";

import foodyLogo from "../assets/foody-logo.jpg";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  /* ================= INPUT ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= LOGIN ================= */

  const handleLogin = () => {
    console.log("LOGIN BUTTON CLICKED");

    const email = formData.email.trim();
    const password = formData.password;

    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Please enter a valid email.");
      return;
    }

    if (!password) {
      toast.error("Please enter your password.");
      return;
    }

    if (rememberMe) {
      localStorage.setItem("foodyRemember", "true");
    } else {
      localStorage.removeItem("foodyRemember");
    }

    toast.success("Login successful!");

    /* ========================================
       IMPORTANT:
       LOGIN BUTTON -> HOME
       ======================================== */

    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-[#fff7f7]">

      {/* ================= BACK ================= */}

      <div
        className="
          mx-auto
          w-full
          max-w-[1180px]
          px-5
          py-[25px]
          lg:px-0
        "
      >
        <Link
          to="/"
          className="
            inline-flex
            items-center
            gap-[7px]
            text-[13px]
            font-medium
            text-[#211b2b]
            transition
            hover:text-[#ff474b]
          "
        >
          <FiArrowLeft size={17} />

          Back to Home
        </Link>
      </div>


      {/* ================= LOGIN CONTAINER ================= */}

      <div
        className="
          flex
          min-h-[calc(100vh-80px)]
          items-center
          justify-center
          px-5
          pb-[50px]
        "
      >

        <div
          className="
            w-full
            max-w-[430px]
            rounded-[24px]
            bg-white
            px-[30px]
            py-[35px]
            shadow-[0_15px_45px_rgba(35,20,30,0.08)]
            md:px-[42px]
            md:py-[42px]
          "
        >

          {/* ================= LOGO ================= */}

          <div className="flex justify-center">

            <img
              src={foodyLogo}
              alt="Foody"
              className="
                h-[55px]
                w-auto
                object-contain
              "
            />

          </div>


          {/* ================= TITLE ================= */}

          <div className="mt-[25px] text-center">

            <h1
              className="
                text-[30px]
                font-extrabold
                tracking-[-1px]
                text-[#211b2b]
              "
            >
              Welcome Back!
            </h1>

            <p
              className="
                mt-[8px]
                text-[13px]
                font-medium
                leading-[1.6]
                text-[#888189]
              "
            >
              Login to continue ordering your
              <br />
              favorite food.
            </p>

          </div>


          {/* ================= FORM ================= */}

          <div className="mt-[30px]">

            {/* ================= EMAIL ================= */}

            <div>

              <label
                htmlFor="email"
                className="
                  mb-[8px]
                  block
                  text-[12px]
                  font-bold
                  text-[#211b2b]
                "
              >
                Email Address
              </label>

              <div className="relative">

                <FiMail
                  size={17}
                  className="
                    absolute
                    left-[15px]
                    top-1/2
                    -translate-y-1/2
                    text-[#aaa2a7]
                  "
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="
                    h-[48px]
                    w-full
                    rounded-[10px]
                    border
                    border-[#eee5e8]
                    bg-[#fffafa]
                    pl-[44px]
                    pr-[14px]
                    text-[13px]
                    text-[#211b2b]
                    outline-none
                    transition
                    placeholder:text-[#aaa2a7]
                    focus:border-[#ff474b]
                    focus:bg-white
                  "
                />

              </div>

            </div>


            {/* ================= PASSWORD ================= */}

            <div className="mt-[18px]">

              <label
                htmlFor="password"
                className="
                  mb-[8px]
                  block
                  text-[12px]
                  font-bold
                  text-[#211b2b]
                "
              >
                Password
              </label>

              <div className="relative">

                <FiLock
                  size={17}
                  className="
                    absolute
                    left-[15px]
                    top-1/2
                    -translate-y-1/2
                    text-[#aaa2a7]
                  "
                />

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="
                    h-[48px]
                    w-full
                    rounded-[10px]
                    border
                    border-[#eee5e8]
                    bg-[#fffafa]
                    pl-[44px]
                    pr-[45px]
                    text-[13px]
                    text-[#211b2b]
                    outline-none
                    transition
                    placeholder:text-[#aaa2a7]
                    focus:border-[#ff474b]
                    focus:bg-white
                  "
                />

                {/* SHOW PASSWORD */}

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  className="
                    absolute
                    right-[14px]
                    top-1/2
                    -translate-y-1/2
                    cursor-pointer
                    text-[#aaa2a7]
                    transition
                    hover:text-[#ff474b]
                  "
                >
                  {showPassword ? (
                    <FiEyeOff size={17} />
                  ) : (
                    <FiEye size={17} />
                  )}
                </button>

              </div>

            </div>


            {/* ================= OPTIONS ================= */}

            <div
              className="
                mt-[17px]
                flex
                items-center
                justify-between
              "
            >

              <label
                className="
                  flex
                  cursor-pointer
                  items-center
                  gap-[8px]
                  text-[11px]
                  font-medium
                  text-[#77727a]
                "
              >

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                  className="
                    h-[14px]
                    w-[14px]
                    cursor-pointer
                    accent-[#ff474b]
                  "
                />

                Remember me

              </label>


              <button
                type="button"
                onClick={() =>
                  toast("Password reset coming soon.")
                }
                className="
                  cursor-pointer
                  text-[11px]
                  font-semibold
                  text-[#ff474b]
                  hover:underline
                "
              >
                Forgot Password?
              </button>

            </div>


            {/* ================= LOGIN BUTTON ================= */}

            <button
              type="button"
              onClick={handleLogin}
              className="
                mt-[25px]
                flex
                h-[48px]
                w-full
                cursor-pointer
                items-center
                justify-center
                rounded-[10px]
                bg-[#ff474b]
                text-[13px]
                font-bold
                text-white
                shadow-[0_8px_18px_rgba(255,71,75,0.20)]
                transition
                duration-200
                hover:bg-[#ed3d42]
                active:scale-[0.99]
              "
            >
              Login
            </button>

          </div>


          {/* ================= SIGN UP ================= */}

          <div
            className="
              mt-[25px]
              text-center
              text-[12px]
              font-medium
              text-[#77727a]
            "
          >
            Don't have an account?

            <Link
              to="/signup"
              className="
                ml-[5px]
                font-bold
                text-[#ff474b]
                hover:underline
              "
            >
              Sign Up
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;