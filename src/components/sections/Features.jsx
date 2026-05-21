import { FEATURES } from '/src/data/content.js';

export default function Features() {
  return (
    <section className="features-section text-zinc-100 flex flex-col
      justify-between items-center gap-7 mt-10 md:gap-15 md:mt-15">

      {/* Features Section Header */}
      <header className="features-header flex flex-col items-center gap-4
        md:gap-7 pointer-events-none">

        {/* Features Section Title */}
        <h1 className="features-title font-serif text-[1.7rem] font-bold
          text-center md:text-5xl md:leading-15">Build for how teams <br></br> actually work</h1>

        {/* Features Section Subtitle */}
        <h2 className="features-subtitle text-xs text-center
          text-zinc-500 w-70 leading-5 italic tracking-wide
          md:text-lg md:w-120 md:leading-7">Every feature is designed
          to reduce friction and help your team focus on what matters.</h2>
      </header>

      {/* Features Section Main */}
      <main className="features-main grid grid-cols-2 gap-3 justify-around
        md:grid-cols-3 md:gap-5">
        {FEATURES.map(feature =>
          <div key={feature.id} className={`feature-${feature.id} bg-zinc-900
            border border-zinc-700 rounded-2xl flex flex-col items-start
            gap-3.5 w-42 p-3 md:w-57 md:h-60 md:gap-5 md:p-5
            hover:border-amber-400/70 transition duration-300`}>

            {/* Feature Icon */}
            <span className={`feature-${feature.id}-icon text-xl
              md:text-2xl pointer-events-none`}>{feature.icon}</span>

            {/* Feature Title */}
            <h4 className={`feature-${feature.id}-title text-sm font-bold
              md:text-xl pointer-events-none`}>{feature.title}</h4>

            {/* Feature Description */}
            <h5 className={`feature-${feature.id}-description
              text-zinc-500 text-xs leading-5 md:text-base md:leading-6
              pointer-events-none`}>{feature.description}</h5>
          </div>
        )}
      </main>
    </section>
  )
}
