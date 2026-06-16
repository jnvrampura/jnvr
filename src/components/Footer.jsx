import {
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white py-16">

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold">
          JNV Rampura Neemuch
        </h2>

        <p className="mt-4 text-gray-400">
          ज्ञानम् ब्रह्म
        </p>

        <div className="flex justify-center gap-8 mt-8">

          <a
            href="https://instagram.com/jnvians_theboyz"
            target="_blank"
          >
            <FaInstagram size={28} />
          </a>

          <a
            href="https://github.com/jnvrampura"
            target="_blank"
          >
            <FaGithub size={28} />
          </a>

        </div>

        <p className="mt-10 text-gray-500">
          © 2025 JNV Rampura Neemuch
        </p>

      </div>

    </footer>
  );
}

export default Footer;