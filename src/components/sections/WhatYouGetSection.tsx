import cardImg from "@/assets/system.png";
import appIcon from "@/assets/app-icon.png";

import writeCodeImg from "@/assets/coderunner.png";
import joinMeetingsImg from "@/assets/meeter.png";
import iconCoderunner from "@/assets/icon-coderunner.png";
import iconMeeter from "@/assets/icon-meeter.png";

export default function WhatYouGetSection() {
  return (
    <section className="w-full bg-(--main) text-(--text)">
      <div className="mx-auto max-w-7xl px-6 py-14 pb-14 lg:pb-48">
        {/* Top heading row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="text-3xl font-semibold tracking-tight text-(--white)">
            What you get on Setapp.
          </h2>

          <p className="max-w-md text-sm leading-6 text-(--text)/70">
            With a single monthly subscription at $9.99, you get 240+ apps for
            your Mac.
          </p>
        </div>

        {/* Big pink card */}
        <div className="mt-10 overflow-hidden rounded-[28px] bg-(--card-pink) shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
          <div className="px-6 pt-8 lg:px-10 lg:pt-10">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/30 backdrop-blur">
                <img
                  src={appIcon}
                  alt="App icon"
                  className="h-8 w-8 rounded-xl"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-black/80">
                  Keep your Mac clean
                </h3>
                <p className="mt-1 text-sm text-black/60">
                  Remove junk, scan for malware, wipe email attachments
                </p>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl bg-black/10 p-4 lg:p-6">
              <div className="overflow-hidden rounded-xl bg-(--card-dark) shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
                <img
                  src={cardImg}
                  alt="System preview"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          <div className="h-6 lg:h-10" />
        </div>

        {/* Two cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Left card */}
          <div className="rounded-[22px] bg-(--beige-soft) p-6 text-[#1C1C1E] shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
            <div className="overflow-hidden rounded-2xl bg-black/5">
              <img
                src={writeCodeImg}
                alt="CodeRunner preview"
                className="w-full h-auto"
              />
            </div>

            <div className="mt-6">
              <img
                src={iconCoderunner}
                alt="CodeRunner icon"
                className="h-8 w-8"
              />
              <h3 className="mt-3 text-2xl font-semibold">Write code</h3>
              <p className="mt-2 text-sm text-black/60">
                Create applications in more than 25 languages
              </p>
            </div>
          </div>

          {/* Right card */}
          <div className="rounded-[22px] bg-(--blue-soft) p-6 shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
            <div className="overflow-hidden rounded-2xl bg-black/10">
              <img
                src={joinMeetingsImg}
                alt="Meeter preview"
                className="w-full h-auto"
              />
            </div>

            <div className="mt-6">
              <img src={iconMeeter} alt="Meeter icon" className="h-8 w-8" />
              <h3 className="mt-3 text-2xl font-semibold text-(--white)">
                Join meetings in a click
              </h3>
              <p className="mt-2 text-sm text-white/75">
                Quickly access links to your meetings from menu bar
              </p>
            </div>
          </div>
        </div>

        {/* View all superpowers */}
        <div className="mt-10 flex justify-center ">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-(--text)/80 hover:text-(--white)"
          >
            <span>→</span>
            <span className="underline underline-offset-4 decoration-white/30">
              View all superpowers
            </span>
          </a>
        </div>

        {/* Bottom journey section */}
        <div className="mt-20">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="text-3xl font-semibold text-(--white)">
              Your Setapp journey.
            </h2>

            <p className="max-w-md text-sm leading-6 text-(--text)/70 lg:justify-self-end">
              Type in your task into Setapp search and get instant app
              recommendations.
            </p>
          </div>

          <div className="mt-10 h-px w-full bg-white/20" />
        </div>
      </div>
    </section>
  );
}
