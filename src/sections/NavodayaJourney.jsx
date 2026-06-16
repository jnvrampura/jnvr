function NavodayaJourney() {
  const journey = [
    "First Day at JNV",
    "Morning Assembly",
    "Classroom Learning",
    "Hostel Life",
    "Morning PT & Surya Namaskar",
    "Teacher's Day Celebration",
    "Republic Day Parade",
    "Forest Visit",
    "Farewell 2025",
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          A Navodayan's Journey
        </h2>

        <p className="text-center text-gray-500 mt-4">
          From admission to farewell
        </p>

        <div className="mt-16">

          {journey.map((item, index) => (
            <div
              key={index}
              className="flex gap-6 mb-8 items-center"
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-full
                  bg-yellow-500
                  flex
                  items-center
                  justify-center
                  font-bold
                "
              >
                {index + 1}
              </div>

              <div
                className="
                  flex-1
                  p-6
                  rounded-2xl
                  bg-gray-100
                "
              >
                <h3 className="font-bold text-xl">
                  {item}
                </h3>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default NavodayaJourney;