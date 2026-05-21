import { NAV_LINKS } from '/src/data/content.js';
import { RiAlignJustify } from '@remixicon/react';

export default function Navbar() {
  return (
    <nav className="nav fixed top-0 z-50 w-dvw bg-zinc-950/80
      backdrop-blur-md border-b border-zinc-800">
      <div className="flex items-center justify-between w-dvw
          h-fit py-4 px-5">

        {/* Logo */}
        <section className="nav-logo text-xl font-black text-white
          font-serif md:text-3xl lg:text-4xl pointer-events-none">
          <div>Lumio<span className="text-amber-400">.</span></div>
        </section>

        {/* Nav Links */}
        <section className="nav-links hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link =>
            <a key={link} href="#" className="text-zinc-500
              hover:text-zinc-300 active:text-zinc-100
              transition duration-200">{link}</a>
          )}
        </section>

        {/* CTAs */}
        <section>
          {/* Hamburger Menu - Mobile */}
          <button className="nav-hambg-menu md:hidden">
            <RiAlignJustify className="text-white size-4" />
          </button>

          {/* Tablet/Desktop Buttons */}
          <div className="nav-buttons hidden md:flex items-center gap-3">
            <button className="nav-log-in-btn text-xs text-zinc-100 font-semibold
              px-3 py-2 rounded-lg border border-zinc-700
              md:text-base cursor-pointer hover:bg-zinc-900
              active:bg-zinc-800 transition duration-200">Log in</button>

            <button className="nav-get-started-btn text-xs
              text-zinc-100 bg-amber-400 font-semibold px-3 py-2
              rounded-lg md:text-base cursor-pointer hover:bg-amber-300
              hover:text-zinc-50 active:bg-amber-300/90 transition
              duration-200">Get started</button>
          </div>
        </section>
      </div>
    </nav>
  )
}
