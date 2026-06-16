import { FaBook, FaUsers, FaMedal, FaSchool } from "react-icons/fa";

function WhyNavodaya() {
  const cards = [
    {
      icon: <FaBook size={40} />,
      title: "Quality Education",
      text: "Strong academics and learning opportunities.",
    },
    {
      icon: <FaUsers size={40} />,
      title: "Lifelong Friendships",
      text: "Hostel life creates bonds that last forever.",
    },
    {
      icon: <FaMedal size={40} />,
      title: "Achievements",
      text: "Students excel in academics, sports and culture.",
    },
    {
      icon: <FaSchool size={40} />,
      title: "Residential Life",
      text: "A unique environment for growth and discipline.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Why Navodaya?
          </h2>

          <p className="mt-4 text-gray-500">
            The experience that shapes generations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {cards.map((card, index) => (
            <div
              key={index}
              className="
                p-8
                rounded-3xl
                shadow-lg
                bg-gray-50
                text-center
                hover:-translate-y-2
                transition
              "
            >
              <div className="flex justify-center mb-5">
                {card.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {card.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {card.text}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyNavodaya;