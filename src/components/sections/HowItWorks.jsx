import { STEPS } from '/src/data/content.js';

export default function HowItWorks() {
  return (
    <section className="how-it-works-section bg-zinc-900 border-y
      border-zinc-800 py-10 px-5 mt-5 md:mt-15 pointer-events-none">
      {/* How It Works Section Header */}
      <header className="how-it-works-header flex flex-col items-center
        gap-3.5 md:gap-7">

        {/* How It Works Section Title */}
        <h1 className="how-it-works-title font-serif font-bold text-2xl
          text-zinc-100 md:text-5xl md:text-center md:leading-15">Up
          and running in <br className="hidden md:inline"></br> minutes</h1>

        {/* How It Works Section Subtitle */}
        <h2 className="how-it-works-subtitle text-zinc-500 text-center
          text-sm md:text-lg">Three steps to transform how your team operates.</h2>
      </header>

      {/* How It Works Section Main */}
      <main className="how-it-works-main flex flex-col gap-7.5 mt-8.5
        px-1.5 md:flex-row md:justify-around xl:justify-center xl:gap-25">
        {STEPS.map(step =>
          <div key={step.id} className={`step-${step.id} flex flex-col
            ${step.id === 2 ? `items-end text-end` : `items-start`}
            gap-3.5 md:items-start md:text-start md:gap-5`}>
            {/* Step Number */}
            <p className={`step-${step.id}-number font-serif text-6xl text-zinc-700/60
              font-black`}>{step.number}</p>
            {/* Step Title */}
            <h3 className={`step-${step.id}-title text-zinc-100 font-semibold text-xl`}>{step.title}</h3>
            {/* Step Description */}
            <h4 className={`step-${step.id}-description text-zinc-600 text-sm w-70 md:text-base
              md:w-50`}>{step.description}</h4>
          </div>
        )}
      </main>
    </section>
  )
}
