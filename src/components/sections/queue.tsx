import { useMemo, useState } from "react";
import user from "@/assets/user.png";

type Story = {
  quote: string;
  name: string;
  personImg: string;
  bg?: string;
};

const PlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M10 8.5v7l6-3.5-6-3.5Z" fill="currentColor" />
  </svg>
);

const ArrowIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="M14 6 8 12l6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function StoriesCarousel() {
  const slides: Story[] = useMemo(
    () => [
      {
        quote:
          "Musicians like Jason use Setapp to push the limits of their creativity, dancing through tasks for more time to play.",
        name: "Jason Staczek",
        personImg: user,
        bg: "#7B5A74",
      },
      {
        quote:
          "Designers stay in flow by switching tools instantly—no time wasted hunting for apps.",
        name: "Ava Chen",
        personImg: user,
        bg: "#6A5C8A",
      },
      {
        quote:
          "Teams ship faster when the right utilities are always one click away.",
        name: "Sam Newman",
        personImg: user,
        bg: "#5F6C86",
      },
      {
        quote:
          "One subscription keeps my Mac clean, fast, and ready for anything.",
        name: "Mohammed Yosry",
        personImg: user,
        bg: "#6B4F63",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const current = slides[active];

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
 <section className="relative w-full bg-(--main) text-(--text)">
  <div
    className="
      mx-auto max-w-full px-6 py-14
      lg:absolute lg:-top-60.75 lg:left-10  lg:right-10
    "
  >
        {/* Card wrapper */}
        <div className="rounded-[22px] p-3 shadow-[0_25px_90px_rgba(0,0,0,0.35)]">
          <div
            className="relative overflow-hidden rounded-[18px] border border-white/10"
            style={{ backgroundColor: current.bg ?? "#6B4F63" }}
          >
            {/* Top-right arrows */}
            <div className="absolute right-5 top-5 z-20 flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                aria-label="Previous"
              >
                <ArrowIcon className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={next}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                aria-label="Next"
              >
                <ArrowIcon className="h-5 w-5 rotate-180" />
              </button>
            </div>

            {/* Layout */}
            <div className="grid min-h-105 grid-cols-1 md:grid-cols-2">
              {/* Left content */}
              <div className="relative z-10 flex flex-col justify-center px-7 py-10 md:px-10 md:py-16">
                <p className="max-w-md text-base leading-7 text-white/90 md:text-lg md:leading-8">
                  {current.quote}
                </p>

                <p className="mt-6 text-sm text-white/60">{current.name}</p>

                <button
                  type="button"
                  className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-white/90 px-5 py-3 text-sm font-medium text-black shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-white"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-black/5">
                    <PlayIcon className="h-6 w-6 text-black" />
                  </span>
                  <span>Watch story</span>
                </button>
              </div>

              {/* Right image */}
              <div className="relative min-h-70 md:min-h-0">
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-linear-to-l from-black/10 via-transparent to-transparent" />

                <img
                  src={current.personImg}
                  alt={current.name}
                  className="absolute bottom-0 right-0 h-full w-auto max-w-none object-contain"
                />
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-3 py-5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={[
                  "h-2.5 w-2.5 rounded-full transition",
                  i === active ? "bg-white" : "bg-white/40 hover:bg-white/70",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
