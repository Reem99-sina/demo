import heroImg from "@/assets/bg-main.png";

export default function Hero() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 py-10 md:min-h-[85vh]">
      <img
        src={heroImg}
        alt="Hero"
        className="
          mx-auto
          w-full
          max-w-6xl
          h-auto
          object-contain
        "
      />
    </section>
  );
}
