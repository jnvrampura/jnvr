function FunFacts() {
  const facts = [
    "Countless hostel memories",
    "Thousands of morning assemblies",
    "Hundreds of cultural performances",
    "Years of friendships",
    "One Navodaya Family",
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Campus Highlights
          </h2>

          <p className="mt-4 text-gray-500">
            A glimpse into Navodaya life
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">

          {facts.map((fact, index) => (
            <div
              key={index}
              className="
                p-6
                rounded-2xl
                bg-gray-100
                text-center
                font-semibold
              "
            >
              {fact}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FunFacts;
