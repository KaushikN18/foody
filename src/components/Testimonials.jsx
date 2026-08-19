import {
  FiChevronLeft,
  FiChevronRight,
  FiStar,
} from "react-icons/fi";

import testimonial1 from "../assets/testimonial1.jpg";
import testimonial2 from "../assets/testimonial2.jpg";
import testimonial3 from "../assets/testimonial3.jpg";

function Testimonials() {
  const reviews = [
    {
      image: testimonial1,
      name: "Leslie Alexander",
      role: "Founder",
      text: "You made it so simple. My new site is so much faster and easier to work with than my old site. I just choose the page, make the change.",
    },
    {
      image: testimonial2,
      name: "Jacob Jones",
      role: "Co-Founder",
      text: "Simply the best. Better than all the rest. I’d recommend this product to beginners and advanced users.",
    },
    {
      image: testimonial3,
      name: "Jenny Wilson",
      role: "Chief Marketing Officer",
      text: "I cannot believe that I have got a brand new landing page after getting Omega. It was super easy to edit and faster and easier to work.",
    },
  ];

  return (
    <section className="w-full bg-[#fff7f7] py-[85px]">

      <div className="mx-auto w-full max-w-[1180px] px-5 lg:px-0">

        {/* ================= HEADER ================= */}
        <div className="flex items-start justify-between">

          <h2
            className="
              text-[42px]
              font-extrabold
              leading-[1.15]
              tracking-[-1.5px]
              text-[#211b2b]
              md:text-[46px]
            "
          >
            What our customer
            <br />
            say about this
          </h2>


          {/* ================= ARROWS ================= */}
          <div className="flex items-center gap-[14px] pt-[8px]">

            <button
              type="button"
              className="
                flex
                h-[48px]
                w-[48px]
                items-center
                justify-center
                rounded-full
                bg-[#ffe3e3]
                text-[#b7a9aa]
                transition
                hover:bg-[#ff474b]
                hover:text-white
              "
            >
              <FiChevronLeft
                size={21}
                strokeWidth={1.8}
              />
            </button>

            <button
              type="button"
              className="
                flex
                h-[48px]
                w-[48px]
                items-center
                justify-center
                rounded-full
                bg-[#ff474b]
                text-white
                transition
                hover:bg-[#ed3d42]
              "
            >
              <FiChevronRight
                size={21}
                strokeWidth={1.8}
              />
            </button>

          </div>

        </div>


        {/* ================= CARDS ================= */}
        <div
          className="
            mt-[50px]
            grid
            grid-cols-1
            gap-[22px]
            md:grid-cols-2
            lg:grid-cols-3
          "
        >

          {reviews.map((review, index) => (
            <div
              key={index}
              className="
                min-h-[320px]
                rounded-[18px]
                bg-white
                px-[32px]
                py-[30px]
                shadow-[0_8px_25px_rgba(30,20,30,0.03)]
              "
            >

              {/* ================= STARS ================= */}
              <div className="flex items-center gap-[4px]">

                {[1, 2, 3, 4, 5].map((star) => (
                  <FiStar
                    key={star}
                    size={18}
                    strokeWidth={1.5}
                    fill={
                      star === 5
                        ? "#eeeeee"
                        : "#ffbd3d"
                    }
                    className={
                      star === 5
                        ? "text-[#eeeeee]"
                        : "text-[#ffbd3d]"
                    }
                  />
                ))}

              </div>


              {/* ================= REVIEW TEXT ================= */}
              <p
                className="
                  mt-[34px]
                  text-[15px]
                  font-medium
                  leading-[1.8]
                  text-[#3b3339]
                "
              >
                “{review.text}”
              </p>


              {/* ================= CUSTOMER ================= */}
              <div
                className="
                  mt-[32px]
                  flex
                  items-center
                  gap-[14px]
                "
              >

                <img
                  src={review.image}
                  alt={review.name}
                  className="
                    h-[54px]
                    w-[54px]
                    rounded-full
                    object-cover
                  "
                />

                <div>

                  <h3
                    className="
                      text-[14px]
                      font-extrabold
                      text-[#211b2b]
                    "
                  >
                    {review.name}
                  </h3>

                  <p
                    className="
                      mt-[4px]
                      text-[12px]
                      font-medium
                      text-[#77727a]
                    "
                  >
                    {review.role}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;