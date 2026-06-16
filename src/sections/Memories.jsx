function Memories() {
  const memories = [
    "Morning Assembly",
    "Hostel Life",
    "Sunday Cleaning",
    "Morning PT",
    "Forest Visit",
    "Teacher's Day",
    "Republic Day",
    "Farewell 2025",
  ];

  return (
    <section
      className="
        py-24
        px-6
        bg-zinc-950
        text-white
      "
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Memories
        </h2>

        <p className="text-center mt-4 text-gray-400">
          Moments that shaped our Navodaya journey
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-6">

          {memories.map((memory, index) => (
            <div
              key={index}
              className="
                border
                border-zinc-700
                p-6
                rounded-2xl
                bg-zinc-900
              "
            >
              <h3 className="text-2xl font-bold">
                {memory}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Memories;