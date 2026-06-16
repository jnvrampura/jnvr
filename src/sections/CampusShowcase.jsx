import gate from "../assets/main-gate.jpg";
import academicBuilding from "../assets/academic-building.png";
import hostelLife from "../assets/hostel-life.png";

function CampusShowcase() {
  const places = [
    {
      image: gate,
      title: "Main Gate",
      desc: "The entrance to countless memories.",
    },
    {
      image: academicBuilding,
      title: "Academic Block",
      desc: "Where learning and growth happen every day.",
    },
    {
      image: hostelLife,
      title: "Hostel Life",
      desc: "A second home for every Navodayan.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Our Campus
          </h2>

          <p className="mt-4 text-gray-500">
            Places that shaped our journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {places.map((place, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
              "
            >
              <img
                src={place.image}
                alt={place.title}
                className="
                  h-64
                  w-full
                  object-cover
                "
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {place.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {place.desc}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CampusShowcase;