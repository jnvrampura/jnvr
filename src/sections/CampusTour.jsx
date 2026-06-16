import { motion } from "framer-motion";

import mpHall from "../assets/mp-hall.png";
import corridor from "../assets/corridor.png";

function CampusTour() {
  const places = [
    {
      image: mpHall,
      title: "MP Hall",
      description:
        "The Multipurpose Hall has hosted countless celebrations, cultural programs, competitions, meetings, and memorable events throughout the years.",
    },
    {
      image: corridor,
      title: "Campus Corridors",
      description:
        "The corridors connect more than classrooms—they connect stories, friendships, conversations, and everyday memories.",
    },
  ];

  return (
    <motion.section
      className="py-24 px-6 bg-gray-50"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Campus Spaces
          </h2>

          <p className="mt-4 text-gray-500 text-lg">
            Places that became part of our journey
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {places.map((place, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
              "
            >
              <img
                src={place.image}
                alt={place.title}
                className="
                  w-full
                  h-80
                  object-cover
                "
              />

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  {place.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-8">
                  {place.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default CampusTour;