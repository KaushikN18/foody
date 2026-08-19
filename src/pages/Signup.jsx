import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
} from "react-icons/fi";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

import foodyLogo from "../assets/foody-logo.jpg";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  /* ================= HANDLE INPUT ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= SIGNUP ================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    /* Name validation */
    if (!name) {
      toast.error("Please enter your name.");
      return;
    }

    if (name.length < 3) {
      toast.error("Name must be at least 3 characters.");
      return;
    }

    /* Email validation */
    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Please enter a valid email.");
      return;
    }

    /* Password validation */
    if (!password) {
      toast.error("Please enter a password.");
      return;
    }

    if (password.length < 6) {
      toast.error(
        "Password must be at least 6 characters."
      );
      return;
    }

    /* Confirm password */
    if (!confirmPassword) {
      toast.error("Please confirm your password.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const result = signup(
        name,
        email,
        password
      );

      setLoading(false);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(
        "Account created successfully!"
      );

      navigate("/home");
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#fff7f7]">

      {/* ================= TOP BACK ================= */}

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


      {/* ================= SIGNUP CONTAINER ================= */}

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
              Create Account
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
              Sign up and start ordering
              <br />
              your favorite food.
            </p>

          </div>


          {/* ================= FORM ================= */}

          <form
            onSubmit={handleSubmit}
            className="mt-[30px]"
          >

            {/* ================= NAME ================= */}

            <div>

              <label
                htmlFor="name"
                className="
                  mb-[8px]
                  block
                  text-[12px]
                  font-bold
                  text-[#211b2b]
                "
              >
                Full Name
              </label>

              <div className="relative">

                <FiUser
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
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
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


            {/* ================= EMAIL ================= */}

            <div className="mt-[16px]">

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

            <div className="mt-[16px]">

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
                  placeholder="Create a password"
                  autoComplete="new-password"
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

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                  className="
                    absolute
                    right-[14px]
                    top-1/2
                    -translate-y-1/2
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


            {/* ================= CONFIRM PASSWORD ================= */}

            <div className="mt-[16px]">

              <label
                htmlFor="confirmPassword"
                className="
                  mb-[8px]
                  block
                  text-[12px]
                  font-bold
                  text-[#211b2b]
                "
              >
                Confirm Password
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
                  id="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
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

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (prev) => !prev
                    )
                  }
                  className="
                    absolute
                    right-[14px]
                    top-1/2
                    -translate-y-1/2
                    text-[#aaa2a7]
                    transition
                    hover:text-[#ff474b]
                  "
                >
                  {showConfirmPassword ? (
                    <FiEyeOff size={17} />
                  ) : (
                    <FiEye size={17} />
                  )}
                </button>

              </div>

            </div>


            {/* ================= SIGNUP BUTTON ================= */}

            <button
              type="submit"
              disabled={loading}
              className="
                mt-[25px]
                flex
                h-[48px]
                w-full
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
                disabled:cursor-not-allowed
                disabled:opacity-70
              "
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

          </form>


          {/* ================= LOGIN ================= */}

          <div
            className="
              mt-[25px]
              text-center
              text-[12px]
              font-medium
              text-[#77727a]
            "
          >
            Already have an account?

            <Link
              to="/login"
              className="
                ml-[5px]
                font-bold
                text-[#ff474b]
                hover:underline
              "
            >
              Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Signup;