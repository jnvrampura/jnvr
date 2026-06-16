import { useState } from "react";
import {
  FaBars,
  FaTimes
} from "react-icons/fa";

import logo from "../assets/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Campus", href: "#campus-life" },
    { name: "Gallery", href: "#gallery" },
    { name: "Community", href: "#community" },
  ];

  return (
    <>
      <nav
        className="
          fixed
          top-0
          left-0
          w-full
          z-50
          border-b
          border-white/10
          bg-white/90
          backdrop-blur-md
          text-zinc-950
          shadow-sm
          dark:bg-zinc-950/88
          dark:text-white
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            h-16
            flex
            items-center
            justify-between
          "
        >

          <div className="flex min-w-0 items-center gap-3">

            <img
              src={logo}
              alt="Logo"
              className="h-10 w-10 shrink-0"
            />

            <h1
              className="
                truncate
                font-bold
                text-sm
                md:text-lg
              "
            >
              JNV Rampura Neemuch
            </h1>

          </div>

          <div className="hidden md:flex gap-8">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  text-sm
                  font-semibold
                  text-zinc-700
                  hover:text-emerald-700
                  transition
                  dark:text-zinc-200
                  dark:hover:text-yellow-300
                "
              >
                {link.name}
              </a>
            ))}

          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            className="md:hidden text-2xl"
          >
            <FaBars />
          </button>

        </div>
      </nav>

      {open && (
        <div
          className="
            fixed
            inset-0
            bg-black
            text-white
            z-[999]
            flex
            flex-col
            overflow-y-auto
          "
        >

          <div className="
            flex
            justify-end
            p-6
          ">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="text-3xl"
            >
              <FaTimes />
            </button>
          </div>

          <div
            className="
              flex-1
              flex
              flex-col
              justify-center
              items-center
              gap-8
              text-2xl
            "
          >

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            ))}

          </div>

        </div>
      )}
    </>
  );
}

export default Navbar;
