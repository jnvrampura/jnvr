import { motion } from "framer-motion";

import academicBuilding from "../assets/academic-building.png";
import chemistryLab from "../assets/chemistry-lab.jpg";

function Academics() {
  return (
    <motion.section
      id="academics"
      className="py-24 px-6 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Academics
          </h2>

          <p className="mt-4 text-gray-500 text-lg">
            Learning Through Exploration & Discovery
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          <motion.div
            whileHover={{ y: -8 }}
            className="
              bg-gray-50
              rounded-3xl
              overflow-hidden
              shadow-lg
            "
          >
            <img
              src={academicBuilding}
              alt="Academic Building"
              className="
                w-full
                h-80
                object-cover
              "
            />

            <div className="p-8">

              <h3 className="text-3xl font-bold">
                Academic Building
              </h3>

              <p className="mt-4 text-gray-600 leading-8">
                The academic block serves as the center of learning,
                where students develop knowledge, skills, and values
                that guide them throughout life.
              </p>

            </div>

          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="
              bg-gray-50
              rounded-3xl
              overflow-hidden
              shadow-lg
            "
          >
            <img
              src={chemistryLab}
              alt="Chemistry Lab"
              className="
                w-full
                h-80
                object-cover
              "
            />

            <div className="p-8">

              <h3 className="text-3xl font-bold">
                Chemistry Laboratory
              </h3>

              <p className="mt-4 text-gray-600 leading-8">
                Practical learning encourages curiosity and discovery,
                helping students understand science through experiments
                and hands-on experiences.
              </p>

            </div>

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}

export default Academics;