import batch2025 from "../assets/batch-2025.jpg";

function Batch2025() {
  return (
    <section className="py-24 px-6 bg-white">

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl font-bold">
          Class XII Batch 2025
        </h2>

        <p className="mt-6 text-gray-600">
          A batch remembered for friendship,
          memories and unforgettable moments.
        </p>

        <img
          src={batch2025}
          alt="Batch 2025"
          className="
            mt-12
            w-full
            max-h-[640px]
            rounded-lg
            mx-auto
            object-cover
            shadow-2xl
          "
        />

      </div>

    </section>
  );
}

export default Batch2025;
