import { RiArrowDownSLine } from '@remixicon/react';

export default function Footer() {
  return (
    <footer className="footer w-dvw h-fit bg-zinc-900
      p-5 border-t border-zinc-800 md:grid md:grid-cols-3 md:px-10">

      {/* Logo + Tagline */}
      <section className="flex flex-col gap-2 md:justify-center
        pointer-events-none">
        {/* Footer Logo */}
        <div className="footer-logo text-2xl font-black text-white
          font-serif md:text-4xl">Lumio<span className="text-amber-400">.</span>
        </div>

        {/* Footer Tagline */}
        <h2 className="footer-tagline text-zinc-600 text-xs
          md:text-base">The workspace for teams <br></br> building the future.</h2>
      </section>

      {/* Footer Links */}
      <main className="footer-main flex flex-col mt-5 border-y border-zinc-800
        md:col-span-2 md:justify-evenly md:flex-row md:gap-17 md:border-0
        md:mt-0">
        {/* Product Links */}
        <nav className="footer-product-links border-b border-zinc-800
          py-4 md:border-0">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-sm font-semibold md:text-lg
              pointer-events-none">PRODUCT</h3>
            < RiArrowDownSLine className="text-white size-5 md:hidden
            cursor-pointer"/>
          </div>
          <ul className="text-zinc-600 text-sm leading-7.5 mt-3 md:text-base
            md:leading-10">
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Features</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Pricing</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Changelog</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Roadmap</a></li>
          </ul>
        </nav>

        {/* Company Links */}
        <nav className="footer-company-links py-4">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-sm font-semibold md:text-lg
              pointer-events-none">COMPANY</h3>
            < RiArrowDownSLine className="text-white size-5 md:hidden"/>
          </div>
          <ul className="text-zinc-600 text-sm leading-7.5 mt-3
            md:text-base md:leading-10">
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">About</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Blog</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Careers</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Press</a></li>
          </ul>
        </nav>

        {/* Legal Links */}
        <nav className="footer-legal-links border-t border-zinc-800 py-4
          md:border-0">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-sm font-semibold md:text-lg
              pointer-events-none">LEGAL</h3>
            < RiArrowDownSLine className="text-white size-5 md:hidden"/>
          </div>
          <ul className="text-zinc-600 text-sm leading-7.5 mt-3
            md:text-base md:leading-10">
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Privacy</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Terms</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Security</a></li>
            <li className="hover:text-zinc-400 active:text-zinc-100
            transition duration-200"><a href="#">Cookies</a></li>
          </ul>
        </nav>
      </main>

      {/* Footer Copyright + Social Media Links */}
      <section className="footer-copyright-links flex flex-col
        items-center gap-3 text-zinc-600 text-xs pt-5 md:col-span-3 md:text-base
        md:flex-row md:justify-between md:px-3 md:border-t md:border-zinc-800">

        <p className="footer-copyright pointer-events-none">&copy; 2026 Lumio, Inc. All rights reserved.</p>

        <div className="footer-social-media-links flex gap-2">
          <a className="hover:text-zinc-400 active:text-zinc-100
          transition duration-200 hover:underline" href="#">Twitter</a>

          <span className="pointer-events-none">&middot;</span>

          <a className="hover:text-zinc-400 active:text-zinc-100
          transition duration-200 hover:underline" href="#">LinkedIn</a>

          <span className="pointer-events-none">&middot;</span>

          <a className="hover:text-zinc-400 active:text-zinc-100
          transition duration-200 hover:underline" href="#">GitHub</a>
        </div>
      </section>
    </footer>
  )
}
