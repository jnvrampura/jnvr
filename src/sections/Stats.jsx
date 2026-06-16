function Stats() {
  const stats = [
    { number: "1000+", label: "Memories" },
    { number: "500+", label: "Students" },
    { number: "50+", label: "Events" },
    { number: "1", label: "Navodaya Family" },
  ];

  return (
    <section className="py-24 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4 md:gap-8">
          {stats.map((item, index) => (
            <div key={index}>
              <h2 className="text-5xl font-bold">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
