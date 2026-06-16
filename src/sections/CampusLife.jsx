import { motion } from "framer-motion";

import morningPT from "../assets/morning-pt.jpg";
import assembly from "../assets/assembly.jpg";
import hostelLife from "../assets/hostel-life.png";
import forestVisit from "../assets/forest-visit.jpg";

function CampusLife() {
  const activities = [
    {
      image: morningPT,
      title: "Morning PT",
      description:
        "Every day started with physical training, discipline, and energy that prepared students for the challenges ahead.",
    },
    {
      image: assembly,
      title: "Morning Assembly",
      description:
        "A daily gathering that brought everyone together to learn, reflect, and begin the day with purpose.",
    },
    {
      image: hostelLife,
      title: "Hostel Life",
      description:
        "The hostel became a second home where friendships grew stronger and memories were created every day.",
    },
    {
      image: forestVisit,
      title: "Educational Visits",
      description:
        "Learning extended beyond classrooms through visits, exploration, and real-world experiences.",
    },
  ];

  return (
    <motion.section
      id="campus-life"
      className="py-24 px-6 bg-gray-50"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Campus Life
          </h2>

          <p className="mt-4 text-gray-500 text-lg">
            Experiences that shaped every Navodayan
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {activities.map((item, index) => (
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
                src={item.image}
                alt={item.title}
                className="
                  w-full
                  h-72
                  object-cover
                "
              />

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-8">
                  {item.description}
                </p>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default CampusLife;