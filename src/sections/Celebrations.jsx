import { motion } from "framer-motion";

import republicDay from "../assets/republic-day.jpg";
import teacherDay from "../assets/teacher-day.jpg";
import cultural from "../assets/cultural.jpg";

function Celebrations() {
  const events = [
    {
      image: republicDay,
      title: "Republic Day",
      description:
        "National celebrations bring together students, teachers, and staff in a spirit of unity, discipline, and patriotism.",
    },
    {
      image: teacherDay,
      title: "Teacher's Day",
      description:
        "A special occasion dedicated to honoring the mentors who guide, inspire, and support students throughout their journey.",
    },
    {
      image: cultural,
      title: "Cultural Activities",
      description:
        "A platform where students showcase creativity, confidence, talent, and teamwork through performances and events.",
    },
  ];

  return (
    <motion.section
      className="py-24 px-6 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Celebrations & Events
          </h2>

          <p className="mt-4 text-gray-500 text-lg">
            Moments of pride, gratitude, and creativity
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {events.map((event, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="
                bg-gray-50
                rounded-3xl
                overflow-hidden
                shadow-lg
              "
            >
              <img
                src={event.image}
                alt={event.title}
                className="
                  w-full
                  h-72
                  object-cover
                "
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold">
                  {event.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-8">
                  {event.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default Celebrations;