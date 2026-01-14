import Logo from "@/assets/logo.svg?react";

const footerCols = [
  {
    title: "",
    links: ["Home", "How it Works", "All Apps", "Pricing", "Setapp for Teams", "Blog", "Podcast", "Download"],
  },
  {
    title: "",
    links: [
      "About",
      "Support",
      "Education Discount",
      "Family Plan",
      "For Developers",
      "Gift Cards",
      "Redeem Card or Code",
      "Setapp Reviews",
      "Affiliate Program",
      "Mac Developer Survey 2023",
    ],
  },
  {
    title: "",
    links: [
      "Getting started with Setapp",
      "Remote access to other Mac",
      "Fix macOS Ventura problems",
      "Best productivity apps",
      "Best YouTube downloaders",
      "Uninstall apps",
    ],
  },
];

export default function CtaAndFooter() {
  return (
    <section className="w-full bg-main-color text-text">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-10 relative">
        {/* CTA Card */}
        <div className="lg:absolute lg:-top-40 left-10 right-10 rounded-[22px] bg-beige-soft p-10 shadow-[0_25px_90px_rgba(0,0,0,0.25)] md:p-14">
          <div className="max-w-3xl">
            <div className="mb-6">
              <Logo className="h-10 w-auto text-black/70" />
            </div>

            <h2 className="text-3xl font-semibold leading-tight text-black md:text-4xl">
              Superpowers starting $9.99/month.
              <br />
              Free for 7 days.
            </h2>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-md bg-black px-6 py-2.5 text-sm font-medium text-white hover:bg-black/90">
                Get started now
              </button>

              <button className="rounded-md border border-black/30 px-6 py-2.5 text-sm font-medium text-black hover:bg-black/5">
                More about Setapp
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="lg:mt-40 rounded-[22px] bg-[#2B2D33] px-8 py-10 text-white/85 md:px-12">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Left column */}
            <div>
              <div className="flex items-center gap-3">
                <Logo className="h-7 w-auto text-white/80" />
                <span className="text-sm font-semibold tracking-widest">SETAPP</span>
              </div>

              <p className="mt-8 text-sm text-white/60">
                Updates from our team, written with love <span>🧡</span>
              </p>

              <div className="mt-4 flex w-full max-w-xs overflow-hidden rounded-md bg-white/10">
                <input
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none"
                  placeholder="Enter your email"
                />
                <button className="grid w-12 place-items-center bg-white/15 text-white hover:bg-white/25">
                  →
                </button>
              </div>

              <div className="mt-10 flex items-center gap-3 text-xs text-white/50">
                <span className="rounded bg-white/10 px-2 py-1">DMCA</span>
                <span className="rounded bg-white/10 px-2 py-1">PROTECTED</span>
              </div>
            </div>

            {/* Link columns */}
            {footerCols.map((col, idx) => (
              <div key={idx} className="text-sm">
                <ul className="space-y-2 text-white/70">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="hover:text-white">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom row */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-xs text-white/45">
                © 2023 Setapp Limited, 9 Tallow Street, Youghal, P36YE14, Ireland.
                Reg. 584165, VAT ID: IE3425001BH
              </p>

              <button className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-white">
                <span className="text-sm">🇺🇸</span>
                English <span className="text-white/40">▾</span>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
