import { FaTrophy, FaMedal, FaBook, FaUsers } from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: <FaBook size={40} />,
      title: "Academic Excellence",
      desc: "Outstanding performance in academics and board examinations.",
    },
    {
      icon: <FaTrophy size={40} />,
      title: "Competitions",
      desc: "Participation and success in various competitions.",
    },
    {
      icon: <FaMedal size={40} />,
      title: "Sports",
      desc: "Achievements in sports and physical activities.",
    },
    {
      icon: <FaUsers size={40} />,
      title: "Leadership",
      desc: "Developing future leaders through responsibility and teamwork.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Achievements
          </h2>

          <p className="mt-4 text-gray-500">
            Excellence beyond the classroom
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {achievements.map((item, index) => (
            <div
              key={index}
              className="
                bg-gray-50
                p-8
                rounded-3xl
                shadow-lg
                text-center
              "
            >
              <div className="flex justify-center mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Achievements;