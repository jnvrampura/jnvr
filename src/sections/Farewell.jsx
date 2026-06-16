function Farewell() {
  return (
    <section
      id="farewell"
      className="py-24 bg-gradient-to-r from-emerald-950 to-zinc-950 text-white"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-6xl font-bold">
          Class XII Farewell 2025
        </h2>

        <p className="mt-6 text-lg md:text-xl text-gray-300">
          A goodbye filled with gratitude, memories,
          laughter and promises to meet again.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-8">

          <div className="border border-white/12 bg-white/8 p-6 rounded-2xl">
            <h3 className="text-2xl font-bold">
              Friendship
            </h3>

            <p className="mt-3 text-gray-300">
              Bonds created over years that will
              remain forever.
            </p>
          </div>

          <div className="border border-white/12 bg-white/8 p-6 rounded-2xl">
            <h3 className="text-2xl font-bold">
              Memories
            </h3>

            <p className="mt-3 text-gray-300">
              Every classroom, hostel room and
              assembly became a memory.
            </p>
          </div>

          <div className="border border-white/12 bg-white/8 p-6 rounded-2xl">
            <h3 className="text-2xl font-bold">
              New Journey
            </h3>

            <p className="mt-3 text-gray-300">
              Leaving school but carrying
              Navodaya values into the future.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Farewell;
