import { motion } from "framer-motion";
import logo from "../assets/logo.png";

function Loader() {
  return (
    <div className="fixed inset-0 bg-black text-white flex flex-col justify-center items-center z-[999]">

      <motion.img
        src={logo}
        className="w-40"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      />

      <motion.h1
        className="mt-5 text-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        ज्ञानम् ब्रह्म
      </motion.h1>

      <motion.p
        className="mt-2 text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        JNV Rampura Neemuch
      </motion.p>

    </div>
  );
}

export default Loader;