import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Help() {
  return (
    <div className="min-h-screen bg-[#fff7f7]">

      <Navbar />

      <section className="min-h-[650px] px-6 py-[100px]">

        <div className="mx-auto max-w-[900px]">

          <p className="mb-3 text-[13px] font-semibold text-[#ff474b]">
            Help Center
          </p>

          <h1 className="text-[48px] font-extrabold text-[#171326]">
            How can we help?
          </h1>

          <p className="mt-5 text-[15px] leading-[1.8] text-[#77727a]">
            Find answers to common questions or get help
            with your Foody order.
          </p>


          <div className="mt-[50px] space-y-4">

            <div className="rounded-[15px] bg-white p-6 shadow-sm">
              <h2 className="font-bold text-[#211b2b]">
                How can I place an order?
              </h2>

              <p className="mt-2 text-[13px] text-[#77727a]">
                Browse the menu, select your favorite food
                and click Order Now.
              </p>
            </div>


            <div className="rounded-[15px] bg-white p-6 shadow-sm">
              <h2 className="font-bold text-[#211b2b]">
                How long does delivery take?
              </h2>

              <p className="mt-2 text-[13px] text-[#77727a]">
                Most orders are delivered within 25–30 minutes.
              </p>
            </div>


            <div className="rounded-[15px] bg-white p-6 shadow-sm">
              <h2 className="font-bold text-[#211b2b]">
                Need more help?
              </h2>

              <p className="mt-2 text-[13px] text-[#77727a]">
                Contact our support team for additional assistance.
              </p>
            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Help;