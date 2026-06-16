import { useState } from "react";
import { galleryImages } from "../data/siteData";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

function Gallery() {
  const [selected, setSelected] = useState(null);

  const nextImage = () => {
    setSelected((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelected((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  return (
    <>
      <section
        id="gallery"
        className="py-24 px-6 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">
              Photo Gallery
            </h2>

            <p className="mt-4 text-gray-500">
              Capturing the spirit of JNV Rampura Neemuch
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-4">

            {galleryImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                onClick={() => setSelected(index)}
                className="
                  w-full
                  mb-4
                  break-inside-avoid
                  rounded-lg
                  cursor-pointer
                  hover:scale-[1.02]
                  transition
                  shadow-lg
                "
              />
            ))}

          </div>

        </div>
      </section>

      {selected !== null && (
        <div
          className="
            fixed
            inset-0
            bg-black/95
            z-[9999]
            flex
            items-center
            justify-center
          "
        >
          <button
            onClick={() => setSelected(null)}
            className="
              absolute
              top-6
              right-4
              md:right-6
              text-white
              text-3xl
            "
          >
            <FaTimes />
          </button>

          <button
            onClick={prevImage}
            className="
              absolute
              left-3
              md:left-6
              text-white
              text-2xl
              md:text-3xl
            "
          >
            <FaChevronLeft />
          </button>

          <img
            src={galleryImages[selected]}
            alt=""
            className="
              max-w-[90%]
              max-h-[85vh]
              rounded-lg
            "
          />

          <button
            onClick={nextImage}
            className="
              absolute
              right-3
              md:right-6
              text-white
              text-2xl
              md:text-3xl
            "
          >
            <FaChevronRight />
          </button>
        </div>
      )}
    </>
  );
}

export default Gallery;
