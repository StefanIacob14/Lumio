import { RiCircleFill, RiArrowRightLongLine } from '@remixicon/react';

export default function Hero() {
  return (
    <header className="hero-section flex flex-col items-center gap-10 mb-10 mt-5
      md:mt-10">
      {/* Beta Banner */}
      <section className="hero-beta-banner flex items-center text-amber-400 gap-1.5
        bg-zinc-900 border border-zinc-700 rounded-3xl py-2 px-4
        text-sm md:text-lg pointer-events-none">
        <span><RiCircleFill className="size-2.5 md:size-3" /></span>
        <p>Now in beta</p>
        <p>-</p>
        <p>shipping faster than ever</p>
      </section>

      <main className="hero-main flex flex-col items-center gap-5 md:gap-7">
        {/* Hero Title */}
        <h1 className="hero-title font-serif text-center font-bold text-zinc-100
          text-3xl md:text-6xl pointer-events-none">The workspace your <br></br> <span className="text-amber-400">team craves.</span></h1>

        {/* Hero Subtitle */}
        <h2 className="hero-subtitle text-zinc-500 text-center text-sm w-85
          tracking-wide leading-5.5 md:text-xl md:w-120 md:leading-6.5
          lg:leading-7.5 pointer-events-none">Lumio unifies your projects, people
          and tools in one fast,
          intelligent workspace. Stop context-switching. Start shipping.</h2>

        {/* Hero CTA Buttons */}
        <div className="flex items-center gap-3.5 text-zinc-100 text-sm
          mt-7 md:text-lg md:gap-5">
          <button className="hero-start-for-free-btn flex items-center
            gap-2 border border-zinc-600 py-2 px-3 rounded-lg
            cursor-pointer hover:bg-zinc-900 active:bg-zinc-800
            transition duration-200">
            Start for free
            <RiArrowRightLongLine className="size-3 mt-1"/>
          </button>

          <button className="hero-watch-demo-btn border border-zinc-600
            py-2 px-3 rounded-lg cursor-pointer hover:bg-zinc-900
            active:bg-zinc-800 transition duration-200">Watch the demo</button>
        </div>

        {/* Hero Info */}
        <h3 className="hero-info text-zinc-500 text-sm md:text-base
          pointer-events-none">No credit card required &middot; Free forever plan available</h3>
      </main>
    </header>
  )
}
