import gate from "../assets/main-gate.jpg";

function ParallaxSection() {
  return (
    <section
      className="
        min-h-[460px]
        md:min-h-[70vh]
        bg-scroll
        md:bg-fixed
        bg-center
        bg-cover
        flex
        items-center
        justify-center
        px-4
        text-white
      "
      style={{
        backgroundImage: `url(${gate})`,
      }}
    >
      <div className="w-full max-w-4xl bg-black/65 p-6 text-center backdrop-blur-sm md:p-10">

        <h2 className="text-5xl font-bold">
          Every Photo Has A Story
        </h2>

        <p className="mt-6 text-xl">
          Every Story Has A Memory
        </p>

      </div>
    </section>
  );
}

export default ParallaxSection;
