import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Services() {
  return (
    <div className="min-h-screen bg-[#fff7f7]">

      <Navbar />

      {/* ================= SERVICES HERO ================= */}

      <section className="w-full px-[40px] py-[90px]">

        <div className="mx-auto max-w-[1250px]">

          <p
            className="
              text-[13px]
              font-semibold
              uppercase
              tracking-[1px]
              text-[#ff474b]
            "
          >
            Our Services
          </p>

          <h1
            className="
              mt-[12px]
              text-[52px]
              font-extrabold
              leading-[1.1]
              tracking-[-2px]
              text-[#171326]
            "
          >
            Everything you need,
            <br />
            delivered to your door.
          </h1>

          <p
            className="
              mt-[20px]
              max-w-[560px]
              text-[14px]
              font-medium
              leading-[1.8]
              text-[#77727a]
            "
          >
            From fast delivery to delicious meals,
            Foody makes ordering your favorite food
            simple and convenient.
          </p>


          {/* ================= SERVICE CARDS ================= */}

          <div
            className="
              mt-[55px]
              grid
              grid-cols-1
              gap-[22px]
              md:grid-cols-2
              lg:grid-cols-3
            "
          >

            {/* CARD 1 */}

            <div
              className="
                rounded-[20px]
                bg-white
                p-[30px]
                shadow-[0_10px_30px_rgba(0,0,0,0.05)]
              "
            >

              <div
                className="
                  flex
                  h-[55px]
                  w-[55px]
                  items-center
                  justify-center
                  rounded-full
                  bg-[#ffe8e8]
                  text-[26px]
                "
              >
                🛵
              </div>

              <h2
                className="
                  mt-[22px]
                  text-[20px]
                  font-bold
                  text-[#211b2b]
                "
              >
                Fast Delivery
              </h2>

              <p
                className="
                  mt-[10px]
                  text-[13px]
                  leading-[1.7]
                  text-[#77727a]
                "
              >
                Get your favorite meals delivered
                quickly and safely right to your
                doorstep.
              </p>

            </div>


            {/* CARD 2 */}

            <div
              className="
                rounded-[20px]
                bg-white
                p-[30px]
                shadow-[0_10px_30px_rgba(0,0,0,0.05)]
              "
            >

              <div
                className="
                  flex
                  h-[55px]
                  w-[55px]
                  items-center
                  justify-center
                  rounded-full
                  bg-[#fff1e1]
                  text-[26px]
                "
              >
                🍔
              </div>

              <h2
                className="
                  mt-[22px]
                  text-[20px]
                  font-bold
                  text-[#211b2b]
                "
              >
                Quality Food
              </h2>

              <p
                className="
                  mt-[10px]
                  text-[13px]
                  leading-[1.7]
                  text-[#77727a]
                "
              >
                Enjoy delicious meals prepared
                with quality ingredients from
                trusted restaurants.
              </p>

            </div>


            {/* CARD 3 */}

            <div
              className="
                rounded-[20px]
                bg-white
                p-[30px]
                shadow-[0_10px_30px_rgba(0,0,0,0.05)]
              "
            >

              <div
                className="
                  flex
                  h-[55px]
                  w-[55px]
                  items-center
                  justify-center
                  rounded-full
                  bg-[#fff4d9]
                  text-[26px]
                "
              >
                ⭐
              </div>

              <h2
                className="
                  mt-[22px]
                  text-[20px]
                  font-bold
                  text-[#211b2b]
                "
              >
                Best Experience
              </h2>

              <p
                className="
                  mt-[10px]
                  text-[13px]
                  leading-[1.7]
                  text-[#77727a]
                "
              >
                Enjoy a simple and smooth ordering
                experience from start to finish.
              </p>

            </div>

          </div>

        </div>

      </section>


      <Footer />

    </div>
  );
}

export default Services;