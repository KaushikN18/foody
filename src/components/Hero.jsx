import { FiPlay, FiStar } from "react-icons/fi";

import customer1 from "../assets/customer1.jpg";
import customer2 from "../assets/customer2.jpg";
import customer3 from "../assets/customer3.jpg";
import customer4 from "../assets/customer4.jpg";

import heroPerson from "../assets/hero-person.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#fff7f7]
      "
    >

      {/* ================= HERO CONTAINER ================= */}

      <div
        className="
          mx-auto
          w-full
          max-w-[1050px]
          px-[20px]
        "
      >

        <div
          className="
            grid
            min-h-[600px]
            w-full
            grid-cols-1
            items-center
            lg:grid-cols-[48%_52%]
          "
        >

          {/* ================= LEFT CONTENT ================= */}

          <div
            className="
              relative
              z-20
              translate-x-[135px]
              pt-[25px]
              pb-[45px]
            "
          >

            {/* Fast Delivery Badge */}

            <div
              className="
                mb-[20px]
                inline-flex
                h-[34px]
                items-center
                gap-2
                rounded-full
                bg-[#ffe8e8]
                px-[14px]
                text-[11px]
                font-medium
                text-[#ff474b]
              "
            >
              <span>
                Fast Delivery
              </span>

              <span className="text-[17px] leading-none">
                🛵
              </span>
            </div>


            {/* ================= HEADING ================= */}

            <h1
              className="
                max-w-[450px]
                text-[52px]
                font-extrabold
                leading-[1.08]
                tracking-[-2px]
                text-[#171326]
              "
            >

              <span className="block">
                Fastest
              </span>

              <span className="block">

                <span className="text-[#ff474b]">
                  Delivery
                </span>{" "}

                &

              </span>

              <span className="block">

                Easy{" "}

                <span className="text-[#ff474b]">
                  Pickup.
                </span>

              </span>

            </h1>


            {/* ================= DESCRIPTION ================= */}

            <p
              className="
                mt-[22px]
                max-w-[420px]
                text-[12px]
                font-medium
                leading-[1.7]
                text-[#77727a]
              "
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              <br />
              Imperdiet tempus felis vitae sit est quisque.
            </p>


            {/* ================= BUTTONS ================= */}

            <div
              className="
                mt-[28px]
                flex
                items-center
                gap-[16px]
              "
            >

              {/* Order Now */}

              <button
                type="button"
                className="
                  flex
                  h-[44px]
                  w-[128px]
                  items-center
                  justify-center
                  rounded-[11px]
                  bg-[#ff474b]
                  text-[11px]
                  font-medium
                  text-white
                  shadow-[0_7px_18px_rgba(255,71,75,0.18)]
                  transition
                  duration-200
                  hover:bg-[#ed3d42]
                "
              >
                Order Now
              </button>


              {/* Watch Video */}

              <button
                type="button"
                className="
                  flex
                  items-center
                  gap-[9px]
                  text-[11px]
                  font-medium
                  text-[#29232c]
                "
              >

                <span
                  className="
                    flex
                    h-[36px]
                    w-[36px]
                    items-center
                    justify-center
                    rounded-full
                    bg-[#ffe7e7]
                    text-[#ff474b]
                  "
                >
                  <FiPlay
                    size={12}
                    fill="currentColor"
                  />
                </span>

                Watch Video

              </button>

            </div>


            {/* ================= CUSTOMER REVIEW ================= */}

            <div
              className="
                mt-[30px]
                flex
                items-center
                gap-[15px]
              "
            >

              {/* Customer Avatars */}

              <div className="flex items-center">

                <img
                  src={customer1}
                  alt="Customer"
                  className="
                    h-[45px]
                    w-[45px]
                    rounded-full
                    border-[2px]
                    border-white
                    object-cover
                  "
                />

                <img
                  src={customer2}
                  alt="Customer"
                  className="
                    -ml-[10px]
                    h-[45px]
                    w-[45px]
                    rounded-full
                    border-[2px]
                    border-white
                    object-cover
                  "
                />

                <img
                  src={customer3}
                  alt="Customer"
                  className="
                    -ml-[10px]
                    h-[45px]
                    w-[45px]
                    rounded-full
                    border-[2px]
                    border-white
                    object-cover
                  "
                />

                <img
                  src={customer4}
                  alt="Customer"
                  className="
                    -ml-[10px]
                    h-[45px]
                    w-[45px]
                    rounded-full
                    border-[2px]
                    border-white
                    object-cover
                  "
                />

              </div>


              {/* Review Details */}

              <div>

                <h3
                  className="
                    text-[12px]
                    font-bold
                    text-[#211b2b]
                  "
                >
                  Our Happy Customer
                </h3>

                <div
                  className="
                    mt-[3px]
                    flex
                    items-center
                    gap-[5px]
                  "
                >

                  <FiStar
                    size={14}
                    className="text-[#ffbd3d]"
                  />

                  <span
                    className="
                      text-[10px]
                      text-[#77727a]
                    "
                  >

                    <strong className="text-[#211b2b]">
                      4.8
                    </strong>{" "}

                    (10.08k Review)

                  </span>

                </div>

              </div>

            </div>

          </div>


          {/* ==================================================
              RIGHT HERO IMAGE
          ================================================== */}

          <div
            className="
              relative
              hidden
              h-[600px]
              lg:block
            "
          >

            <img
              src={heroPerson}
              alt="Foody delivery"
              className="
                absolute
                left-[-120px]
                top-[-5px]
                z-10
                w-[600px]
                max-w-none
                object-contain
              "
            />


            {/* ================= BURGER CARD ================= */}

            <div
              className="
                absolute
                bottom-[115px]
                left-[285px]
                z-30
                flex
                h-[67px]
                w-[210px]
                items-center
                gap-[12px]
                rounded-[10px]
                bg-white
                px-[10px]
                shadow-[0_8px_25px_rgba(0,0,0,0.08)]
              "
            >

              {/* Burger */}

              <div
                className="
                  flex
                  h-[42px]
                  w-[42px]
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-[#fff1e1]
                  text-[21px]
                "
              >
                🍔
              </div>


              {/* Burger Details */}

              <div className="flex flex-col justify-center">

                <p
                  className="
                    text-[9px]
                    font-medium
                    leading-[1.35]
                    text-[#77727a]
                  "
                >
                  Quarter Pounder with
                </p>

                <p
                  className="
                    text-[9px]
                    font-medium
                    leading-[1.35]
                    text-[#77727a]
                  "
                >
                  Cheese
                </p>


                {/* Rating */}

                <div
                  className="
                    mt-[3px]
                    flex
                    items-center
                    gap-[2px]
                    text-[10px]
                    leading-none
                  "
                >

                  <span className="text-[#ffbd3d]">
                    ★
                  </span>

                  <span className="text-[#ffbd3d]">
                    ★
                  </span>

                  <span className="text-[#ffbd3d]">
                    ★
                  </span>

                  <span className="text-[#ffbd3d]">
                    ★
                  </span>

                  <span className="text-[#d9d9d9]">
                    ★
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;