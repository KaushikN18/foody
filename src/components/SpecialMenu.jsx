import {
  FiHeart,
  FiTruck,
  FiClock,
  FiStar,
} from "react-icons/fi";

import burger1 from "../assets/burger1.jpg";
import burger2 from "../assets/burger2.jpg";
import burger3 from "../assets/burger3.jpg";
import burger4 from "../assets/burger4.jpg";
import burger5 from "../assets/burger5.jpg";
import burger6 from "../assets/burger6.jpg";
import burger7 from "../assets/burger7.jpg";
import burger8 from "../assets/burger8.jpg";

function SpecialMenu() {
  const foods = [
    {
      image: burger1,
      favorite: true,
    },
    {
      image: burger2,
      favorite: false,
    },
    {
      image: burger3,
      favorite: false,
    },
    {
      image: burger4,
      favorite: false,
    },
    {
      image: burger5,
      favorite: false,
    },
    {
      image: burger6,
      favorite: false,
    },
    {
      image: burger7,
      favorite: false,
    },
    {
      image: burger8,
      favorite: true,
    },
  ];

  return (
    <section
      className="
        w-full
        bg-[#fff7f7]
        py-[70px]
        lg:py-[75px]
      "
    >
      {/* ================= MAIN CONTAINER ================= */}
      <div
        className="
          mx-auto
          w-full
          max-w-[1180px]
          px-5
        "
      >

        {/* ================= HEADER ================= */}
        <div className="text-center">

          <h2
            className="
              text-[28px]
              font-extrabold
              leading-[1.2]
              tracking-[-0.8px]
              text-[#211b2b]
              md:text-[30px]
            "
          >
            Special Menu for you
          </h2>

          <p
            className="
              mx-auto
              mt-[14px]
              max-w-[650px]
              text-[11px]
              font-medium
              leading-[1.7]
              text-[#77727a]
              md:text-[12px]
            "
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Luctus cum purus bibendum risus
            <br className="hidden md:block" />
            nibh cursus integer dolor, commodo. Amet, aliquam condimentum.
          </p>

        </div>


        {/* ================= FOOD GRID ================= */}
        <div
          className="
            mt-[38px]
            grid
            grid-cols-1
            gap-x-[20px]
            gap-y-[22px]
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {foods.map((food, index) => (
            <div
              key={index}
              className="
                w-full
                overflow-hidden
                rounded-[15px]
                bg-white
                shadow-[0_7px_20px_rgba(35,20,30,0.06)]
              "
            >

              {/* ================= IMAGE ================= */}
              <div
                className="
                  relative
                  h-[108px]
                  w-full
                  overflow-hidden
                "
              >

                <img
                  src={food.image}
                  alt="McSpicy Special"
                  className="
                    h-full
                    w-full
                    object-cover
                  "
                />

                {/* Heart Button */}
                <button
                  type="button"
                  className="
                    absolute
                    right-[7px]
                    top-[7px]
                    flex
                    h-[25px]
                    w-[25px]
                    items-center
                    justify-center
                    rounded-[6px]
                    bg-[#f4f4f4]
                    shadow-sm
                  "
                >
                  <FiHeart
                    size={13}
                    strokeWidth={1.8}
                    className={
                      food.favorite
                        ? "text-[#ff474b]"
                        : "text-[#aaa]"
                    }
                    fill={
                      food.favorite
                        ? "#ff474b"
                        : "none"
                    }
                  />
                </button>

              </div>


              {/* ================= CARD CONTENT ================= */}
              <div
                className="
                  px-[11px]
                  pb-[11px]
                  pt-[10px]
                "
              >

                {/* Name + Rating */}
                <div
                  className="
                    flex
                    items-center
                    justify-between
                  "
                >

                  <h3
                    className="
                      text-[12px]
                      font-extrabold
                      leading-none
                      text-[#211b2b]
                    "
                  >
                    McSpicy Special
                  </h3>

                  <div
                    className="
                      flex
                      items-center
                      gap-[3px]
                    "
                  >

                    <FiStar
                      size={12}
                      strokeWidth={0}
                      fill="#ff474b"
                      className="text-[#ff474b]"
                    />

                    <span
                      className="
                        text-[10px]
                        font-bold
                        text-[#211b2b]
                      "
                    >
                      5.0
                    </span>

                  </div>

                </div>


                {/* ================= DELIVERY INFO ================= */}
                <div
                  className="
                    mt-[10px]
                    flex
                    items-center
                    gap-[8px]
                    whitespace-nowrap
                  "
                >

                  {/* Free Delivery */}
                  <div
                    className="
                      flex
                      items-center
                      gap-[3px]
                      text-[9px]
                      font-medium
                      text-[#77727a]
                    "
                  >

                    <FiTruck
                      size={11}
                      className="text-[#ff474b]"
                    />

                    <span>
                      Free Delivery
                    </span>

                  </div>


                  {/* Time */}
                  <div
                    className="
                      flex
                      items-center
                      gap-[3px]
                      text-[9px]
                      font-medium
                      text-[#77727a]
                    "
                  >

                    <FiClock
                      size={11}
                      className="text-[#ff474b]"
                    />

                    <span>
                      25–30 min
                    </span>

                  </div>

                </div>


                {/* ================= ORDER BUTTON ================= */}
                <button
                  type="button"
                  className="
                    mt-[12px]
                    flex
                    h-[37px]
                    w-full
                    items-center
                    justify-center
                    rounded-[10px]
                    bg-[#ff474b]
                    text-[10px]
                    font-medium
                    text-white
                    transition
                    duration-200
                    hover:bg-[#ed3d42]
                  "
                >
                  Order Now
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default SpecialMenu;