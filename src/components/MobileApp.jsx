import appStore from "../assets/app-store.jpg";
import googlePlay from "../assets/google-play.jpg";
import mobileApp from "../assets/mobile-app.jpg";

function MobileApp() {
  return (
    <section className="w-full bg-[#fff7f7] py-[60px]">
      <div
        className="
          mx-auto
          flex
          min-h-[430px]
          w-full
          max-w-[1000px]
          items-center
          justify-between
          px-5
          lg:px-0
        "
      >

        {/* LEFT */}
        <div className="w-[50%]">

          <h2
            className="
              text-[30px]
              font-extrabold
              leading-[1.2]
              tracking-[-1px]
              text-[#211b2b]
            "
          >
            Download our Mobile App
          </h2>

          <p
            className="
              mt-[18px]
              max-w-[390px]
              text-[12px]
              font-medium
              leading-[1.8]
              text-[#77727a]
            "
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Luctus cum purus bibendum risus nibh cursus
            integer dolor, commodo. Amet, aliquam condimentum.
          </p>

          {/* APP STORE + GOOGLE PLAY */}
          <div className="mt-[28px] flex items-center gap-[18px]">

            <img
              src={appStore}
              alt="App Store"
              className="h-[43px] w-auto object-contain"
            />

            <img
              src={googlePlay}
              alt="Google Play"
              className="h-[43px] w-auto object-contain"
            />

          </div>

        </div>


        {/* RIGHT PHONE */}
        <div
          className="
            relative
            flex
            h-[430px]
            w-[50%]
            items-center
            justify-end
          "
        >

          <img
            src={mobileApp}
            alt="Foody Mobile App"
            className="
              absolute
              right-0
              top-0
              h-[430px]
              w-auto
              object-contain
            "
          />

        </div>

      </div>
    </section>
  );
}

export default MobileApp;