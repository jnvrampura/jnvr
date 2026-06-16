import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { heroSlides } from "../data/siteData";

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section
      className="
        relative
        h-[100svh]
        min-h-[640px]
        overflow-hidden
      "
    >
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`
            absolute
            inset-0
            transition-opacity
            duration-1000
            ${
              current === index
                ? "opacity-100"
                : "opacity-0"
            }
          `}
        >
          <img
            src={slide.image}
            alt=""
            className="
              w-full
              h-full
              object-cover
              scale-110
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-black/80
              via-black/55
              to-black/25
            "
          />

          <div
            className="
              absolute
              inset-0
              flex
              flex-col
              justify-center
              items-center
              md:items-start
              text-center
              md:text-left
              text-white
              px-5
              sm:px-8
              md:px-14
              lg:px-20
              pt-20
              pb-24
            "
          >
            <div className="mb-6 flex items-center gap-4 rounded-lg border border-white/18 bg-white/10 px-4 py-3 backdrop-blur-md">
              <img
                src={logo}
                alt="Logo"
                className="
                  h-12
                  w-12
                  shrink-0
                "
              />

              <div>
                <p className="text-sm font-semibold text-yellow-300">
                  Jawahar Navodaya Vidyalaya
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Rampura, Neemuch
                </p>
              </div>
            </div>

            <h1
              className="
                text-4xl
                md:text-6xl
                leading-tight
                font-extrabold
                drop-shadow-2xl
                max-w-4xl
              "
            >
              {slide.title}
            </h1>

            <p
              className="
                mt-6
                max-w-2xl
                text-lg
                md:text-2xl
                leading-7
                md:leading-9
                text-white/86
              "
            >
              {slide.description}
            </p>

            <div
              className="
                flex
                gap-6
                mt-10
                flex-wrap
                justify-center
                md:justify-start
                w-full
                max-w-xl
              "
            >
              <a
                href="#about"
                className="
                  w-full
                  sm:w-auto
                  bg-[#d8a21b]
                  text-[#17201b]
                  px-8
                  py-4
                  rounded-lg
                  font-bold
                  text-center
                  hover:scale-105
                  transition
                "
              >
                Explore Campus
              </a>

              <a
                href="#gallery"
                className="
                  w-full
                  sm:w-auto
                  border
                  border-white/70
                  bg-white/10
                  backdrop-blur-sm
                  px-8
                  py-4
                  rounded-lg
                  text-center
                  hover:bg-white
                  hover:text-black
                  transition
                "
              >
                View Gallery
              </a>
            </div>

            <div
              className="
                absolute
                bottom-8
                hidden
                sm:block
                text-xs
                uppercase
                text-white/60
              "
            >
              JNV Rampura Neemuch
            </div>
          </div>
        </div>
      ))}

      <div
        className="
          absolute
          bottom-20
          left-1/2
          -translate-x-1/2
          flex
          gap-3
        "
      >
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`
              w-3
              h-3
              rounded-full
              transition
              ${
                current === index
                  ? "bg-white"
                  : "bg-white/40"
              }
            `}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;
