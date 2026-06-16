import {
  FaGithub,
  FaInstagram,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-zinc-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-3 gap-12">

          <div>

            <h2 className="text-3xl font-bold">
              JNV Rampura Neemuch
            </h2>

            <p className="mt-4 text-gray-400">
              ज्ञानम् ब्रह्म
            </p>

            <p className="mt-6 text-gray-500 leading-8">
              Preserving memories,
              friendships, achievements
              and experiences of
              Navodayans.
            </p>

          </div>

          <div>

            <h3 className="text-xl font-bold">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-3">

              <a href="#about">
                About
              </a>

              <a href="#gallery">
                Gallery
              </a>

              <a href="#community">
                Community
              </a>

              <a href="#feedback">
                Feedback
              </a>

            </div>

          </div>

          <div>

            <h3 className="text-xl font-bold">
              Connect
            </h3>

            <div className="flex gap-6 mt-6">

              <a
                href="https://instagram.com/jnvians_theboyz"
                target="_blank"
                rel="noreferrer"
                className="
                  text-2xl
                  hover:text-pink-500
                  transition
                "
              >
                <FaInstagram />
              </a>

              <a
                href="https://github.com/jnvrampura"
                target="_blank"
                rel="noreferrer"
                className="
                  text-2xl
                  hover:text-gray-400
                  transition
                "
              >
                <FaGithub />
              </a>

            </div>

          </div>

        </div>

        <div
          className="
            border-t
            border-zinc-800
            mt-16
            pt-8
            text-center
          "
        >

          <p
            className="
              text-gray-500
              flex
              justify-center
              items-center
              gap-2
            "
          >
            Made with
            <FaHeart className="text-red-500" />
            by Navodayans
          </p>

          <p className="mt-3 text-gray-600">
            © 2025 JNV Rampura Neemuch
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;