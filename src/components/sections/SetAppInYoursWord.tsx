import { useMemo, useState } from "react";

type Testimonial = {
  text: string;
  name: string;
  handle: string;
  bg: string; // لون الكارت
  icon: "twitter" | "instagram" | "facebook";
};

const IconTwitter = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 5.8c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.5.7-2.3.9A3.7 3.7 0 0 0 12.9 6c0 .3 0 .6.1.9A10.4 10.4 0 0 1 3 4.2a3.7 3.7 0 0 0 1.1 4.9c-.6 0-1.1-.2-1.6-.4v.1c0 1.8 1.3 3.4 3.1 3.7-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.7 3.7 2.7A7.4 7.4 0 0 1 2 18.2 10.4 10.4 0 0 0 7.7 20c6.8 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.4-1.1 1.9-1.8Z" />
  </svg>
);

const IconInstagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-5 4.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Zm0 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM18 6.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
  </svg>
);

const IconFacebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V5a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.4V11H7.2v3H10v8h3.5Z" />
  </svg>
);

const Arrow = (props: React.SVGProps<SVGSVGElement>) => (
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

function SocialIcon({ type, className }: { type: Testimonial["icon"]; className?: string }) {
  if (type === "twitter") return <IconTwitter className={className} />;
  if (type === "instagram") return <IconInstagram className={className} />;
  return <IconFacebook className={className} />;
}

export default function SetappInYourWords() {
  const items: Testimonial[] = useMemo(
    () => [
      {
        text:
          "Have been using Setapp for almost two years, and I have to say it's the best and the most cost-effective way of having apps on Mac.",
        name: "Arash Pourhabibi",
        handle: "@ArashPourhabibi",
        bg: "#6C6FA7",
        icon: "twitter",
      },
      {
        text:
          "My favorites ❤️ from @Setapp Ulysses, CleanMyMac X, Paste, MindNode, Swift Publisher.",
        name: "Mauricio Sanchez",
        handle: "@m741s",
        bg: "#D9B08B",
        icon: "instagram",
      },
      {
        text:
          "For those of you that wonder where I discover/get all the awesome apps for my Mac that I use, a lot of them are from Setapp!",
        name: "Meredith Sweet",
        handle: "@meredith.sweet.silberstein",
        bg: "#6B4F63",
        icon: "facebook",
      },
      // لو عايزة dots أكتر، زودي كروت هنا
    ],
    []
  );

  const [page, setPage] = useState(0);

  // لعرض 3 كروت في الصفحة الواحدة (زي الصورة)
  const perPage = 3;
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const start = page * perPage;
  const visible = items.slice(start, start + perPage);

  const prev = () => setPage((p) => (p - 1 + pages) % pages);
  const next = () => setPage((p) => (p + 1) % pages);

  return (
    <section className="w-full bg-white text-[#111] pt-14 lg:pt-[26%] lg:pb-[10%]">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
            Setapp in your words.
          </h2>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
            <p className="max-w-lg text-sm leading-6 text-black/60">
              What you say about how Setapp powers you up.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              <a className="grid h-9 w-9 place-items-center rounded-full bg-[#6C6FA7] text-white" href="#">
                <IconFacebook className="h-4 w-4" />
              </a>
              <a className="grid h-9 w-9 place-items-center rounded-full bg-[#4AA6E8] text-white" href="#">
                <IconTwitter className="h-4 w-4" />
              </a>
              <a className="grid h-9 w-9 place-items-center rounded-full bg-[#E1306C] text-white" href="#">
                <IconInstagram className="h-4 w-4" />
              </a>
              <a className="grid h-9 w-9 place-items-center rounded-full bg-[#FF0000] text-white" href="#">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31.6 31.6 0 0 0 2 12a31.6 31.6 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 22 12a31.6 31.6 0 0 0-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
                </svg>
              </a>
            </div>

            {/* Arrows (show also on mobile) */}
            <div className="flex items-center gap-2 lg:ml-2">
              <button
                onClick={prev}
                className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-black/50 hover:text-black"
                aria-label="Prev"
              >
                <Arrow className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-black/50 hover:text-black"
                aria-label="Next"
              >
                <Arrow className="h-5 w-5 rotate-180" />
              </button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((t, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_18px_60px_rgba(0,0,0,0.12)]"
            >
              {/* colored block */}
              <div className="p-6 text-white" style={{ backgroundColor: t.bg }}>
                <p className="text-base leading-7">{t.text}</p>
              </div>

              {/* bottom meta */}
              <div className="flex items-center justify-between gap-3 p-5">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{t.name}</div>
                  <div className="mt-1 truncate text-xs text-black/50">{t.handle}</div>
                </div>

                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-black/5 text-black/60">
                  <SocialIcon type={t.icon} className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="mt-10 flex items-center justify-center gap-3">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={[
                "h-2.5 w-2.5 rounded-full transition",
                i === page ? "bg-black" : "bg-black/20 hover:bg-black/40",
              ].join(" ")}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );

}
