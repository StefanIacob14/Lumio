import { PLANS } from '/src/data/content.js';

export default function Pricing() {
  return (
    <section className="pricing-section bg-zinc-900 flex flex-col
      gap-10 border-y border-zinc-800 mt-10 px-5 py-10 md:py-15 md:mt-15">
      {/* Pricing Section Header */}
      <header className="pricing-header flex flex-col items-center gap-2
        md:gap-7 pointer-events-none">

        {/* Pricing Header Title */}
        <h1 className="pricing-title text-zinc-100 font-serif font-bold
          text-2xl tracking-wide md:text-5xl">Simple, honest pricing</h1>

        {/* Pricing Header Subtitle */}
        <h2 className="pricing-subtitle text-zinc-500 text-sm
          md:text-lg">Start free. Scale as you grow. No surprise fees!</h2>
      </header>

      {/* Pricing Section Main */}
      <main className="pricing-main flex flex-col gap-5 mt-2 md:flex-row
        md:justify-evenly xl:justify-center xl:gap-10">
        {PLANS.map(plan =>
          <div key={plan.id} className={`plan-${plan.id} flex flex-col
            items-start gap-3 ${plan.highlighted ? "bg-amber-400 hover:border-zinc-100" : "bg-zinc-950 hover:border-amber-400/70"}
            border border-zinc-700 rounded-lg p-5 md:w-65 transition
            duration-300`}>

            {/* Plan Name */}
            <h1 className={`plan-${plan.id}-name uppercase text-sm
              font-semibold mb-2 ${plan.highlighted ? `text-zinc-950` : `text-zinc-500`}
              pointer-events-none`}>{plan.name}</h1>

            {/* Plan Price */}
            <h2 className={`plan-${plan.id}-price text-xl ${plan.highlighted ? `text-zinc-950` : `text-zinc-500`}
              pointer-events-none`}><span className={`text-5xl font-serif ${plan.highlighted ? `text-zinc-950` : `text-zinc-100`}`}>${plan.price}</span>/mo</h2>

            {/* Plan Description */}
            <h3 className={`plan-${plan.id}-description text-sm ${plan.highlighted ? `text-zinc-950` : `text-zinc-600`}
              pointer-events-none`}>{plan.description}</h3>

            {/* Plan Features */}
            <div className={`plan-${plan.id}-features my-5
              ${plan.highlighted ? `text-zinc-950` : `text-zinc-500`}
              pointer-events-none`}>
              {plan.features.map(feature =>
                <p key={feature} className="flex gap-2.5 text-sm leading-8"><span className="text-amber-400 font-bold text-shadow-zinc-950 text-shadow-[0_1px_2px]">✓</span>{feature}</p>
              )}
            </div>

            {/* Plan CTA Button */}
            <button className={`plan-${plan.id}-btn self-center text-zinc-100
              font-semibold tracking-wide border border-zinc-700
              rounded-lg py-2 px-4 cursor-pointer
              ${plan.highlighted ? `hover:bg-amber-300 active:bg-amber-300/50` : `hover:bg-zinc-900 active:bg-zinc-800`}
              transition duration-200`}>{plan.cta}</button>
          </div>
        )}
      </main>
    </section>
  )
}
