import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

function PageLoader({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="
              fixed
              inset-0
              bg-black
              flex
              flex-col
              justify-center
              items-center
              text-white
              z-[9999]
            "
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.img
              src={logo}
              alt="Navodaya Logo"
              className="w-32 md:w-40"
              initial={{
                scale: 0,
                rotate: -180,
              }}
              animate={{
                scale: 1,
                rotate: 0,
              }}
              transition={{
                duration: 1.2,
              }}
            />

            <motion.h1
              className="
                mt-8
                text-3xl
                md:text-5xl
                font-bold
              "
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1,
              }}
            >
              ज्ञानम् ब्रह्म
            </motion.h1>

            <motion.p
              className="
                mt-4
                text-gray-400
                text-center
              "
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 1.5,
              }}
            >
              JNV Rampura Neemuch
            </motion.p>

            {/* Progress Bar */}
            <div
              className="
                w-64
                h-2
                bg-zinc-800
                rounded-full
                overflow-hidden
                mt-10
              "
            >
              <motion.div
                className="
                  h-full
                  bg-yellow-500
                "
                initial={{
                  width: "0%",
                }}
                animate={{
                  width: "100%",
                }}
                transition={{
                  duration: 1.2,
                }}
              />
            </div>

            <motion.p
              className="
                mt-4
                text-sm
                text-gray-500
              "
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 2,
              }}
            >
              Loading Memories...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && children}
    </>
  );
}

export default PageLoader;
