import { RiArrowRightLongLine } from '@remixicon/react';

export default function CtaBanner() {
  return (
    <section className="cta-banner-section bg-amber-400 rounded-lg my-10
      mx-3 px-3 py-10 flex flex-col items-center gap-3.5 md:my-15 md:gap-8
      md:py-20 md:mx-5 xl:my-10">
      {/* CTA Banner Title */}
      <h1 className="cta-banner-title font-serif font-bold
        text-[1.85rem] md:text-5xl pointer-events-none">Ready to ship faster?</h1>

      {/* CTA Banner Subtitle */}
      <h2 className="cta-banner-subtitle italic text-xs text-center
        text-zinc-700 leading-6 tracking-wider w-70 md:text-lg
        md:w-120 pointer-events-none">Join 20.000+ teams already using Lumio to do their best work.</h2>

      {/* CTA Banner Buttons */}
      <div className="cta-banner-buttons flex items-center justify-between
        gap-7 mt-5 text-sm">

        {/* CTA Banner Start for free Button */}
        <button className="cta-banner-start-for-free-btn flex items-center
          justify-between gap-2 border border-zinc-700 py-2 px-4
          rounded-lg text-zinc-100 font-bold md:text-xl cursor-pointer
          hover:bg-amber-300 active:bg-amber-300/70 transition
          duration-200">
          Start for free
          <RiArrowRightLongLine className="size-3 mt-1 md:size-5"/>
        </button>

        {/* CTA Banner Talk to sales Button */}
        <button className="cta-banner-talk-to-sales-btn border
          border-zinc-700 py-2 px-4 rounded-lg text-zinc-100
          font-bold md:text-xl cursor-pointer hover:bg-amber-300
          active:bg-amber-300/70 transition duration-200">Talk to sales</button>
      </div>
    </section>
  )
}
