import { FaGithub, FaInstagram } from "react-icons/fa";

function Community() {
  return (
    <section
      id="community"
      className="
        py-24
        px-6
        bg-white
      "
    >
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-5xl font-bold">
          Join The Community
        </h2>

        <p className="mt-6 text-gray-600">
          Stay connected with students,
          alumni and the JNV family.
        </p>

        <div
          className="
            flex
            justify-center
            gap-8
            mt-12
            flex-wrap
          "
        >
          <a
            href="https://instagram.com/jnvians_theboyz"
            target="_blank"
            rel="noreferrer"
            className="
              px-8
              py-5
              rounded-lg
              border
              border-gray-200
              bg-white
              text-gray-900
              font-bold
              flex
              items-center
              gap-3
              shadow-lg
              transition
              hover:-translate-y-1
            "
          >
            <FaInstagram />
            Instagram
          </a>

          <a
            href="https://github.com/jnvrampura"
            target="_blank"
            rel="noreferrer"
            className="
              px-8
              py-5
              rounded-lg
              border
              border-gray-200
              bg-white
              text-gray-900
              font-bold
              flex
              items-center
              gap-3
              shadow-lg
              transition
              hover:-translate-y-1
            "
          >
            <FaGithub />
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

export default Community;
