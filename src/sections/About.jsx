import { motion } from "framer-motion";
import logo from "../assets/logo.png";

function About() {
  return (
    <motion.section
      id="about"
      className="py-24 px-6 bg-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center">

          <img
            src={logo}
            alt="Navodaya Logo"
            className="w-32 mx-auto mb-8"
          />

          <h2 className="text-5xl font-bold text-gray-900">
            About JNV Rampura Neemuch
          </h2>

          <p className="mt-4 text-gray-500 text-lg">
            More Than a School. A Place We Called Home.
          </p>

        </div>

        <div className="mt-14 max-w-4xl mx-auto">

          <p className="text-lg leading-9 text-gray-700">
            Jawahar Navodaya Vidyalaya Rampura, Neemuch is more than just
            an educational institution. It is a place where students learn,
            grow, build lifelong friendships, and create unforgettable
            memories.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-700">
            From morning assemblies and physical training sessions to
            academic excellence, cultural programs, national celebrations,
            hostel life, laboratory learning, educational visits, and
            community activities, every day contributes to shaping the
            personality and future of a Navodayan.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-700">
            This website is dedicated to preserving the memories, moments,
            achievements, and experiences of students who have been part
            of JNV Rampura Neemuch over the years.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">
              Excellence
            </h3>

            <p className="mt-4 text-gray-600">
              Encouraging academic growth and continuous learning.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">
              Discipline
            </h3>

            <p className="mt-4 text-gray-600">
              Building character, responsibility and leadership.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">
              Community
            </h3>

            <p className="mt-4 text-gray-600">
              Creating friendships and memories that last forever.
            </p>
          </div>

        </div>

      </div>
    </motion.section>
  );
}

export default About;
