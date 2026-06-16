import { FaHome, FaImages, FaUsers } from "react-icons/fa";

function QuickMenu() {
  return (
    <div
      className="
        fixed
        bottom-4
        left-4
        md:bottom-6
        md:left-6
        z-50
        flex
        flex-row
        md:flex-col
        gap-2
        md:gap-3
      "
    >
      <a
        href="#about"
        className="
          bg-black
          text-white
          flex
          h-11
          w-11
          md:h-12
          md:w-12
          items-center
          justify-center
          rounded-full
          shadow-lg
          ring-1
          ring-white/10
          transition
          hover:scale-105
          dark:bg-zinc-900
        "
      >
        <FaHome />
      </a>

      <a
        href="#gallery"
        className="
          bg-black
          text-white
          flex
          h-11
          w-11
          md:h-12
          md:w-12
          items-center
          justify-center
          rounded-full
          shadow-lg
          ring-1
          ring-white/10
          transition
          hover:scale-105
          dark:bg-zinc-900
        "
      >
        <FaImages />
      </a>

      <a
        href="#community"
        className="
          bg-black
          text-white
          flex
          h-11
          w-11
          md:h-12
          md:w-12
          items-center
          justify-center
          rounded-full
          shadow-lg
          ring-1
          ring-white/10
          transition
          hover:scale-105
          dark:bg-zinc-900
        "
      >
        <FaUsers />
      </a>
    </div>
  );
}

export default QuickMenu;
