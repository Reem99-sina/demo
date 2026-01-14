import { useState } from "react";
import Logo from "@/assets/logo.svg?react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-(--main)">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Logo className="h-8 w-auto" />
          </div>

          {/* Center: Nav (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm text-(--text)">
            <a className="hover:text-(--white)" href="#how">How it works</a>
            <a className="hover:text-(--white)" href="#apps">All apps</a>
            <a className="hover:text-(--white)" href="#pricing">Pricing</a>
            <a className="hover:text-(--white)" href="#teams">For Teams</a>
            <a className="hover:text-(--white)" href="#blog">Blog</a>

            <a
              href="#podcast"
              className="relative text-(--white) after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-(--accent)"
            >
              Podcast
            </a>
          </nav>

          {/* Right: Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-4 text-sm">
            <span className="text-(--white)">🇺🇸</span>
            <a href="#signin" className="text-(--text) hover:text-(--white)">
              Sign In
            </a>
            <button className="rounded-md border border-(--white) px-4 py-1.5 text-(--white) transition hover:bg-(--white) hover:text-black">
              Try free
            </button>
          </div>

          {/* Mobile: Hamburger */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md border border-white/20 p-2 text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {/* icon */}
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden pb-4">
            <nav className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-(--text)">
              <a className="hover:text-(--white)" href="#how">How it works</a>
              <a className="hover:text-(--white)" href="#apps">All apps</a>
              <a className="hover:text-(--white)" href="#pricing">Pricing</a>
              <a className="hover:text-(--white)" href="#teams">For Teams</a>
              <a className="hover:text-(--white)" href="#blog">Blog</a>
              <a className="text-(--white)" href="#podcast">Podcast</a>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-(--white)">🇺🇸</span>
                <a href="#signin" className="text-(--text) hover:text-(--white)">
                  Sign In
                </a>
                <button className="rounded-md border border-(--white) px-3 py-1.5 text-(--white) hover:bg-(--white) hover:text-black transition">
                  Try free
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
