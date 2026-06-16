import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="
        fixed
        bottom-4
        right-4
        md:bottom-6
        md:right-6
        bg-zinc-950
        text-white
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-full
        shadow-xl
        ring-1
        ring-white/10
        z-50
        transition
        hover:scale-105
        dark:bg-zinc-900
      "
    >
      <FaArrowUp />
    </button>
  );
}

export default ScrollTop;
